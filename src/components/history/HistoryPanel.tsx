"use client";

import { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { HistoryItem } from "./HistoryItem";
import { HistoryEmpty } from "./HistoryEmpty";
import type { SessionRecord, CalculatorInputs } from "@/types";

interface HistoryPanelProps {
  sessions: SessionRecord[];
  onDelete: (id: string) => void;
  onReRun: (session: SessionRecord) => void;
  onClearAll: () => void;
}

export function HistoryPanel({ sessions, onDelete, onReRun, onClearAll }: HistoryPanelProps) {
  const [open, setOpen] = useState(false);

  return (
    <Card>
      <div className="flex flex-col gap-3">
        {/* Header */}
        <button
          onClick={() => setOpen((o) => !o)}
          className="flex items-center justify-between w-full text-left"
        >
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-text-muted uppercase tracking-widest">
              Session history
            </span>
            {sessions.length > 0 && (
              <span className="px-1.5 py-0.5 bg-surface-2 rounded-full text-xs text-text-muted border border-border">
                {sessions.length}
              </span>
            )}
          </div>
          <span className="text-text-muted text-sm">{open ? "▲" : "▼"}</span>
        </button>

        {open && (
          <div className="flex flex-col gap-2 animate-fade-in">
            {sessions.length === 0 ? (
              <HistoryEmpty />
            ) : (
              <>
                <div
                  className="flex flex-col gap-2 max-h-[400px] overflow-y-auto scrollbar-dark pr-0.5"
                >
                  {sessions.map((session) => (
                    <HistoryItem
                      key={session.id}
                      session={session}
                      onDelete={() => onDelete(session.id)}
                      onReRun={() => onReRun(session)}
                    />
                  ))}
                </div>
                {sessions.length > 0 && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={onClearAll}
                    className="text-text-muted self-end"
                  >
                    Clear all
                  </Button>
                )}
              </>
            )}
          </div>
        )}
      </div>
    </Card>
  );
}
