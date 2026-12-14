import { useEffect, useState } from 'react';

import { loadMockPlaces } from './mockPlaces';
import type { Place, PlacesLoader } from './types';

type PlacesResource =
  { status: 'loading' } | { status: 'ready'; places: readonly Place[] } | { status: 'error' };

export function usePlaces(loader: PlacesLoader = loadMockPlaces) {
  const [resource, setResource] = useState<PlacesResource>({ status: 'loading' });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let cancelled = false;

    Promise.resolve()
      .then(loader)
      .then((places) => {
        if (!cancelled) setResource({ status: 'ready', places });
      })
      .catch(() => {
        if (!cancelled) setResource({ status: 'error' });
      });

    return () => {
      cancelled = true;
    };
  }, [attempt, loader]);

  return {
    resource,
    retry: () => {
      setResource({ status: 'loading' });
      setAttempt((current) => current + 1);
    },
  };
}
