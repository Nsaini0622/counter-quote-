import type { CountertopConfig } from './ConfigurationPanel';

type Props = {
  config: CountertopConfig;
};

export function QuoteSummary({ config }: Props) {
  return (
    <aside className="editor-panel quote-panel">
      <h2>Quote summary</h2>

      <p className="panel-description">
        Estimated project cost
      </p>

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
          <span>Width</span>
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

        <div className="quote-row">
          <span>Surface area</span>
          <strong>—</strong>
        </div>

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
          Pricing will be calculated here.
        </small>
      </div>

      <button
        className="editor-primary-button"
        disabled
      >
        Save quote
      </button>

      <p className="quote-note">
        Final pricing is subject to material availability,
        fabrication and installation requirements.
      </p>
    </aside>
  );
}