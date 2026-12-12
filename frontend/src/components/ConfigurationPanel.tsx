import { CustomizationPanel } from './CustomizationPanel';

export type CountertopConfig = {
  shape: 'Rectangle' | 'L Shape' | 'U Shape';

  length: number;
  width: number;
  depth: number;

  material: string;

  edge: string;
  finishedEdges: number[];

  corner: string;
  cornerRadius: number;

  sink: string;
  sinkWidth: number;
  sinkHeight: number;
  sinkX: number;
  sinkY: number;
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
    onChange({
      ...config,
      [key]: value,
    });
  }

  function changeShape(
    shape: CountertopConfig['shape']
  ) {
    if (shape === config.shape) return;

    onChange({
      ...config,
      shape,

      length:
        shape === 'Rectangle'
          ? config.length
          : Math.max(
              config.length,
              config.depth * 2 + 1
            ),

      width:
        shape === 'Rectangle'
          ? config.depth
          : config.shape === 'Rectangle'
            ? Math.max(96, config.depth + 1)
            : config.width,

      finishedEdges: [],
    });
  }

  return (
    <aside className="editor-panel configuration-panel">

      <h2>Configuration</h2>

      <p className="panel-description">
        Customize your countertop
      </p>

      {/* SHAPE SELECTION */}

      <div className="field-group">

        <label>Countertop shape</label>

        <div className="shape-options">

          {(
            ['Rectangle', 'L Shape', 'U Shape'] as const
          ).map((shape) => (

            <button
              type="button"
              key={shape}
              aria-pressed={config.shape === shape}
              className={
                config.shape === shape
                  ? 'shape-button active'
                  : 'shape-button'
              }
              onClick={() => changeShape(shape)}
            >

              <svg viewBox="0 0 60 48">

                {shape === 'Rectangle' && (
                  <rect
                    x="5"
                    y="12"
                    width="50"
                    height="24"
                  />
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

      {/* LENGTH */}

      <div className="field-group">

        <label htmlFor="counter-length">
          Length (inches)
        </label>

        <input
          id="counter-length"
          type="number"
          min="1"
          max="1000"
          step="0.5"
          value={config.length}
          onChange={(e) =>
            update(
              'length',
              Number(e.target.value)
            )
          }
        />

      </div>

      {/* WIDTH OR RECTANGLE DEPTH */}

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
          max="1000"
          step="0.5"
          value={config.width}
          onChange={(e) =>
            update(
              'width',
              Number(e.target.value)
            )
          }
        />

      </div>

      {/* L AND U SHAPE LEG DEPTH */}

      {config.shape !== 'Rectangle' && (

        <div className="field-group">

          <label htmlFor="counter-depth">
            Leg depth (inches)
          </label>

          <input
            id="counter-depth"
            type="number"
            min="1"
            step="0.5"
            value={config.depth}
            onChange={(e) =>
              update(
                'depth',
                Number(e.target.value)
              )
            }
          />

        </div>

      )}

      {/* MATERIAL */}

      <div className="field-group">

        <label htmlFor="counter-material">
          Material
        </label>

        <select
          id="counter-material"
          value={config.material}
          onChange={(e) =>
            update('material', e.target.value)
          }
        >

          <option>Granite</option>
          <option>Quartz</option>
          <option>Marble</option>

        </select>

      </div>

      {/* EDGE, CORNER AND SINK CUSTOMIZATION */}

      <CustomizationPanel
        config={config}
        onChange={onChange}
      />

    </aside>
  );
}