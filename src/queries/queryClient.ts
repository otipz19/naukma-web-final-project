import { QueryClient } from '@tanstack/react-query';
import { ApiError } from '../api/errors';

const STALE_TIME_MS = 5 * 60 * 1000;
const MAX_RETRIES = 2;

function shouldRetry(failureCount: number, error: Error): boolean {
  const isClientError = error instanceof ApiError && error.isClientError;
  return !isClientError && failureCount < MAX_RETRIES;
}

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: STALE_TIME_MS,
      retry: shouldRetry,
    },
  },
});
