/** Place name shown in the bottom-right corner of a full-bleed photo. */
export function PhotoCaption({ children }: { children: React.ReactNode }) {
  return (
    <span className="absolute right-4 bottom-3.5 rounded bg-surface-dark/60 px-2.5 py-1 text-sm text-on-dark">
      {children}
    </span>
  );
}
