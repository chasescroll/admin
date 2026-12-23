import { useState } from "react"
import { Bar, BarChart, XAxis } from "recharts"
import {
  type ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { API_ENDPOINTS } from "@/services/endpoints"
import { useFetchData } from "@/hooks/useFetchData"
import { cn } from "@/lib/utils"

type Period = "TODAY" | "SEVEN_DAYS" | "MONTH" | "ALL_TIME"

const PERIOD_OPTIONS: { value: Period; label: string }[] = [
  { value: "TODAY", label: "Today" },
  { value: "SEVEN_DAYS", label: "7D" },
  { value: "MONTH", label: "30D" },
  { value: "ALL_TIME", label: "All" },
]

export interface PaymentGraphDataPoint {
  label: string
  paid: number
  unpaid: number
  total: number
}

export interface PaymentGraphAnalytics {
  period: Period
  totalPaid: number
  totalUnpaid: number
  total: number
  dataPoints: PaymentGraphDataPoint[]
}

const chartConfig = {
  paid: {
    label: "Verified",
    color: "#5465E0",
  },
  unpaid: {
    label: "Pending verification",
    color: "#E5C69B",
  },
} satisfies ChartConfig

export function OnboardingTrendChart() {
  const [period, setPeriod] = useState<Period>("ALL_TIME")
  const { data: graphData, isLoading } = useFetchData<PaymentGraphAnalytics>(
    API_ENDPOINTS.BUSINESS_PROFILE_PAYMENT_GRAPH,
    "business-profile-payment-graph",
    { period }
  )
  const data = graphData?.dataPoints ?? []

  return (
    <div className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs">
      <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-[15px] font-bold text-slate-900">
            Onboarding trend
          </h3>
          <p className="mt-0.5 text-xs text-slate-400">
            Participants onboarded per week
          </p>
        </div>

        <div className="inline-flex rounded-xl border border-slate-200/80 bg-slate-50 p-0.5">
          {PERIOD_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => setPeriod(opt.value)}
              className={cn(
                "cursor-pointer rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-all",
                period === opt.value
                  ? "bg-white text-slate-900 shadow-2xs"
                  : "text-slate-400 hover:text-slate-700"
              )}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {isLoading ? (
        <div className="flex h-[210px] w-full items-center justify-center text-xs text-slate-400">
          Loading trend...
        </div>
      ) : data.length === 0 ? (
        <div className="flex h-[210px] w-full items-center justify-center text-xs text-slate-400">
          No onboarding trend data available for this period.
        </div>
      ) : (
        <ChartContainer config={chartConfig} className="h-[210px] w-full">
          <BarChart
            accessibilityLayer
            data={data}
            barCategoryGap="24%"
            margin={{ top: 4, right: 4, left: 4, bottom: 0 }}
          >
            <XAxis
              dataKey="label"
              tickLine={false}
              axisLine={false}
              tickMargin={10}
              tick={{ fill: "#94A3B8", fontSize: 11 }}
            />
            <ChartTooltip
              cursor={{ fill: "#F8FAFC" }}
              content={<ChartTooltipContent />}
            />
            <Bar
              dataKey="paid"
              stackId="onboarding"
              fill="var(--color-paid)"
              radius={[0, 0, 4, 4]}
            />
            <Bar
              dataKey="unpaid"
              stackId="onboarding"
              fill="var(--color-unpaid)"
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ChartContainer>
      )}

      <div className="mt-4 flex items-center gap-5 text-xs font-medium text-slate-500">
        <span className="inline-flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-brand" />
          Verified
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#E5C69B]" />
          Pending verification
        </span>
      </div>
    </div>
  )
}
