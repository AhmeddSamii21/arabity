export function formatEGP(value: number): string {
  return `${Math.round(value).toLocaleString("en-US")} ج.م`;
}

export function formatNumber(value: number): string {
  return value.toLocaleString("en-US");
}

export function formatRating(value: number): string {
  return value.toFixed(1);
}

export function formatDays(value: number): string {
  if (value <= 0) return "—";
  if (value === 1) return "يوم واحد";
  if (value === 2) return "يومان";
  if (value <= 10) return `${value} أيام`;
  return `${value} يوم`;
}
