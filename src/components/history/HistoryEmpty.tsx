export function HistoryEmpty() {
  return (
    <div className="flex flex-col items-center justify-center py-10 text-center gap-2">
      <span className="text-3xl">⚡</span>
      <p className="text-sm font-medium text-text-secondary">No saved sessions yet</p>
      <p className="text-xs text-text-muted">
        Calculate a session and tap &ldquo;Save session&rdquo; to record it here.
      </p>
    </div>
  );
}
