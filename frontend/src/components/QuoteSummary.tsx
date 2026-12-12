import type { CountertopConfig } from './ConfigurationPanel';

import {
  calculateGeometry,
  validateDimensions,
} from '../utils/geometry';

import {
  getFinishedEdgeLength,
  getCornerCount,
  getCornerRadius,
  getCornerAreaRemoved,
  getSinkArea,
  getNetSurfaceArea,
  validateSink,
} from '../utils/customization';

type Props = {
  config: CountertopConfig;
};

export function QuoteSummary({ config }: Props) {
  const geometry = calculateGeometry(config);

  const error =
    validateDimensions(config) ||
    validateSink(config);

  const finishedLength =
    getFinishedEdgeLength(config);

  const cornerCount = getCornerCount(config);

  const sinkArea = getSinkArea(config);

  const cornerArea =
    getCornerAreaRemoved(config);

  const netArea = getNetSurfaceArea(config);

  return (
    <aside className="editor-panel quote-panel">
      <h2>Quote summary</h2>

      <p className="panel-description">
        Live countertop specifications
      </p>

      {error && (
        <p className="errors">{error}</p>
      )}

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

      <div className="measurement-summary">
        <h3>Measurements</h3>

        <div className="quote-row">
          <span>Gross material area</span>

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
          <span>Sink cutout</span>

          <strong>
            {error
              ? '—'
              : `${sinkArea.toFixed(2)} sq ft`}
          </strong>
        </div>

        <div className="quote-row">
          <span>Corner area removed</span>

          <strong>
            {geometry
              ? `${cornerArea.toFixed(2)} sq ft`
              : '—'}
          </strong>
        </div>

        <div className="quote-row">
          <span>Net surface area</span>

          <strong>
            {error
              ? '—'
              : `${netArea.toFixed(2)} sq ft`}
          </strong>
        </div>
      </div>

      <div className="measurement-summary">
        <h3>Customization</h3>

        <div className="quote-row">
          <span>Edge profile</span>
          <strong>{config.edge}</strong>
        </div>

        <div className="quote-row">
          <span>Selected edges</span>

          <strong>
            {geometry
              ? config.finishedEdges.length
              : '—'}
          </strong>
        </div>

        <div className="quote-row">
          <span>Finished length</span>

          <strong>
            {geometry
              ? `${finishedLength.toFixed(2)} ft`
              : '—'}
          </strong>
        </div>

        <div className="quote-row">
          <span>Corner type</span>
          <strong>{config.corner}</strong>
        </div>

        <div className="quote-row">
          <span>Modified corners</span>
          <strong>
            {geometry && config.cornerRadius > 0
              ? cornerCount
              : 0}
          </strong>
        </div>

        {config.corner !== 'Square' && geometry && (
          <div className="quote-row">
            <span>Applied corner size</span>

            <strong>
              {getCornerRadius(
                config,
                geometry.points
              ).toFixed(2)} in
            </strong>
          </div>
        )}

        <div className="quote-row">
          <span>Sink type</span>
          <strong>{config.sink}</strong>
        </div>

        {config.sink !== 'No sink' && (
          <div className="quote-row">
            <span>Sink dimensions</span>

            <strong>
              {config.sinkWidth} ×{' '}
              {config.sinkHeight} in
            </strong>
          </div>
        )}
      </div>

      <div className="quote-details">
        <div className="quote-row">
          <span>Material cost</span>
          <strong>—</strong>
        </div>

        <div className="quote-row">
          <span>Edge finishing cost</span>
          <strong>—</strong>
        </div>

        <div className="quote-row">
          <span>Corner treatment cost</span>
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
          Pricing engine coming next.
        </small>
      </div>

      <button
        className="editor-primary-button"
        disabled
      >
        Save quote
      </button>

      <p className="quote-note">
        Finished edge lengths are based on original
        straight edges. Measurements must be verified
        before fabrication.
      </p>
    </aside>
  );
}