/**
 * MARKIR - Remote App Config (Supabase app_config + local fallback)
 */

import { supabase } from '../config/supabaseClient';

export interface AppConfig {
  parking_tariff: number;
  maintenance_mode: boolean;
  min_topup_amount: number;
}

export const DEFAULT_APP_CONFIG: AppConfig = {
  parking_tariff: 3000,
  maintenance_mode: false,
  min_topup_amount: 10000,
};

let cachedAppConfig: AppConfig = { ...DEFAULT_APP_CONFIG };

export function getCachedAppConfig(): AppConfig {
  return cachedAppConfig;
}

export function setCachedAppConfig(config: AppConfig): void {
  cachedAppConfig = config;
}

function parseConfigValue(key: string, rawValue: string): Partial<AppConfig> {
  const value = rawValue.trim();

  switch (key) {
    case 'parking_tariff': {
      const parsed = Number(value);
      return Number.isFinite(parsed) && parsed >= 0
        ? { parking_tariff: parsed }
        : {};
    }
    case 'maintenance_mode': {
      const normalized = value.toLowerCase();
      return {
        maintenance_mode: normalized === 'true' || normalized === '1' || normalized === 'yes',
      };
    }
    case 'min_topup_amount': {
      const parsed = Number(value);
      return Number.isFinite(parsed) && parsed > 0
        ? { min_topup_amount: parsed }
        : {};
    }
    default:
      return {};
  }
}

function mergeConfigRows(rows: Array<{ key: string; value: string }>): AppConfig {
  return rows.reduce<AppConfig>(
    (config, row) => ({
      ...config,
      ...parseConfigValue(row.key, row.value),
    }),
    { ...DEFAULT_APP_CONFIG }
  );
}

export async function fetchAppConfig(): Promise<AppConfig> {
  const { data, error } = await supabase.from('app_config').select('key, value');

  if (error) {
    if (__DEV__) {
      console.warn('[configService] Remote fetch failed, using fallback:', error.message);
    }
    setCachedAppConfig({ ...DEFAULT_APP_CONFIG });
    return { ...DEFAULT_APP_CONFIG };
  }

  const merged = mergeConfigRows(data ?? []);
  setCachedAppConfig(merged);
  return merged;
}

export function getParkingTariff(): number {
  return getCachedAppConfig().parking_tariff;
}

export function getMinTopUpAmount(): number {
  return getCachedAppConfig().min_topup_amount;
}

export function isMaintenanceMode(): boolean {
  return getCachedAppConfig().maintenance_mode;
}
