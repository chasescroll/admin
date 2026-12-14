import { Label, Pie, PieChart } from "recharts"
import {
  type ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"

interface VerificationRateCardProps {
  verifiedCount: number
  pendingCount: number
  verificationRate: number
}

const chartConfig = {
  verified: {
    label: "Verified",
    color: "#16A34A",
  },
  pending: {
    label: "Pending verification",
    color: "#F3E5D0",
  },
} satisfies ChartConfig

export function VerificationRateCard({
  verifiedCount,
  pendingCount,
  verificationRate,
}: VerificationRateCardProps) {
  const chartData = [
    { name: "verified", value: verifiedCount, fill: "#16A34A" },
    { name: "pending", value: pendingCount, fill: "#F3E5D0" },
  ]

  return (
    <div className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs">
      <h3 className="text-[15px] font-bold text-slate-900">Verification rate</h3>

      <div className="my-2 flex items-center justify-center">
        <ChartContainer config={chartConfig} className="h-[176px] w-[176px]">
          <PieChart>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Pie
              data={chartData}
              dataKey="value"
              nameKey="name"
              startAngle={90}
              endAngle={-270}
              innerRadius={56}
              outerRadius={76}
              strokeWidth={0}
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
                          className="fill-slate-900 text-2xl font-bold"
                        >
                          {verificationRate}%
                        </tspan>
                        <tspan
                          x={viewBox.cx}
                          y={(viewBox.cy ?? 0) + 16}
                          className="fill-slate-400 text-[11px] font-medium"
                        >
                          verified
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
      </div>

      <div className="space-y-2.5 text-xs">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-2 text-slate-600">
            <span className="h-2 w-2 rounded-full bg-emerald-600" />
            Verified
          </span>
          <span className="font-bold text-slate-900">
            {verifiedCount.toLocaleString()}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-2 text-slate-600">
            <span className="h-2 w-2 rounded-full bg-amber-500" />
            Pending verification
          </span>
          <span className="font-bold text-slate-900">
            {pendingCount.toLocaleString()}
          </span>
        </div>

        <div className="flex items-center justify-between border-t border-slate-100 pt-2.5 text-slate-400">
          <span>Avg. time to verify</span>
          <span className="font-bold text-slate-800">2.4 days</span>
        </div>
      </div>
    </div>
  )
}
