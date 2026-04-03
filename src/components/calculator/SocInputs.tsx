"use client";

import { Input } from "@/components/ui/Input";
import { PresetPill, PresetRow } from "@/components/ui/PresetPill";

const TARGET_PRESETS = [60, 70, 80, 90, 100];

interface SocInputsProps {
  currentSoc: number;
  targetSoc: number;
  onCurrentChange: (value: number) => void;
  onTargetChange: (value: number) => void;
  validationError?: string | null;
}

export function SocInputs({
  currentSoc,
  targetSoc,
  onCurrentChange,
  onTargetChange,
  validationError,
}: SocInputsProps) {
  const handleCurrentChange = (raw: string) => {
    const val = Math.min(100, Math.max(0, parseInt(raw) || 0));
    onCurrentChange(val);
  };

  const handleTargetChange = (raw: string) => {
    const val = Math.min(100, Math.max(0, parseInt(raw) || 0));
    onTargetChange(val);
  };

  const showError = validationError?.includes("%") ? validationError : undefined;

  return (
    <div className="flex flex-col gap-3">
      <div className="grid grid-cols-2 gap-3">
        <Input
          label="Current battery"
          suffix="%"
          type="number"
          min={0}
          max={100}
          value={currentSoc}
          onChange={(e) => handleCurrentChange(e.target.value)}
          inputMode="numeric"
          error={showError}
        />
        <Input
          label="Target battery"
          suffix="%"
          type="number"
          min={0}
          max={100}
          value={targetSoc}
          onChange={(e) => handleTargetChange(e.target.value)}
          inputMode="numeric"
        />
      </div>

      {/* Battery visualisation bar */}
      <div className="relative h-2 bg-surface-3 rounded-full overflow-hidden">
        <div
          className="absolute left-0 top-0 h-full bg-surface-3 rounded-full"
          style={{ width: `${currentSoc}%` }}
        />
        <div
          className="absolute top-0 h-full bg-accent rounded-full transition-all duration-300"
          style={{
            left: `${currentSoc}%`,
            width: `${Math.max(0, targetSoc - currentSoc)}%`,
          }}
        />
      </div>

      <PresetRow label="Quick targets">
        {TARGET_PRESETS.map((pct) => (
          <PresetPill
            key={pct}
            label={`${pct}%`}
            active={targetSoc === pct}
            onClick={() => onTargetChange(pct)}
          />
        ))}
      </PresetRow>
    </div>
  );
}
