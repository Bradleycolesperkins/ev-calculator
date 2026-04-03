"use client";

import { useState, useEffect, useCallback } from "react";

/**
 * Generic, SSR-safe localStorage hook.
 *
 * Initialises with `initialValue` on the server and during first render,
 * then syncs with localStorage inside useEffect (client-only).
 * This prevents Next.js hydration mismatches.
 */
export function useLocalStorage<T>(
  key: string,
  initialValue: T
): [T, (value: T | ((prev: T) => T)) => void] {
  // State starts with initialValue — safe for SSR
  const [storedValue, setStoredValue] = useState<T>(initialValue);

  // After mount, read the actual value from localStorage
  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const item = window.localStorage.getItem(key);
      if (item !== null) {
        setStoredValue(JSON.parse(item) as T);
      }
    } catch (error) {
      console.warn(`useLocalStorage: failed to read key "${key}"`, error);
    }
  }, [key]);

  const setValue = useCallback(
    (value: T | ((prev: T) => T)) => {
      setStoredValue((prev) => {
        const next = typeof value === "function" ? (value as (p: T) => T)(prev) : value;
        if (typeof window !== "undefined") {
          try {
            window.localStorage.setItem(key, JSON.stringify(next));
          } catch (error) {
            console.warn(`useLocalStorage: failed to write key "${key}"`, error);
          }
        }
        return next;
      });
    },
    [key]
  );

  return [storedValue, setValue];
}
