import type { CountertopConfig } from '../components/ConfigurationPanel';

export type Point = {
  x: number;
  y: number;
};

export type GeometryResult = {
  points: Point[];
  areaInches: number;
  areaSqFt: number;
  perimeterInches: number;
  perimeterFt: number;
};

export function validateDimensions(
  config: CountertopConfig
): string | null {
  const { shape, length, width, depth } = config;

  if (
    !Number.isFinite(length) ||
    !Number.isFinite(width) ||
    length <= 0 ||
    width <= 0
  ) {
    return 'Length and width must be greater than zero.';
  }

  if (length > 1000 || width > 1000) {
    return 'Dimensions cannot exceed 1000 inches.';
  }

  if (shape === 'Rectangle') {
    return null;
  }

  if (!Number.isFinite(depth) || depth <= 0) {
    return 'Countertop depth must be greater than zero.';
  }

  if (depth >= width) {
    return 'Depth must be smaller than overall width.';
  }

  if (shape === 'L Shape' && depth >= length) {
    return 'Depth must be smaller than overall length.';
  }

  if (shape === 'U Shape' && depth * 2 >= length) {
    return 'U shape length must be greater than twice the depth.';
  }

  return null;
}

export function getShapePoints(
  config: CountertopConfig
): Point[] {
  const {
    shape,
    length: L,
    width: W,
    depth: D,
  } = config;

  switch (shape) {
    case 'Rectangle':
      return [
        { x: 0, y: 0 },
        { x: L, y: 0 },
        { x: L, y: W },
        { x: 0, y: W },
      ];

    case 'L Shape':
      return [
        { x: 0, y: 0 },
        { x: L, y: 0 },
        { x: L, y: D },
        { x: D, y: D },
        { x: D, y: W },
        { x: 0, y: W },
      ];

    case 'U Shape':
      return [
        { x: 0, y: 0 },
        { x: L, y: 0 },
        { x: L, y: W },
        { x: L - D, y: W },
        { x: L - D, y: D },
        { x: D, y: D },
        { x: D, y: W },
        { x: 0, y: W },
      ];
  }
}

export function calculatePolygonArea(
  points: Point[]
): number {
  let area = 0;

  for (let i = 0; i < points.length; i++) {
    const current = points[i];
    const next = points[(i + 1) % points.length];

    area +=
      current.x * next.y -
      next.x * current.y;
  }

  return Math.abs(area) / 2;
}

export function calculatePerimeter(
  points: Point[]
): number {
  let perimeter = 0;

  for (let i = 0; i < points.length; i++) {
    const current = points[i];
    const next = points[(i + 1) % points.length];

    perimeter += Math.hypot(
      next.x - current.x,
      next.y - current.y
    );
  }

  return perimeter;
}

export function calculateGeometry(
  config: CountertopConfig
): GeometryResult | null {
  const error = validateDimensions(config);

  if (error) {
    return null;
  }

  const points = getShapePoints(config);

  const areaInches = calculatePolygonArea(points);

  const perimeterInches =
    calculatePerimeter(points);

  return {
    points,
    areaInches,
    areaSqFt: areaInches / 144,
    perimeterInches,
    perimeterFt: perimeterInches / 12,
  };
}