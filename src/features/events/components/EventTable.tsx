import { useState } from "react"
import type { IEvent, IPagination } from "@/types"
import { API_ENDPOINTS } from "@/services/endpoints"
import { useFetchData } from "@/hooks/useFetchData"
import { formatCurrency, formatDate, formatNumber } from "@/utils/format"
import { cn } from "@/lib/utils"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  DataState,
  DetailDrawer,
  PaginationControls,
  UserAvatar,
} from "@/components/shared"
import { EventDetailDrawer } from "./EventDetailDrawer"
import { UserDetailDrawer } from "@/features/users/components/UserDetailDrawer"

export function EventTable() {
  const [page, setPage] = useState(0)
  const [filter, setFilter] = useState<"upcoming" | "past">("upcoming")

  const endpoint =
    filter === "upcoming" ? API_ENDPOINTS.EVENTS : API_ENDPOINTS.EVENTS_PAST

  const { data, isLoading } = useFetchData<IPagination<IEvent>>(
    endpoint,
    "events",
    filter === "upcoming"
      ? { page, size: 15, pastEvent: false }
      : { page, size: 15 }
  )

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-xs">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-4">
        <div>
          <h3 className="text-sm font-semibold text-slate-900">
            Platform Events
          </h3>
          <p className="text-xs text-slate-500">
            Review event schedules, organizers, pricing, and attendance
          </p>
        </div>

        <div className="inline-flex rounded-xl bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => {
              setFilter("upcoming")
              setPage(0)
            }}
            className={cn(
              "cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all",
              filter === "upcoming"
                ? "bg-white text-brand shadow-2xs"
                : "text-slate-500 hover:text-slate-800"
            )}
          >
            Upcoming
          </button>
          <button
            type="button"
            onClick={() => {
              setFilter("past")
              setPage(0)
            }}
            className={cn(
              "cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all",
              filter === "past"
                ? "bg-white text-brand shadow-2xs"
                : "text-slate-500 hover:text-slate-800"
            )}
          >
            Past Events
          </button>
        </div>
      </div>

      {/* Table */}
      <DataState
        isLoading={isLoading}
        isEmpty={!data?.content?.length}
        emptyTitle="No events found"
        emptyDescription="There are no events matching this view right now."
      >
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="border-slate-100 bg-slate-50/70 hover:bg-slate-50/70">
                <TableHead className="px-5 text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                  Event Name
                </TableHead>
                <TableHead className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                  Created By
                </TableHead>
                <TableHead className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                  Date
                </TableHead>
                <TableHead className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                  Ticket Price
                </TableHead>
                <TableHead className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                  Attendance
                </TableHead>
                <TableHead className="px-5 text-right text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                  Action
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data?.content?.map((event) => {
                const organizer =
                  `${event.createdBy?.firstName ?? ""} ${event.createdBy?.lastName ?? ""}`.trim() ||
                  "Unknown"
                return (
                  <TableRow
                    key={event.id}
                    className="border-slate-100 transition-colors hover:bg-slate-50/70"
                  >
                    <TableCell className="max-w-[220px] truncate px-5 py-3.5 text-sm font-semibold text-slate-800">
                      {event.eventName}
                    </TableCell>
                    <TableCell>
                      {event.createdBy ? (
                        <DetailDrawer
                          title="User Profile"
                          description="Inspect organizer details, event count, and created events"
                          trigger={
                            <button
                              type="button"
                              className="group flex cursor-pointer items-center gap-2.5 text-left"
                            >
                              <UserAvatar user={event.createdBy} size="sm" />
                              <span className="text-sm font-medium text-slate-700 transition-colors group-hover:text-brand group-hover:underline">
                                {organizer}
                              </span>
                            </button>
                          }
                        >
                          <UserDetailDrawer user={event.createdBy} />
                        </DetailDrawer>
                      ) : (
                        <div className="flex items-center gap-2.5">
                          <UserAvatar user={event.createdBy} size="sm" />
                          <span className="text-sm text-slate-700">
                            {organizer}
                          </span>
                        </div>
                      )}
                    </TableCell>
                    <TableCell className="text-sm text-slate-600">
                      {formatDate(event.startDate)}
                    </TableCell>
                    <TableCell className="text-sm font-medium text-slate-800">
                      {event.isFree ? "Free" : formatCurrency(event.maxPrice)}
                    </TableCell>
                    <TableCell className="text-sm text-slate-600">
                      {formatNumber(event.interestedUsers?.length ?? 0)} People
                    </TableCell>
                    <TableCell className="px-5 text-right">
                      <DetailDrawer
                        title="Event Details"
                        description="Inspect event metadata, ticket sales, and moderation controls"
                      >
                        <EventDetailDrawer event={event} />
                      </DetailDrawer>
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </div>

        <PaginationControls
          currentPage={page + 1}
          totalPages={data?.totalPages ?? 1}
          totalItems={data?.totalElements}
          onPageChange={(nextPage) => setPage(nextPage - 1)}
        />
      </DataState>
    </div>
  )
}
