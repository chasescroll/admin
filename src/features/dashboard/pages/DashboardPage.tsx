import { SiteMetrics } from "../components/SiteMetrics"
import { RevenueSection } from "../components/RevenueSection"
import { ActivitySection } from "../components/ActivitySection"

export default function DashboardPage() {
  return (
    <div className="flex w-full flex-col gap-6">
      <SiteMetrics />
      <RevenueSection />
      <ActivitySection />
    </div>
  )
}
