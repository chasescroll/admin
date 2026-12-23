import { useState } from "react"
import {
  ChevronRight,
  Clock,
  MoreVertical,
  Users,
} from "lucide-react"
import { useNavigate } from "react-router-dom"
import toast from "react-hot-toast"
import type { IBusinessProfile, IPagination } from "@/types"
import { API_ENDPOINTS } from "@/services/endpoints"
import { useFetchData } from "@/hooks/useFetchData"
import { useAdminProfile } from "@/hooks/useAdminProfile"
import { formatShortDate } from "@/utils/format"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { DataState } from "@/components/shared"
import {
  OnboardingTrendChart,
  type PaymentGraphAnalytics,
} from "../components/OnboardingTrendChart"
import { VerificationRateCard } from "../components/VerificationRateCard"
import {
  VerificationIdModal,
  type VerificationIdTarget,
} from "../components/VerificationIdModal"

interface BusinessProfileAnalytics {
  totalBusinessProfiles: number
  totalCreatedByCurrentAdmin: number
}

export default function BusinessDashboardPage() {
  const navigate = useNavigate()
  const { firstName } = useAdminProfile()

  const { data: recentData, isLoading } = useFetchData<
    IPagination<IBusinessProfile>
  >(API_ENDPOINTS.BUSINESS_PROFILE_SEARCH, "business-profiles", {
    page: 0,
    size: 5,
  })

  const { data: analyticsData, isLoading: isAnalyticsLoading } =
    useFetchData<BusinessProfileAnalytics>(
      API_ENDPOINTS.BUSINESS_PROFILE_ANALYTICS,
      "business-profile-analytics"
    )

  const { data: paymentGraphSummary } = useFetchData<PaymentGraphAnalytics>(
    API_ENDPOINTS.BUSINESS_PROFILE_PAYMENT_GRAPH,
    "business-profile-payment-graph-summary",
    { period: "ALL_TIME" }
  )

  const [selectedIds, setSelectedIds] = useState<string[]>([])
  const [inspectTarget, setInspectTarget] =
    useState<VerificationIdTarget | null>(null)

  const recentParticipants = recentData?.content ?? []
  const totalCount =
    analyticsData?.totalBusinessProfiles ?? recentData?.totalElements ?? 0
  const registeredByYouCount = analyticsData?.totalCreatedByCurrentAdmin ?? 0
  const verifiedCount = paymentGraphSummary?.totalPaid ?? 0
  const pendingCount = paymentGraphSummary?.totalUnpaid ?? 0
  const totalPaymentCount = paymentGraphSummary?.total ?? 0
  const verificationRate =
    totalPaymentCount > 0
      ? Math.round((verifiedCount / totalPaymentCount) * 1000) / 10
      : 0

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  const allRecentSelected =
    recentParticipants.length > 0 &&
    recentParticipants.every((p) => selectedIds.includes(p.id))

  const toggleAll = () => {
    if (allRecentSelected) {
      setSelectedIds([])
    } else {
      setSelectedIds(recentParticipants.map((p) => p.id))
    }
  }

  const handleExportReport = () => {
    const header = "Name,Email,Verification ID,Phone,State,Onboarded,Status"
    const rows = recentParticipants.map(
      (p) =>
        `"${p.firstName} ${p.lastName}","${p.email}","${p.code ?? ""}","${p.phone}","${p.stateOfResidency}","${formatShortDate(p.createdDate)}","${p.paymentStatus ?? "PENDING_PAYMENT"}"`
    )
    const blob = new Blob([[header, ...rows].join("\n")], {
      type: "text/csv;charset=utf-8;",
    })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = "chasescroll-onboarding-report.csv"
    link.click()
    URL.revokeObjectURL(url)
    toast.success("Onboarding report exported")
  }

  return (
    <div className="flex flex-col gap-5">
      {/* Greeting & Actions */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
            Good evening, {firstName}
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Here&apos;s how participant onboarding is going.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Button
            variant="outline"
            onClick={handleExportReport}
            className="h-9 rounded-full border-slate-200 bg-white px-4 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            Export report
          </Button>
          <Button
            variant="outline"
            onClick={() => navigate("/business/profile")}
            className="h-9 rounded-full border-brand/40 bg-white px-4 text-xs font-semibold text-brand hover:bg-indigo-50"
          >
            View business profiles
          </Button>
          <Button
            onClick={() => navigate("/business/onboard")}
            className="h-9 rounded-full px-5 text-xs font-semibold shadow-xs shadow-brand/25"
          >
            Register participant
          </Button>
        </div>
      </div>

      {/* Amber Pending Alert Banner */}
      {pendingCount > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-200/70 bg-[#FFF7E6] px-4 py-3 text-xs">
          <div className="flex items-center gap-2.5 font-medium text-amber-900">
            <Clock className="h-4 w-4 shrink-0 text-amber-600" />
            <span>
              {pendingCount.toLocaleString()} participant
              {pendingCount === 1 ? " is" : "s are"} pending verification.
            </span>
          </div>
          <button
            type="button"
            onClick={() => navigate("/business/participants?status=pending")}
            className="inline-flex cursor-pointer items-center gap-1 font-semibold text-amber-800 transition-colors hover:text-amber-950"
          >
            Review now
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* KPI Row */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs">
          <div className="flex items-start justify-between">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-brand">
              <Users className="h-5 w-5" />
            </div>
            <button
              type="button"
              aria-label="More options"
              className="cursor-pointer rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
            >
              <MoreVertical className="h-4 w-4" />
            </button>
          </div>
          <div className="mt-4">
            <p className="text-xs font-medium text-slate-500">
              Total Participants Onboarded
            </p>
            <p className="mt-1.5 text-3xl font-bold tracking-tight text-slate-900">
              {isLoading && isAnalyticsLoading
                ? "..."
                : totalCount.toLocaleString()}
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs">
          <div className="flex items-start justify-between">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-brand">
              <Users className="h-5 w-5" />
            </div>
            <button
              type="button"
              aria-label="More options"
              className="cursor-pointer rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
            >
              <MoreVertical className="h-4 w-4" />
            </button>
          </div>
          <div className="mt-4">
            <p className="text-xs font-medium text-slate-500">
              Registered by you
            </p>
            <p className="mt-1.5 text-3xl font-bold tracking-tight text-slate-900">
              {isAnalyticsLoading
                ? "..."
                : registeredByYouCount.toLocaleString()}
            </p>
          </div>
        </div>
      </div>

      {/* Analytics Row */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <OnboardingTrendChart />
        </div>
        <VerificationRateCard
          verifiedCount={verifiedCount}
          pendingCount={pendingCount}
          verificationRate={verificationRate}
        />
      </div>

      {/* Recently Onboarded Table (live from GET /business-profile/search) */}
      <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-2xs">
        <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-4">
          <div>
            <h3 className="text-[15px] font-bold text-slate-900">
              Recently onboarded
            </h3>
            <p className="text-xs text-slate-400">
              Latest participants registered by your team
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate("/business/participants")}
            className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-brand hover:underline"
          >
            View all participants
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <DataState
          isLoading={isLoading}
          isEmpty={recentParticipants.length === 0}
          emptyTitle="No participants onboarded yet"
          emptyDescription="Register your first participant to see them listed here."
          skeletonRows={5}
        >
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-slate-100 bg-slate-50/70 hover:bg-slate-50/70">
                  <TableHead className="w-10 pl-5">
                    <input
                      type="checkbox"
                      checked={allRecentSelected}
                      onChange={toggleAll}
                      aria-label="Select all recent participants"
                      className="h-4 w-4 rounded border-slate-300 accent-brand"
                    />
                  </TableHead>
                  <TableHead className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                    Participant
                  </TableHead>
                  <TableHead className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                    Verification ID
                  </TableHead>
                  <TableHead className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                    Phone
                  </TableHead>
                  <TableHead className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                    State
                  </TableHead>
                  <TableHead className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                    Onboarded
                  </TableHead>
                  <TableHead className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                    Status
                  </TableHead>
                  <TableHead className="w-10 pr-5" />
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentParticipants.map((p) => {
                  const fullName =
                    `${p.firstName ?? ""} ${p.lastName ?? ""}`.trim() ||
                    "Unnamed Participant"
                  const initials =
                    `${p.firstName?.charAt(0) ?? ""}${p.lastName?.charAt(0) ?? ""}`.toUpperCase() ||
                    "P"
                  const isPaid = p.paymentStatus === "PAID"

                  return (
                    <TableRow
                      key={p.id}
                      className="border-slate-100 transition-colors hover:bg-slate-50/60"
                    >
                      <TableCell className="pl-5">
                        <input
                          type="checkbox"
                          checked={selectedIds.includes(p.id)}
                          onChange={() => toggleSelect(p.id)}
                          aria-label={`Select ${fullName}`}
                          className="h-4 w-4 rounded border-slate-300 accent-brand"
                        />
                      </TableCell>
                      <TableCell className="py-3.5">
                        <button
                          type="button"
                          onClick={() =>
                            navigate(`/business/participants/${p.id}`)
                          }
                          className="group flex cursor-pointer items-center gap-3 text-left"
                        >
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-[11px] font-bold text-brand">
                            {initials}
                          </div>
                          <div className="min-w-0">
                            <p className="truncate text-xs font-semibold text-slate-900 group-hover:text-brand group-hover:underline">
                              {fullName}
                            </p>
                            <p className="truncate text-[11px] text-slate-400">
                              {p.email}
                            </p>
                          </div>
                        </button>
                      </TableCell>
                      <TableCell className="font-mono text-xs font-bold text-slate-800">
                        {p.code || "—"}
                      </TableCell>
                      <TableCell className="text-xs text-slate-600">
                        {p.phone}
                      </TableCell>
                      <TableCell className="text-xs text-slate-600">
                        {p.stateOfResidency || "—"}
                      </TableCell>
                      <TableCell className="text-xs text-slate-500">
                        {formatShortDate(p.createdDate)}
                      </TableCell>
                      <TableCell>
                        {isPaid ? (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                            Verified
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-1 text-[11px] font-semibold text-amber-700">
                            <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                            Pending verification
                          </span>
                        )}
                      </TableCell>
                      <TableCell className="pr-5 text-right">
                        <button
                          type="button"
                          onClick={() =>
                            setInspectTarget({
                              fullName,
                              verificationId: p.code || p.id,
                              location: p.stateOfResidency,
                            })
                          }
                          title="View Verification ID"
                          className="cursor-pointer rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                        >
                          <MoreVertical className="h-4 w-4" />
                        </button>
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </div>
        </DataState>
      </div>

      <VerificationIdModal
        target={inspectTarget}
        onClose={() => setInspectTarget(null)}
      />
    </div>
  )
}
