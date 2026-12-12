import { describe, it, expect } from 'vitest';

import type {
  CountertopConfig,
} from '../components/ConfigurationPanel';

import {
  calculateQuote,
  validateQuote,
  formatCurrency,
} from './pricing';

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

describe('Countertop pricing engine', () => {
  it('calculates complete quote correctly', () => {
    const quote = calculateQuote(config);

    expect(quote).not.toBeNull();
    expect(quote?.total).toBeCloseTo(1783.33, 2);
  });

  it('calculates granite pricing', () => {
    const quote = calculateQuote({
      ...config,
      material: 'Granite',
    });

    expect(quote?.total).toBeCloseTo(1575, 2);
  });

  it('calculates marble pricing', () => {
    const quote = calculateQuote({
      ...config,
      material: 'Marble',
    });

    expect(quote?.total).toBeCloseTo(2095.83, 2);
  });

  it('removes sink charge when no sink is selected', () => {
    const quote = calculateQuote({
      ...config,
      sink: 'No sink',
    });

    expect(quote?.total).toBeCloseTo(1608.33, 2);
  });

  it('calculates rounded corner charges', () => {
    const quote = calculateQuote({
      ...config,
      corner: 'Rounded',
      cornerRadius: 2,
    });

    expect(quote?.modifiedCorners).toBe(4);
    expect(quote?.total).toBeCloseTo(1883.33, 2);
  });

  it('calculates clipped corner charges', () => {
    const quote = calculateQuote({
      ...config,
      corner: 'Clipped',
      cornerRadius: 2,
    });

    expect(quote?.total).toBeCloseTo(1863.33, 2);
  });

  it('removes edge charge when no edges are selected', () => {
    const quote = calculateQuote({
      ...config,
      finishedEdges: [],
    });

    expect(quote?.total).toBeCloseTo(1633.33, 2);
  });

  it('rejects unsupported material', () => {
    expect(
      validateQuote({
        ...config,
        material: 'Unknown',
      })
    ).not.toBeNull();
  });

  it('rejects invalid sink position', () => {
    expect(
      calculateQuote({
        ...config,
        sinkX: 200,
      })
    ).toBeNull();
  });

  it('formats currency correctly', () => {
    expect(formatCurrency(1783.33)).toBe('$1,783.33');
  });

  it('matches total with sum of line items', () => {
    const quote = calculateQuote(config);

    const sum = quote?.lineItems.reduce(
      (total, item) => total + item.amount,
      0
    );

    expect(sum).toBeCloseTo(quote!.total, 2);
  });
});