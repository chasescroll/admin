import { CheckCircle2, Clock, HandHeart } from "lucide-react"
import { StatCard, type StatCardProps } from "@/components/shared"

const FUNDRAISER_METRICS: StatCardProps[] = [
  {
    label: "Total Fundraising",
    value: "8,265",
    trend: "+13%",
    trendDirection: "up",
    icon: HandHeart,
    tone: "brand",
  },
  {
    label: "Completed Campaigns",
    value: "5,410",
    trend: "+16.2%",
    trendDirection: "up",
    icon: CheckCircle2,
    tone: "emerald",
  },
  {
    label: "Ongoing Campaigns",
    value: "2,855",
    trend: "+7.8%",
    trendDirection: "up",
    icon: Clock,
    tone: "amber",
  },
]

export function FundraiserStats() {
  return (
    <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
      {FUNDRAISER_METRICS.map((metric) => (
        <StatCard key={metric.label} {...metric} />
      ))}
    </section>
  )
}
