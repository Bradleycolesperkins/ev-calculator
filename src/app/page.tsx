"use client";

import { useState } from "react";
import Link from "next/link";
import { useCalculator } from "@/hooks/useCalculator";
import { useHistory } from "@/hooks/useHistory";
import { useVehiclePresets } from "@/hooks/useVehiclePresets";
import { CalculatorForm } from "@/components/calculator/CalculatorForm";
import { ResultsPanel } from "@/components/results/ResultsPanel";
import { HistoryPanel } from "@/components/history/HistoryPanel";
import { VehiclePresetModal } from "@/components/presets/VehiclePresetModal";
import { Button } from "@/components/ui/Button";
import type { SessionRecord } from "@/types";

export default function Home() {
  const { allPresets, addPreset } = useVehiclePresets();
  const {
    inputs,
    results,
    updateInput,
    applyVehiclePreset,
    loadInputs,
    isValid,
    validationError,
    costVsPriceData,
    timeVsSpeedData,
    sessionBreakdownData,
  } = useCalculator();

  const { sessions, saveSession, deleteSession, clearAll, reRunSession } = useHistory();
  const [vehicleModalOpen, setVehicleModalOpen] = useState(false);

  const currentVehicle = allPresets.find((p) => p.id === inputs.vehicleId);

  const handleSave = () => {
    if (!results || !isValid) return;
    saveSession(inputs, results, currentVehicle?.name ?? "Unknown vehicle");
  };

  const handleReRun = (session: SessionRecord) => {
    const restored = reRunSession(session);
    loadInputs(restored);
    // Scroll to top on mobile
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-md">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-6 h-6 bg-accent rounded-md flex items-center justify-center flex-shrink-0">
              <span className="text-white text-xs font-bold">⚡</span>
            </div>
            <span className="text-sm font-semibold text-text-primary">EV Charge</span>
          </div>
          <nav className="flex items-center gap-2">
            <Link href="/compare">
              <Button variant="ghost" size="sm">
                Compare
              </Button>
            </Link>
          </nav>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-4xl mx-auto px-4 py-5 pb-20">
        {/* Desktop: two-column layout. Mobile: stacked. */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-start">
          {/* Left: Calculator form */}
          <div className="flex flex-col gap-4">
            <CalculatorForm
              inputs={inputs}
              vehiclePresets={allPresets}
              validationError={validationError}
              onUpdate={updateInput}
              onVehicleSelect={applyVehiclePreset}
              onManageVehicles={() => setVehicleModalOpen(true)}
            />
          </div>

          {/* Right: Results */}
          <div className="flex flex-col gap-4">
            {isValid && results ? (
              <ResultsPanel
                results={results}
                inputs={inputs}
                vehicleName={currentVehicle?.name ?? "Your EV"}
                costVsPriceData={costVsPriceData}
                timeVsSpeedData={timeVsSpeedData}
                sessionBreakdownData={sessionBreakdownData}
                onSave={handleSave}
              />
            ) : (
              <div className="flex flex-col items-center justify-center py-16 text-center gap-3 border border-border rounded-2xl bg-surface">
                <span className="text-4xl">⚡</span>
                <p className="text-sm text-text-secondary font-medium">
                  Results will appear here
                </p>
                <p className="text-xs text-text-muted max-w-[200px]">
                  {validationError ?? "Enter your session details on the left to get started."}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* History panel — full width below the main content */}
        <div className="mt-5">
          <HistoryPanel
            sessions={sessions}
            onDelete={deleteSession}
            onReRun={handleReRun}
            onClearAll={clearAll}
          />
        </div>
      </main>

      {/* Vehicle preset modal */}
      <VehiclePresetModal
        isOpen={vehicleModalOpen}
        onClose={() => setVehicleModalOpen(false)}
        onAdd={addPreset}
      />
    </div>
  );
}
