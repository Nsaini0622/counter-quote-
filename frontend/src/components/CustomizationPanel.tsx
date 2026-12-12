import type { CountertopConfig } from './ConfigurationPanel';

import { calculateGeometry } from '../utils/geometry';

import {
  getEdges,
  getFinishedEdgeLength,
  getCornerRadius,
  validateSink,
} from '../utils/customization';

type Props = {
  config: CountertopConfig;
  onChange: (config: CountertopConfig) => void;
};

export function CustomizationPanel({
  config,
  onChange,
}: Props) {
  const geometry = calculateGeometry(config);

  const edges = geometry
    ? getEdges(geometry.points)
    : [];

  const sinkError = validateSink(config);

  function update<K extends keyof CountertopConfig>(
    key: K,
    value: CountertopConfig[K]
  ) {
    onChange({
      ...config,
      [key]: value,
    });
  }

  function toggleEdge(id: number) {
    const selected =
      config.finishedEdges.includes(id);

    update(
      'finishedEdges',
      selected
        ? config.finishedEdges.filter(
            (edge) => edge !== id
          )
        : [...config.finishedEdges, id]
    );
  }

  return (
    <div className="customization-panel">

      {/* EDGE FINISHING */}

      <section className="customization-section">
        <h3>Edge finishing</h3>

        <div className="field-group">
          <label htmlFor="counter-edge">
            Edge profile
          </label>

          <select
            id="counter-edge"
            value={config.edge}
            onChange={(e) =>
              update('edge', e.target.value)
            }
          >
            <option>Eased</option>
            <option>Beveled</option>
            <option>Bullnose</option>
            <option>Ogee</option>
          </select>
        </div>

        <p className="customization-hint">
          Select the exposed edges that require finishing.
        </p>

        <div className="edge-actions">
          <button
            type="button"
            onClick={() =>
              update(
                'finishedEdges',
                edges.map((edge) => edge.id)
              )
            }
            disabled={!geometry}
          >
            Select all
          </button>

          <button
            type="button"
            onClick={() =>
              update('finishedEdges', [])
            }
          >
            Clear
          </button>
        </div>

        <div className="edge-selection-list">
          {edges.map((edge) => (
            <label
              key={edge.id}
              className={
                config.finishedEdges.includes(edge.id)
                  ? 'edge-option selected'
                  : 'edge-option'
              }
            >
              <input
                type="checkbox"
                checked={config.finishedEdges.includes(
                  edge.id
                )}
                onChange={() =>
                  toggleEdge(edge.id)
                }
              />

              <span>Edge {edge.id}</span>

              <small>
                {edge.lengthFt.toFixed(2)} ft
              </small>
            </label>
          ))}
        </div>

        <div className="customization-total">
          <span>Selected edge length</span>

          <strong>
            {getFinishedEdgeLength(config).toFixed(2)} ft
          </strong>
        </div>
      </section>

      {/* CORNER CUSTOMIZATION */}

      <section className="customization-section">
        <h3>Corner treatment</h3>

        <div className="field-group">
          <label htmlFor="counter-corner">
            Corner type
          </label>

          <select
            id="counter-corner"
            value={config.corner}
            onChange={(e) =>
              update('corner', e.target.value)
            }
          >
            <option>Square</option>
            <option>Rounded</option>
            <option>Clipped</option>
          </select>
        </div>

        {config.corner !== 'Square' && (
          <>
            <div className="field-group">
              <label htmlFor="corner-radius">
                {config.corner === 'Rounded'
                  ? 'Corner radius (in)'
                  : 'Clip size (in)'}
              </label>

              <input
                id="corner-radius"
                type="number"
                min="0"
                max="12"
                step="0.5"
                value={config.cornerRadius}
                onChange={(e) =>
                  update(
                    'cornerRadius',
                    Math.max(
                      0,
                      Math.min(
                        12,
                        Number(e.target.value)
                      )
                    )
                  )
                }
              />
            </div>

            {geometry && (
              <p className="customization-hint">
                Applied size:{' '}
                {getCornerRadius(
                  config,
                  geometry.points
                ).toFixed(2)} in
              </p>
            )}

            <p className="customization-hint">
              Applied to all outside corners.
            </p>
          </>
        )}
      </section>

      {/* SINK CUSTOMIZATION */}

      <section className="customization-section">
        <h3>Sink cutout</h3>

        <div className="field-group">
          <label htmlFor="counter-sink">
            Sink type
          </label>

          <select
            id="counter-sink"
            value={config.sink}
            onChange={(e) =>
              update('sink', e.target.value)
            }
          >
            <option>No sink</option>
            <option>Undermount</option>
            <option>Drop-in</option>
            <option>Farmhouse</option>
          </select>
        </div>

        {config.sink !== 'No sink' && (
          <>
            <div className="customization-input-grid">
              <div className="field-group">
                <label htmlFor="sink-width">
                  Width (in)
                </label>

                <input
                  id="sink-width"
                  type="number"
                  min="1"
                  value={config.sinkWidth}
                  onChange={(e) =>
                    update(
                      'sinkWidth',
                      Number(e.target.value)
                    )
                  }
                />
              </div>

              <div className="field-group">
                <label htmlFor="sink-height">
                  Depth (in)
                </label>

                <input
                  id="sink-height"
                  type="number"
                  min="1"
                  value={config.sinkHeight}
                  onChange={(e) =>
                    update(
                      'sinkHeight',
                      Number(e.target.value)
                    )
                  }
                />
              </div>

              <div className="field-group">
                <label htmlFor="sink-x">
                  X position (in)
                </label>

                <input
                  id="sink-x"
                  type="number"
                  min="0"
                  value={config.sinkX}
                  onChange={(e) =>
                    update(
                      'sinkX',
                      Number(e.target.value)
                    )
                  }
                />
              </div>

              <div className="field-group">
                <label htmlFor="sink-y">
                  Y position (in)
                </label>

                <input
                  id="sink-y"
                  type="number"
                  min="0"
                  value={config.sinkY}
                  onChange={(e) =>
                    update(
                      'sinkY',
                      Number(e.target.value)
                    )
                  }
                />
              </div>
            </div>

            <button
              type="button"
              className="secondary-editor-button"
              onClick={() =>
                onChange({
                  ...config,
                  sinkX:
                    (config.length -
                      config.sinkWidth) / 2,
                  sinkY:
                    ((config.shape === 'Rectangle'
                      ? config.width
                      : config.depth) -
                      config.sinkHeight) / 2,
                })
              }
            >
              Center sink
            </button>

            {sinkError && (
              <p className="customization-error">
                {sinkError}
              </p>
            )}

            {config.sink === 'Farmhouse' && (
              <p className="customization-hint">
                Concept preview only. Apron-front
                fabrication requires separate detailing.
              </p>
            )}
          </>
        )}
      </section>
    </div>
  );
}