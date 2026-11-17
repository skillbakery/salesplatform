import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router';
import CustomerForm, { EMPTY_CUSTOMER } from '../components/customers/CustomerForm.tsx';
import RequestState from '../components/common/RequestState.tsx';
import { Alert, Button, DataTable, Modal, type Column } from '../components/ui/index.ts';
import { useCustomers } from '../hooks/useCustomers.ts';
import { useAuth } from '../context/AuthProvider.tsx';
import { useAppDispatch, useAppSelector } from '../store/hooks.ts';
import { selectFilters, selectSelectedRowId, selectTable } from '../store/selectors.ts';
import { selectRow, setPage, setSearch, setSort } from '../store/uiSlice.ts';
import type { Customer } from '../types/models.ts';

function CustomersPage() {
  const { customers, isLoading, error, refetch, removeCustomer } = useCustomers();
  const { isAdmin } = useAuth();
  const { search } = useAppSelector(selectFilters);
  const { sortBy, sortDir, page, pageSize } = useAppSelector(selectTable);
  const selectedId = useAppSelector(selectSelectedRowId);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [editing, setEditing] = useState<Customer | null>(null);
  const [creating, setCreating] = useState(false);
  const [removeError, setRemoveError] = useState<string | null>(null);

  async function handleRemove(id: number) {
    setRemoveError(null);
    try { await removeCustomer(id); }
    catch (error) { setRemoveError(error instanceof Error ? error.message : "Unable to remove customer."); }
  }

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    const matches = customers.filter((c) =>
      [c.name, c.company, c.email].some((f) => f.toLowerCase().includes(term)),
    );
    const key = sortBy as keyof Customer;
    return [...matches].sort((a, b) => {
      const result = String(a[key]).localeCompare(String(b[key]));
      return sortDir === 'asc' ? result : -result;
    });
  }, [customers, search, sortBy, sortDir]);
  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
  const rows = filtered.slice((page - 1) * pageSize, page * pageSize);

  const columns: Column<Customer>[] = [
    { key: 'name', header: 'Name', sortable: true },
    { key: 'company', header: 'Company', sortable: true },
    { key: 'email', header: 'Email', sortable: true },
    { key: 'status', header: 'Status', sortable: true },
    {
      key: 'actions',
      header: 'Actions',
      render: (c) => (
        <span className="row-actions">
          <Button onClick={() => navigate(`/customers/${c.id}`)}>View</Button>
          <Button onClick={() => setEditing(c)}>Edit</Button>
          {/* Hidden for sales users. The API would refuse them anyway (403). */}
          {isAdmin && <Button variant="danger" onClick={() => handleRemove(c.id)}>Remove</Button>}
        </span>
      ),
    },
  ];

  const closeForm = () => {
    setEditing(null);
    setCreating(false);
  };

  return (
    <>
      <div className="page-header">
        <h1>Customers</h1>
        <Button variant="primary" onClick={() => setCreating(true)}>New customer</Button>
      </div>
      {removeError && <Alert type="error">{removeError}</Alert>}
      <label className="field field--inline">
        Search
        <input type="search" value={search} onChange={(e) => dispatch(setSearch(e.target.value))} />
      </label>
      <RequestState isLoading={isLoading} error={error} onRetry={() => refetch()} loadingText="Loading customers...">
        <DataTable
          columns={columns}
          rows={rows}
          getRowId={(c) => c.id}
          sortBy={sortBy}
          sortDir={sortDir}
          onSort={(key) => dispatch(setSort(key))}
          selectedId={selectedId}
          onRowSelect={(c) => dispatch(selectRow(c.id))}
          emptyText="No customers match the search."
        />
        <div className="pager">
          <Button disabled={page <= 1} onClick={() => dispatch(setPage(page - 1))}>Previous</Button>
          <span>Page {page} of {pageCount}</span>
          <Button disabled={page >= pageCount} onClick={() => dispatch(setPage(page + 1))}>Next</Button>
        </div>
      </RequestState>
      <Modal title={editing ? 'Edit customer' : 'New customer'} open={creating || editing !== null} onClose={closeForm}>
        <CustomerForm key={editing ? editing.id : 'new'} initialValues={editing ?? EMPTY_CUSTOMER}
          onDone={closeForm} onCancel={closeForm} />
      </Modal>
    </>
  );
}

export default CustomersPage;
