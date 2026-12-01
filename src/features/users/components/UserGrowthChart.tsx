import { TrendingUp } from "lucide-react"
import { AreaTrendChart } from "@/components/charts"
import { CustomSelect } from "@/components/shared"
import { DATE_FILTER_OPTIONS } from "@/constants/filters"

export function UserGrowthChart() {
  return (
    <section className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-xs">
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-slate-500">
            Total Users on Chasescroll
          </p>
          <div className="mt-1 flex flex-wrap items-baseline gap-2.5">
            <p className="text-2xl font-bold tracking-tight text-slate-900">
              8,265
            </p>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
              <TrendingUp className="h-3 w-3" />
              +11.4%
            </span>
            <span className="text-xs text-slate-400">since last month</span>
          </div>
        </div>

        <div className="w-[140px]">
          <CustomSelect placeholder="Last 6 Months" options={DATE_FILTER_OPTIONS} />
        </div>
      </div>

      <AreaTrendChart
        seriesLabel="Users"
        color="#5465E0"
        heightClassName="h-[190px]"
        gradientId="userGrowthGrad"
      />
    </section>
  )
}
