import { useQuery } from '@tanstack/react-query';

import {
  Link,
  useParams,
} from 'react-router-dom';

import { getJob } from '../api';

import {
  CountertopEditor,
} from '../components/CountertopEditor';

import '../styles/countertop.css';

export function JobPage() {
  const id = Number(useParams().id);

  const validId =
    Number.isInteger(id) && id > 0;

  const {
    data: job,
    error,
    isPending,
    isFetching,
    refetch,
  } = useQuery({
    queryKey: ['jobs', id],
    queryFn: () => getJob(id),
    enabled: validId,
    retry: 1,
  });

  if (!validId) {
    return (
      <section className="job-state-card">

        <h2>Invalid job</h2>

        <p>
          The requested job ID is not valid.
        </p>

        <Link
          to="/"
          className="job-back-link"
        >
          Back to jobs
        </Link>

      </section>
    );
  }

  if (isPending) {
    return (
      <section
        className="job-state-card"
        role="status"
      >

        <span className="job-loading-spinner" />

        <h2>Loading countertop design</h2>

        <p>
          Retrieving your job details...
        </p>

      </section>
    );
  }

  if (error && !job) {
    return (
      <section
        className="job-state-card"
        role="alert"
      >

        <h2>Unable to load job</h2>

        <p>{error.message}</p>

        <p>
          Check that the backend API is running
          and try again.
        </p>

        <button
          type="button"
          className="editor-primary-button"
          onClick={() => void refetch()}
          disabled={isFetching}
        >
          {isFetching
            ? 'Retrying...'
            : 'Try again'}
        </button>

        <Link
          to="/"
          className="job-back-link"
        >
          Back to jobs
        </Link>

      </section>
    );
  }

  if (!job) {
    return (
      <section className="job-state-card">
        <h2>Job not found</h2>
        <Link to="/">Back to jobs</Link>
      </section>
    );
  }

  return (
    <CountertopEditor
      key={job.id}
      job={job}
    />
  );
}