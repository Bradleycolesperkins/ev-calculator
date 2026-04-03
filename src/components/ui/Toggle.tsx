"use client";

interface ToggleProps {
  leftLabel: string;
  rightLabel: string;
  value: "left" | "right";
  onChange: (value: "left" | "right") => void;
  leftIcon?: string;
  rightIcon?: string;
}

export function Toggle({ leftLabel, rightLabel, value, onChange, leftIcon, rightIcon }: ToggleProps) {
  return (
    <div className="flex rounded-xl bg-surface-2 border border-border p-0.5 gap-0.5">
      <button
        onClick={() => onChange("left")}
        className={`
          flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-[10px] text-sm font-medium
          transition-all duration-200
          ${value === "left"
            ? "bg-surface-3 text-text-primary shadow-sm"
            : "text-text-muted hover:text-text-secondary"
          }
        `}
      >
        {leftIcon && <span>{leftIcon}</span>}
        {leftLabel}
      </button>
      <button
        onClick={() => onChange("right")}
        className={`
          flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-[10px] text-sm font-medium
          transition-all duration-200
          ${value === "right"
            ? "bg-surface-3 text-text-primary shadow-sm"
            : "text-text-muted hover:text-text-secondary"
          }
        `}
      >
        {rightIcon && <span>{rightIcon}</span>}
        {rightLabel}
      </button>
    </div>
  );
}
