import { useState, useEffect } from 'react';

/**
 * Custom hook to manage state in localStorage
 * @param {string} key - The localStorage key
 * @param {any} initialValue - The fallback value if key doesn't exist
 */
export default function useLocalStorage(key, initialValue) {
  // Retrieve stored value
  const [value, setValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  // Keep localStorage in sync with the state
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(`Error setting localStorage key "${key}":`, error);
    }
  }, [key, value]);

  return [value, setValue];
}
