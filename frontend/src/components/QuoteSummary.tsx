import type { CountertopConfig } from './ConfigurationPanel';

import {
  calculateGeometry,
  validateDimensions,
} from '../utils/geometry';

type Props = {
  config: CountertopConfig;
};

export function QuoteSummary({ config }: Props) {
  const geometry = calculateGeometry(config);
  const error = validateDimensions(config);

  return (
    <aside className="editor-panel quote-panel">
      <h2>Quote summary</h2>

      <p className="panel-description">
        Live countertop measurements
      </p>

      {error && (
        <p className="errors">
          {error}
        </p>
      )}

      <div className="quote-details">
        <div className="quote-row">
          <span>Shape</span>
          <strong>{config.shape}</strong>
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
            <span>Depth</span>
            <strong>{config.depth} in</strong>
          </div>
        )}

        <div className="quote-row">
          <span>Material</span>
          <strong>{config.material}</strong>
        </div>

        <div className="quote-row">
          <span>Edge profile</span>
          <strong>{config.edge}</strong>
        </div>

        <div className="quote-row">
          <span>Corner type</span>
          <strong>{config.corner}</strong>
        </div>

        <div className="quote-row">
          <span>Sink type</span>
          <strong>{config.sink}</strong>
        </div>
      </div>

      <div className="measurement-summary">
        <h3>Measurements</h3>

        <div className="quote-row">
          <span>Surface area</span>

          <strong>
            {geometry
              ? `${geometry.areaSqFt.toFixed(2)} sq ft`
              : '—'}
          </strong>
        </div>

        <div className="quote-row">
          <span>Total perimeter</span>

          <strong>
            {geometry
              ? `${geometry.perimeterFt.toFixed(2)} ft`
              : '—'}
          </strong>
        </div>

        <div className="quote-row">
          <span>Boundary edges</span>

          <strong>
            {geometry
              ? geometry.points.length
              : '—'}
          </strong>
        </div>
      </div>

      <div className="quote-details">
        <div className="quote-row">
          <span>Material cost</span>
          <strong>—</strong>
        </div>

        <div className="quote-row">
          <span>Edge cost</span>
          <strong>—</strong>
        </div>

        <div className="quote-row">
          <span>Corner cost</span>
          <strong>—</strong>
        </div>

        <div className="quote-row">
          <span>Sink cutout cost</span>
          <strong>—</strong>
        </div>
      </div>

      <div className="quote-total">
        <span>Estimated total</span>
        <h3>—</h3>

        <small>
          Pricing engine will be added next.
        </small>
      </div>

      <button
        className="editor-primary-button"
        disabled
      >
        Save quote
      </button>

      <p className="quote-note">
        Measurements are preliminary and must be
        verified before fabrication.
      </p>
    </aside>
  );
}