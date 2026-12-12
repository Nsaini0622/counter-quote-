import type { CountertopConfig } from './ConfigurationPanel';

import {
  calculateGeometry,
} from '../utils/geometry';

import {
  getCornerRadius,
  getCornerAreaRemoved,
  getSinkArea,
} from '../utils/customization';

import {
  calculateQuote,
  validateQuote,
  formatCurrency,
} from '../utils/pricing';

type Props = {
  config: CountertopConfig;
};

export function QuoteSummary({ config }: Props) {
  const geometry = calculateGeometry(config);

  const quote = calculateQuote(config);

  const error = validateQuote(config);

  return (
    <aside className="editor-panel quote-panel">

      <div className="panel-header">
        <div>
          <h2>Quote summary</h2>

          <p className="panel-description">
            Real-time pricing estimate
          </p>
        </div>

        <span className="editor-tag">
          USD
        </span>
      </div>

      {error && (
        <div
          className="customization-error"
          role="alert"
        >
          <strong>Quote unavailable</strong>
          <p>{error}</p>
        </div>
      )}

      {/* COUNTERTOP SPECIFICATIONS */}

      <div className="quote-details">

        <div className="quote-row">
          <span>Shape</span>
          <strong>{config.shape}</strong>
        </div>

        <div className="quote-row">
          <span>Material</span>
          <strong>{config.material}</strong>
        </div>

        <div className="quote-row">
          <span>Length</span>
          <strong>{config.length} in</strong>
        </div>

        <div className="quote-row">
          <span>
            {config.shape === 'Rectangle'
              ? 'Depth'
              : 'Overall width'}
          </span>

          <strong>{config.width} in</strong>
        </div>

        {config.shape !== 'Rectangle' && (
          <div className="quote-row">
            <span>Leg depth</span>
            <strong>{config.depth} in</strong>
          </div>
        )}

      </div>

      {/* MEASUREMENTS */}

      <div className="measurement-summary">

        <h3>Measurements</h3>

        <div className="quote-row">
          <span>Gross area</span>

          <strong>
            {geometry
              ? `${geometry.areaSqFt.toFixed(2)} sq ft`
              : '—'}
          </strong>
        </div>

        <div className="quote-row">
          <span>Original perimeter</span>

          <strong>
            {geometry
              ? `${geometry.perimeterFt.toFixed(2)} ft`
              : '—'}
          </strong>
        </div>

        <div className="quote-row">
          <span>Finished edges</span>

          <strong>
            {quote
              ? `${quote.finishedEdgeLength.toFixed(2)} ft`
              : '—'}
          </strong>
        </div>

        <div className="quote-row">
          <span>Sink cutout</span>

          <strong>
            {quote
              ? `${getSinkArea(config).toFixed(2)} sq ft`
              : '—'}
          </strong>
        </div>

        <div className="quote-row">
          <span>Corner area removed</span>

          <strong>
            {geometry
              ? `${getCornerAreaRemoved(config).toFixed(2)} sq ft`
              : '—'}
          </strong>
        </div>

        <div className="quote-row">
          <span>Net surface</span>

          <strong>
            {quote
              ? `${quote.netArea.toFixed(2)} sq ft`
              : '—'}
          </strong>
        </div>

      </div>

      {/* CUSTOMIZATION */}

      <div className="measurement-summary">

        <h3>Customization</h3>

        <div className="quote-row">
          <span>Edge profile</span>
          <strong>{config.edge}</strong>
        </div>

        <div className="quote-row">
          <span>Corner treatment</span>
          <strong>{config.corner}</strong>
        </div>

        {config.corner !== 'Square' && geometry && (
          <div className="quote-row">
            <span>Corner size</span>

            <strong>
              {getCornerRadius(
                config,
                geometry.points
              ).toFixed(2)} in
            </strong>
          </div>
        )}

        <div className="quote-row">
          <span>Modified corners</span>

          <strong>
            {quote
              ? quote.modifiedCorners
              : '—'}
          </strong>
        </div>

        <div className="quote-row">
          <span>Sink type</span>
          <strong>{config.sink}</strong>
        </div>

        {config.sink !== 'No sink' && (
          <div className="quote-row">
            <span>Sink size</span>

            <strong>
              {config.sinkWidth} ×{' '}
              {config.sinkHeight} in
            </strong>
          </div>
        )}

      </div>

      {/* PRICE BREAKDOWN */}

      <section className="pricing-breakdown">

        <h3>Price breakdown</h3>

        {quote ? (
          <div className="pricing-items">

            {quote.lineItems.map((item) => (
              <div
                className="pricing-item"
                key={item.id}
              >
                <div className="pricing-item-info">

                  <strong>{item.label}</strong>

                  <small>
                    {item.quantity.toFixed(
                      item.unit === 'corner' ||
                      item.unit === 'cutout'
                        ? 0
                        : 2
                    )}{' '}
                    {item.unit}
                    {' × '}
                    {formatCurrency(item.rate)}
                  </small>

                </div>

                <strong className="pricing-amount">
                  {formatCurrency(item.amount)}
                </strong>

              </div>
            ))}

          </div>
        ) : (
          <p className="pricing-empty">
            Enter valid dimensions to calculate
            your estimate.
          </p>
        )}

      </section>

      {/* ESTIMATED TOTAL */}

      <div className="quote-total">

        <span>Estimated total</span>

        <h3 aria-live="polite">
          {quote
            ? formatCurrency(quote.total)
            : '—'}
        </h3>

        <small>
          USD · Excluding applicable taxes
        </small>

      </div>

      <button
        type="button"
        className="editor-primary-button"
        disabled
      >
        Save quote
      </button>

      <div className="pricing-disclaimer">

        <strong>Estimate only</strong>

        <p>
          Based on illustrative material and
          fabrication rates. Final pricing is
          subject to site measurements, slab
          selection and shop policies.
        </p>

        <p>
          Material is priced using gross area.
          Edge charges use nominal straight-edge
          lengths.
        </p>

      </div>

    </aside>
  );
}