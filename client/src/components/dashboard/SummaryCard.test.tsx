import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import SummaryCard from './SummaryCard.tsx';

describe('SummaryCard', () => {
  it('renders its label and figure', () => {
    render(<SummaryCard label="Orders" value={71} selected={false} onSelect={() => {}} />);
    expect(screen.getByText('Orders')).toBeInTheDocument();
    expect(screen.getByText('71')).toBeInTheDocument();
  });

  it('calls onSelect when clicked', async () => {
    const onSelect = vi.fn();
    render(<SummaryCard label="Orders" value={71} selected={false} onSelect={onSelect} />);
    await userEvent.click(screen.getByRole('button', { name: /orders/i }));
    expect(onSelect).toHaveBeenCalledTimes(1);
  });
});
