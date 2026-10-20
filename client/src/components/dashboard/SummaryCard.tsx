interface SummaryCardProps {
  label: string;
  value: string | number;
  selected: boolean;
  onSelect: () => void;
}

// The props interface is the component's contract: a missing or misspelled
// prop is now a compile error instead of a blank card at runtime.
function SummaryCard({ label, value, selected, onSelect }: SummaryCardProps) {
  return (
    <button
      type="button"
      className={selected ? 'summary-card summary-card--selected' : 'summary-card'}
      onClick={onSelect}
    >
      <span className="summary-card__label">{label}</span>
      <span className="summary-card__value">{value}</span>
    </button>
  );
}

export default SummaryCard;
