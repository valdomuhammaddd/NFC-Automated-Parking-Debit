/**
 * MARKIR - Environment configuration
 * Uses EXPO_PUBLIC_* vars with app.json extra fallbacks.
 */

import Constants from 'expo-constants';

type AppEnvironment = 'development' | 'staging' | 'production';

const extra = Constants.expoConfig?.extra ?? {};

function resolveAppEnv(): AppEnvironment {
  const raw = process.env.EXPO_PUBLIC_APP_ENV ?? extra.appEnv;
  if (raw === 'staging' || raw === 'production' || raw === 'development') {
    return raw;
  }
  return __DEV__ ? 'development' : 'production';
}

export const env = {
  appEnv: resolveAppEnv(),
  sentryDsn:
    process.env.EXPO_PUBLIC_SENTRY_DSN ??
    (extra.sentryDsn as string | undefined) ??
    '',
  isDev: __DEV__,
} as const;
