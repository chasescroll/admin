import { cn } from "@/lib/utils"

type BadgeVariant = "success" | "warning" | "danger" | "info" | "neutral"

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  success: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
  warning: "bg-amber-50 text-amber-700 ring-amber-600/20",
  danger: "bg-rose-50 text-rose-700 ring-rose-600/20",
  info: "bg-indigo-50 text-brand ring-indigo-600/20",
  neutral: "bg-slate-100 text-slate-700 ring-slate-500/20",
}

const DOT_CLASSES: Record<BadgeVariant, string> = {
  success: "bg-emerald-500",
  warning: "bg-amber-500",
  danger: "bg-rose-500",
  info: "bg-brand",
  neutral: "bg-slate-400",
}

interface StatusBadgeProps {
  label: string
  variant?: BadgeVariant
  showDot?: boolean
  className?: string
}

export function StatusBadge({
  label,
  variant = "success",
  showDot = true,
  className,
}: StatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset",
        VARIANT_CLASSES[variant],
        className
      )}
    >
      {showDot && (
        <span className={cn("h-1.5 w-1.5 rounded-full", DOT_CLASSES[variant])} />
      )}
      {label}
    </span>
  )
}
