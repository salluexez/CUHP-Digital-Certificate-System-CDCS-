export function StatCard({ label, value, hint }) {
  return (
    <div className="editorial-card p-6">
      <p className="text-xs uppercase tracking-[0.16em] text-on-surface-variant">
        {label}
      </p>
      <p className="mt-6 text-4xl font-semibold tracking-[-0.05em]">{value}</p>
      {hint ? <p className="mt-3 text-sm text-on-surface-variant">{hint}</p> : null}
    </div>
  );
}
