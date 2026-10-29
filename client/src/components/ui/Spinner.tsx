// A loading indicator with a text label screen readers can announce.
function Spinner({ label = 'Loading...' }: { label?: string }) {
  return (
    <p className="loading" role="status">
      <span className="spinner" aria-hidden="true" /> {label}
    </p>
  );
}

export default Spinner;
