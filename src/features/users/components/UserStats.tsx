import { Mail, ShieldAlert, Users } from "lucide-react"
import type { AuthAnalytics, IPagination, IUser } from "@/types"
import { API_ENDPOINTS } from "@/services/endpoints"
import { useFetchData } from "@/hooks/useFetchData"
import { formatNumber } from "@/utils/format"
import { StatCard, type StatCardProps } from "@/components/shared"

export function UserStats() {
  const { data: analytics, isLoading: analyticsLoading } =
    useFetchData<AuthAnalytics>(API_ENDPOINTS.AUTH_ANALYTICS, "auth-analytics")

  const { data: inactiveUsers, isLoading: inactiveLoading } = useFetchData<
    IPagination<IUser>
  >(API_ENDPOINTS.USERS_INACTIVE, "inactive-users", { page: 0, size: 1 })

  const metrics: StatCardProps[] = [
    {
      label: "Total Users",
      value: analyticsLoading
        ? "..."
        : formatNumber(analytics?.totalUsers ?? 0),
      trendLabel: `${formatNumber(analytics?.totalGoogleSigninUsers ?? 0)} Google sign-ins`,
      icon: Users,
      tone: "brand",
    },
    {
      label: "Suspended / Inactive Users",
      value: inactiveLoading
        ? "..."
        : formatNumber(inactiveUsers?.totalElements ?? 0),
      trendLabel: "Currently inactive",
      icon: ShieldAlert,
      tone: "rose",
    },
    {
      label: "Email Sign-ups",
      value: analyticsLoading
        ? "..."
        : formatNumber(analytics?.totalEmailSigninUsers ?? 0),
      trendLabel: "Registered via email",
      icon: Mail,
      tone: "emerald",
    },
  ]

  return (
    <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
      {metrics.map((metric) => (
        <StatCard key={metric.label} {...metric} />
      ))}
    </section>
  )
}
