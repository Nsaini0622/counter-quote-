import { describe, it, expect } from 'vitest';

import type {
  CountertopConfig,
} from '../components/ConfigurationPanel';

import {
  calculateGeometry,
  calculatePolygonArea,
  calculatePerimeter,
  validateDimensions,
} from './geometry';

const baseConfig: CountertopConfig = {
  shape: 'Rectangle',
  length: 120,
  width: 25,
  depth: 25,
  material: 'Quartz',
  edge: 'Eased',
  finishedEdges: [3],
  corner: 'Square',
  cornerRadius: 2,
  sink: 'No sink',
  sinkWidth: 30,
  sinkHeight: 18,
  sinkX: 45,
  sinkY: 3.5,
};

describe('Countertop geometry', () => {
  it('calculates rectangle area correctly', () => {
    const result = calculateGeometry(baseConfig);

    expect(result).not.toBeNull();
    expect(result?.areaSqFt).toBeCloseTo(20.8333, 3);
  });

  it('calculates rectangle perimeter correctly', () => {
    const result = calculateGeometry(baseConfig);

    expect(result?.perimeterFt).toBeCloseTo(
      290 / 12,
      3
    );
  });

  it('calculates L shape area correctly', () => {
    const result = calculateGeometry({
      ...baseConfig,
      shape: 'L Shape',
      width: 96,
    });

    expect(result?.areaSqFt).toBeCloseTo(
      4775 / 144,
      3
    );
  });

  it('calculates U shape area correctly', () => {
    const result = calculateGeometry({
      ...baseConfig,
      shape: 'U Shape',
      width: 96,
    });

    expect(result?.areaSqFt).toBeCloseTo(
      6550 / 144,
      3
    );
  });

  it('rejects zero length', () => {
    expect(
      validateDimensions({
        ...baseConfig,
        length: 0,
      })
    ).not.toBeNull();
  });

  it('rejects negative width', () => {
    expect(
      calculateGeometry({
        ...baseConfig,
        width: -25,
      })
    ).toBeNull();
  });

  it('rejects invalid L shape depth', () => {
    expect(
      calculateGeometry({
        ...baseConfig,
        shape: 'L Shape',
        width: 96,
        depth: 100,
      })
    ).toBeNull();
  });

  it('rejects overlapping U shape legs', () => {
    expect(
      calculateGeometry({
        ...baseConfig,
        shape: 'U Shape',
        length: 50,
        width: 96,
        depth: 25,
      })
    ).toBeNull();
  });

  it('calculates polygon area correctly', () => {
    const points = [
      { x: 0, y: 0 },
      { x: 10, y: 0 },
      { x: 10, y: 5 },
      { x: 0, y: 5 },
    ];

    expect(calculatePolygonArea(points)).toBe(50);
    expect(calculatePerimeter(points)).toBe(30);
  });

  it('rejects non-finite dimensions', () => {
    expect(
      calculateGeometry({
        ...baseConfig,
        length: Infinity,
      })
    ).toBeNull();
  });
});