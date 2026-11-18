// Builds the text alternative for a chart: a sentence that states every figure,
// so a screen-reader user receives the same information as a sighted user.
export function describeSeries<T>(
  title: string,
  data: T[],
  label: (row: T) => string,
  value: (row: T) => string,
): string {
  if (data.length === 0) return `${title}: no data for this range.`;
  return `${title}: ${data.map((row) => `${label(row)}, ${value(row)}`).join('; ')}.`;
}
