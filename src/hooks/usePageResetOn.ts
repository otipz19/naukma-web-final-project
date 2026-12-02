import { useState } from 'react';

export function usePageResetOn(resetKey: string): [number, (page: number) => void] {
  const [page, setPage] = useState(1);
  const [previousResetKey, setPreviousResetKey] = useState(resetKey);

  if (resetKey !== previousResetKey) {
    setPreviousResetKey(resetKey);
    setPage(1);
  }

  return [page, setPage];
}
