import { CalendarCheck, Globe, Users, UsersRound } from "lucide-react"
import type {
  AuthAnalytics,
  EventAdminAnalytics,
  GroupAdminAnalytics,
} from "@/types"
import { API_ENDPOINTS } from "@/services/endpoints"
import { useFetchData } from "@/hooks/useFetchData"
import { formatNumber } from "@/utils/format"
import { StatCard, type StatCardProps } from "@/components/shared"

export function SiteMetrics() {
  const { data: authStats, isLoading: authLoading } =
    useFetchData<AuthAnalytics>(API_ENDPOINTS.AUTH_ANALYTICS, "auth-analytics")

  const { data: eventStats, isLoading: eventLoading } =
    useFetchData<EventAdminAnalytics>(
      API_ENDPOINTS.EVENTS_ADMIN_ANALYTICS,
      "events-admin-analytics"
    )

  const { data: groupStats, isLoading: groupLoading } =
    useFetchData<GroupAdminAnalytics>(
      API_ENDPOINTS.GROUPS_ADMIN_ANALYTICS,
      "groups-admin-analytics"
    )

  const metrics: StatCardProps[] = [
    {
      label: "Users on Chasescroll",
      value: authLoading ? "..." : formatNumber(authStats?.totalUsers ?? 0),
      trendLabel: "Registered users",
      icon: Users,
      tone: "brand",
    },
    {
      label: "All Events",
      value: eventLoading ? "..." : formatNumber(eventStats?.totalEvents ?? 0),
      trendLabel: `${formatNumber(eventStats?.upcomingEvents ?? 0)} upcoming`,
      icon: CalendarCheck,
      tone: "sky",
    },
    {
      label: "Communities",
      value: groupLoading ? "..." : formatNumber(groupStats?.totalGroups ?? 0),
      trendLabel: `${formatNumber(groupStats?.totalPublicGroup ?? 0)} public`,
      icon: UsersRound,
      tone: "rose",
    },
    {
      label: "Website Visitors",
      value: "24,890",
      trend: "+11.02%",
      trendDirection: "up",
      trendLabel: "Dummy data (no endpoint)",
      icon: Globe,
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
