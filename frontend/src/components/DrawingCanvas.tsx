import type { CountertopConfig } from './ConfigurationPanel';

type Props = {
  config: CountertopConfig;
};

export function DrawingCanvas({ config }: Props) {
  return (
    <section className="editor-panel drawing-panel">
      <div className="panel-header">
        <div>
          <h2>Countertop designer</h2>
          <p className="panel-description">
            Top view · 2D preview
          </p>
        </div>

        <span className="editor-tag">
          {config.shape}
        </span>
      </div>

      <div className="drawing-grid">
        <svg
          viewBox="0 0 400 300"
          role="img"
          aria-label={`${config.shape} schematic preview`}
        >
          <g
            fill="#cbd5d1"
            stroke="#526d65"
            strokeWidth="2"
            strokeLinejoin="round"
          >
            {config.shape === 'Rectangle' && (
              <rect
                x="65"
                y="100"
                width="270"
                height="100"
              />
            )}

            {config.shape === 'L Shape' && (
              <path d="M65 50 H335 V120 H135 V250 H65 Z" />
            )}

            {config.shape === 'U Shape' && (
              <path d="M65 50 H335 V250 H265 V120 H135 V250 H65 Z" />
            )}
          </g>

          <g
            fill="#334155"
            fontSize="13"
            textAnchor="middle"
          >
            <text x="200" y="30">
              {config.length} in
            </text>

            <text
              x="40"
              y="150"
              transform="rotate(-90 40 150)"
            >
              {config.width} in
            </text>
          </g>
        </svg>
      </div>

      <div className="canvas-footer">
        <span>Units: Inches</span>
        <span>Schematic · Not to scale</span>
      </div>
    </section>
  );
}