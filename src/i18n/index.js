// i18n/index.js
// Simple i18n utility for language switching and translation lookup

import en from './locales/en/translation.json';
import kn from './locales/kn/translation.json';

const LANG_KEY = 'kisanvista_lang';
const translations = { en, kn };

// Get current language from localStorage or default to 'en'
export function getCurrentLang() {
  return localStorage.getItem(LANG_KEY) || 'en';
}

// Set language and reload
export function setLang(lang) {
  localStorage.setItem(LANG_KEY, lang);
  window.location.reload();
}

// Translation function
export function t(key) {
  const lang = getCurrentLang();
  return translations[lang][key] || translations['en'][key] || key;
}
