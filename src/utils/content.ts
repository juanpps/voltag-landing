import defaultPlans from '../data/plans.json';
import defaultPromotions from '../data/promotions.json';
import defaultSettings from '../data/settings.json';

// Storage keys for client-side persistence
const KEYS = {
  PLANS: 'voltag_cms_plans',
  PROMOTIONS: 'voltag_cms_promotions',
  SETTINGS: 'voltag_cms_settings',
  AUTH: 'voltag_cms_auth',
};

export const getPlans = () => {
  if (typeof window !== 'undefined') {
    try {
      const stored = localStorage.getItem(KEYS.PLANS);
      if (stored) return JSON.parse(stored);
    } catch (e) {
      console.warn('LocalStorage error loading plans:', e);
    }
  }
  return defaultPlans;
};

export const getPromotions = () => {
  if (typeof window !== 'undefined') {
    try {
      const stored = localStorage.getItem(KEYS.PROMOTIONS);
      if (stored) return JSON.parse(stored);
    } catch (e) {
      console.warn('LocalStorage error loading promotions:', e);
    }
  }
  return defaultPromotions;
};

export const getSettings = () => {
  if (typeof window !== 'undefined') {
    try {
      const stored = localStorage.getItem(KEYS.SETTINGS);
      if (stored) return JSON.parse(stored);
    } catch (e) {
      console.warn('LocalStorage error loading settings:', e);
    }
  }
  return defaultSettings;
};

export { defaultPlans, defaultPromotions, defaultSettings };
