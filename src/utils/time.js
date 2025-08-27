export const pad2 = (n) => String(n).padStart(2, "0");

export function computeTime(nowMs, offsetHours) {
  const t = new Date(nowMs + offsetHours * 3600_000);
  return `${pad2(t.getUTCHours())}:${pad2(t.getUTCMinutes())}:${pad2(
    t.getUTCSeconds()
  )}`;
}
