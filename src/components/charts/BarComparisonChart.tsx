import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"
import {
  type ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"

export interface BarComparisonPoint {
  day: string
  completed: number
  pending: number
}

const DEFAULT_BAR_DATA: BarComparisonPoint[] = [
  { day: "Mon", completed: 186, pending: 80 },
  { day: "Tue", completed: 305, pending: 200 },
  { day: "Wed", completed: 237, pending: 120 },
  { day: "Thu", completed: 173, pending: 190 },
  { day: "Fri", completed: 209, pending: 130 },
  { day: "Sat", completed: 214, pending: 140 },
  { day: "Sun", completed: 144, pending: 60 },
]

const chartConfig = {
  completed: {
    label: "Completed",
    color: "#5465E0",
  },
  pending: {
    label: "Pending",
    color: "#F43F5E",
  },
} satisfies ChartConfig

interface BarComparisonChartProps {
  title?: string
  subtitle?: string
  data?: BarComparisonPoint[]
}

export function BarComparisonChart({
  title = "Weekly Transaction Volume",
  subtitle = "Completed vs. pending transactions",
  data = DEFAULT_BAR_DATA,
}: BarComparisonChartProps) {
  return (
    <div className="flex h-full flex-col rounded-xl border border-slate-200/80 bg-white p-5 shadow-xs">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
          <p className="text-xs text-slate-500">{subtitle}</p>
        </div>
        <div className="flex items-center gap-4 text-xs font-medium text-slate-600">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-xs bg-brand" />
            Completed
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-xs bg-error" />
            Pending
          </span>
        </div>
      </div>

      <ChartContainer config={chartConfig} className="h-[300px] w-full">
        <BarChart
          accessibilityLayer
          data={data}
          barGap={4}
          barSize={12}
          margin={{ top: 8, right: 8, left: -16, bottom: 0 }}
        >
          <CartesianGrid
            vertical={false}
            strokeDasharray="3 3"
            stroke="#E2E8F0"
          />
          <XAxis
            dataKey="day"
            tickLine={false}
            tickMargin={10}
            axisLine={false}
            tick={{ fill: "#64748B", fontSize: 12 }}
          />
          <YAxis
            tickLine={false}
            axisLine={false}
            tick={{ fill: "#64748B", fontSize: 11 }}
          />
          <ChartTooltip
            cursor={{ fill: "#F8FAFC" }}
            content={<ChartTooltipContent indicator="dashed" />}
          />
          <Bar
            dataKey="completed"
            fill="var(--color-completed)"
            radius={[6, 6, 0, 0]}
          />
          <Bar
            dataKey="pending"
            fill="var(--color-pending)"
            radius={[6, 6, 0, 0]}
          />
        </BarChart>
      </ChartContainer>
    </div>
  )
}
