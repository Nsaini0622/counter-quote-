import type { Job } from '../api';

import type {
  CountertopConfig,
} from './ConfigurationPanel';

import {
  calculateQuote,
  formatCurrency,
} from '../utils/pricing';

import {
  calculateGeometry,
} from '../utils/geometry';

import {
  buildCountertopPath,
  validateSink,
} from '../utils/customization';

type Props = {
  job: Job;
  config: CountertopConfig;
  isDirty: boolean;
};

export function PrintQuote({
  job,
  config,
  isDirty,
}: Props) {
  const quote = calculateQuote(config);
  const geometry = calculateGeometry(config);

  if (!quote || !geometry) {
    return null;
  }

  const showSink =
    config.sink !== 'No sink' &&
    !validateSink(config);

  return (
    <section className="print-quotation">

      <header className="print-header">

        <div>
          <h1>Countertop Quote</h1>
          <p>Material & Fabrication Estimate</p>
        </div>

        <div>
          <strong>Quote #{job.id}</strong>

          <p>
            {new Date().toLocaleDateString()}
          </p>

          <p>
            {isDirty
              ? 'Draft — Unsaved changes'
              : 'Saved estimate'}
          </p>
        </div>

      </header>

      <section className="print-customer">
        <h2>Customer details</h2>
        <p>
          <strong>Customer:</strong>{' '}
          {job.customerName}
        </p>
      </section>

      <section className="print-design">

        <div>

          <h2>Countertop configuration</h2>

          <p>Shape: {config.shape}</p>
          <p>Material: {config.material}</p>
          <p>Length: {config.length} in</p>

          <p>
            {config.shape === 'Rectangle'
              ? 'Depth'
              : 'Overall width'}:
            {' '}{config.width} in
          </p>

          {config.shape !== 'Rectangle' && (
            <p>Leg depth: {config.depth} in</p>
          )}

          <p>Edge profile: {config.edge}</p>
          <p>Corner type: {config.corner}</p>
          <p>Sink: {config.sink}</p>

        </div>

        <svg
          viewBox={
            `-10 -10 ${config.length + 20} ${config.width + 20}`
          }
          className="print-drawing"
          aria-label="Countertop design"
        >
          <path
            d={buildCountertopPath(
              config,
              geometry.points
            )}
            fill="#e2e8e4"
            stroke="#334155"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
          />

          {showSink && (
            <rect
              x={config.sinkX}
              y={config.sinkY}
              width={config.sinkWidth}
              height={config.sinkHeight}
              fill="#ffffff"
              stroke="#475569"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
          )}

        </svg>

      </section>

      <section className="print-measurements">

        <h2>Measurements</h2>

        <p>
          Gross area:
          {' '}{quote.grossArea.toFixed(2)} sq ft
        </p>

        <p>
          Net surface:
          {' '}{quote.netArea.toFixed(2)} sq ft
        </p>

        <p>
          Finished edges:
          {' '}{quote.finishedEdgeLength.toFixed(2)} ft
        </p>

      </section>

      <h2>Itemized quotation</h2>

      <table className="print-price-table">

        <thead>
          <tr>
            <th>Description</th>
            <th>Quantity</th>
            <th>Rate</th>
            <th>Amount</th>
          </tr>
        </thead>

        <tbody>
          {quote.lineItems.map((item) => (
            <tr key={item.id}>

              <td>{item.label}</td>

              <td>
                {item.quantity.toFixed(
                  item.unit === 'corner' ||
                  item.unit === 'cutout'
                    ? 0
                    : 2
                )}{' '}
                {item.unit}
              </td>

              <td>
                {formatCurrency(item.rate)}
              </td>

              <td>
                {formatCurrency(item.amount)}
              </td>

            </tr>
          ))}
        </tbody>

      </table>

      <div className="print-total">

        <span>Estimated total (USD)</span>

        <strong>
          {formatCurrency(quote.total)}
        </strong>

      </div>

      <footer className="print-footer">

        <h3>Estimate terms</h3>

        <p>
          This quotation is an illustrative estimate.
          Final pricing is subject to site measurements,
          slab selection, fabrication requirements and
          shop policies.
        </p>

        <p>
          Applicable taxes, transportation and
          additional site work are not included.
        </p>

        <p>
          Material charges are based on gross area.
          Edge charges use nominal straight-edge lengths.
        </p>

        <p>Thank you for your interest.</p>

      </footer>

    </section>
  );
}