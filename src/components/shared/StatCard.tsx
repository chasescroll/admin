import type { LucideIcon } from "lucide-react"
import { TrendingDown, TrendingUp } from "lucide-react"
import { cn } from "@/lib/utils"
import type { SelectOption } from "@/constants/filters"
import { CustomSelect } from "./CustomSelect"

export type StatTone = "brand" | "emerald" | "amber" | "rose" | "sky" | "violet"

const TONE_STYLES: Record<StatTone, { bg: string; icon: string }> = {
  brand: { bg: "bg-indigo-50", icon: "text-brand" },
  emerald: { bg: "bg-emerald-50", icon: "text-emerald-600" },
  amber: { bg: "bg-amber-50", icon: "text-amber-600" },
  rose: { bg: "bg-rose-50", icon: "text-rose-600" },
  sky: { bg: "bg-sky-50", icon: "text-sky-600" },
  violet: { bg: "bg-violet-50", icon: "text-violet-600" },
}

export interface StatCardProps {
  label: string
  value: string | number
  trend?: string
  trendDirection?: "up" | "down"
  trendLabel?: string
  icon?: LucideIcon
  tone?: StatTone
  filterOptions?: SelectOption[]
  filterPlaceholder?: string
  onFilterChange?: (value: string) => void
  className?: string
}

export function StatCard({
  label,
  value,
  trend,
  trendDirection = "up",
  trendLabel = "vs last month",
  icon: Icon,
  tone = "brand",
  filterOptions,
  filterPlaceholder = "All Time",
  onFilterChange,
  className,
}: StatCardProps) {
  const toneStyle = TONE_STYLES[tone]
  const isPositive = trendDirection === "up"

  return (
    <div
      className={cn(
        "group relative flex flex-col justify-between rounded-xl border border-slate-200/80 bg-white p-5 shadow-xs transition-all duration-200 hover:border-slate-300/90 hover:shadow-sm",
        className
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1.5">
          <p className="text-xs font-medium tracking-wide text-slate-500">
            {label}
          </p>
          <p className="text-2xl font-bold tracking-tight text-slate-900">
            {value}
          </p>
        </div>

        {Icon && (
          <div
            className={cn(
              "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-105",
              toneStyle.bg,
              toneStyle.icon
            )}
          >
            <Icon className="h-5 w-5" />
          </div>
        )}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 pt-1">
        {trend ? (
          <div className="flex items-center gap-1.5">
            <span
              className={cn(
                "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold",
                isPositive
                  ? "bg-emerald-50 text-emerald-700"
                  : "bg-rose-50 text-rose-700"
              )}
            >
              {isPositive ? (
                <TrendingUp className="h-3 w-3" />
              ) : (
                <TrendingDown className="h-3 w-3" />
              )}
              {trend}
            </span>
            <span className="text-xs text-slate-400">{trendLabel}</span>
          </div>
        ) : (
          <span />
        )}

        {filterOptions && filterOptions.length > 0 && (
          <div className="w-[126px]">
            <CustomSelect
              placeholder={filterPlaceholder}
              options={filterOptions}
              onValueChange={onFilterChange}
              className="h-8 rounded-lg border-slate-200 text-xs"
            />
          </div>
        )}
      </div>
    </div>
  )
}
