import { ApiError, NetworkError } from './errors';

const API_BASE_URL = '/api';

export async function getJson<T>(path: string, signal?: AbortSignal): Promise<T> {
  const response = await sendRequest(path, { signal });
  return parseJson<T>(response, 'GET', path);
}

export async function postJson<T>(path: string, body: unknown): Promise<T> {
  const response = await sendRequest(path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  return parseJson<T>(response, 'POST', path);
}

async function parseJson<T>(response: Response, method: string, path: string): Promise<T> {
  if (!response.ok) {
    throw new ApiError(response.status, `${method} ${path} failed with status ${response.status}`);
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
