// Supplied with Lab 18. A line chart for a value over time, with a text
// alternative (sr-only sentence) and a visible "Show figures" table.
import { useId } from 'react';
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { describeSeries } from './chartText.ts';

interface TrendLineChartProps<T> {
  title: string;
  data: T[];
  xKey: keyof T & string;
  yKey: keyof T & string;
  formatX: (value: unknown) => string;
  formatY: (value: number) => string;
  color?: string;
}

function TrendLineChart<T>({ title, data, xKey, yKey, formatX, formatY, color = '#62151a' }: TrendLineChartProps<T>) {
  const titleId = useId();
  const descId = useId();
  const description = describeSeries(title, data, (r) => formatX(r[xKey]), (r) => formatY(Number(r[yKey])));

  return (
    <figure className="chart-card" role="group" aria-labelledby={titleId} aria-describedby={descId}>
      <figcaption id={titleId} className="chart-card__title">{title}</figcaption>
      <div className="chart-card__plot" aria-hidden="true">
        <ResponsiveContainer width="100%" height={260}>
          <LineChart data={data} margin={{ top: 8, right: 16, bottom: 8, left: 8 }}>
            <CartesianGrid stroke="#e5d6bc" strokeDasharray="3 3" />
            <XAxis dataKey={(row: T) => String(row[xKey])} tickFormatter={(v) => formatX(v)} />
            <YAxis tickFormatter={(v: number) => formatY(v)} width={80} />
            <Tooltip formatter={(v) => formatY(Number(v))} labelFormatter={(v) => formatX(v)} />
            <Line type="monotone" dataKey={(row: T) => Number(row[yKey])} stroke={color} strokeWidth={3} dot={{ r: 3 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <p id={descId} className="sr-only">{description}</p>
      <details className="chart-card__data">
        <summary>Show figures</summary>
        <table>
          <tbody>
            {data.map((row, i) => (
              <tr key={i}><th scope="row">{formatX(row[xKey])}</th><td>{formatY(Number(row[yKey]))}</td></tr>
            ))}
          </tbody>
        </table>
      </details>
    </figure>
  );
}

export default TrendLineChart;
