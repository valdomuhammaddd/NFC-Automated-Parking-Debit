/**
 * MARKIR - React Query provider with MMKV-backed offline cache
 */

import React from 'react';
import { PersistQueryClientProvider } from '@tanstack/react-query-persist-client';
import { createSyncStoragePersister } from '@tanstack/query-sync-storage-persister';
import { queryClient } from '../lib/queryClient';
import { mmkvSyncStorage } from '../lib/mmkvStorage';

const CACHE_KEY = 'MARKIR_QUERY_CACHE_V1';
const MAX_AGE_MS = 1000 * 60 * 60 * 24;

const persister = createSyncStoragePersister({
  storage: mmkvSyncStorage,
  key: CACHE_KEY,
});

interface AppQueryProviderProps {
  children: React.ReactNode;
}

export function AppQueryProvider({ children }: AppQueryProviderProps) {
  return (
    <PersistQueryClientProvider
      client={queryClient}
      persistOptions={{
        persister,
        maxAge: MAX_AGE_MS,
        dehydrateOptions: {
          shouldDehydrateQuery: (query) => query.state.status === 'success',
        },
      }}
    >
      {children}
    </PersistQueryClientProvider>
  );
}
