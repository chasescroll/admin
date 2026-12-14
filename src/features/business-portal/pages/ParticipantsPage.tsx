import { useMemo, useState } from "react"
import {
  ChevronLeft,
  ChevronRight,
  Filter,
  MoreVertical,
  Search,
} from "lucide-react"
import { useNavigate, useSearchParams } from "react-router-dom"
import toast from "react-hot-toast"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { cn } from "@/lib/utils"
import { useBusinessPortal } from "../context/BusinessPortalContext"
import {
  NIGERIAN_STATES_LGAS,
  type Participant,
} from "../data/mockParticipants"
import { VerificationIdModal } from "../components/VerificationIdModal"

type StatusTab = "all" | "verified" | "pending"

export default function ParticipantsPage() {
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()
  const initialTab = (searchParams.get("status") as StatusTab) || "all"

  const {
    participants,
    globalSearch,
    totalCount,
    verifiedCount,
    pendingCount,
    toggleParticipantStatus,
  } = useBusinessPortal()

  const [activeTab, setActiveTab] = useState<StatusTab>(
    initialTab === "verified" || initialTab === "pending" ? initialTab : "all"
  )
  const [localSearch, setLocalSearch] = useState("")
  const [stateFilter, setStateFilter] = useState("all")
  const [dateFilter, setDateFilter] = useState("all")
  const [selectedIds, setSelectedIds] = useState<string[]>([])
  const [page, setPage] = useState(1)
  const [inspectParticipant, setInspectParticipant] =
    useState<Participant | null>(null)
  const [openMenuId, setOpenMenuId] = useState<string | null>(null)

  const statesList = Object.keys(NIGERIAN_STATES_LGAS)
  const query = (localSearch || globalSearch).trim().toLowerCase()

  const filtered = useMemo(() => {
    return participants.filter((p) => {
      if (activeTab !== "all" && p.status !== activeTab) return false
      if (stateFilter !== "all" && p.state !== stateFilter) return false
      if (query) {
        const haystack =
          `${p.firstName} ${p.lastName} ${p.email} ${p.verificationId} ${p.phone}`.toLowerCase()
        if (!haystack.includes(query)) return false
      }
      return true
    })
  }, [participants, activeTab, stateFilter, query])

  const handleTabChange = (tab: StatusTab) => {
    setActiveTab(tab)
    setPage(1)
    if (tab === "all") {
      searchParams.delete("status")
      setSearchParams(searchParams, { replace: true })
    } else {
      setSearchParams({ status: tab }, { replace: true })
    }
  }

  const allSelected =
    filtered.length > 0 && filtered.every((p) => selectedIds.includes(p.id))

  const toggleAll = () => {
    if (allSelected) {
      setSelectedIds([])
    } else {
      setSelectedIds(filtered.map((p) => p.id))
    }
  }

  const toggleOne = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  const handleExportCsv = () => {
    const header =
      "Full Name,Email,Verification ID,Phone,State,LGA,Onboarded,Status"
    const rows = filtered.map(
      (p) =>
        `"${p.firstName} ${p.lastName}","${p.email}","${p.verificationId}","${p.phone}","${p.state}","${p.lga}","${p.onboardedAt}","${p.status}"`
    )
    const blob = new Blob([[header, ...rows].join("\n")], {
      type: "text/csv;charset=utf-8;",
    })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "chasescroll-participants.csv"
    a.click()
    URL.revokeObjectURL(url)
    toast.success(`Exported ${filtered.length} participants to CSV`)
  }

  return (
    <div className="flex flex-col gap-5">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
            All participants
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Search, filter and manage everyone your team has onboarded.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Button
            variant="outline"
            onClick={handleExportCsv}
            className="h-9 rounded-full border-slate-200 bg-white px-4 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            Export CSV
          </Button>
          {/* <Button
            onClick={() => navigate("/business/onboard")}
            className="h-9 rounded-full px-5 text-xs font-semibold shadow-xs shadow-brand/25"
          >
            Register participant
          </Button> */}
        </div>
      </div>

      {/* Underline Filter Tabs */}
      <div className="flex items-center gap-6 border-b border-slate-200/80">
        {(
          [
            {
              key: "all" as const,
              label: "All participants",
              count: totalCount,
            },
            { key: "verified" as const, label: "Verified", count: verifiedCount },
            {
              key: "pending" as const,
              label: "Pending verification",
              count: pendingCount,
            },
          ] as const
        ).map((tab) => {
          const active = activeTab === tab.key
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => handleTabChange(tab.key)}
              className={cn(
                "relative flex cursor-pointer items-center gap-2 pb-3 text-xs font-semibold transition-colors",
                active
                  ? "text-brand"
                  : "text-slate-500 hover:text-slate-800"
              )}
            >
              <span>{tab.label}</span>
              <span
                className={cn(
                  "rounded-full px-2 py-0.5 text-[10px] font-bold",
                  active
                    ? "bg-brand text-white"
                    : "bg-slate-100 text-slate-500"
                )}
              >
                {tab.count.toLocaleString()}
              </span>
              {active && (
                <span className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-brand" />
              )}
            </button>
          )
        })}
      </div>

      {/* Main Table Card */}
      <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-2xs">
        {/* Filter bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-4">
          <div className="flex flex-1 flex-wrap items-center gap-2.5">
            <div className="relative min-w-[220px] flex-1 sm:max-w-[260px]">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              <Input
                type="search"
                value={localSearch}
                onChange={(e) => setLocalSearch(e.target.value)}
                placeholder="Search by name, email or ID"
                className="h-9 rounded-xl border-slate-200 bg-white pr-3 pl-9 text-xs shadow-none"
              />
            </div>

            <Select
              value={activeTab}
              onValueChange={(val) => handleTabChange(val as StatusTab)}
            >
              <SelectTrigger className="h-9 w-[140px] rounded-xl border-slate-200 bg-white text-xs font-medium text-slate-700 shadow-none">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="rounded-xl border-slate-200 bg-white">
                <SelectItem value="all" className="text-xs">
                  Status: All
                </SelectItem>
                <SelectItem value="verified" className="text-xs">
                  Status: Verified
                </SelectItem>
                <SelectItem value="pending" className="text-xs">
                  Status: Pending
                </SelectItem>
              </SelectContent>
            </Select>

            <Select value={stateFilter} onValueChange={setStateFilter}>
              <SelectTrigger className="h-9 w-[135px] rounded-xl border-slate-200 bg-white text-xs font-medium text-slate-700 shadow-none">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="rounded-xl border-slate-200 bg-white">
                <SelectItem value="all" className="text-xs">
                  State: All
                </SelectItem>
                {statesList.map((state) => (
                  <SelectItem key={state} value={state} className="text-xs">
                    {state}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={dateFilter} onValueChange={setDateFilter}>
              <SelectTrigger className="h-9 w-[145px] rounded-xl border-slate-200 bg-white text-xs font-medium text-slate-700 shadow-none">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="rounded-xl border-slate-200 bg-white">
                <SelectItem value="all" className="text-xs">
                  Date onboarded
                </SelectItem>
                <SelectItem value="7d" className="text-xs">
                  Last 7 days
                </SelectItem>
                <SelectItem value="30d" className="text-xs">
                  Last 30 days
                </SelectItem>
                <SelectItem value="90d" className="text-xs">
                  Last 90 days
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <button
            type="button"
            onClick={() => {
              setLocalSearch("")
              setStateFilter("all")
              setDateFilter("all")
              handleTabChange("all")
            }}
            className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-xl px-3 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
          >
            <Filter className="h-3.5 w-3.5" />
            Reset filters
          </button>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="border-slate-100 bg-slate-50/70 hover:bg-slate-50/70">
                <TableHead className="w-10 pl-5">
                  <input
                    type="checkbox"
                    checked={allSelected}
                    onChange={toggleAll}
                    aria-label="Select all participants"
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
              {filtered.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={8}
                    className="py-12 text-center text-xs text-slate-500"
                  >
                    No participants match your current filters.
                  </TableCell>
                </TableRow>
              ) : (
                filtered.map((p) => {
                  const initials =
                    `${p.firstName.charAt(0)}${p.lastName.charAt(0)}`.toUpperCase()
                  return (
                    <TableRow
                      key={p.id}
                      className="border-slate-100 transition-colors hover:bg-slate-50/60"
                    >
                      <TableCell className="pl-5">
                        <input
                          type="checkbox"
                          checked={selectedIds.includes(p.id)}
                          onChange={() => toggleOne(p.id)}
                          aria-label={`Select ${p.firstName} ${p.lastName}`}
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
                              {p.firstName} {p.lastName}
                            </p>
                            <p className="truncate text-[11px] text-slate-400">
                              {p.email}
                            </p>
                          </div>
                        </button>
                      </TableCell>
                      <TableCell className="font-mono text-xs font-bold text-slate-800">
                        {p.verificationId}
                      </TableCell>
                      <TableCell className="text-xs text-slate-600">
                        {p.phone}
                      </TableCell>
                      <TableCell className="text-xs text-slate-600">
                        {p.state}
                      </TableCell>
                      <TableCell className="text-xs text-slate-500">
                        {p.onboardedAt}
                      </TableCell>
                      <TableCell>
                        {p.status === "verified" ? (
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
                      <TableCell className="relative pr-5 text-right">
                        <button
                          type="button"
                          onClick={() =>
                            setOpenMenuId(openMenuId === p.id ? null : p.id)
                          }
                          aria-label="Row actions"
                          className="cursor-pointer rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                        >
                          <MoreVertical className="h-4 w-4" />
                        </button>
                        {openMenuId === p.id && (
                          <div className="absolute right-6 z-20 mt-1 w-44 rounded-xl border border-slate-200 bg-white p-1 text-left shadow-lg">
                            <button
                              type="button"
                              onClick={() => {
                                navigate(`/business/participants/${p.id}`)
                                setOpenMenuId(null)
                              }}
                              className="w-full cursor-pointer rounded-lg px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
                            >
                              View details
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setInspectParticipant(p)
                                setOpenMenuId(null)
                              }}
                              className="w-full cursor-pointer rounded-lg px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
                            >
                              View verification ID
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                toggleParticipantStatus(p.id)
                                toast.success(
                                  p.status === "verified"
                                    ? "Marked as pending verification"
                                    : "Participant marked as verified"
                                )
                                setOpenMenuId(null)
                              }}
                              className="w-full cursor-pointer rounded-lg px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
                            >
                              {p.status === "verified"
                                ? "Mark as pending"
                                : "Mark as verified"}
                            </button>
                          </div>
                        )}
                      </TableCell>
                    </TableRow>
                  )
                })
              )}
            </TableBody>
          </Table>
        </div>

        {/* Footer Pagination */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 px-5 py-3.5 text-xs text-slate-500">
          <p>
            Showing 1–{filtered.length} of{" "}
            <span className="font-semibold text-slate-800">
              {totalCount.toLocaleString()}
            </span>{" "}
            participants
          </p>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              aria-label="Previous page"
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>

            {[1, 2, 3].map((num) => (
              <button
                key={num}
                type="button"
                onClick={() => setPage(num)}
                className={cn(
                  "flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-xs font-semibold transition-colors",
                  page === num
                    ? "bg-brand text-white"
                    : "border border-slate-200 text-slate-600 hover:bg-slate-50"
                )}
              >
                {num}
              </button>
            ))}

            <span className="px-1 text-slate-400">...</span>

            <button
              type="button"
              onClick={() => setPage(249)}
              className={cn(
                "flex h-8 min-w-8 cursor-pointer items-center justify-center rounded-lg px-2 text-xs font-semibold",
                page === 249
                  ? "bg-brand text-white"
                  : "border border-slate-200 text-slate-600 hover:bg-slate-50"
              )}
            >
              249
            </button>

            <button
              type="button"
              onClick={() => setPage((p) => Math.min(249, p + 1))}
              aria-label="Next page"
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      <VerificationIdModal
        participant={inspectParticipant}
        onClose={() => setInspectParticipant(null)}
      />
    </div>
  )
}
