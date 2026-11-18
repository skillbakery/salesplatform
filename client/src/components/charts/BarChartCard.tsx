// Supplied with Lab 18. A horizontal bar chart for ranked categories, with the
// same text alternative and "Show figures" table as TrendLineChart.
// Lab 18 step: the supplied default colour was the brand amber (#e8a63a), which
// measures about 2.1:1 against white - below the 3:1 minimum for graphical
// objects. It was replaced with a darker amber that measures about 5.4:1.
import { useId } from 'react';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { describeSeries } from './chartText.ts';

interface BarChartCardProps<T> {
  title: string;
  data: T[];
  labelKey: keyof T & string;
  valueKey: keyof T & string;
  formatValue: (value: number) => string;
  color?: string;
}

function BarChartCard<T>({ title, data, labelKey, valueKey, formatValue, color = '#9c5a00' }: BarChartCardProps<T>) {
  const titleId = useId();
  const descId = useId();
  const description = describeSeries(title, data, (r) => String(r[labelKey]), (r) => formatValue(Number(r[valueKey])));

  return (
    <figure className="chart-card" role="group" aria-labelledby={titleId} aria-describedby={descId}>
      <figcaption id={titleId} className="chart-card__title">{title}</figcaption>
      <div className="chart-card__plot" aria-hidden="true">
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={data} layout="vertical" margin={{ top: 8, right: 16, bottom: 8, left: 8 }}>
            <CartesianGrid stroke="#e5d6bc" strokeDasharray="3 3" />
            <XAxis type="number" tickFormatter={(v: number) => formatValue(v)} />
            <YAxis type="category" dataKey={(row: T) => String(row[labelKey])} width={150} />
            <Tooltip formatter={(v) => formatValue(Number(v))} />
            <Bar dataKey={(row: T) => Number(row[valueKey])} fill={color} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <p id={descId} className="sr-only">{description}</p>
      <details className="chart-card__data">
        <summary>Show figures</summary>
        <table>
          <tbody>
            {data.map((row, i) => (
              <tr key={i}><th scope="row">{String(row[labelKey])}</th><td>{formatValue(Number(row[valueKey]))}</td></tr>
            ))}
          </tbody>
        </table>
      </details>
    </figure>
  );
}

export default BarChartCard;
