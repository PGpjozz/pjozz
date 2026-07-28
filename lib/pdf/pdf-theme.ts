/** Shared visual tokens for @react-pdf documents. */

export const PDF = {
  ink: "#0f172a",
  muted: "#64748b",
  soft: "#94a3b8",
  line: "#e2e8f0",
  lineStrong: "#cbd5e1",
  paper: "#ffffff",
  paperSoft: "#f8fafc",
  accent: "#0d9488",
  accentDark: "#0f766e",
  accentSoft: "#ccfbf1",
  accentWash: "#f0fdfa",
  danger: "#b91c1c",
  success: "#047857",
  successSoft: "#ecfdf5",
} as const;

export function pdfMoney(n: number, currency: string): string {
  const v = Number(n) || 0;
  const formatted = v.toLocaleString("en-ZA", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  if (currency === "ZAR") return `R ${formatted}`;
  return `${currency} ${formatted}`;
}

export function pdfDate(iso: string | null | undefined): string {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleDateString("en-ZA", { day: "numeric", month: "short", year: "numeric" });
}

export function pdfDateTime(iso: string | null | undefined): string {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleString("en-ZA", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}
