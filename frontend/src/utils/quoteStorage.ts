import type { Job } from '../api';

import type {
  CountertopConfig,
} from '../components/ConfigurationPanel';

import {
  calculateQuote,
  validateQuote,
  type QuoteResult,
} from './pricing';

export function createDefaultConfig(
  job: Job
): CountertopConfig {
  return {
    shape: 'Rectangle',

    length: 120,
    width: 25,
    depth: 25,

    material: job.material || 'Granite',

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
}

export function restoreConfiguration(
  job: Job
): CountertopConfig {
  const defaults = createDefaultConfig(job);

  if (!job.configurationJson) {
    return defaults;
  }

  try {
    const saved = JSON.parse(
      job.configurationJson
    );

    if (
      !saved ||
      typeof saved !== 'object' ||
      Array.isArray(saved)
    ) {
      return defaults;
    }

    const restored: CountertopConfig = {
      ...defaults,
      ...saved,
    };

    const validShapes = [
      'Rectangle',
      'L Shape',
      'U Shape',
    ];

    if (!validShapes.includes(restored.shape)) {
      return defaults;
    }

    if (
      !Array.isArray(restored.finishedEdges) ||
      !restored.finishedEdges.every(
        (id) => Number.isInteger(id) && id > 0
      )
    ) {
      restored.finishedEdges =
        defaults.finishedEdges;
    }

    const numericFields = [
      restored.length,
      restored.width,
      restored.depth,
      restored.cornerRadius,
      restored.sinkWidth,
      restored.sinkHeight,
      restored.sinkX,
      restored.sinkY,
    ];

    if (
      !numericFields.every(Number.isFinite)
    ) {
      return defaults;
    }

    if (validateQuote(restored)) {
      return defaults;
    }

    return restored;
  } catch {
    return defaults;
  }
}

export function restoreQuote(
  job: Job
): QuoteResult | null {
  if (!job.quoteJson) {
    return null;
  }

  try {
    const quote = JSON.parse(job.quoteJson);

    if (
      !quote ||
      !Number.isFinite(quote.total) ||
      !Array.isArray(quote.lineItems)
    ) {
      return null;
    }

    return quote as QuoteResult;
  } catch {
    return null;
  }
}

export function createSavePayload(
  job: Job,
  config: CountertopConfig
): Job {
  const error = validateQuote(config);

  if (error) {
    throw new Error(error);
  }

  const quote = calculateQuote(config);

  if (!quote) {
    throw new Error(
      'Unable to calculate quotation.'
    );
  }

  return {
    ...job,

    material: config.material,

    configurationJson:
      JSON.stringify(config),

    quoteJson:
      JSON.stringify(quote),

    estimatedTotal: quote.total,

    currency: 'USD',

    updatedDate:
      new Date().toISOString(),
  };
}