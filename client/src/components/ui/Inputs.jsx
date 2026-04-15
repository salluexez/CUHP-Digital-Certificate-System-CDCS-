import { forwardRef } from "react";

export const TextInput = forwardRef(function TextInput(
  { label, error, ...props },
  ref,
) {
  return (
    <label className="block space-y-2">
      <span className="text-xs font-medium uppercase tracking-[0.16em] text-on-surface-variant">
        {label}
      </span>
      <input ref={ref} className="editorial-input" {...props} />
      {error ? <span className="text-sm text-error">{error}</span> : null}
    </label>
  );
});

export const SelectInput = forwardRef(function SelectInput(
  { label, error, children, ...props },
  ref,
) {
  return (
    <label className="block space-y-2">
      <span className="text-xs font-medium uppercase tracking-[0.16em] text-on-surface-variant">
        {label}
      </span>
      <select ref={ref} className="editorial-input" {...props}>
        {children}
      </select>
      {error ? <span className="text-sm text-error">{error}</span> : null}
    </label>
  );
});

export const TextArea = forwardRef(function TextArea(
  { label, error, ...props },
  ref,
) {
  return (
    <label className="block space-y-2">
      <span className="text-xs font-medium uppercase tracking-[0.16em] text-on-surface-variant">
        {label}
      </span>
      <textarea ref={ref} className="editorial-input min-h-28 resize-y" {...props} />
      {error ? <span className="text-sm text-error">{error}</span> : null}
    </label>
  );
});
