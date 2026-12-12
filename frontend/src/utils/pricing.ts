import type { CountertopConfig } from '../components/ConfigurationPanel';

import {
  calculateGeometry,
  validateDimensions,
} from './geometry';

import {
  getFinishedEdgeLength,
  getCornerCount,
  getCornerRadius,
  getNetSurfaceArea,
  validateSink,
} from './customization';

export const PRICING_RATES = {
  material: {
    Granite: 35,
    Quartz: 45,
    Marble: 60,
  } as Record<string, number>,

  edge: {
    Eased: 0,
    Beveled: 8,
    Bullnose: 15,
    Ogee: 25,
  } as Record<string, number>,

  corner: {
    Square: 0,
    Rounded: 25,
    Clipped: 20,
  } as Record<string, number>,

  sink: {
    'No sink': 0,
    Undermount: 175,
    'Drop-in': 100,
    Farmhouse: 250,
  } as Record<string, number>,

  fabrication: 15,
  installation: 10,
};

export type QuoteLineItem = {
  id: string;
  label: string;
  quantity: number;
  unit: string;
  rate: number;
  amount: number;
};

export type QuoteResult = {
  grossArea: number;
  netArea: number;
  finishedEdgeLength: number;
  modifiedCorners: number;
  lineItems: QuoteLineItem[];
  total: number;
};

export function formatCurrency(
  amount: number
): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

function roundMoney(value: number): number {
  return Math.round(
    (value + Number.EPSILON) * 100
  ) / 100;
}

function createLineItem(
  id: string,
  label: string,
  quantity: number,
  unit: string,
  rate: number
): QuoteLineItem {
  return {
    id,
    label,
    quantity,
    unit,
    rate,
    amount: roundMoney(quantity * rate),
  };
}

export function validateQuote(
  config: CountertopConfig
): string | null {
  const dimensionError =
    validateDimensions(config);

  if (dimensionError) {
    return dimensionError;
  }

  const sinkError = validateSink(config);

  if (sinkError) {
    return sinkError;
  }

  if (
    !Number.isFinite(config.cornerRadius) ||
    config.cornerRadius < 0
  ) {
    return 'Enter a valid corner size.';
  }

  const rates = [
    PRICING_RATES.material[config.material],
    PRICING_RATES.edge[config.edge],
    PRICING_RATES.corner[config.corner],
    PRICING_RATES.sink[config.sink],
  ];

  if (
    rates.some(
      (rate) =>
        !Number.isFinite(rate) || rate < 0
    )
  ) {
    return 'Unsupported pricing option.';
  }

  return null;
}

export function calculateQuote(
  config: CountertopConfig
): QuoteResult | null {
  const error = validateQuote(config);

  if (error) return null;

  const geometry = calculateGeometry(config);

  if (!geometry) return null;

  const grossArea = geometry.areaSqFt;

  const netArea = getNetSurfaceArea(config);

  const finishedEdgeLength =
    getFinishedEdgeLength(config);

  const appliedRadius = getCornerRadius(
    config,
    geometry.points
  );

  const modifiedCorners =
    appliedRadius > 0
      ? getCornerCount(config)
      : 0;

  const sinkQuantity =
    config.sink === 'No sink' ? 0 : 1;

  const lineItems: QuoteLineItem[] = [
    createLineItem(
      'material',
      `${config.material} material`,
      grossArea,
      'sq ft',
      PRICING_RATES.material[config.material]
    ),

    createLineItem(
      'fabrication',
      'Fabrication',
      grossArea,
      'sq ft',
      PRICING_RATES.fabrication
    ),

    createLineItem(
      'edge',
      `${config.edge} edge finishing`,
      finishedEdgeLength,
      'linear ft',
      PRICING_RATES.edge[config.edge]
    ),

    createLineItem(
      'corner',
      `${config.corner} corners`,
      modifiedCorners,
      'corner',
      PRICING_RATES.corner[config.corner]
    ),

    createLineItem(
      'sink',
      config.sink === 'No sink'
        ? 'Sink cutout'
        : `${config.sink} cutout`,
      sinkQuantity,
      'cutout',
      PRICING_RATES.sink[config.sink]
    ),

    createLineItem(
      'installation',
      'Installation',
      grossArea,
      'sq ft',
      PRICING_RATES.installation
    ),
  ];

  const total = roundMoney(
    lineItems.reduce(
      (sum, item) => sum + item.amount,
      0
    )
  );

  return {
    grossArea,
    netArea,
    finishedEdgeLength,
    modifiedCorners,
    lineItems,
    total,
  };
}