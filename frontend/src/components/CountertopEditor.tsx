import { useState } from 'react';
import { PrintQuote } from './PrintQuote';

import {
  useMutation,
  useQueryClient,
} from '@tanstack/react-query';

import {
  updateJob,
  type Job,
} from '../api';

import {
  ConfigurationPanel,
  type CountertopConfig,
} from './ConfigurationPanel';

import { DrawingCanvas } from './DrawingCanvas';

import { QuoteSummary } from './QuoteSummary';

import {
  restoreConfiguration,
  createSavePayload,
} from '../utils/quoteStorage';

import {
  validateQuote,
  formatCurrency,
} from '../utils/pricing';

import '../styles/countertop.css';

type Props = {
  job: Job;
};

export function CountertopEditor({
  job,
}: Props) {
  const queryClient = useQueryClient();

  const [savedJob, setSavedJob] =
    useState<Job>(job);

  const [config, setConfig] =
    useState<CountertopConfig>(
      () => restoreConfiguration(job)
    );

  const [savedConfiguration, setSavedConfiguration] =
    useState<string | null>(
      job.configurationJson
        ? JSON.stringify(
            restoreConfiguration(job)
          )
        : null
    );

  const [saveMessage, setSaveMessage] =
    useState('');

  const [saveError, setSaveError] =
    useState('');

  const isDirty =
    JSON.stringify(config) !==
    savedConfiguration;

  const validationError =
    validateQuote(config);

  const saveMutation = useMutation({
    mutationFn: (
      configuration: CountertopConfig
    ) => {
      const payload = createSavePayload(
        savedJob,
        configuration
      );

      return updateJob(payload);
    },

    onMutate: () => {
      setSaveMessage('');
      setSaveError('');
    },

    onSuccess: (updatedJob, submittedConfig) => {
      setSavedJob(updatedJob);

      setSavedConfiguration(
        JSON.stringify(submittedConfig)
      );

      setSaveMessage(
        'Quote saved successfully.'
      );

      queryClient.setQueryData(
        ['jobs', updatedJob.id],
        updatedJob
      );

      void queryClient.invalidateQueries({
        queryKey: ['jobs'],
      });
    },

    onError: (error: Error) => {
      setSaveError(
        error.message ||
          'Unable to save quote.'
      );
    },
  });

  function handleConfigChange(
    nextConfig: CountertopConfig
  ) {
    setConfig(nextConfig);
    setSaveMessage('');
    setSaveError('');
  }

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

    setSaveMessage('');
    setSaveError('');
  }

  function handleSave() {
    if (saveMutation.isPending) return;

    if (validationError) {
      setSaveError(validationError);
      return;
    }

    saveMutation.mutate(config);
  }

  const status = saveMutation.isPending
    ? 'Saving...'
    : isDirty
      ? 'Unsaved changes'
      : 'Saved quote';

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

        <div className="editor-save-status">

          <span
            className={`save-status-badge ${
              saveMutation.isPending
                ? 'saving'
                : isDirty
                  ? 'unsaved'
                  : 'saved'
            }`}
          >
            <span className="status-dot" />
            {status}
          </span>

          {savedJob.updatedDate && (
            <small>
              Last saved:{' '}
              {new Date(
                savedJob.updatedDate
              ).toLocaleString()}
            </small>
          )}

          {typeof savedJob.estimatedTotal ===
            'number' && (
            <small>
              Saved total:{' '}
              {formatCurrency(
                savedJob.estimatedTotal
              )}
            </small>
          )}

        </div>

      </div>

      <div className="editor-layout">

        <ConfigurationPanel
          config={config}
          onChange={handleConfigChange}
        />

        <DrawingCanvas
          config={config}
          onToggleEdge={toggleEdge}
        />

        <QuoteSummary
          config={config}
          onSave={handleSave}
          isSaving={saveMutation.isPending}
          isDirty={isDirty}
          saveMessage={
            isDirty ? '' : saveMessage
          }
          saveError={saveError}
          onPrint={() => window.print()}
        />

      </div>

      <PrintQuote
  job={savedJob}
  config={config}
  isDirty={isDirty}
/>

    </div>
  );
}