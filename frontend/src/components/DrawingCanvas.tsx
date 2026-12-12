import { useId } from 'react';

import type { CountertopConfig } from './ConfigurationPanel';

import {
  calculateGeometry,
  validateDimensions,
} from '../utils/geometry';

import {
  getEdges,
  getFinishedEdgeLength,
  buildCountertopPath,
  getCornerRadius,
  getNetSurfaceArea,
  validateSink,
  isOutsideCorner,
} from '../utils/customization';

type Props = {
  config: CountertopConfig;
  onToggleEdge: (id: number) => void;
};

const MATERIAL_COLORS: Record<string, string> = {
  Granite: '#b8b9b5',
  Quartz: '#e2e8e4',
  Marble: '#f1f0eb',
};

export function DrawingCanvas({
  config,
  onToggleEdge,
}: Props) {
  const arrowId = useId();
  const maskId = useId();

  const geometry = calculateGeometry(config);

  const error = validateDimensions(config);

  const sinkError = validateSink(config);

  const canvasWidth = 600;
  const canvasHeight = 440;
  const padding = 80;

  const {
    length,
    width,
    depth,
    shape,
  } = config;

  const scale = geometry
    ? Math.min(
        (canvasWidth - padding * 2) / length,
        (canvasHeight - padding * 2) / width
      )
    : 1;

  const drawingWidth = length * scale;
  const drawingHeight = width * scale;

  const offsetX =
    (canvasWidth - drawingWidth) / 2;

  const offsetY =
    (canvasHeight - drawingHeight) / 2;

  const edges = geometry
    ? getEdges(geometry.points)
    : [];

  const radius = geometry
    ? getCornerRadius(config, geometry.points)
    : 0;

  const countertopPath = geometry
    ? buildCountertopPath(
        config,
        geometry.points
      )
    : '';

  const showSink =
    config.sink !== 'No sink' && !sinkError;

  const materialColor =
    MATERIAL_COLORS[config.material] ||
    '#cbd5d1';

  return (
    <section className="editor-panel drawing-panel">
      <div className="panel-header">
        <div>
          <h2>Countertop designer</h2>

          <p className="panel-description">
            Click an edge to toggle finishing
          </p>
        </div>

        <span className="editor-tag">
          {shape}
        </span>
      </div>

      <div className="drawing-legend">
        <span>
          <i className="legend-line finished" />
          Finished edge
        </span>

        <span>
          <i className="legend-line unfinished" />
          Unfinished edge
        </span>
      </div>

      {error || !geometry ? (
        <div className="drawing-error">
          <h3>Invalid dimensions</h3>
          <p>{error}</p>
        </div>
      ) : (
        <>
          <div className="drawing-grid">
            <svg
              viewBox={`0 0 ${canvasWidth} ${canvasHeight}`}
              aria-label="Interactive countertop drawing"
            >
              <defs>
                <marker
                  id={arrowId}
                  markerWidth="6"
                  markerHeight="6"
                  refX="3"
                  refY="3"
                  orient="auto-start-reverse"
                >
                  <path
                    d="M0 0 L6 3 L0 6 Z"
                    fill="#64748b"
                  />
                </marker>
              </defs>

              {/* COUNTERTOP AND SINK */}

              <g
                transform={`translate(
                  ${offsetX} ${offsetY}
                ) scale(${scale})`}
              >
                <defs>
                  <mask
                    id={maskId}
                    maskUnits="userSpaceOnUse"
                    x="-1"
                    y="-1"
                    width={length + 2}
                    height={width + 2}
                  >
                    <path
                      d={countertopPath}
                      fill="white"
                    />

                    {showSink && (
                      <rect
                        x={config.sinkX}
                        y={config.sinkY}
                        width={config.sinkWidth}
                        height={config.sinkHeight}
                        fill="black"
                      />
                    )}
                  </mask>
                </defs>

                <path
                  d={countertopPath}
                  fill={materialColor}
                  mask={`url(#${maskId})`}
                />

                <path
                  d={countertopPath}
                  fill="none"
                  stroke="#475569"
                  strokeWidth="1.5"
                  vectorEffect="non-scaling-stroke"
                />

                {showSink && (
                  <g>
                    <rect
                      x={config.sinkX}
                      y={config.sinkY}
                      width={config.sinkWidth}
                      height={config.sinkHeight}
                      fill="#94a3b8"
                      stroke="#475569"
                      strokeWidth="1"
                      vectorEffect="non-scaling-stroke"
                    />

                    <rect
                      x={config.sinkX + 1}
                      y={config.sinkY + 1}
                      width={Math.max(
                        0,
                        config.sinkWidth - 2
                      )}
                      height={Math.max(
                        0,
                        config.sinkHeight - 2
                      )}
                      rx="1"
                      fill="#e2e8f0"
                    />

                    <circle
                      cx={
                        config.sinkX +
                        config.sinkWidth / 2
                      }
                      cy={
                        config.sinkY +
                        config.sinkHeight / 2
                      }
                      r={Math.min(
                        1.5,
                        config.sinkWidth / 4,
                        config.sinkHeight / 4
                      )}
                      fill="#64748b"
                    />
                  </g>
                )}
              </g>

              {/* INTERACTIVE EDGES */}

              {edges.map((edge, index) => {
                const selected =
                  config.finishedEdges.includes(
                    edge.id
                  );

                const startTrim =
                  isOutsideCorner(
                    geometry.points,
                    index
                  )
                    ? radius
                    : 0;

                const endTrim =
                  isOutsideCorner(
                    geometry.points,
                    (index + 1) %
                      geometry.points.length
                  )
                    ? radius
                    : 0;

                const ux =
                  (edge.end.x - edge.start.x) /
                  edge.lengthInches;

                const uy =
                  (edge.end.y - edge.start.y) /
                  edge.lengthInches;

                const x1 =
                  offsetX +
                  (edge.start.x +
                    ux * startTrim) * scale;

                const y1 =
                  offsetY +
                  (edge.start.y +
                    uy * startTrim) * scale;

                const x2 =
                  offsetX +
                  (edge.end.x -
                    ux * endTrim) * scale;

                const y2 =
                  offsetY +
                  (edge.end.y -
                    uy * endTrim) * scale;

                const midX = (x1 + x2) / 2;
                const midY = (y1 + y2) / 2;

                return (
                  <g
                    key={edge.id}
                    className="interactive-edge"
                    role="button"
                    tabIndex={0}
                    aria-label={`Toggle edge ${edge.id}`}
                    aria-pressed={selected}
                    onClick={() =>
                      onToggleEdge(edge.id)
                    }
                    onKeyDown={(event) => {
                      if (
                        event.key === 'Enter' ||
                        event.key === ' '
                      ) {
                        event.preventDefault();
                        onToggleEdge(edge.id);
                      }
                    }}
                  >
                    <title>
                      Edge {edge.id}:{' '}
                      {edge.lengthFt.toFixed(2)} ft
                    </title>

                    <line
                      x1={x1}
                      y1={y1}
                      x2={x2}
                      y2={y2}
                      stroke={
                        selected
                          ? '#0d9488'
                          : '#64748b'
                      }
                      strokeWidth={
                        selected ? 4 : 2
                      }
                    />

                    <line
                      x1={x1}
                      y1={y1}
                      x2={x2}
                      y2={y2}
                      stroke="transparent"
                      strokeWidth="16"
                    />

                    <circle
                      cx={midX}
                      cy={midY}
                      r="11"
                      fill={
                        selected
                          ? '#0f766e'
                          : '#ffffff'
                      }
                      stroke={
                        selected
                          ? '#0f766e'
                          : '#94a3b8'
                      }
                    />

                    <text
                      x={midX}
                      y={midY + 3.5}
                      fontSize="10"
                      textAnchor="middle"
                      fill={
                        selected
                          ? '#ffffff'
                          : '#475569'
                      }
                    >
                      E{edge.id}
                    </text>
                  </g>
                );
              })}

              {/* MEASUREMENTS */}

              <g className="dimension-lines">
                <line
                  x1={offsetX}
                  y1={offsetY - 35}
                  x2={offsetX + drawingWidth}
                  y2={offsetY - 35}
                  markerStart={`url(#${arrowId})`}
                  markerEnd={`url(#${arrowId})`}
                />

                <text
                  x={offsetX + drawingWidth / 2}
                  y={offsetY - 47}
                  textAnchor="middle"
                >
                  {length} in
                </text>

                <line
                  x1={offsetX - 35}
                  y1={offsetY}
                  x2={offsetX - 35}
                  y2={offsetY + drawingHeight}
                  markerStart={`url(#${arrowId})`}
                  markerEnd={`url(#${arrowId})`}
                />

                <text
                  x={offsetX - 48}
                  y={offsetY + drawingHeight / 2}
                  textAnchor="middle"
                  transform={`rotate(
                    -90
                    ${offsetX - 48}
                    ${offsetY + drawingHeight / 2}
                  )`}
                >
                  {width} in
                </text>

                {shape !== 'Rectangle' && (
                  <>
                    <line
                      x1={offsetX + drawingWidth + 25}
                      y1={offsetY}
                      x2={offsetX + drawingWidth + 25}
                      y2={offsetY + depth * scale}
                      markerStart={`url(#${arrowId})`}
                      markerEnd={`url(#${arrowId})`}
                    />

                    <text
                      x={offsetX + drawingWidth + 40}
                      y={offsetY + depth * scale / 2}
                      textAnchor="middle"
                      transform={`rotate(
                        -90
                        ${offsetX + drawingWidth + 40}
                        ${offsetY + depth * scale / 2}
                      )`}
                    >
                      {depth} in
                    </text>
                  </>
                )}
              </g>

              {showSink && (
                <text
                  x={
                    offsetX +
                    (config.sinkX +
                      config.sinkWidth / 2) * scale
                  }
                  y={
                    offsetY +
                    config.sinkY * scale - 7
                  }
                  textAnchor="middle"
                  fill="#475569"
                  fontSize="10"
                  pointerEvents="none"
                >
                  {config.sinkWidth} ×{' '}
                  {config.sinkHeight} in
                </text>
              )}

              <text
                x={canvasWidth / 2}
                y={canvasHeight - 20}
                textAnchor="middle"
                fill="#475569"
                fontSize="13"
              >
                {config.material} · {config.edge}
              </text>
            </svg>
          </div>

          {sinkError && (
            <p className="customization-error">
              {sinkError}
            </p>
          )}

          <div className="geometry-stats">
            <div className="geometry-stat">
              <span>Gross area</span>

              <strong>
                {geometry.areaSqFt.toFixed(2)}
              </strong>

              <small>sq ft</small>
            </div>

            <div className="geometry-stat">
              <span>Finished edges</span>

              <strong>
                {getFinishedEdgeLength(config)
                  .toFixed(2)}
              </strong>

              <small>nominal linear ft</small>
            </div>

            <div className="geometry-stat">
              <span>Net surface</span>

              <strong>
                {sinkError
                  ? '—'
                  : getNetSurfaceArea(config)
                      .toFixed(2)}
              </strong>

              <small>sq ft</small>
            </div>
          </div>
        </>
      )}

      <div className="canvas-footer">
        <span>Units: Inches</span>
        <span>Proportional top view</span>
      </div>
    </section>
  );
}