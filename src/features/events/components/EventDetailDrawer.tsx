import { Calendar, Clock, Ticket, Users } from "lucide-react"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import toast from "react-hot-toast"
import type { IEvent, MutationStatusResponse } from "@/types"
import { API_ENDPOINTS, resolveMediaUrl } from "@/services/endpoints"
import { httpClient } from "@/services/httpClient"
import { formatDate, formatNumber, formatTime } from "@/utils/format"
import { Button } from "@/components/ui/button"
import { SheetClose } from "@/components/ui/sheet"
import { CustomButton, UserAvatar } from "@/components/shared"

interface EventDetailDrawerProps {
  event: IEvent
}

export function EventDetailDrawer({ event }: EventDetailDrawerProps) {
  const queryClient = useQueryClient()

  const { mutate: deleteEvent, isPending: isDeleting } = useMutation({
    mutationFn: async () => {
      const response = await httpClient.delete<MutationStatusResponse>(
        API_ENDPOINTS.EVENTS_DELETE(event.id)
      )
      return response.data
    },
    onSuccess: (res) => {
      toast.success(res?.message || "Event removed successfully")
      queryClient.invalidateQueries({ queryKey: ["events"] })
      queryClient.invalidateQueries({ queryKey: ["events-admin-analytics"] })
    },
    onError: () => {
      toast.error("Failed to remove event. Please try again.")
    },
  })

  const organizerName =
    `${event.createdBy?.firstName ?? ""} ${event.createdBy?.lastName ?? ""}`.trim() ||
    event.createdBy?.username ||
    "Unknown Organizer"

  return (
    <div className="flex flex-col gap-6 pb-4">
      {/* Banner */}
      <div className="h-[210px] w-full overflow-hidden rounded-xl bg-slate-100">
        {event.currentPicUrl ? (
          <img
            src={resolveMediaUrl(event.currentPicUrl)}
            alt={event.eventName}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-slate-400">
            <Calendar className="h-8 w-8" />
          </div>
        )}
      </div>

      {/* Event Info */}
      <div className="space-y-3">
        <h4 className="text-xs font-semibold tracking-wider text-brand uppercase">
          Event Information
        </h4>

        <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5">
          <p className="text-[11px] font-medium text-slate-400">Event Name</p>
          <p className="mt-0.5 text-sm font-semibold text-slate-900">
            {event.eventName}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="flex items-center gap-2.5 rounded-xl border border-slate-100 bg-slate-50/70 p-3">
            <Calendar className="h-4 w-4 shrink-0 text-brand" />
            <div className="min-w-0">
              <p className="text-[11px] font-medium text-slate-400">Date</p>
              <p className="truncate text-xs font-semibold text-slate-800">
                {formatDate(event.startDate)}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 rounded-xl border border-slate-100 bg-slate-50/70 p-3">
            <Clock className="h-4 w-4 shrink-0 text-brand" />
            <div className="min-w-0">
              <p className="text-[11px] font-medium text-slate-400">Time</p>
              <p className="truncate text-xs font-semibold text-slate-800">
                {formatTime(event.startDate)}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5">
          <p className="text-[11px] font-medium text-slate-400">Description</p>
          <p className="mt-1 text-xs leading-relaxed text-slate-700">
            {event.eventDescription || "No description provided."}
          </p>
        </div>
      </div>

      {/* Organizer & Attendance */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-200/80 bg-white p-3.5">
          <p className="mb-2 text-[11px] font-medium text-slate-400">Organizer</p>
          <div className="flex items-center gap-2.5">
            <UserAvatar user={event.createdBy} size="sm" />
            <span className="truncate text-xs font-semibold text-slate-800">
              {organizerName}
            </span>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200/80 bg-white p-3.5">
          <p className="mb-2 text-[11px] font-medium text-slate-400">Attendance</p>
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-brand" />
            <span className="text-xs font-semibold text-slate-800">
              {formatNumber(event.interestedUsers?.length ?? 0)} People
            </span>
          </div>
        </div>
      </div>

      {/* Ticket Types */}
      {event.productTypeData && event.productTypeData.length > 0 && (
        <div className="space-y-2.5">
          <div className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-slate-400 uppercase">
            <Ticket className="h-3.5 w-3.5" />
            Ticket Tiers
          </div>
          <div className="divide-y divide-slate-100 rounded-xl border border-slate-200/80 bg-white">
            {event.productTypeData.map((tier, idx) => (
              <div
                key={`${tier.ticketType}-${idx}`}
                className="flex items-center justify-between px-4 py-2.5 text-xs"
              >
                <span className="font-medium text-slate-700">
                  {tier.ticketType}
                </span>
                <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 font-semibold text-brand">
                  {formatNumber(tier.ticketsSold)} sold
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center gap-3 border-t border-slate-100 pt-4">
        <CustomButton
          variant="destructive"
          isLoading={isDeleting}
          loadingText="Removing..."
          onClick={() => deleteEvent()}
          className="h-10 flex-1 rounded-xl text-xs font-semibold"
        >
          Delete Event
        </CustomButton>
        <SheetClose asChild>
          <Button
            variant="outline"
            className="h-10 flex-1 rounded-xl text-xs font-semibold"
          >
            Close
          </Button>
        </SheetClose>
      </div>
    </div>
  )
}
