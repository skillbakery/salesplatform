import type { ReactNode } from 'react';

export interface Column<T> {
  key: string;
  header: string;
  render?: (row: T) => ReactNode;
  sortable?: boolean;
}

interface DataTableProps<T> {
  columns: Column<T>[];
  rows: T[];
  getRowId: (row: T) => number | string;
  sortBy?: string;
  sortDir?: 'asc' | 'desc';
  onSort?: (columnKey: string) => void;
  selectedId?: number | string | null;
  onRowSelect?: (row: T) => void;
  emptyText?: string;
}

// A generic table: the caller describes the columns; the table knows nothing about customers.
function DataTable<T>({
  columns,
  rows,
  getRowId,
  sortBy,
  sortDir,
  onSort,
  selectedId,
  onRowSelect,
  emptyText = 'No records to show.',
}: DataTableProps<T>) {
  if (rows.length === 0) {
    return <p className="empty-state">{emptyText}</p>;
  }

  return (
    <table className="data-table">
      <thead>
        <tr>
          {columns.map((col) => {
            const active = sortBy === col.key;
            return (
              <th key={col.key} scope="col" aria-sort={active ? (sortDir === 'asc' ? 'ascending' : 'descending') : undefined}>
                {col.sortable && onSort ? (
                  <button type="button" className="data-table__sort" onClick={() => onSort(col.key)}>
                    {col.header} {active ? (sortDir === 'asc' ? '(asc)' : '(desc)') : ''}
                  </button>
                ) : (
                  col.header
                )}
              </th>
            );
          })}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => {
          const id = getRowId(row);
          return (
            <tr
              key={id}
              className={selectedId === id ? 'data-table__row--selected' : undefined}
              onClick={onRowSelect ? () => onRowSelect(row) : undefined}
            >
              {columns.map((col) => (
                <td key={col.key}>{col.render ? col.render(row) : String((row as unknown as Record<string, unknown>)[col.key] ?? '')}</td>
              ))}
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

export default DataTable;
