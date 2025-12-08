// LocalStorage utilities for form data
// Centralized storage management for InsightAIP forms

export const STORAGE_KEYS = {
  NAME: 'insightaip_name',
  EMAIL: 'insightaip_email',
  ISSUE: 'insightaip_issue',
} as const;

// Save to localStorage with error handling
export const saveToStorage = (key: string, value: string): boolean => {
  try {
    localStorage.setItem(key, value);
    return true;
  } catch (error) {
    console.error(`Error saving to localStorage (${key}):`, error);
    return false;
  }
};

// Get from localStorage with error handling
export const getFromStorage = (key: string): string => {
  try {
    return localStorage.getItem(key) || '';
  } catch (error) {
    console.error(`Error reading from localStorage (${key}):`, error);
    return '';
  }
};

// Clear specific keys
export const clearFormData = (): boolean => {
  try {
    Object.values(STORAGE_KEYS).forEach(key => {
      localStorage.removeItem(key);
    });
    return true;
  } catch (error) {
    console.error('Error clearing localStorage:', error);
    return false;
  }
};

// Check if user has filled previous forms
export const hasStoredData = (): {
  hasNameEmail: boolean;
  hasIssue: boolean;
  hasSomeData: boolean;
} => {
  const name = getFromStorage(STORAGE_KEYS.NAME);
  const email = getFromStorage(STORAGE_KEYS.EMAIL);
  const issue = getFromStorage(STORAGE_KEYS.ISSUE);

  return {
    hasNameEmail: !!(name && email),
    hasIssue: !!issue,
    hasSomeData: !!(name || email || issue),
  };
};

// Get all stored form data
export const getAllStoredData = () => {
  return {
    name: getFromStorage(STORAGE_KEYS.NAME),
    email: getFromStorage(STORAGE_KEYS.EMAIL),
    issue: getFromStorage(STORAGE_KEYS.ISSUE),
  };
};
