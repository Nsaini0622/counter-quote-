import type { CountertopConfig } from '../components/ConfigurationPanel';

import {
  calculateGeometry,
  type Point,
} from './geometry';

export type CountertopEdge = {
  id: number;
  start: Point;
  end: Point;
  lengthInches: number;
  lengthFt: number;
};

export function getEdges(
  points: Point[]
): CountertopEdge[] {
  return points.map((start, index) => {
    const end = points[(index + 1) % points.length];

    const lengthInches = Math.hypot(
      end.x - start.x,
      end.y - start.y
    );

    return {
      id: index + 1,
      start,
      end,
      lengthInches,
      lengthFt: lengthInches / 12,
    };
  });
}

export function getFinishedEdgeLength(
  config: CountertopConfig
): number {
  const geometry = calculateGeometry(config);

  if (!geometry) return 0;

  return getEdges(geometry.points)
    .filter((edge) =>
      config.finishedEdges.includes(edge.id)
    )
    .reduce(
      (total, edge) => total + edge.lengthFt,
      0
    );
}

export function isOutsideCorner(
  points: Point[],
  index: number
): boolean {
  const previous =
    points[(index - 1 + points.length) % points.length];

  const current = points[index];

  const next =
    points[(index + 1) % points.length];

  const cross =
    (current.x - previous.x) *
      (next.y - current.y) -
    (current.y - previous.y) *
      (next.x - current.x);

  return cross > 0;
}

export function getCornerRadius(
  config: CountertopConfig,
  points: Point[]
): number {
  if (config.corner === 'Square') return 0;

  const shortestEdge = Math.min(
    ...getEdges(points).map(
      (edge) => edge.lengthInches
    )
  );

  return Math.max(
    0,
    Math.min(config.cornerRadius, shortestEdge / 2)
  );
}

export function getCornerCount(
  config: CountertopConfig
): number {
  const geometry = calculateGeometry(config);

  if (!geometry || config.corner === 'Square') {
    return 0;
  }

  return geometry.points.filter((_, index) =>
    isOutsideCorner(geometry.points, index)
  ).length;
}

function moveTowards(
  from: Point,
  to: Point,
  distance: number
): Point {
  const length = Math.hypot(
    to.x - from.x,
    to.y - from.y
  );

  if (length === 0) return from;

  return {
    x: from.x + ((to.x - from.x) / length) * distance,
    y: from.y + ((to.y - from.y) / length) * distance,
  };
}

export function buildCountertopPath(
  config: CountertopConfig,
  points: Point[]
): string {
  const radius = getCornerRadius(config, points);

  if (radius === 0) {
    return (
      points
        .map(
          (point, index) =>
            `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`
        )
        .join(' ') + ' Z'
    );
  }

  const commands = points.map((current, index) => {
    const previous =
      points[(index - 1 + points.length) % points.length];

    const next =
      points[(index + 1) % points.length];

    const outside = isOutsideCorner(points, index);

    const distance = outside ? radius : 0;

    const start = moveTowards(
      current,
      previous,
      distance
    );

    const end = moveTowards(
      current,
      next,
      distance
    );

    const line =
      `${index === 0 ? 'M' : 'L'} ${start.x} ${start.y}`;

    if (!outside) return line;

    if (config.corner === 'Rounded') {
      return `${line} A ${radius} ${radius} 0 0 1 ${end.x} ${end.y}`;
    }

    return `${line} L ${end.x} ${end.y}`;
  });

  return commands.join(' ') + ' Z';
}

export function validateSink(
  config: CountertopConfig
): string | null {
  if (config.sink === 'No sink') return null;

  const geometry = calculateGeometry(config);

  if (!geometry) {
    return 'Enter valid countertop dimensions first.';
  }

  const {
    sinkWidth,
    sinkHeight,
    sinkX,
    sinkY,
  } = config;

  if (
    ![sinkWidth, sinkHeight, sinkX, sinkY]
      .every(Number.isFinite) ||
    sinkWidth <= 0 ||
    sinkHeight <= 0
  ) {
    return 'Enter valid sink dimensions and position.';
  }

  const availableDepth =
    config.shape === 'Rectangle'
      ? config.width
      : config.depth;

  const radius = getCornerRadius(
    config,
    geometry.points
  );

  const clearance = Math.max(2, radius);

  if (
    sinkX < clearance ||
    sinkY < clearance ||
    sinkX + sinkWidth >
      config.length - clearance ||
    sinkY + sinkHeight >
      availableDepth - clearance
  ) {
    return 'Sink must fit inside the top countertop section with sufficient clearance.';
  }

  return null;
}

export function getSinkArea(
  config: CountertopConfig
): number {
  if (
    config.sink === 'No sink' ||
    validateSink(config)
  ) {
    return 0;
  }

  return (
    config.sinkWidth *
    config.sinkHeight
  ) / 144;
}

export function getCornerAreaRemoved(
  config: CountertopConfig
): number {
  const geometry = calculateGeometry(config);

  if (!geometry || config.corner === 'Square') {
    return 0;
  }

  const radius = getCornerRadius(
    config,
    geometry.points
  );

  const count = getCornerCount(config);

  const areaPerCorner =
    config.corner === 'Rounded'
      ? radius * radius * (1 - Math.PI / 4)
      : (radius * radius) / 2;

  return (areaPerCorner * count) / 144;
}

export function getNetSurfaceArea(
  config: CountertopConfig
): number {
  const geometry = calculateGeometry(config);

  if (!geometry) return 0;

  return Math.max(
    0,
    geometry.areaSqFt -
      getSinkArea(config) -
      getCornerAreaRemoved(config)
  );
}