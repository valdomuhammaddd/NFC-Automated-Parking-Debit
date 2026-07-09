/**
 * MARKIR - Sentry crash reporting with safe native fallback.
 * Uses @sentry/react-native directly (avoids sentry-expo version conflict).
 */

import { env } from '../config/env';

let initialized = false;
let sentryModule: typeof import('@sentry/react-native') | null = null;

function loadSentryModule(): typeof import('@sentry/react-native') | null {
  if (sentryModule) {
    return sentryModule;
  }
  try {
    sentryModule = require('@sentry/react-native') as typeof import('@sentry/react-native');
    return sentryModule;
  } catch (error) {
    if (__DEV__) {
      console.warn('[Sentry] Native module unavailable:', error);
    }
    return null;
  }
}

export function initSentry(): void {
  if (initialized) {
    return;
  }
  initialized = true;

  if (!env.sentryDsn) {
    if (__DEV__) {
      console.warn('[Sentry] EXPO_PUBLIC_SENTRY_DSN not set — crash reporting disabled.');
    }
    return;
  }

  try {
    const Sentry = loadSentryModule();
    if (!Sentry) {
      return;
    }

    Sentry.init({
      dsn: env.sentryDsn,
      environment: env.appEnv,
      debug: __DEV__,
      tracesSampleRate: env.appEnv === 'production' ? 0.2 : 1.0,
      enableNative: true,
      enableNativeCrashHandling: true,
    });
  } catch (error) {
    if (__DEV__) {
      console.warn('[Sentry] Init failed — crash reporting disabled:', error);
    }
  }
}

export function captureException(error: unknown): void {
  try {
    const Sentry = loadSentryModule();
    Sentry?.captureException(error);
  } catch {
    // Never throw from crash reporter
  }
}

export { loadSentryModule as Sentry };
