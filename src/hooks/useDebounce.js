import { useState, useEffect, useCallback } from 'react';

/**
 * Debounce a value - useful for search inputs
 * @param {*} value - Value to debounce
 * @param {number} delay - Delay in ms
 */
export function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}
