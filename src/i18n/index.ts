/**
 * MARKIR i18n configuration
 */

import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import * as Localization from 'expo-localization';
import AsyncStorage from '@react-native-async-storage/async-storage';

import en from '../locales/en.json';
import id from '../locales/id.json';

const LANGUAGE_KEY = '@markir/language';

const deviceLang = Localization.getLocales()[0]?.languageCode ?? 'id';
const fallbackLng = deviceLang.startsWith('en') ? 'en' : 'id';

void i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    id: { translation: id },
  },
  lng: fallbackLng,
  fallbackLng: 'id',
  interpolation: { escapeValue: false },
  compatibilityJSON: 'v4',
});

export async function loadStoredLanguage(): Promise<void> {
  const stored = await AsyncStorage.getItem(LANGUAGE_KEY);
  if (stored === 'en' || stored === 'id') {
    await i18n.changeLanguage(stored);
  }
}

export async function setAppLanguage(lang: 'en' | 'id'): Promise<void> {
  await i18n.changeLanguage(lang);
  await AsyncStorage.setItem(LANGUAGE_KEY, lang);
}

export default i18n;
