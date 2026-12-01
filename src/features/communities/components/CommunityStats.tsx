import { Globe, Lock, Users, UsersRound } from "lucide-react"
import type { GroupAdminAnalytics } from "@/types"
import { API_ENDPOINTS } from "@/services/endpoints"
import { useFetchData } from "@/hooks/useFetchData"
import { formatNumber } from "@/utils/format"
import { StatCard, type StatCardProps } from "@/components/shared"

export function CommunityStats() {
  const { data, isLoading } = useFetchData<GroupAdminAnalytics>(
    API_ENDPOINTS.GROUPS_ADMIN_ANALYTICS,
    "groups-admin-analytics"
  )

  const metrics: StatCardProps[] = [
    {
      label: "Communities Created",
      value: isLoading ? "..." : formatNumber(data?.totalGroups ?? 0),
      trendLabel: "All groups",
      icon: UsersRound,
      tone: "brand",
    },
    {
      label: "Private Communities",
      value: isLoading ? "..." : formatNumber(data?.totalPrivateGroup ?? 0),
      trendLabel: "Invite-only groups",
      icon: Lock,
      tone: "amber",
    },
    {
      label: "Public Communities",
      value: isLoading ? "..." : formatNumber(data?.totalPublicGroup ?? 0),
      trendLabel: "Open to everyone",
      icon: Globe,
      tone: "sky",
    },
    {
      label: "Community Members",
      value: "48,920",
      trend: "+19.4%",
      trendDirection: "up",
      trendLabel: "Dummy data (no endpoint)",
      icon: Users,
      tone: "emerald",
    },
  ]

  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {metrics.map((metric) => (
        <StatCard key={metric.label} {...metric} />
      ))}
    </section>
  )
}
