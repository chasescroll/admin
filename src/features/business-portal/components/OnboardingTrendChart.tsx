import { useState } from "react"
import { Bar, BarChart, XAxis } from "recharts"
import {
  type ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { cn } from "@/lib/utils"
import { ONBOARDING_TREND_DATA } from "../data/mockParticipants"

type Timeframe = "7D" | "30D" | "12W"

const chartConfig = {
  verified: {
    label: "Verified",
    color: "#5465E0",
  },
  pending: {
    label: "Pending verification",
    color: "#E5C69B",
  },
} satisfies ChartConfig

export function OnboardingTrendChart() {
  const [timeframe, setTimeframe] = useState<Timeframe>("12W")
  const data = ONBOARDING_TREND_DATA[timeframe]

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
          {(["7D", "30D", "12W"] as Timeframe[]).map((tf) => (
            <button
              key={tf}
              type="button"
              onClick={() => setTimeframe(tf)}
              className={cn(
                "cursor-pointer rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-all",
                timeframe === tf
                  ? "bg-white text-slate-900 shadow-2xs"
                  : "text-slate-400 hover:text-slate-700"
              )}
            >
              {tf}
            </button>
          ))}
        </div>
      </div>

      <ChartContainer config={chartConfig} className="h-[210px] w-full">
        <BarChart
          accessibilityLayer
          data={data}
          barCategoryGap="24%"
          margin={{ top: 4, right: 4, left: 4, bottom: 0 }}
        >
          <XAxis
            dataKey="period"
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
            dataKey="verified"
            stackId="onboarding"
            fill="var(--color-verified)"
            radius={[0, 0, 4, 4]}
          />
          <Bar
            dataKey="pending"
            stackId="onboarding"
            fill="var(--color-pending)"
            radius={[4, 4, 0, 0]}
          />
        </BarChart>
      </ChartContainer>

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
