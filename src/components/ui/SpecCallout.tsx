export function SpecCallout({
  value,
  label,
  fig,
  large = false,
  onDark = true,
}: {
  value: string;
  label: string;
  fig: string;
  large?: boolean;
  onDark?: boolean;
}) {
  return (
    <div className={`spec-callout ${onDark ? "text-linen" : "text-ink"}`}>
      <span className="label-mono opacity-60">{fig}</span>
      <div className="flex items-end gap-3">
        <div className={`spec-circle ${large ? "spec-circle-lg" : ""}`}>{value}</div>
        <div className="mb-3 flex flex-col gap-1">
          <span className="spec-leader w-12" aria-hidden />
          <span className="label-mono max-w-[10rem] leading-snug opacity-80">{label}</span>
        </div>
      </div>
    </div>
  );
}
