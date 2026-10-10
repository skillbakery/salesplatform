// SummaryCard receives everything it shows through props.
// It never decides on its own whether it is selected - the parent does.
function SummaryCard({ label, value, selected, onSelect }) {
  // console.log("render SummaryCard", label);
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
