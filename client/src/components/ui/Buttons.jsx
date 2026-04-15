export function PrimaryButton({ className = "", ...props }) {
  return (
    <button
      className={`rounded-2xl bg-atmospheric px-5 py-3 text-sm font-semibold text-white transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-60 ${className}`}
      {...props}
    />
  );
}

export function SecondaryButton({ className = "", ...props }) {
  return (
    <button
      className={`rounded-2xl bg-surface-high px-5 py-3 text-sm font-medium text-on-surface transition hover:bg-surface-lowest ${className}`}
      {...props}
    />
  );
}
