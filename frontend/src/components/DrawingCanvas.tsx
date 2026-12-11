import type { CountertopConfig } from './ConfigurationPanel';

import {
  calculateGeometry,
  validateDimensions,
} from '../utils/geometry';

type Props = {
  config: CountertopConfig;
};

const MATERIAL_COLORS: Record<string, string> = {
  Granite: '#b8b9b5',
  Quartz: '#e2e8e4',
  Marble: '#f1f0eb',
};

export function DrawingCanvas({ config }: Props) {
  const error = validateDimensions(config);
  const geometry = calculateGeometry(config);

  const canvasWidth = 600;
  const canvasHeight = 440;
  const padding = 80;

  const { length, width, depth, shape } = config;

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

  const polygonPoints = geometry
    ? geometry.points
        .map(
          (point) =>
            `${point.x * scale + offsetX},${
              point.y * scale + offsetY
            }`
        )
        .join(' ')
    : '';

  const materialColor =
    MATERIAL_COLORS[config.material] || '#cbd5d1';

  return (
    <section className="editor-panel drawing-panel">
      <div className="panel-header">
        <div>
          <h2>Countertop designer</h2>

          <p className="panel-description">
            Top view · Scaled 2D drawing
          </p>
        </div>

        <span className="editor-tag">
          {config.shape}
        </span>
      </div>

      {error || !geometry ? (
        <div className="drawing-error">
          <h3>Invalid dimensions</h3>
          <p>{error || 'Unable to draw countertop.'}</p>
        </div>
      ) : (
        <>
          <div className="drawing-grid">
            <svg
              viewBox={`0 0 ${canvasWidth} ${canvasHeight}`}
              role="img"
              aria-label={`${shape} countertop drawing`}
            >
              <defs>
                <marker
                  id="dimension-arrow"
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

              {/* Countertop surface */}

              <polygon
                points={polygonPoints}
                fill={materialColor}
                stroke="#475569"
                strokeWidth="2"
                strokeLinejoin="round"
              />

              {/* Horizontal measurement */}

              <g className="dimension-lines">
                <line
                  x1={offsetX}
                  y1={offsetY - 35}
                  x2={offsetX + drawingWidth}
                  y2={offsetY - 35}
                  markerStart="url(#dimension-arrow)"
                  markerEnd="url(#dimension-arrow)"
                />

                <line
                  x1={offsetX}
                  y1={offsetY - 45}
                  x2={offsetX}
                  y2={offsetY - 5}
                />

                <line
                  x1={offsetX + drawingWidth}
                  y1={offsetY - 45}
                  x2={offsetX + drawingWidth}
                  y2={offsetY - 5}
                />

                <text
                  x={offsetX + drawingWidth / 2}
                  y={offsetY - 46}
                  textAnchor="middle"
                >
                  {length} in
                </text>
              </g>

              {/* Vertical measurement */}

              <g className="dimension-lines">
                <line
                  x1={offsetX - 35}
                  y1={offsetY}
                  x2={offsetX - 35}
                  y2={offsetY + drawingHeight}
                  markerStart="url(#dimension-arrow)"
                  markerEnd="url(#dimension-arrow)"
                />

                <line
                  x1={offsetX - 45}
                  y1={offsetY}
                  x2={offsetX - 5}
                  y2={offsetY}
                />

                <line
                  x1={offsetX - 45}
                  y1={offsetY + drawingHeight}
                  x2={offsetX - 5}
                  y2={offsetY + drawingHeight}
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
              </g>

              {/* Countertop leg depth */}

              {shape !== 'Rectangle' && (
                <g className="dimension-lines">
                  <line
                    x1={offsetX + drawingWidth + 25}
                    y1={offsetY}
                    x2={offsetX + drawingWidth + 25}
                    y2={offsetY + depth * scale}
                    markerStart="url(#dimension-arrow)"
                    markerEnd="url(#dimension-arrow)"
                  />

                  <text
                    x={offsetX + drawingWidth + 40}
                    y={offsetY + (depth * scale) / 2}
                    textAnchor="middle"
                    transform={`rotate(
                      -90
                      ${offsetX + drawingWidth + 40}
                      ${offsetY + (depth * scale) / 2}
                    )`}
                  >
                    {depth} in
                  </text>
                </g>
              )}

              {/* Area label */}

              <text
                x={canvasWidth / 2}
                y={canvasHeight - 18}
                textAnchor="middle"
                fill="#475569"
                fontSize="14"
                fontWeight="600"
              >
                {geometry.areaSqFt.toFixed(2)} sq ft
              </text>
            </svg>
          </div>

          <div className="geometry-stats">
            <div className="geometry-stat">
              <span>Surface area</span>
              <strong>
                {geometry.areaSqFt.toFixed(2)}
              </strong>
              <small>sq ft</small>
            </div>

            <div className="geometry-stat">
              <span>Total perimeter</span>
              <strong>
                {geometry.perimeterFt.toFixed(2)}
              </strong>
              <small>linear ft</small>
            </div>

            <div className="geometry-stat">
              <span>Boundary edges</span>
              <strong>
                {geometry.points.length}
              </strong>
              <small>segments</small>
            </div>
          </div>
        </>
      )}

      <div className="canvas-footer">
        <span>Units: Inches</span>
        <span>Proportional drawing · Auto-fit</span>
      </div>
    </section>
  );
}