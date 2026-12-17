type PlaceholderProps = {
  label?: string;
  className?: string;
  aspect?: string;
};

export function Placeholder({
  label,
  className = "",
  aspect = "aspect-video",
}: PlaceholderProps) {
  return (
    <div
      className={`flex items-center justify-center overflow-hidden rounded-xl bg-placeholder text-center text-xs font-medium uppercase tracking-wide text-muted ${aspect} ${className}`}
      aria-hidden={label ? undefined : true}
      role={label ? "img" : undefined}
      aria-label={label}
    >
      {label ? <span className="px-3">{label}</span> : null}
    </div>
  );
}
