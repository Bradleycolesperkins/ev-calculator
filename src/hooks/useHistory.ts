"use client";

import { useCallback } from "react";
import { useLocalStorage } from "./useLocalStorage";
import type { SessionRecord, StoredHistory, CalculatorInputs, ChargingResults } from "@/types";

const STORAGE_KEY = "ev_calc_history";
const MAX_SESSIONS = 50;
const INITIAL_STORAGE: StoredHistory = { version: 1, sessions: [] };

export interface UseHistoryReturn {
  sessions: SessionRecord[];
  saveSession: (
    inputs: CalculatorInputs,
    results: ChargingResults,
    vehicleName: string
  ) => void;
  deleteSession: (id: string) => void;
  clearAll: () => void;
  reRunSession: (session: SessionRecord) => CalculatorInputs;
}

export function useHistory(): UseHistoryReturn {
  const [stored, setStored] = useLocalStorage<StoredHistory>(
    STORAGE_KEY,
    INITIAL_STORAGE
  );

  const saveSession = useCallback(
    (inputs: CalculatorInputs, results: ChargingResults, vehicleName: string) => {
      const record: SessionRecord = {
        id: crypto.randomUUID(),
        savedAt: new Date().toISOString(),
        inputs,
        results,
        vehicleName,
      };
      setStored((prev) => {
        const sessions = [record, ...prev.sessions];
        // Cap at MAX_SESSIONS (FIFO — remove oldest)
        return { ...prev, sessions: sessions.slice(0, MAX_SESSIONS) };
      });
    },
    [setStored]
  );

  const deleteSession = useCallback(
    (id: string) => {
      setStored((prev) => ({
        ...prev,
        sessions: prev.sessions.filter((s) => s.id !== id),
      }));
    },
    [setStored]
  );

  const clearAll = useCallback(() => {
    setStored(INITIAL_STORAGE);
  }, [setStored]);

  // Returns the inputs from the session so the caller can load them
  const reRunSession = useCallback((session: SessionRecord): CalculatorInputs => {
    return { ...session.inputs };
  }, []);

  return {
    sessions: stored.sessions,
    saveSession,
    deleteSession,
    clearAll,
    reRunSession,
  };
}
