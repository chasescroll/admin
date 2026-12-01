import { CreditCard, CheckCircle2, Clock, Wallet } from "lucide-react"
import { StatCard, type StatCardProps } from "@/components/shared"
import { TransactionOverview } from "../components/TransactionOverview"

const TRANSACTION_METRICS: StatCardProps[] = [
  {
    label: "Total Volume",
    value: "₦42.8M",
    trend: "+16.4%",
    trendDirection: "up",
    icon: Wallet,
    tone: "brand",
  },
  {
    label: "Completed Payouts",
    value: "1,468",
    trend: "+12.1%",
    trendDirection: "up",
    icon: CheckCircle2,
    tone: "emerald",
  },
  {
    label: "Pending Settlements",
    value: "237",
    trend: "-3.5%",
    trendDirection: "down",
    icon: Clock,
    tone: "amber",
  },
  {
    label: "Average Ticket Value",
    value: "₦24,500",
    trend: "+5.2%",
    trendDirection: "up",
    icon: CreditCard,
    tone: "sky",
  },
]

export default function TransactionsPage() {
  return (
    <div className="flex w-full flex-col gap-6">
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {TRANSACTION_METRICS.map((metric) => (
          <StatCard key={metric.label} {...metric} />
        ))}
      </section>
      <TransactionOverview />
    </div>
  )
}
