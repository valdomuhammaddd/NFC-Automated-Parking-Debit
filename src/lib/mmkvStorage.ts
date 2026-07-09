/**
 * MARKIR - MMKV sync storage adapter for React Query persistence
 * Lazy-init + memory fallback to avoid native crash on startup.
 */

import { Platform } from 'react-native';
import type { SyncStorageAdapter } from './mmkvStorage.types';

export type { SyncStorageAdapter } from './mmkvStorage.types';

const memoryStore = new Map<string, string>();

function createMemoryStorage(): SyncStorageAdapter {
  return {
    setItem: (key, value) => {
      memoryStore.set(key, value);
    },
    getItem: (key) => memoryStore.get(key) ?? null,
    removeItem: (key) => {
      memoryStore.delete(key);
    },
  };
}

let cachedStorage: SyncStorageAdapter | null = null;

function createMmkvStorage(): SyncStorageAdapter {
  const { createMMKV } = require('react-native-mmkv') as typeof import('react-native-mmkv');
  const mmkv = createMMKV({ id: 'markir-query-cache' });

  return {
    setItem: (key, value) => {
      mmkv.set(key, value);
    },
    getItem: (key) => mmkv.getString(key) ?? null,
    removeItem: (key) => {
      mmkv.remove(key);
    },
  };
}

function resolveStorage(): SyncStorageAdapter {
  if (cachedStorage) {
    return cachedStorage;
  }

  if (Platform.OS === 'web') {
    cachedStorage = createMemoryStorage();
    return cachedStorage;
  }

  try {
    cachedStorage = createMmkvStorage();
  } catch (error) {
    if (__DEV__) {
      console.warn('[MMKV] Native storage unavailable, using in-memory cache:', error);
    }
    cachedStorage = createMemoryStorage();
  }

  return cachedStorage;
}

/** Sync storage used by TanStack Query persister (MMKV on native, in-memory fallback). */
export const mmkvSyncStorage: SyncStorageAdapter = {
  setItem: (key, value) => resolveStorage().setItem(key, value),
  getItem: (key) => resolveStorage().getItem(key),
  removeItem: (key) => resolveStorage().removeItem(key),
};
