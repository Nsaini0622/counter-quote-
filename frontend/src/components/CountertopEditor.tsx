import { useState } from 'react';

import type { Job } from '../api';

import {
  ConfigurationPanel,
  type CountertopConfig,
} from './ConfigurationPanel';

import { DrawingCanvas } from './DrawingCanvas';

import { QuoteSummary } from './QuoteSummary';

import '../styles/countertop.css';

type Props = {
  job: Job;
};

export function CountertopEditor({ job }: Props) {
  const [config, setConfig] =
    useState<CountertopConfig>({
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
    });

  function toggleEdge(id: number) {
    setConfig((previous) => ({
      ...previous,

      finishedEdges:
        previous.finishedEdges.includes(id)
          ? previous.finishedEdges.filter(
              (edge) => edge !== id
            )
          : [...previous.finishedEdges, id],
    }));
  }

  return (
    <div className="countertop-editor">
      <div className="editor-heading">
        <div>
          <p className="editor-eyebrow">
            PROJECT #{job.id}
          </p>

          <h1>Countertop quotation</h1>

          <p className="panel-description">
            Customer: {job.customerName}
          </p>
        </div>

        <span className="editor-tag">
          Draft quote
        </span>
      </div>

      <div className="editor-layout">
        <ConfigurationPanel
          config={config}
          onChange={setConfig}
        />

        <DrawingCanvas
          config={config}
          onToggleEdge={toggleEdge}
        />

        <QuoteSummary config={config} />
      </div>
    </div>
  );
}