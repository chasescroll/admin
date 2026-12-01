import { BriefcaseBusiness, KeyRound, Store } from "lucide-react"
import type { BookingAdminAnalytics } from "@/types"
import { API_ENDPOINTS } from "@/services/endpoints"
import { useFetchData } from "@/hooks/useFetchData"
import { formatNumber } from "@/utils/format"
import { StatCard, type StatCardProps } from "@/components/shared"

export function BusinessStats() {
  const { data, isLoading } = useFetchData<BookingAdminAnalytics>(
    API_ENDPOINTS.BOOKING_ADMIN_ANALYTICS,
    "booking-admin-analytics"
  )

  const metrics: StatCardProps[] = [
    {
      label: "Services Created",
      value: isLoading ? "..." : formatNumber(data?.totalBusinesses ?? 0),
      trendLabel: `${formatNumber(data?.totalBookings ?? 0)} total bookings`,
      icon: BriefcaseBusiness,
      tone: "rose",
    },
    {
      label: "Kiosk Products",
      value: isLoading ? "..." : formatNumber(data?.totalProducts ?? 0),
      trendLabel: `${formatNumber(data?.totalOrders ?? 0)} total orders`,
      icon: Store,
      tone: "brand",
    },
    {
      label: "Rentals Created",
      value: isLoading ? "..." : formatNumber(data?.totalRentals ?? 0),
      trendLabel: `${formatNumber(data?.totalReciepts ?? 0)} rental receipts`,
      icon: KeyRound,
      tone: "violet",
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
