import { useCallback, useEffect, useState } from 'react';
import { FALLBACK_PINNED_REPOS, enrichRepo } from '../data/pinnedFallback';

const BACKEND_PINNED_URL = 'https://portfolio-2-o9qk.onrender.com/github/pinned';

export function usePinnedRepos() {
  const [repos, setRepos] = useState(() => FALLBACK_PINNED_REPOS.map(enrichRepo));
  const [syncState, setSyncState] = useState('syncing'); // 'syncing' | 'live' | 'snapshot'
  const [fetchedAt, setFetchedAt] = useState(null);

  const sync = useCallback(async (signal) => {
    setSyncState('syncing');
    const endpoints = ['/api/pinned-repos', BACKEND_PINNED_URL];

    for (const url of endpoints) {
      try {
        const res = await fetch(url, { signal });
        if (!res.ok) continue;
        const data = await res.json();
        if (Array.isArray(data?.repos) && data.repos.length > 0) {
          setRepos(data.repos.map(enrichRepo));
          setFetchedAt(data.fetchedAt || new Date().toISOString());
          setSyncState('live');
          return;
        }
      } catch (err) {
        if (err.name === 'AbortError') return;
      }
    }

    setSyncState('snapshot');
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    sync(controller.signal);
    return () => controller.abort();
  }, [sync]);

  const refresh = useCallback(() => {
    const controller = new AbortController();
    sync(controller.signal);
  }, [sync]);

  return { repos, syncState, fetchedAt, refresh };
}
