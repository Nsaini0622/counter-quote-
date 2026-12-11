export type CountertopConfig = {
  shape: 'Rectangle' | 'L Shape' | 'U Shape';
  length: number;
  width: number;
  depth: number;
  material: string;
  edge: string;
  corner: string;
  sink: string;
};

type Props = {
  config: CountertopConfig;
  onChange: (config: CountertopConfig) => void;
};

export function ConfigurationPanel({
  config,
  onChange,
}: Props) {
  function update<K extends keyof CountertopConfig>(
    key: K,
    value: CountertopConfig[K]
  ) {
    onChange({ ...config, [key]: value });
  }

  return (
    <aside className="editor-panel configuration-panel">
      <h2>Configuration</h2>
      <p className="panel-description">
        Customize your countertop
      </p>

      <div className="field-group">
        <label>Countertop shape</label>

        <div className="shape-options">
          {(['Rectangle', 'L Shape', 'U Shape'] as const)
            .map((shape) => (
              <button
                type="button"
                key={shape}
                className={
                  config.shape === shape
                    ? 'shape-button active'
                    : 'shape-button'
                }
                onClick={() => update('shape', shape)}
              >
                <svg viewBox="0 0 60 48">
                  {shape === 'Rectangle' && (
                    <rect x="5" y="12" width="50" height="24" />
                  )}

                  {shape === 'L Shape' && (
                    <path d="M5 5 H55 V19 H20 V43 H5 Z" />
                  )}

                  {shape === 'U Shape' && (
                    <path d="M5 5 H55 V43 H40 V19 H20 V43 H5 Z" />
                  )}
                </svg>

                <span>{shape}</span>
              </button>
            ))}
        </div>
      </div>

      <div className="field-group">
        <label htmlFor="counter-length">Length (inches)</label>
        <input
          id="counter-length"
          type="number"
          min="1"
          value={config.length}
          onChange={(e) =>
            update('length', Number(e.target.value))
          }
        />
      </div>

      <div className="field-group">
        <label htmlFor="counter-width">
          {config.shape === 'Rectangle'
           ? 'Depth (inches)'
           : 'Overall width (inches)'}
        </label>
        <input
          id="counter-width"
          type="number"
          min="1"
          value={config.width}
          onChange={(e) =>
            update('width', Number(e.target.value))
          }
        />
      </div>

      {config.shape !== 'Rectangle' && (
        <div className="field-group">
          <label htmlFor="counter-depth">Depth (inches)</label>
          <input
            id="counter-depth"
            type="number"
            min="1"
            value={config.depth}
            onChange={(e) =>
              update('depth', Number(e.target.value))
            }
          />
        </div>
      )}

      <div className="field-group">
        <label htmlFor="counter-material">Material</label>
        <select
          id="counter-material"
          value={config.material}
          onChange={(e) => update('material', e.target.value)}
        >
          <option>Granite</option>
          <option>Quartz</option>
          <option>Marble</option>
        </select>
      </div>

      <div className="field-group">
        <label htmlFor="counter-edge">Edge profile</label>
        <select
          id="counter-edge"
          value={config.edge}
          onChange={(e) => update('edge', e.target.value)}
        >
          <option>Eased</option>
          <option>Beveled</option>
          <option>Bullnose</option>
          <option>Ogee</option>
        </select>
      </div>

      <div className="field-group">
        <label htmlFor="counter-corner">Corner type</label>
        <select
          id="counter-corner"
          value={config.corner}
          onChange={(e) => update('corner', e.target.value)}
        >
          <option>Square</option>
          <option>Rounded</option>
          <option>Clipped</option>
        </select>
      </div>

      <div className="field-group">
        <label htmlFor="counter-sink">Sink type</label>
        <select
          id="counter-sink"
          value={config.sink}
          onChange={(e) => update('sink', e.target.value)}
        >
          <option>No sink</option>
          <option>Undermount</option>
          <option>Drop-in</option>
          <option>Farmhouse</option>
        </select>
      </div>
    </aside>
  );
}