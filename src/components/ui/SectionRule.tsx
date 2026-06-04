export function SectionRule({ onDark = false }: { onDark?: boolean }) {
  return (
    <div
      className={onDark ? "rule-thick-on-dark" : "rule-thick"}
      role="separator"
      aria-hidden
    />
  );
}
