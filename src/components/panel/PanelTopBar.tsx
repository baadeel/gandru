type PanelTopBarProps = {
  /** Breadcrumb-like trail, e.g. "Artículos / Nuevo artículo". */
  trail: React.ReactNode;
  /** Short save status announced to screen readers. */
  status?: string;
  actions?: React.ReactNode;
};

/** White bar above the work area with the trail, save status and main actions. */
export function PanelTopBar({ trail, status, actions }: PanelTopBarProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-surface px-5 py-4 sm:px-8">
      <span className="text-ink-muted">
        {trail}
        <span role="status" className="ml-2.5 font-bold text-ink">
          {status}
        </span>
      </span>
      {actions && <div className="flex flex-wrap gap-2.5">{actions}</div>}
    </div>
  );
}
