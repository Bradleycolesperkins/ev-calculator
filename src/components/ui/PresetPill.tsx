"use client";

interface PresetPillProps {
  label: string;
  active?: boolean;
  onClick: () => void;
}

export function PresetPill({ label, active = false, onClick }: PresetPillProps) {
  return (
    <button
      onClick={onClick}
      className={`
        flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-medium
        transition-all duration-150 scroll-snap-align-start select-none
        active:scale-95
        ${active
          ? "bg-accent text-white shadow-glow-sm"
          : "bg-surface-2 text-text-secondary border border-border hover:border-accent/40 hover:text-text-primary"
        }
      `}
    >
      {label}
    </button>
  );
}

interface PresetRowProps {
  children: React.ReactNode;
  label?: string;
}

export function PresetRow({ children, label }: PresetRowProps) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <span className="text-xs text-text-muted uppercase tracking-wider">{label}</span>
      )}
      <div
        className="flex gap-2 overflow-x-auto pb-1"
        style={{ scrollSnapType: "x mandatory", WebkitOverflowScrolling: "touch" }}
      >
        <div className="flex gap-2 px-0.5">
          {children}
        </div>
      </div>
    </div>
  );
}
