import { ReactNode } from "react";

type BadgeVariant = "default" | "accent" | "success" | "warning" | "muted";

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const variants: Record<BadgeVariant, string> = {
  default: "bg-surface-2 text-text-secondary border border-border",
  accent: "bg-accent-muted text-accent border border-accent/20",
  success: "bg-emerald-950 text-emerald-400 border border-emerald-900",
  warning: "bg-amber-950 text-amber-400 border border-amber-900",
  muted: "bg-surface-2 text-text-muted border border-border-subtle",
};

export function Badge({ children, variant = "default", className = "" }: BadgeProps) {
  return (
    <span
      className={`
        inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium
        ${variants[variant]}
        ${className}
      `}
    >
      {children}
    </span>
  );
}
