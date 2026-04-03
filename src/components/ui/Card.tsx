import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  glass?: boolean;
  onClick?: () => void;
}

export function Card({ children, className = "", glass = false, onClick }: CardProps) {
  const base = glass
    ? "glass-card rounded-2xl p-4"
    : "bg-surface border border-border rounded-2xl p-4 shadow-card";

  return (
    <div
      className={`${base} ${className}`}
      onClick={onClick}
      role={onClick ? "button" : undefined}
    >
      {children}
    </div>
  );
}
