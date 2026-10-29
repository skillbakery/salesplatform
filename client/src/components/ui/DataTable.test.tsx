import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import DataTable, { type Column } from './DataTable.tsx';

interface Row {
  id: number;
  name: string;
}

const columns: Column<Row>[] = [{ key: 'name', header: 'Name' }];

describe('DataTable', () => {
  it('renders one body row per record', () => {
    const rows: Row[] = [
      { id: 1, name: 'Alpha' },
      { id: 2, name: 'Beta' },
      { id: 3, name: 'Gamma' },
    ];
    render(<DataTable columns={columns} rows={rows} getRowId={(r) => r.id} />);
    const body = screen.getAllByRole('rowgroup')[1];
    expect(within(body).getAllByRole('row')).toHaveLength(3);
  });

  it('shows the empty text when there are no records', () => {
    render(<DataTable columns={columns} rows={[]} getRowId={(r) => r.id} emptyText="Nothing here" />);
    expect(screen.getByText('Nothing here')).toBeInTheDocument();
  });
});
