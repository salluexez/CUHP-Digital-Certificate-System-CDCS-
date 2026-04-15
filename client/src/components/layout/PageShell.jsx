export function PageShell({ eyebrow, title, description, actions, children }) {
  return (
    <div className="editorial-shell">
      <div className="mx-auto max-w-7xl px-5 py-6 md:px-8 md:py-10">
        <div className="grid gap-10 lg:grid-cols-[280px_minmax(0,1fr)]">
          <aside className="rounded-[2rem] bg-surface-low px-6 py-8">
            <p className="text-xs uppercase tracking-[0.2em] text-on-surface-variant">
              {eyebrow}
            </p>
            <h1 className="mt-6 text-4xl font-semibold tracking-[-0.04em] text-on-surface md:text-5xl">
              {title}
            </h1>
            <p className="mt-4 max-w-xs text-sm leading-6 text-on-surface-variant">
              {description}
            </p>
            {actions ? <div className="mt-8">{actions}</div> : null}
          </aside>

          <main className="space-y-8">{children}</main>
        </div>
      </div>
    </div>
  );
}
