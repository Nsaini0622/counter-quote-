import { describe, it, expect } from 'vitest';

import type {
  CountertopConfig,
} from '../components/ConfigurationPanel';

import { calculateGeometry } from './geometry';

import {
  getEdges,
  getFinishedEdgeLength,
  getCornerCount,
  getCornerRadius,
  getCornerAreaRemoved,
  getSinkArea,
  getNetSurfaceArea,
  validateSink,
} from './customization';

const config: CountertopConfig = {
  shape: 'Rectangle',
  length: 120,
  width: 25,
  depth: 25,
  material: 'Quartz',
  edge: 'Bullnose',
  finishedEdges: [3],
  corner: 'Square',
  cornerRadius: 2,
  sink: 'Undermount',
  sinkWidth: 30,
  sinkHeight: 18,
  sinkX: 45,
  sinkY: 3.5,
};

describe('Countertop customization', () => {
  it('generates four rectangle edges', () => {
    const geometry = calculateGeometry(config)!;

    expect(getEdges(geometry.points)).toHaveLength(4);
  });

  it('calculates selected edge length', () => {
    expect(getFinishedEdgeLength(config)).toBe(10);
  });

  it('calculates multiple selected edges', () => {
    expect(
      getFinishedEdgeLength({
        ...config,
        finishedEdges: [1, 3],
      })
    ).toBe(20);
  });

  it('accepts valid sink placement', () => {
    expect(validateSink(config)).toBeNull();
  });

  it('rejects oversized sink', () => {
    expect(
      validateSink({
        ...config,
        sinkWidth: 150,
      })
    ).not.toBeNull();
  });

  it('rejects sink outside countertop', () => {
    expect(
      validateSink({
        ...config,
        sinkX: -10,
      })
    ).not.toBeNull();
  });

  it('calculates sink area', () => {
    expect(getSinkArea(config)).toBeCloseTo(3.75, 2);
  });

  it('calculates net countertop area', () => {
    expect(getNetSurfaceArea(config)).toBeCloseTo(
      17.0833,
      3
    );
  });

  it('counts rounded outside corners', () => {
    expect(
      getCornerCount({
        ...config,
        corner: 'Rounded',
      })
    ).toBe(4);
  });

  it('counts L shape outside corners', () => {
    expect(
      getCornerCount({
        ...config,
        shape: 'L Shape',
        width: 96,
        corner: 'Rounded',
      })
    ).toBe(5);
  });

  it('counts U shape outside corners', () => {
    expect(
      getCornerCount({
        ...config,
        shape: 'U Shape',
        width: 96,
        corner: 'Rounded',
      })
    ).toBe(6);
  });

  it('limits corner radius to available edge length', () => {
    const geometry = calculateGeometry(config)!;

    expect(
      getCornerRadius(
        {
          ...config,
          corner: 'Rounded',
          cornerRadius: 100,
        },
        geometry.points
      )
    ).toBe(12.5);
  });

  it('calculates clipped corner area removed', () => {
    expect(
      getCornerAreaRemoved({
        ...config,
        corner: 'Clipped',
        cornerRadius: 2,
      })
    ).toBeCloseTo(8 / 144, 4);
  });
});