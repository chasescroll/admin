import { BriefcaseBusiness, KeyRound, Store } from "lucide-react"
import type { BookingAdminAnalytics, BusinessFilterType } from "@/types"
import { API_ENDPOINTS } from "@/services/endpoints"
import { useFetchData } from "@/hooks/useFetchData"
import { formatNumber } from "@/utils/format"
import { StatCard, type StatCardProps } from "@/components/shared"
import { cn } from "@/lib/utils"

interface BusinessStatsProps {
  activeFilter: BusinessFilterType
  onSelectFilter: (filter: BusinessFilterType) => void
}

export function BusinessStats({
  activeFilter,
  onSelectFilter,
}: BusinessStatsProps) {
  const { data, isLoading } = useFetchData<BookingAdminAnalytics>(
    API_ENDPOINTS.BOOKING_ADMIN_ANALYTICS,
    "booking-admin-analytics"
  )

  const metrics: Array<StatCardProps & { filter: BusinessFilterType }> = [
    {
      filter: "service",
      label: "Services Created",
      value: isLoading ? "..." : formatNumber(data?.totalBusinesses ?? 0),
      trendLabel: `${formatNumber(data?.totalBookings ?? 0)} total bookings`,
      icon: BriefcaseBusiness,
      tone: "rose",
    },
    {
      filter: "product",
      label: "Kiosk Products",
      value: isLoading ? "..." : formatNumber(data?.totalProducts ?? 0),
      trendLabel: `${formatNumber(data?.totalOrders ?? 0)} total orders`,
      icon: Store,
      tone: "brand",
    },
    {
      filter: "rental",
      label: "Rentals Created",
      value: isLoading ? "..." : formatNumber(data?.totalRentals ?? 0),
      trendLabel: `${formatNumber(data?.totalReciepts ?? 0)} rental receipts`,
      icon: KeyRound,
      tone: "violet",
    },
  ]

  return (
    <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
      {metrics.map(({ filter, ...metric }) => {
        const isActive = activeFilter === filter
        return (
          <button
            key={metric.label}
            type="button"
            onClick={() => onSelectFilter(filter)}
            className="cursor-pointer text-left focus:outline-none"
          >
            <StatCard
              {...metric}
              className={cn(
                isActive &&
                  "border-brand/60 ring-2 ring-brand/15 hover:border-brand/80"
              )}
            />
          </button>
        )
      })}
    </section>
  )
}
