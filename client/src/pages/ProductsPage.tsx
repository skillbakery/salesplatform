import { useState, type FormEvent } from 'react';
import RequestState from '../components/common/RequestState.tsx';
import { Alert, Button, DataTable, FormField, Modal, type Column } from '../components/ui/index.ts';
import { useProducts, useProductMutations } from '../hooks/useProducts.ts';
import { ApiError } from '../services/apiClient.ts';
import { formatCurrency } from '../utils/format.ts';
import type { Product } from '../types/models.ts';

function ProductsPage() {
  const { data: products = [], isPending, error, refetch } = useProducts();
  const mutations = useProductMutations();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);
  const [form, setForm] = useState({ sku: '', name: '', price: '', stock: '0', active: true });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [problem, setProblem] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const busy = mutations.create.isPending || mutations.update.isPending;

  function begin(product: Product | null) {
    setEditing(product);
    setForm(product ? { sku: product.sku, name: product.name, price: String(product.price), stock: String(product.stock), active: product.active }
      : { sku: '', name: '', price: '', stock: '0', active: true });
    setErrors({}); setProblem(null); setOpen(true);
  }

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next: Record<string, string> = {};
    if (!form.sku.trim()) next.sku = 'SKU is required.';
    if (!form.name.trim()) next.name = 'Name is required.';
    if (!form.price.trim() || !Number.isFinite(Number(form.price)) || Number(form.price) < 0) next.price = 'Enter a price of zero or more.';
    if (!form.stock.trim() || !Number.isInteger(Number(form.stock)) || Number(form.stock) < 0) next.stock = 'Enter a whole stock count of zero or more.';
    setErrors(next); setProblem(null);
    if (Object.keys(next).length) return;
    const product = { sku: form.sku.trim(), name: form.name.trim(), price: Number(form.price), stock: Number(form.stock), active: form.active };
    try {
      if (editing) await mutations.update.mutateAsync({ id: editing.id, product });
      else await mutations.create.mutateAsync(product);
      setOpen(false); setNotice(editing ? 'Product updated.' : 'Product created.');
    } catch (err) {
      setProblem(err instanceof Error ? err.message : 'Unable to save product.');
      if (err instanceof ApiError) setErrors(err.fieldErrors ?? {});
    }
  }

  async function remove(product: Product) {
    if (!window.confirm(`Remove ${product.name}? Products used in sales cannot be deleted.`)) return;
    try { await mutations.remove.mutateAsync(product.id); setNotice('Product removed.'); setProblem(null); }
    catch (err) { setProblem(err instanceof Error ? err.message : 'Unable to remove product.'); }
  }

  const columns: Column<Product>[] = [
    { key: 'sku', header: 'SKU' }, { key: 'name', header: 'Product' },
    { key: 'price', header: 'Price', render: (p) => formatCurrency(p.price) },
    { key: 'stock', header: 'In stock' }, { key: 'active', header: 'Status', render: (p) => p.active ? 'Active' : 'Inactive' },
    { key: 'actions', header: 'Actions', render: (p) => <span className="row-actions">
      <Button onClick={() => begin(p)}>Edit</Button>
      <Button variant="danger" disabled={mutations.remove.isPending} onClick={() => remove(p)}>Remove</Button>
    </span> },
  ];

  return <>
    <div className="page-header"><h1>Products</h1><Button variant="primary" onClick={() => begin(null)}>New product</Button></div>
    {notice && <Alert type="success">{notice}</Alert>}
    {problem && !open && <Alert type="error">{problem}</Alert>}
    <RequestState isLoading={isPending} error={error} onRetry={() => refetch()} loadingText="Loading products...">
      <DataTable columns={columns} rows={products} getRowId={(p) => p.id} />
    </RequestState>
    <Modal title={editing ? 'Edit product' : 'New product'} open={open} onClose={() => setOpen(false)}>
      <form onSubmit={save} aria-label="Product form">
        {problem && <Alert type="error">{problem}</Alert>}
        <FormField label="SKU" name="sku" value={form.sku} error={errors.sku} onChange={(e) => setForm({ ...form, sku: e.target.value })} />
        <FormField label="Product name" name="productName" value={form.name} error={errors.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <label className="field">Price<input name="price" type="number" min="0" step="0.01" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} aria-invalid={Boolean(errors.price)} />
          {errors.price && <span className="field__error">{errors.price}</span>}</label>
        <FormField label="Stock" name="stock" type="number" value={form.stock} error={errors.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} />
        <label className="field">Active<input type="checkbox" checked={form.active} onChange={(e) => setForm({ ...form, active: e.target.checked })} /></label>
        <Button type="submit" variant="primary" disabled={busy}>{busy ? 'Saving...' : 'Save product'}</Button>
        <Button onClick={() => setOpen(false)}>Cancel</Button>
      </form>
    </Modal>
  </>;
}

export default ProductsPage;
