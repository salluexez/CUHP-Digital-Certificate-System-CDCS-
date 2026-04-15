export function EmptyState({ title, description }) {
  return (
    <div className="editorial-card p-10">
      <h3 className="text-xl font-semibold tracking-[-0.03em]">{title}</h3>
      <p className="mt-3 max-w-lg text-sm leading-6 text-on-surface-variant">
        {description}
      </p>
    </div>
  );
}
