/**
 * MARKIR - App config query hook (1 hour stale time)
 */

import { useQuery } from '@tanstack/react-query';
import { fetchAppConfig, getCachedAppConfig, type AppConfig } from '../../services/configService';
import { queryKeys } from '../../lib/queryKeys';

const ONE_HOUR_MS = 1000 * 60 * 60;

export function useAppConfigQuery() {
  return useQuery<AppConfig, Error>({
    queryKey: queryKeys.appConfig(),
    queryFn: fetchAppConfig,
    staleTime: ONE_HOUR_MS,
    gcTime: ONE_HOUR_MS * 2,
    networkMode: 'offlineFirst',
    retry: 2,
    retryDelay: 1000,
    initialData: getCachedAppConfig(),
  });
}

export function useAppConfig() {
  const query = useAppConfigQuery();
  return {
    ...query,
    config: query.data ?? getCachedAppConfig(),
  };
}
