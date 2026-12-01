import { useMemo } from "react"
import { Label, Pie, PieChart } from "recharts"
import {
  type ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"

export interface DonutSegment {
  name: string
  value: number
  color: string
}

const DEFAULT_SEGMENTS: DonutSegment[] = [
  { name: "Approved", value: 275, color: "#10B981" },
  { name: "Pending", value: 200, color: "#F59E0B" },
]

interface DonutSummaryChartProps {
  segments?: DonutSegment[]
  centerLabel?: string
}

export function DonutSummaryChart({
  segments = DEFAULT_SEGMENTS,
  centerLabel = "Total",
}: DonutSummaryChartProps) {
  const total = useMemo(
    () => segments.reduce((sum, item) => sum + item.value, 0),
    [segments]
  )

  const chartData = useMemo(
    () =>
      segments.map((item) => ({
        name: item.name,
        value: item.value,
        fill: item.color,
      })),
    [segments]
  )

  const chartConfig = useMemo(() => {
    const config: ChartConfig = { value: { label: centerLabel } }
    for (const seg of segments) {
      config[seg.name] = { label: seg.name, color: seg.color }
    }
    return config
  }, [segments, centerLabel])

  return (
    <ChartContainer config={chartConfig} className="h-[156px] w-[156px] shrink-0">
      <PieChart>
        <ChartTooltip
          cursor={false}
          content={<ChartTooltipContent hideLabel />}
        />
        <Pie
          data={chartData}
          dataKey="value"
          nameKey="name"
          innerRadius={48}
          outerRadius={70}
          strokeWidth={4}
          stroke="#FFFFFF"
        >
          <Label
            content={({ viewBox }) => {
              if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                return (
                  <text
                    x={viewBox.cx}
                    y={viewBox.cy}
                    textAnchor="middle"
                    dominantBaseline="middle"
                  >
                    <tspan
                      x={viewBox.cx}
                      y={(viewBox.cy ?? 0) - 4}
                      className="fill-slate-900 text-xl font-bold"
                    >
                      {total.toLocaleString()}
                    </tspan>
                    <tspan
                      x={viewBox.cx}
                      y={(viewBox.cy ?? 0) + 15}
                      className="fill-slate-400 text-[11px] font-medium"
                    >
                      {centerLabel}
                    </tspan>
                  </text>
                )
              }
              return null
            }}
          />
        </Pie>
      </PieChart>
    </ChartContainer>
  )
}
