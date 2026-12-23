import { useState } from "react"
import { Calendar, Mail, Phone, User as UserIcon } from "lucide-react"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import toast from "react-hot-toast"
import type {
  IEvent,
  IPagination,
  IUser,
  MutationStatusResponse,
} from "@/types"
import { API_ENDPOINTS, resolveMediaUrl } from "@/services/endpoints"
import { httpClient } from "@/services/httpClient"
import { useFetchData } from "@/hooks/useFetchData"
import { formatDayNumber, formatMonthShort } from "@/utils/format"
import {
  CustomButton,
  CustomSelect,
  DataState,
  StatusBadge,
  UserAvatar,
} from "@/components/shared"

const ACCOUNT_ACTION_OPTIONS = [
  { label: "Suspend User", value: "suspend" },
  { label: "Remove Suspension", value: "unsuspend" },
]

interface UserDetailDrawerProps {
  user: IUser
}

export function UserDetailDrawer({ user }: UserDetailDrawerProps) {
  const [selectedAction, setSelectedAction] = useState<string>(
    user.active !== false ? "suspend" : "unsuspend"
  )
  const queryClient = useQueryClient()

  const { data: publicProfile } = useFetchData<IUser>(
    user.userId ? API_ENDPOINTS.USER_PUBLIC_PROFILE(user.userId) : "",
    "user-public-profile",
    undefined,
    { enabled: Boolean(user.userId) }
  )

  const profile = publicProfile ?? user

  const { data: eventCount } = useFetchData<number>(
    profile.userId ? API_ENDPOINTS.EVENTS_USER_COUNT(profile.userId) : "",
    "user-event-count",
    undefined,
    { enabled: Boolean(profile.userId) }
  )

  const { data: eventData, isLoading } = useFetchData<IPagination<IEvent>>(
    API_ENDPOINTS.EVENTS,
    "user-events",
    { createdBy: profile.userId },
    { enabled: Boolean(profile.userId) }
  )

  const { mutate: applyModeration, isPending } = useMutation({
    mutationFn: async (action: string) => {
      const url =
        action === "suspend"
          ? API_ENDPOINTS.AUTH_SUSPEND_USER(user.userId)
          : API_ENDPOINTS.AUTH_UNSUSPEND_USER(user.userId)
      const response = await httpClient.get<MutationStatusResponse>(url)
      return response.data
    },
    onSuccess: (res) => {
      toast.success(
        res?.message ||
          (selectedAction === "suspend"
            ? "User suspended successfully"
            : "User suspension removed")
      )
      queryClient.invalidateQueries({ queryKey: ["users"] })
      queryClient.invalidateQueries({ queryKey: ["inactive-users"] })
    },
    onError: () => {
      toast.error("Failed to update user status. Please try again.")
    },
  })

  const fullName =
    `${profile.firstName ?? ""} ${profile.lastName ?? ""}`.trim() ||
    profile.username

  const resolvedEventCount =
    typeof eventCount === "number"
      ? eventCount
      : (eventData?.totalElements ?? 0)

  const summaryStats = [
    { label: "Events", value: resolvedEventCount },
    { label: "Communities", value: 0 },
    { label: "Fundraising", value: 0 },
    { label: "Reports", value: 0 },
  ]

  return (
    <div className="flex flex-col gap-6 pb-4">
      {/* Profile header */}
      <div className="flex flex-col items-center gap-3 text-center">
        <UserAvatar user={profile} size="xl" />
        <div>
          <h3 className="text-lg font-bold text-slate-900">{fullName}</h3>
          <p className="text-xs text-slate-500">@{profile.username}</p>
        </div>
        <StatusBadge
          label={profile.active !== false ? "Active Account" : "Suspended"}
          variant={profile.active !== false ? "success" : "danger"}
        />
      </div>

      {/* Quick stats */}
      <div className="grid grid-cols-4 gap-2 rounded-xl border border-slate-200/80 bg-slate-50/60 p-3">
        {summaryStats.map((stat) => (
          <div
            key={stat.label}
            className="flex flex-col items-center rounded-lg bg-white px-2 py-2.5 text-center shadow-2xs"
          >
            <span className="text-base font-bold text-slate-900">
              {stat.value}
            </span>
            <span className="mt-0.5 text-[11px] font-medium text-slate-500">
              {stat.label}
            </span>
          </div>
        ))}
      </div>

      {/* Personal information */}
      <div className="space-y-3">
        <h4 className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
          Personal Information
        </h4>

        <div className="space-y-2.5">
          <InfoRow
            icon={<UserIcon className="h-4 w-4" />}
            label="Full Name"
            value={fullName}
          />
          <InfoRow
            icon={<Mail className="h-4 w-4" />}
            label="Email Address"
            value={profile.email || "—"}
          />
          <InfoRow
            icon={<Phone className="h-4 w-4" />}
            label="Phone Number"
            value={profile.data?.mobilePhone?.value || "Not provided"}
          />
        </div>
      </div>

      {/* User events */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h4 className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
            Events Created
          </h4>
          <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-brand">
            {resolvedEventCount} total
          </span>
        </div>

        <DataState
          isLoading={isLoading}
          isEmpty={!eventData?.content?.length}
          emptyTitle="No events created"
          emptyDescription="This user hasn't created any events yet."
          skeletonRows={2}
        >
          <div className="flex gap-3 overflow-x-auto pb-2">
            {eventData?.content?.map((event) => (
              <div
                key={event.id}
                className="flex w-[250px] shrink-0 overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-2xs"
              >
                <div className="h-[108px] w-24 shrink-0 bg-slate-100">
                  {event.currentPicUrl ? (
                    <img
                      src={resolveMediaUrl(event.currentPicUrl)}
                      alt={event.eventName}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-slate-300">
                      <Calendar className="h-6 w-6" />
                    </div>
                  )}
                </div>
                <div className="flex flex-1 flex-col justify-between p-2.5">
                  <p className="line-clamp-2 text-xs font-semibold text-slate-800">
                    {event.eventName}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold text-brand">
                      {formatMonthShort(event.startDate)}{" "}
                      {formatDayNumber(event.startDate)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </DataState>
      </div>

      {/* Admin moderation action */}
      <div className="space-y-3 border-t border-slate-100 pt-4">
        <h4 className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
          Account Moderation
        </h4>
        <CustomSelect
          placeholder="Select an action"
          value={selectedAction}
          onValueChange={setSelectedAction}
          options={ACCOUNT_ACTION_OPTIONS}
          className="h-10 rounded-xl"
        />
        <CustomButton
          isLoading={isPending}
          loadingText="Updating..."
          onClick={() => applyModeration(selectedAction)}
          className="h-10 w-full rounded-xl text-xs font-semibold"
        >
          Apply Action
        </CustomButton>
      </div>
    </div>
  )
}

function InfoRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode
  label: string
  value: string
}) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50/70 px-3.5 py-2.5">
      <div className="text-slate-400">{icon}</div>
      <div className="min-w-0 flex-1">
        <p className="text-[11px] font-medium text-slate-400">{label}</p>
        <p className="truncate text-sm font-medium text-slate-800">{value}</p>
      </div>
    </div>
  )
}
