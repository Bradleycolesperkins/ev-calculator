"use client";

import Link from "next/link";
import { CompareLayout } from "@/components/compare/CompareLayout";
import { Button } from "@/components/ui/Button";

export default function ComparePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-md">
        <div className="max-w-2xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-6 h-6 bg-accent rounded-md flex items-center justify-center flex-shrink-0">
                <span className="text-white text-xs font-bold">⚡</span>
              </div>
              <span className="text-sm font-semibold text-text-primary">EV Charge</span>
            </Link>
          </div>
          <Link href="/">
            <Button variant="ghost" size="sm">
              ← Calculator
            </Button>
          </Link>
        </div>
      </header>

      {/* Page header */}
      <div className="max-w-2xl mx-auto px-4 pt-5 pb-2">
        <h1 className="text-lg font-bold text-text-primary">Compare chargers</h1>
        <p className="text-sm text-text-muted mt-0.5">
          See which charger is cheaper and faster for your session.
        </p>
      </div>

      {/* Main content */}
      <main className="max-w-2xl mx-auto px-4 py-4 pb-20">
        <CompareLayout />
      </main>
    </div>
  );
}
