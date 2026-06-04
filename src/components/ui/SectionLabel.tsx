export function SectionLabel({
  children,
  fig,
  onDark = false,
}: {
  children: React.ReactNode;
  fig?: string;
  onDark?: boolean;
}) {
  return (
    <p
      className={`label-mono flex flex-wrap items-center gap-3 ${onDark ? "text-saffron" : "text-saffron-dim"}`}
    >
      {fig && (
        <span className={onDark ? "text-ink-faint" : "text-ink-muted"}>{fig}</span>
      )}
      <span className="h-px w-8 bg-current opacity-30" aria-hidden />
      {children}
    </p>
  );
}
