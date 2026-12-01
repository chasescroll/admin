import { CalendarCheck, CalendarClock, Ticket, Sparkles } from "lucide-react"
import type { EventAdminAnalytics } from "@/types"
import { API_ENDPOINTS } from "@/services/endpoints"
import { useFetchData } from "@/hooks/useFetchData"
import { formatCurrency, formatNumber } from "@/utils/format"
import { StatCard, type StatCardProps } from "@/components/shared"

export function EventStats() {
  const { data, isLoading } = useFetchData<EventAdminAnalytics>(
    API_ENDPOINTS.EVENTS_ADMIN_ANALYTICS,
    "events-admin-analytics"
  )

  const metrics: StatCardProps[] = [
    {
      label: "Total Events Created",
      value: isLoading ? "..." : formatNumber(data?.totalEvents ?? 0),
      trendLabel: `${formatNumber(data?.totalTicketSalesQty ?? 0)} tickets sold`,
      icon: CalendarCheck,
      tone: "brand",
    },
    {
      label: "Upcoming Events",
      value: isLoading ? "..." : formatNumber(data?.upcomingEvents ?? 0),
      trendLabel: "Scheduled ahead",
      icon: CalendarClock,
      tone: "sky",
    },
    {
      label: "Paid Events",
      value: isLoading ? "..." : formatNumber(data?.paidEvents ?? 0),
      trendLabel: `${formatCurrency(data?.totalTicketSalesAmount ?? 0)} sales`,
      icon: Ticket,
      tone: "emerald",
    },
    {
      label: "Free Events",
      value: isLoading ? "..." : formatNumber(data?.freeEvents ?? 0),
      trendLabel: "Open admission",
      icon: Sparkles,
      tone: "amber",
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
