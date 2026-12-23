import { useMemo, useState } from "react"
import { Filter, Search } from "lucide-react"
import { useNavigate, useSearchParams } from "react-router-dom"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import toast from "react-hot-toast"
import type { IBusinessProfile, IPagination } from "@/types"
import { API_ENDPOINTS } from "@/services/endpoints"
import { httpClient } from "@/services/httpClient"
import { useFetchData } from "@/hooks/useFetchData"
import { formatShortDate } from "@/utils/format"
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
import { DataState, PaginationControls } from "@/components/shared"
import { cn } from "@/lib/utils"
import { useBusinessPortal } from "../context/BusinessPortalContext"
import {
  VerificationIdModal,
  type VerificationIdTarget,
} from "../components/VerificationIdModal"

type StatusTab = "all" | "verified" | "pending"

export default function ParticipantsPage() {
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const [searchParams, setSearchParams] = useSearchParams()
  const initialTab = (searchParams.get("status") as StatusTab) || "all"

  const { globalSearch } = useBusinessPortal()

  const [activeTab, setActiveTab] = useState<StatusTab>(
    initialTab === "verified" || initialTab === "pending" ? initialTab : "all"
  )
  const [searchString, setSearchString] = useState("")
  const [firstNameFilter, setFirstNameFilter] = useState("")
  const [lastNameFilter, setLastNameFilter] = useState("")
  const [codeFilter, setCodeFilter] = useState("")
  const [selectedIds, setSelectedIds] = useState<string[]>([])
  const [page, setPage] = useState(0)
  const [inspectTarget, setInspectTarget] =
    useState<VerificationIdTarget | null>(null)

  const pageSize = 10
  const effectiveSearch = (searchString || globalSearch).trim()

  const { data, isLoading } = useFetchData<IPagination<IBusinessProfile>>(
    API_ENDPOINTS.BUSINESS_PROFILE_SEARCH,
    "business-profiles",
    {
      page,
      size: pageSize,
      ...(effectiveSearch ? { searchString: effectiveSearch } : {}),
      ...(firstNameFilter.trim() ? { firstName: firstNameFilter.trim() } : {}),
      ...(lastNameFilter.trim() ? { lastName: lastNameFilter.trim() } : {}),
      ...(codeFilter.trim() ? { code: codeFilter.trim() } : {}),
    }
  )

  const { mutate: markAsPaid } = useMutation({
    mutationFn: async (profileId: string) => {
      const res = await httpClient.put<IBusinessProfile>(
        API_ENDPOINTS.BUSINESS_PROFILE_MARK_PAID(profileId)
      )
      return res.data
    },
    onSuccess: () => {
      toast.success("Participant marked as verified")
      queryClient.invalidateQueries({ queryKey: ["business-profiles"] })
    },
    onError: () => {
      toast.error("Failed to update verification status")
    },
  })

  const rawItems = useMemo(() => data?.content ?? [], [data?.content])
  const totalElements = data?.totalElements ?? 0
  const totalPages = data?.totalPages ?? 1

  const filtered = useMemo(() => {
    if (activeTab === "all") return rawItems
    return rawItems.filter((p) =>
      activeTab === "verified"
        ? p.paymentStatus === "PAID"
        : p.paymentStatus !== "PAID"
    )
  }, [rawItems, activeTab])

  const handleTabChange = (tab: StatusTab) => {
    setActiveTab(tab)
    setPage(0)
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
      "Full Name,Email,Verification ID,Phone,State,Centre,Program,Skill,Onboarded,Status"
    const rows = filtered.map(
      (p) =>
        `"${p.firstName} ${p.lastName}","${p.email}","${p.code ?? ""}","${p.phone}","${p.stateOfResidency}","${p.centre}","${p.program}","${p.skill}","${formatShortDate(p.createdDate)}","${p.paymentStatus ?? "PENDING_PAYMENT"}"`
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
          <Button
            onClick={() => navigate("/business/onboard")}
            className="h-9 rounded-full px-5 text-xs font-semibold shadow-xs shadow-brand/25"
          >
            Register participant
          </Button>
        </div>
      </div>

      {/* Underline Filter Tabs */}
      <div className="flex items-center gap-6 border-b border-slate-200/80">
        {(
          [
            { key: "all" as const, label: "All participants" },
            { key: "verified" as const, label: "Verified" },
            { key: "pending" as const, label: "Pending verification" },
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
                active ? "text-brand" : "text-slate-500 hover:text-slate-800"
              )}
            >
              <span>{tab.label}</span>
              {tab.key === "all" && (
                <span
                  className={cn(
                    "rounded-full px-2 py-0.5 text-[10px] font-bold",
                    active
                      ? "bg-brand text-white"
                      : "bg-slate-100 text-slate-500"
                  )}
                >
                  {totalElements.toLocaleString()}
                </span>
              )}
              {active && (
                <span className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-brand" />
              )}
            </button>
          )
        })}
      </div>

      {/* Main Table Card */}
      <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-2xs">
        {/* Filter bar matching GET /business-profile/search params */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-4">
          <div className="flex flex-1 flex-wrap items-center gap-2.5">
            <div className="relative min-w-[210px] flex-1 sm:max-w-[250px]">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              <Input
                type="search"
                value={searchString}
                onChange={(e) => {
                  setSearchString(e.target.value)
                  setPage(0)
                }}
                placeholder="Search by name, email or ID"
                className="h-9 rounded-xl border-slate-200 bg-white pr-3 pl-9 text-xs shadow-none"
              />
            </div>

            <Input
              type="search"
              value={firstNameFilter}
              onChange={(e) => {
                setFirstNameFilter(e.target.value)
                setPage(0)
              }}
              placeholder="First name"
              className="h-9 w-[135px] rounded-xl border-slate-200 bg-white text-xs shadow-none"
            />

            <Input
              type="search"
              value={lastNameFilter}
              onChange={(e) => {
                setLastNameFilter(e.target.value)
                setPage(0)
              }}
              placeholder="Last name"
              className="h-9 w-[135px] rounded-xl border-slate-200 bg-white text-xs shadow-none"
            />

            <Input
              type="search"
              value={codeFilter}
              onChange={(e) => {
                setCodeFilter(e.target.value)
                setPage(0)
              }}
              placeholder="Verification ID"
              className="h-9 w-[150px] rounded-xl border-slate-200 bg-white text-xs shadow-none"
            />
          </div>

          <button
            type="button"
            onClick={() => {
              setSearchString("")
              setFirstNameFilter("")
              setLastNameFilter("")
              setCodeFilter("")
              handleTabChange("all")
            }}
            className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-xl px-3 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
          >
            <Filter className="h-3.5 w-3.5" />
            Reset filters
          </button>
        </div>

        {/* Table */}
        <DataState
          isLoading={isLoading}
          isEmpty={filtered.length === 0}
          emptyTitle="No participants found"
          emptyDescription="Try adjusting your search or filter criteria."
        >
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
                {filtered.map((p) => {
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
                          onChange={() => toggleOne(p.id)}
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
                        <Select
                          value=""
                          onValueChange={(action) => {
                            if (action === "view") {
                              navigate(`/business/participants/${p.id}`)
                            } else if (action === "id") {
                              setInspectTarget({
                                fullName,
                                verificationId: p.code || p.id,
                                location: p.stateOfResidency,
                              })
                            } else if (action === "verify") {
                              markAsPaid(p.id)
                            }
                          }}
                        >
                          <SelectTrigger className="ml-auto h-8 w-[110px] rounded-lg border-slate-200 bg-white px-2.5 text-xs font-medium text-slate-700 shadow-none">
                            <SelectValue placeholder="Actions" />
                          </SelectTrigger>
                          <SelectContent
                            align="end"
                            className="rounded-xl border-slate-200 bg-white"
                          >
                            <SelectItem value="view" className="text-xs">
                              View details
                            </SelectItem>
                            <SelectItem value="id" className="text-xs">
                              View verification ID
                            </SelectItem>
                            {!isPaid && (
                              <SelectItem
                                value="verify"
                                className="text-xs font-medium text-emerald-700"
                              >
                                Mark as verified
                              </SelectItem>
                            )}
                          </SelectContent>
                        </Select>
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </div>

          <PaginationControls
            currentPage={page + 1}
            totalPages={totalPages}
            totalItems={totalElements}
            onPageChange={(nextPage) => setPage(nextPage - 1)}
          />
        </DataState>
      </div>

      <VerificationIdModal
        target={inspectTarget}
        onClose={() => setInspectTarget(null)}
      />
    </div>
  )
}
