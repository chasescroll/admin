import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts"
import {
  type ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"

export interface AreaDataPoint {
  label: string
  value: number
}

const DEFAULT_DATA: AreaDataPoint[] = [
  { label: "Jan", value: 6500 },
  { label: "Feb", value: 5900 },
  { label: "Mar", value: 8000 },
  { label: "Apr", value: 8100 },
  { label: "May", value: 7200 },
  { label: "Jun", value: 9400 },
]

interface AreaTrendChartProps {
  data?: AreaDataPoint[]
  color?: string
  seriesLabel?: string
  heightClassName?: string
  gradientId?: string
}

export function AreaTrendChart({
  data = DEFAULT_DATA,
  color = "#5465E0",
  seriesLabel = "Revenue",
  heightClassName = "h-[160px]",
  gradientId = "areaTrendGradient",
}: AreaTrendChartProps) {
  const chartConfig = {
    value: {
      label: seriesLabel,
      color,
    },
  } satisfies ChartConfig

  return (
    <ChartContainer
      config={chartConfig}
      className={`w-full ${heightClassName}`}
    >
      <AreaChart
        data={data}
        margin={{ top: 8, right: 8, left: -16, bottom: 0 }}
      >
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={color} stopOpacity={0.28} />
            <stop offset="95%" stopColor={color} stopOpacity={0.01} />
          </linearGradient>
        </defs>
        <CartesianGrid
          strokeDasharray="3 3"
          vertical={false}
          stroke="#E2E8F0"
        />
        <XAxis
          dataKey="label"
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          tick={{ fill: "#64748B", fontSize: 11 }}
        />
        <YAxis
          tickLine={false}
          axisLine={false}
          tickCount={4}
          tick={{ fill: "#64748B", fontSize: 11 }}
          tickFormatter={(val: number) =>
            val >= 1000 ? `${(val / 1000).toFixed(0)}k` : String(val)
          }
        />
        <ChartTooltip
          cursor={{ stroke: color, strokeWidth: 1, strokeDasharray: "3 3" }}
          content={<ChartTooltipContent indicator="line" />}
        />
        <Area
          type="monotone"
          dataKey="value"
          stroke={color}
          strokeWidth={2.2}
          fillOpacity={1}
          fill={`url(#${gradientId})`}
        />
      </AreaChart>
    </ChartContainer>
  )
}
