import { useState } from "react"
import { ChevronLeft, Search } from "lucide-react"
import { useNavigate } from "react-router-dom"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import Cookies from "js-cookie"
import toast from "react-hot-toast"
import type { IBusinessProfile, IPagination } from "@/types"
import { API_ENDPOINTS } from "@/services/endpoints"
import { AUTH_USER_ID_COOKIE, httpClient } from "@/services/httpClient"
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

type ScopeTab = "all" | "me"

export default function BusinessProfilePage() {
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const currentUserId = Cookies.get(AUTH_USER_ID_COOKIE) ?? ""

  const [scopeTab, setScopeTab] = useState<ScopeTab>("all")
  const [searchString, setSearchString] = useState("")
  const [codeFilter, setCodeFilter] = useState("")
  const [emailFilter, setEmailFilter] = useState("")
  const [page, setPage] = useState(0)
  const [selectedIds, setSelectedIds] = useState<string[]>([])

  const pageSize = 10

  const { data, isLoading } = useFetchData<IPagination<IBusinessProfile>>(
    API_ENDPOINTS.BUSINESS_PROFILE_SEARCH,
    "business-profiles",
    {
      page,
      size: pageSize,
      ...(scopeTab === "me" && currentUserId ? { creatorId: currentUserId } : {}),
      ...(searchString.trim() ? { searchString: searchString.trim() } : {}),
      ...(codeFilter.trim() ? { code: codeFilter.trim() } : {}),
      ...(emailFilter.trim() ? { email: emailFilter.trim() } : {}),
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
      toast.success("Business profile marked as paid / verified")
      queryClient.invalidateQueries({ queryKey: ["business-profiles"] })
    },
    onError: () => {
      toast.error("Failed to update payment status")
    },
  })

  const items = data?.content ?? []
  const totalElements = data?.totalElements ?? 0
  const totalPages = data?.totalPages ?? 1

  const allSelected =
    items.length > 0 && items.every((b) => selectedIds.includes(b.id))

  const toggleAll = () => {
    if (allSelected) {
      setSelectedIds([])
    } else {
      setSelectedIds(items.map((b) => b.id))
    }
  }

  const toggleOne = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  return (
    <div className="flex flex-col gap-5">
      {/* Back to dashboard */}
      <div>
        <button
          type="button"
          onClick={() => navigate("/business")}
          className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-brand hover:underline"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
          Back to dashboard
        </button>
      </div>

      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
            Business profiles
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Every business profile on Chasescroll. Switch to &quot;Created by
            me&quot; to see the ones you registered.
          </p>
        </div>

        <Button
          onClick={() => navigate("/business/onboard")}
          className="h-10 rounded-full px-5 text-xs font-semibold shadow-xs shadow-brand/25"
        >
          Create business profile
        </Button>
      </div>

      {/* Underline Filter Tabs */}
      <div className="flex items-center gap-6 border-b border-slate-200/80">
        {(
          [
            { key: "all" as const, label: "All business profiles" },
            { key: "me" as const, label: "Created by me" },
          ] as const
        ).map((tab) => {
          const active = scopeTab === tab.key
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => {
                setScopeTab(tab.key)
                setPage(0)
              }}
              className={cn(
                "relative flex cursor-pointer items-center gap-2 pb-3 text-xs font-semibold transition-colors",
                active ? "text-brand" : "text-slate-500 hover:text-slate-800"
              )}
            >
              <span>{tab.label}</span>
              {active && (
                <span className="rounded-full bg-brand px-2 py-0.5 text-[10px] font-bold text-white">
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

      {/* Table Card */}
      <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-2xs">
        {/* Filter bar matching GET /business-profile/search params */}
        <div className="flex flex-wrap items-center gap-2.5 border-b border-slate-100 p-4">
          <div className="relative min-w-[210px] flex-1 sm:max-w-[260px]">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <Input
              type="search"
              value={searchString}
              onChange={(e) => {
                setSearchString(e.target.value)
                setPage(0)
              }}
              placeholder="Search name, email or ID"
              className="h-9 rounded-xl border-slate-200 bg-white pr-3 pl-9 text-xs shadow-none"
            />
          </div>

          <Select
            value={scopeTab}
            onValueChange={(val) => {
              setScopeTab(val as ScopeTab)
              setPage(0)
            }}
          >
            <SelectTrigger
              className={cn(
                "h-9 w-[145px] rounded-xl text-xs font-semibold shadow-none",
                scopeTab === "me"
                  ? "border-brand/40 bg-indigo-50/70 text-brand"
                  : "border-slate-200 bg-white text-slate-700"
              )}
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="rounded-xl border-slate-200 bg-white">
              <SelectItem value="all" className="text-xs">
                Created by: All
              </SelectItem>
              <SelectItem value="me" className="text-xs">
                Created by: Me
              </SelectItem>
            </SelectContent>
          </Select>

          <Input
            type="search"
            value={codeFilter}
            onChange={(e) => {
              setCodeFilter(e.target.value)
              setPage(0)
            }}
            placeholder="Filter by code"
            className="h-9 w-[155px] rounded-xl border-slate-200 bg-white text-xs shadow-none"
          />

          <Input
            type="search"
            value={emailFilter}
            onChange={(e) => {
              setEmailFilter(e.target.value)
              setPage(0)
            }}
            placeholder="Filter by email"
            className="h-9 w-[180px] rounded-xl border-slate-200 bg-white text-xs shadow-none"
          />

          {(searchString || codeFilter || emailFilter || scopeTab === "me") && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => {
                setSearchString("")
                setCodeFilter("")
                setEmailFilter("")
                setScopeTab("all")
                setPage(0)
              }}
              className="h-9 rounded-xl text-xs font-semibold text-slate-500"
            >
              Reset
            </Button>
          )}
        </div>

        {/* Table */}
        <DataState
          isLoading={isLoading}
          isEmpty={items.length === 0}
          emptyTitle="No business profiles found"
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
                      aria-label="Select all business profiles"
                      className="h-4 w-4 rounded border-slate-300 accent-brand"
                    />
                  </TableHead>
                  <TableHead className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                    Participant / Business
                  </TableHead>
                  <TableHead className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                    Verification ID
                  </TableHead>
                  <TableHead className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                    Program / Skill
                  </TableHead>
                  <TableHead className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                    State
                  </TableHead>
                  <TableHead className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                    Created
                  </TableHead>
                  <TableHead className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                    Status
                  </TableHead>
                  <TableHead className="w-10 pr-5" />
                </TableRow>
              </TableHeader>
              <TableBody>
                {items.map((bp) => {
                  const fullName =
                    `${bp.firstName ?? ""} ${bp.lastName ?? ""}`.trim() ||
                    "Unnamed Profile"
                  const initials =
                    `${bp.firstName?.charAt(0) ?? ""}${bp.lastName?.charAt(0) ?? ""}`.toUpperCase() ||
                    "BP"
                  const isPaid = bp.paymentStatus === "PAID"

                  return (
                    <TableRow
                      key={bp.id}
                      className="border-slate-100 transition-colors hover:bg-slate-50/60"
                    >
                      <TableCell className="pl-5">
                        <input
                          type="checkbox"
                          checked={selectedIds.includes(bp.id)}
                          onChange={() => toggleOne(bp.id)}
                          aria-label={`Select ${fullName}`}
                          className="h-4 w-4 rounded border-slate-300 accent-brand"
                        />
                      </TableCell>
                      <TableCell className="py-3.5">
                        <button
                          type="button"
                          onClick={() =>
                            navigate(`/business/participants/${bp.id}`)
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
                              {bp.email}
                            </p>
                          </div>
                        </button>
                      </TableCell>
                      <TableCell className="font-mono text-xs font-bold text-slate-800">
                        {bp.code || "—"}
                      </TableCell>
                      <TableCell className="text-xs text-slate-600">
                        {bp.skill || bp.program || "—"}
                      </TableCell>
                      <TableCell className="text-xs text-slate-600">
                        {bp.stateOfResidency || "—"}
                      </TableCell>
                      <TableCell className="text-xs text-slate-500">
                        {formatShortDate(bp.createdDate)}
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
                          onValueChange={async (action) => {
                            if (action === "view") {
                              navigate(`/business/participants/${bp.id}`)
                            } else if (action === "copy" && bp.code) {
                              await navigator.clipboard.writeText(bp.code)
                              toast.success("Verification ID copied")
                            } else if (action === "verify") {
                              markAsPaid(bp.id)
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
                            {bp.code && (
                              <SelectItem value="copy" className="text-xs">
                                Copy verification ID
                              </SelectItem>
                            )}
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
    </div>
  )
}
