import { useMemo, useState, type FormEvent } from 'react';
import { Alert, Button } from '../ui/index.ts';
import { useCustomers } from '../../hooks/useCustomers.ts';
import { useProducts } from '../../hooks/useProducts.ts';
import { useCreateSale } from '../../hooks/useSales.ts';
import { formatCurrency } from '../../utils/format.ts';
import type { Product, Sale } from '../../types/models.ts';

interface Line {
  key: number;
  productId: number | '';
  quantity: number;
}

let nextLineKey = 1;
const newLine = (): Line => ({ key: nextLineKey++, productId: '', quantity: 1 });

interface SaleFormProps {
  onCreated: (sale: Sale) => void;
}

// A multi-part form: one customer, many product lines, a live running total.
function SaleForm({ onCreated }: SaleFormProps) {
  const { customers } = useCustomers();
  const { data: products = [] } = useProducts();
  const createSale = useCreateSale();
  const [customerId, setCustomerId] = useState<number | ''>('');
  const [lines, setLines] = useState<Line[]>([newLine()]);
  const [problem, setProblem] = useState<string | null>(null);

  const productById = useMemo(() => new Map<number, Product>(products.map((p) => [p.id, p])), [products]);

  // Derived on every render - the total is never stored in state.
  const total = lines.reduce((sum, line) => {
    const product = line.productId === '' ? undefined : productById.get(line.productId);
    return sum + (product ? product.price * line.quantity : 0);
  }, 0);

  function updateLine(key: number, changes: Partial<Line>) {
    setLines((current) => current.map((l) => (l.key === key ? { ...l, ...changes } : l)));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setProblem(null);
    const chosen = lines.filter((l) => l.productId !== '');
    if (customerId === '') return setProblem('Choose a customer.');
    if (chosen.length === 0) return setProblem('Add at least one product line.');
    if (new Set(chosen.map((l) => l.productId)).size !== chosen.length) {
      return setProblem('Each product may appear on only one line - raise the quantity instead.');
    }
    try {
      const sale = await createSale.mutateAsync({
        customerId,
        items: chosen.map((l) => ({ productId: Number(l.productId), quantity: l.quantity })),
      });
      onCreated(sale);
    } catch (error) {
      setProblem(error instanceof Error ? error.message : 'The sale could not be saved.');
    }
  }

  const activeProducts = products.filter((p) => p.active);

  return (
    <form className="sale-form" onSubmit={handleSubmit} aria-label="New sale">
      {problem && <Alert type="error">{problem}</Alert>}
      <label className="field">
        Customer
        <select value={customerId} onChange={(e) => setCustomerId(e.target.value ? Number(e.target.value) : '')}>
          <option value="">Choose a customer...</option>
          {customers.filter((c) => c.status === 'active').map((c) => (
            <option key={c.id} value={c.id}>{c.name} ({c.company})</option>
          ))}
        </select>
      </label>

      <table className="sale-lines">
        <thead>
          <tr><th scope="col">Product</th><th scope="col">Qty</th><th scope="col">Line total</th><th scope="col"><span className="sr-only">Actions</span></th></tr>
        </thead>
        <tbody>
          {lines.map((line, index) => {
            const product = line.productId === '' ? undefined : productById.get(line.productId);
            return (
              <tr key={line.key}>
                <td>
                  <select aria-label={`Product for line ${index + 1}`} value={line.productId}
                    onChange={(e) => updateLine(line.key, { productId: e.target.value ? Number(e.target.value) : '' })}>
                    <option value="">Choose a product...</option>
                    {activeProducts.map((p) => (
                      <option key={p.id} value={p.id}>{p.name} - {formatCurrency(p.price)}</option>
                    ))}
                  </select>
                </td>
                <td>
                  <input type="number" min={1} step={1} aria-label={`Quantity for line ${index + 1}`} value={line.quantity}
                    onChange={(e) => updateLine(line.key, { quantity: Math.max(1, Math.floor(Number(e.target.value) || 1)) })} />
                </td>
                <td>{product ? formatCurrency(product.price * line.quantity) : '-'}</td>
                <td>
                  <Button onClick={() => setLines((current) => current.filter((l) => l.key !== line.key))}
                    disabled={lines.length === 1} aria-label={`Remove line ${index + 1}`}>Remove</Button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <div className="sale-form__footer">
        <Button onClick={() => setLines((current) => [...current, newLine()])}>Add line</Button>
        <p className="sale-form__total">Total: <strong>{formatCurrency(total)}</strong></p>
      </div>
      <p className="sale-form__note">Prices are confirmed by the server when the sale is saved.</p>
      <Button type="submit" variant="primary" disabled={createSale.isPending}>
        {createSale.isPending ? 'Saving sale...' : 'Save sale'}
      </Button>
    </form>
  );
}

export default SaleForm;
