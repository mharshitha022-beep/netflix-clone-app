import { useState, useEffect, useCallback } from 'react';
import { MY_LIST_KEY } from '../utils/constants';

/**
 * Hook for managing My List (Recently Watched) in localStorage
 */
export function useMyList() {
  const [myList, setMyList] = useState([]);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(MY_LIST_KEY);
      setMyList(stored ? JSON.parse(stored) : []);
    } catch {
      setMyList([]);
    }
  }, []);

  const saveToStorage = useCallback((list) => {
    localStorage.setItem(MY_LIST_KEY, JSON.stringify(list));
    setMyList(list);
  }, []);

  const addToList = useCallback(
    (movie) => {
      const list = [...myList];
      const exists = list.find((m) => m.imdbID === movie.imdbID);
      if (!exists) {
        const updated = [{ ...movie, addedAt: Date.now() }, ...list];
        saveToStorage(updated);
        return true;
      }
      return false;
    },
    [myList, saveToStorage]
  );

  const removeFromList = useCallback(
    (imdbID) => {
      const updated = myList.filter((m) => m.imdbID !== imdbID);
      saveToStorage(updated);
    },
    [myList, saveToStorage]
  );

  const isInList = useCallback(
    (imdbID) => myList.some((m) => m.imdbID === imdbID),
    [myList]
  );

  return { myList, addToList, removeFromList, isInList };
}
