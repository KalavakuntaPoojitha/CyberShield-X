export function LoadingScreen() {
  return (
    <div className="flex items-center justify-center h-full min-h-[400px]" role="status" aria-label="Loading content">
      <div className="flex flex-col items-center gap-3">
        <div className="w-8 h-8 border-2 border-dark-600 border-t-accent-500 rounded-full animate-spin" />
        <span className="text-sm text-dark-400">Loading...</span>
      </div>
    </div>
  );
}
