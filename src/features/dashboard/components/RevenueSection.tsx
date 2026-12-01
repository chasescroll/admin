import { HandHeart, TrendingUp } from "lucide-react"
import type { BookingAdminRevenue, EventAdminAnalytics } from "@/types"
import { API_ENDPOINTS } from "@/services/endpoints"
import { useFetchData } from "@/hooks/useFetchData"
import { formatCurrency } from "@/utils/format"
import { AreaTrendChart } from "@/components/charts"

export function RevenueSection() {
  const { data: bookingRevenue, isLoading: bookingLoading } =
    useFetchData<BookingAdminRevenue>(
      API_ENDPOINTS.BOOKING_ADMIN_REVENUE,
      "booking-admin-revenue"
    )

  const { data: eventStats, isLoading: eventLoading } =
    useFetchData<EventAdminAnalytics>(
      API_ENDPOINTS.EVENTS_ADMIN_ANALYTICS,
      "events-admin-analytics"
    )

  const isLoading = bookingLoading || eventLoading
  const totalRevenue =
    (bookingRevenue?.serviceRevenue ?? 0) +
    (bookingRevenue?.rentalRevenue ?? 0) +
    (bookingRevenue?.orderRevenue ?? 0) +
    (eventStats?.totalTicketSalesAmount ?? 0)

  return (
    <section className="grid grid-cols-1 gap-4 lg:grid-cols-3">
      {/* Total Revenue Card (live total; chart series is dummy data) */}
      <div className="flex flex-col justify-between rounded-xl border border-slate-200/80 bg-white p-5 shadow-xs lg:col-span-2">
        <div className="mb-4 flex flex-wrap items-start justify-between gap-2">
          <div>
            <p className="text-xs font-medium text-slate-500">Total Revenue</p>
            <div className="mt-1 flex flex-wrap items-baseline gap-2.5">
              <p className="text-2xl font-bold tracking-tight text-slate-900">
                {isLoading ? "..." : formatCurrency(totalRevenue)}
              </p>
              <span className="text-xs text-slate-400">
                Events + Services + Rentals + Orders
              </span>
            </div>
          </div>
          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-medium text-slate-500">
            Chart trend: sample data
          </span>
        </div>

        <AreaTrendChart
          seriesLabel="Revenue"
          color="#5465E0"
          heightClassName="h-[175px]"
          gradientId="dashboardRevenueGrad"
        />
      </div>

      {/* Total Fundraising Summary Card (dummy data - no Donation Swagger provided) */}
      <div className="flex flex-col justify-between rounded-xl border border-slate-200/80 bg-white p-6 shadow-xs">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-xs font-medium text-slate-500">
              Total Fundraising
            </p>
            <p className="text-3xl font-bold tracking-tight text-slate-900">
              $89,000
            </p>
            <p className="text-xs text-slate-400">Across active campaigns</p>
          </div>
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-rose-50 text-rose-500">
            <HandHeart className="h-7 w-7" />
          </div>
        </div>

        <div className="mt-6 space-y-3 border-t border-slate-100 pt-4">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-500">Monthly Goal Progress</span>
            <span className="font-semibold text-slate-800">74%</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
            <div className="h-full w-[74%] rounded-full bg-brand" />
          </div>
          <div className="flex items-center gap-1.5 pt-1 text-xs">
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
              <TrendingUp className="h-3 w-3" />
              +4.3%
            </span>
            <span className="text-slate-400">Up from yesterday</span>
          </div>
        </div>
      </div>
    </section>
  )
}
