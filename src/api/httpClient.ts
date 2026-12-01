import { ApiError, NetworkError } from './errors';

const API_BASE_URL = '/api';

export async function getJson<T>(path: string, signal?: AbortSignal): Promise<T> {
  const response = await sendRequest(path, { signal });

  if (!response.ok) {
    throw new ApiError(response.status, `GET ${path} failed with status ${response.status}`);
  }

  return (await response.json()) as T;
}

async function sendRequest(path: string, init: RequestInit): Promise<Response> {
  try {
    return await fetch(`${API_BASE_URL}${path}`, init);
  } catch (error) {
    if (isAbortError(error)) {
      throw error;
    }
    throw new NetworkError(`Could not reach the server: ${path}`, { cause: error });
  }
}

function isAbortError(error: unknown): boolean {
  return error instanceof DOMException && error.name === 'AbortError';
}
