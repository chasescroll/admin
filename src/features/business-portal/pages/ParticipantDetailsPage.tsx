import { useState } from "react"
import { Check, CheckCircle2, ChevronLeft, Clock, Copy } from "lucide-react"
import { useNavigate, useParams } from "react-router-dom"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import toast from "react-hot-toast"
import type { AxiosError } from "axios"
import type {
  IBusinessProfile,
  IBusinessProfileActivity,
  IPagination,
} from "@/types"
import { API_ENDPOINTS } from "@/services/endpoints"
import { httpClient } from "@/services/httpClient"
import { useFetchData } from "@/hooks/useFetchData"
import { formatDate, formatShortDate, formatTime } from "@/utils/format"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { CustomButton } from "@/components/shared"

export default function ParticipantDetailsPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const [copied, setCopied] = useState(false)

  const { data: profile, isLoading } = useFetchData<IBusinessProfile>(
    id ? API_ENDPOINTS.BUSINESS_PROFILE_SINGLE(id) : "",
    "business-profile-single",
    undefined,
    { enabled: Boolean(id) }
  )

  const { data: activityData } = useFetchData<
    IPagination<IBusinessProfileActivity>
  >(
    id ? API_ENDPOINTS.BUSINESS_PROFILE_ACTIVITY(id) : "",
    "business-profile-activity",
    { page: 0, size: 10 },
    { enabled: Boolean(id) }
  )

  const { mutate: markAsPaid, isPending: isMarkingPaid } = useMutation({
    mutationFn: async (profileId: string) => {
      const response = await httpClient.put<IBusinessProfile>(
        API_ENDPOINTS.BUSINESS_PROFILE_MARK_PAID(profileId)
      )
      return response.data
    },
    onSuccess: (updatedProfile, profileId) => {
      toast.success(
        updatedProfile?.returnMessage || "User marked as paid successfully"
      )
      if (updatedProfile?.id) {
        queryClient.setQueryData(
          [
            "business-profile-single",
            API_ENDPOINTS.BUSINESS_PROFILE_SINGLE(profileId),
            undefined,
          ],
          updatedProfile
        )
      }
      queryClient.invalidateQueries({
        queryKey: ["business-profile-single"],
      })
      queryClient.invalidateQueries({
        queryKey: ["business-profile-activity"],
      })
      queryClient.invalidateQueries({ queryKey: ["business-profiles"] })
    },
    onError: (error: AxiosError<{ message?: string }>) => {
      toast.error(
        error.response?.data?.message ||
          "Failed to mark user as paid. Please try again."
      )
    },
  })

  if (isLoading) {
    return (
      <div className="flex flex-col gap-5">
        <Skeleton className="h-5 w-36 bg-slate-200/70" />
        <Skeleton className="h-24 w-full rounded-2xl bg-white" />
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <Skeleton className="h-72 rounded-2xl bg-white lg:col-span-8" />
          <Skeleton className="h-72 rounded-2xl bg-white lg:col-span-4" />
        </div>
      </div>
    )
  }

  if (!profile) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-200/80 bg-white py-20 text-center">
        <p className="text-base font-bold text-slate-900">
          Business profile not found
        </p>
        <p className="mt-1 text-xs text-slate-500">
          We couldn&apos;t load a profile with ID &quot;{id}&quot;.
        </p>
        <Button
          onClick={() => navigate("/business/participants")}
          className="mt-5 h-9 rounded-full px-5 text-xs font-semibold"
        >
          Back to participants
        </Button>
      </div>
    )
  }

  const fullName =
    `${profile.firstName ?? ""} ${profile.lastName ?? ""}`.trim() ||
    "Unnamed Profile"
  const initials =
    `${profile.firstName?.charAt(0) ?? ""}${profile.lastName?.charAt(0) ?? ""}`.toUpperCase() ||
    "BP"
  const creatorName = profile.creator
    ? `${profile.creator.firstName ?? ""} ${profile.creator.lastName ?? ""}`.trim() ||
      profile.creator.username
    : profile.createdBy
      ? `${profile.createdBy.firstName ?? ""} ${profile.createdBy.lastName ?? ""}`.trim() ||
        profile.createdBy.username
      : "Admin"

  const isPaid = profile.paymentStatus === "PAID"
  const verificationCode = profile.code || profile.id
  const onboardedDate = formatShortDate(profile.createdDate)
  const onboardedFull = `${formatDate(profile.createdDate)}, ${formatTime(profile.createdDate)}`

  const activityLogs = activityData?.content ?? []

  const handleCopyId = async () => {
    try {
      await navigator.clipboard.writeText(verificationCode)
      setCopied(true)
      toast.success("Verification ID copied")
      setTimeout(() => setCopied(false), 2000)
    } catch {
      toast.error("Unable to copy ID")
    }
  }

  return (
    <div className="flex flex-col gap-5">
      {/* Back link */}
      <div>
        <button
          type="button"
          onClick={() => navigate("/business/participants")}
          className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-brand hover:underline"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
          Back to participants
        </button>
      </div>

      {/* Hero Header Card */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs sm:flex-row sm:items-center sm:px-6">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-lg font-bold text-brand">
            {initials}
          </div>
          <div>
            <h2 className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
              {fullName}
            </h2>
            <div className="mt-1 flex flex-wrap items-center gap-2.5">
              {isPaid ? (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Verified
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                  Pending verification
                </span>
              )}
              <span className="text-xs text-slate-400">
                Onboarded {onboardedDate} by {creatorName}
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {!isPaid ? (
            <CustomButton
              isLoading={isMarkingPaid}
              loadingText="Marking as paid..."
              onClick={() => markAsPaid(profile.id || id!)}
              className="h-9 gap-1.5 rounded-full bg-emerald-600 px-5 text-xs font-semibold text-white shadow-xs hover:bg-emerald-700"
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              Mark as paid
            </CustomButton>
          ) : (
            <span className="inline-flex h-9 items-center gap-1.5 rounded-full bg-emerald-50 px-4 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200/70">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Paid
            </span>
          )}
          <Button
            variant="outline"
            onClick={handleCopyId}
            className="h-9 rounded-full border-slate-200 px-5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            {copied ? "Copied ID" : "Copy ID"}
          </Button>
        </div>
      </div>

      {/* Main 2-Column Content */}
      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12">
        {/* Left Column */}
        <div className="flex flex-col gap-5 lg:col-span-8">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-2xs">
            <h3 className="text-[15px] font-bold text-slate-900">
              Personal details
            </h3>
            <div className="mt-5 grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2">
              <DetailItem label="First name" value={profile.firstName || "—"} />
              <DetailItem label="Last name" value={profile.lastName || "—"} />
              <DetailItem label="Email address" value={profile.email || "—"} />
              <DetailItem label="Phone number" value={profile.phone || "—"} />
              <DetailItem
                label="State of residency"
                value={profile.stateOfResidency || "—"}
              />
              <DetailItem label="Centre" value={profile.centre || "—"} />
              <DetailItem label="Participant since" value={onboardedDate} />
              <DetailItem label="Profile ID" value={profile.id} />
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-2xs">
            <h3 className="text-[15px] font-bold text-slate-900">
              Program & Registration
            </h3>
            <div className="mt-5 grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2">
              <DetailItem label="Program" value={profile.program || "—"} />
              <DetailItem label="Skill" value={profile.skill || "—"} />
              <DetailItem
                label="Year of graduation"
                value={profile.yearOfGraduation || "—"}
              />
              <DetailItem label="Registered by" value={creatorName} />
              <DetailItem
                label="Payment status"
                value={profile.paymentStatus || "PENDING_PAYMENT"}
              />
              <DetailItem
                label="Payment date"
                value={
                  profile.paymentDate ? formatDate(profile.paymentDate) : "—"
                }
              />
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="flex flex-col gap-5 lg:col-span-4">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-[15px] font-bold text-slate-900">
                Verification
              </h3>
              {isPaid ? (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Verified
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                  Pending verification
                </span>
              )}
            </div>

            <div className="mt-4 flex items-center justify-between rounded-xl bg-indigo-50/75 px-4 py-3.5">
              <div>
                <p className="text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
                  Verification ID
                </p>
                <p className="mt-0.5 font-mono text-base font-bold tracking-wide text-brand">
                  {verificationCode}
                </p>
              </div>
              <button
                type="button"
                onClick={handleCopyId}
                aria-label="Copy verification ID"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg bg-white text-brand shadow-2xs transition-colors hover:bg-indigo-100"
              >
                {copied ? (
                  <Check className="h-4 w-4 text-emerald-600" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </div>

            <ol className="mt-5 space-y-4">
              <TimelineStep
                done
                title="Registered"
                subtitle={onboardedFull}
              />
              <TimelineStep
                done={Boolean(profile.code)}
                title="Verification ID issued"
                subtitle={profile.code ? onboardedFull : "Pending"}
              />
              <TimelineStep
                done={isPaid}
                title="Payment & verification completed"
                subtitle={
                  isPaid && profile.paymentDate
                    ? formatDate(profile.paymentDate)
                    : "Waiting for payment / verification"
                }
              />
            </ol>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs">
            <h3 className="text-[15px] font-bold text-slate-900">Activity</h3>
            {activityLogs.length === 0 ? (
              <ul className="mt-4 space-y-4">
                <li className="flex items-start gap-3">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-brand" />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-slate-800">
                      Profile registered
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-400">
                      {onboardedFull} · {creatorName}
                    </p>
                  </div>
                </li>
              </ul>
            ) : (
              <ul className="mt-4 space-y-4">
                {activityLogs.map((log, idx) => (
                  <li
                    key={log.id ?? idx}
                    className="flex items-start gap-3"
                  >
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-brand" />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-slate-800">
                        {log.message || log.description || log.action || "Activity recorded"}
                      </p>
                      <p className="mt-0.5 text-[11px] text-slate-400">
                        {log.createdDate ? formatDate(log.createdDate) : onboardedDate}
                        {log.actor ? ` · ${log.actor}` : ""}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

function DetailItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-[11px] font-medium text-slate-400">{label}</p>
      <p className="mt-1 break-all text-xs font-semibold text-slate-900">
        {value}
      </p>
    </div>
  )
}

function TimelineStep({
  done,
  title,
  subtitle,
}: {
  done: boolean
  title: string
  subtitle: string
}) {
  return (
    <li className="flex items-start gap-3">
      {done ? (
        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white">
          <Check className="h-3 w-3 stroke-[3]" />
        </span>
      ) : (
        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-50 text-amber-600 ring-1 ring-amber-200">
          <Clock className="h-3 w-3" />
        </span>
      )}
      <div>
        <p
          className={
            done
              ? "text-xs font-semibold text-slate-900"
              : "text-xs font-semibold text-amber-700"
          }
        >
          {title}
        </p>
        <p className="mt-0.5 text-[11px] text-slate-400">{subtitle}</p>
      </div>
    </li>
  )
}
