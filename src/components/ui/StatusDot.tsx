export function StatusDot({ tone, label }: { tone: "success" | "warning" | "danger" | "neutral"; label: string }) {
  return <span className={`status-dot status-${tone}`} aria-label={label} title={label} />;
}
