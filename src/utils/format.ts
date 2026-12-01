type DateInput = string | number | Date | null | undefined

function toValidDate(input: DateInput): Date | null {
  if (input === null || input === undefined || input === "") return null
  const date = input instanceof Date ? input : new Date(input)
  return Number.isNaN(date.getTime()) ? null : date
}

export function formatDate(date: DateInput): string {
  const parsed = toValidDate(date)
  if (!parsed) return "—"
  return new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(parsed)
}

export function formatShortDate(date: DateInput): string {
  const parsed = toValidDate(date)
  if (!parsed) return "—"
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "2-digit",
  }).format(parsed)
}

export function formatMonthShort(date: DateInput): string {
  const parsed = toValidDate(date)
  if (!parsed) return "—"
  return new Intl.DateTimeFormat("en-US", { month: "short" }).format(parsed)
}

export function formatDayNumber(date: DateInput): string {
  const parsed = toValidDate(date)
  if (!parsed) return "—"
  return String(parsed.getDate()).padStart(2, "0")
}

export function formatTime(date: DateInput): string {
  const parsed = toValidDate(date)
  if (!parsed) return "—"
  return new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(parsed)
}

export function formatCurrency(
  value: number | string | null | undefined,
  currencySymbol = "₦"
): string {
  if (value === "***") return `${currencySymbol}****`
  const num = Number(value ?? 0)
  if (Number.isNaN(num)) return `${currencySymbol}0`
  const formatted = new Intl.NumberFormat("en-NG", {
    minimumFractionDigits: num % 1 !== 0 ? 2 : 0,
    maximumFractionDigits: 2,
  }).format(num)
  return `${currencySymbol}${formatted}`
}

export function formatCompactNumber(value: number | null | undefined): string {
  const num = Number(value ?? 0)
  if (Number.isNaN(num) || num === 0) return "0"
  return new Intl.NumberFormat("en-US", {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(num)
}

export function formatNumber(value: number | string | null | undefined): string {
  const num = Number(value ?? 0)
  if (Number.isNaN(num)) return "0"
  return new Intl.NumberFormat("en-US").format(num)
}

export function truncateText(text: string | undefined | null, limit: number): string {
  if (!text) return ""
  return text.length > limit ? `${text.slice(0, limit)}...` : text
}

export function formatCategoryLabel(category?: string | null): string {
  if (!category) return "Uncategorized"
  return category
    .replace(/_/g, " ")
    .toLowerCase()
    .replace(/\b\w/g, (char) => char.toUpperCase())
}
