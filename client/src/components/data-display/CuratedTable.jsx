export function CuratedTable({ columns, rows, emptyText, renderRow }) {
  if (!rows.length) {
    return (
      <div className="editorial-card p-8 text-sm text-on-surface-variant">
        {emptyText}
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-12 gap-3 px-4 text-xs uppercase tracking-[0.14em] text-on-surface-variant">
        {columns.map((column) => (
          <div key={column.label} className={column.className}>
            {column.label}
          </div>
        ))}
      </div>
      {rows.map(renderRow)}
    </div>
  );
}
