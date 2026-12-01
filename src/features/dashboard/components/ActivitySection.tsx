import { useState } from "react"
import { Calendar, Clock, Download } from "lucide-react"
import type { IEvent, IPagination } from "@/types"
import { API_ENDPOINTS, resolveMediaUrl } from "@/services/endpoints"
import { useFetchData } from "@/hooks/useFetchData"
import { formatShortDate, formatTime } from "@/utils/format"
import { Button } from "@/components/ui/button"
import { DonutSummaryChart } from "@/components/charts"
import { DataState, DetailDrawer } from "@/components/shared"
import { EventDetailDrawer } from "@/features/events/components/EventDetailDrawer"
import { cn } from "@/lib/utils"

export function ActivitySection() {
  const [activeTab, setActiveTab] = useState<"upcoming" | "past">("upcoming")

  const endpoint =
    activeTab === "upcoming" ? API_ENDPOINTS.EVENTS : API_ENDPOINTS.EVENTS_PAST

  const { data, isLoading } = useFetchData<IPagination<IEvent>>(
    endpoint,
    "dashboard-recent-events",
    activeTab === "upcoming"
      ? { page: 0, size: 4, pastEvent: false }
      : { page: 0, size: 4 }
  )

  return (
    <section className="grid grid-cols-1 gap-4 lg:grid-cols-3">
      {/* Recent Activity (live from Events API) */}
      <div className="flex flex-col rounded-xl border border-slate-200/80 bg-white p-5 shadow-xs lg:col-span-2">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              Recent Activity
            </h3>
            <p className="text-xs text-slate-500">
              Latest scheduled and completed platform events
            </p>
          </div>

          <div className="inline-flex rounded-xl bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => setActiveTab("upcoming")}
              className={cn(
                "cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all",
                activeTab === "upcoming"
                  ? "bg-white text-brand shadow-2xs"
                  : "text-slate-500 hover:text-slate-800"
              )}
            >
              Upcoming
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("past")}
              className={cn(
                "cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all",
                activeTab === "past"
                  ? "bg-white text-brand shadow-2xs"
                  : "text-slate-500 hover:text-slate-800"
              )}
            >
              Past Events
            </button>
          </div>
        </div>

        <DataState
          isLoading={isLoading}
          isEmpty={!data?.content?.length}
          emptyTitle="No recent events"
          emptyDescription="No events found for this category right now."
          skeletonRows={4}
        >
          <div className="space-y-2.5">
            {data?.content?.map((event) => (
              <div
                key={event.id}
                className="flex flex-col justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50/50 p-3.5 transition-colors hover:border-slate-200 hover:bg-white sm:flex-row sm:items-center"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-indigo-50 text-brand">
                    {event.currentPicUrl ? (
                      <img
                        src={resolveMediaUrl(event.currentPicUrl)}
                        alt={event.eventName}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <Calendar className="h-5 w-5" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-slate-900">
                      {event.eventName}
                    </p>
                    <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-slate-500">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5 text-slate-400" />
                        {formatTime(event.startDate)}
                      </span>
                      <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-medium text-slate-600 ring-1 ring-slate-200/80">
                        {formatShortDate(event.startDate)}
                      </span>
                    </div>
                  </div>
                </div>

                <DetailDrawer
                  title="Event Details"
                  description="Inspect event metadata, ticket sales, and moderation controls"
                  triggerLabel="View Event"
                >
                  <EventDetailDrawer event={event} />
                </DetailDrawer>
              </div>
            ))}
          </div>
        </DataState>
      </div>

      {/* Request Statistics (dummy data - no endpoint) */}
      <div className="flex flex-col justify-between rounded-xl border border-slate-200/80 bg-white p-5 shadow-xs">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-semibold text-slate-900">Statistics</h3>
            <p className="text-xs text-slate-500">Approval breakdown</p>
          </div>
          <Button
            variant="outline"
            size="sm"
            className="h-8 gap-1.5 px-2.5 text-xs"
          >
            <Download className="h-3.5 w-3.5" />
            Export
          </Button>
        </div>

        <div className="my-4 flex flex-col items-center justify-between gap-4 sm:flex-row lg:flex-col xl:flex-row">
          <div className="space-y-4">
            <div>
              <p className="text-2xl font-bold text-slate-900">475</p>
              <p className="text-xs text-slate-500">Total Requests</p>
            </div>

            <div className="space-y-2.5">
              <div className="flex items-center gap-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
                <div>
                  <p className="text-xs font-semibold text-slate-800">Pending</p>
                  <p className="text-[11px] text-slate-400">200 Users</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                <div>
                  <p className="text-xs font-semibold text-slate-800">
                    Approved
                  </p>
                  <p className="text-[11px] text-slate-400">275 Users</p>
                </div>
              </div>
            </div>
          </div>

          <DonutSummaryChart
            centerLabel="Requests"
            segments={[
              { name: "Approved", value: 275, color: "#10B981" },
              { name: "Pending", value: 200, color: "#F59E0B" },
            ]}
          />
        </div>
      </div>
    </section>
  )
}
