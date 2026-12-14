import { useMemo, useState } from "react"
import {
  ChevronLeft,
  ChevronRight,
  MoreVertical,
  Search,
  X,
} from "lucide-react"
import { useNavigate } from "react-router-dom"
import { useFormik } from "formik"
import * as Yup from "yup"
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
  BUSINESS_CATEGORIES,
  NIGERIAN_STATES_LGAS,
} from "../data/mockParticipants"

type ScopeTab = "all" | "me"

const createBusinessSchema = Yup.object({
  name: Yup.string().trim().required("Business name is required"),
  email: Yup.string()
    .trim()
    .email("Enter a valid business email")
    .required("Business email is required"),
  category: Yup.string().required("Category is required"),
  state: Yup.string().required("State is required"),
})

export default function BusinessProfilePage() {
  const navigate = useNavigate()
  const {
    businessProfiles,
    allProfilesCount,
    myProfilesCount,
    addBusinessProfile,
    toggleBusinessProfileStatus,
  } = useBusinessPortal()

  const [scopeTab, setScopeTab] = useState<ScopeTab>("me")
  const [search, setSearch] = useState("")
  const [categoryFilter, setCategoryFilter] = useState("all")
  const [stateFilter, setStateFilter] = useState("all")
  const [selectedIds, setSelectedIds] = useState<string[]>([])
  const [page, setPage] = useState(1)
  const [openMenuId, setOpenMenuId] = useState<string | null>(null)
  const [createOpen, setCreateOpen] = useState(false)

  const statesList = Object.keys(NIGERIAN_STATES_LGAS)

  const createFormik = useFormik({
    initialValues: {
      name: "",
      email: "",
      category: BUSINESS_CATEGORIES[0],
      state: "Lagos",
    },
    validationSchema: createBusinessSchema,
    onSubmit: (values, { resetForm }) => {
      const created = addBusinessProfile(values)
      toast.success(`${created.name} created (${created.verificationId})`)
      resetForm()
      setCreateOpen(false)
    },
  })

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return businessProfiles.filter((bp) => {
      if (scopeTab === "me" && bp.createdBy !== "me") return false
      if (categoryFilter !== "all" && bp.category !== categoryFilter) {
        return false
      }
      if (stateFilter !== "all" && bp.state !== stateFilter) return false
      if (q) {
        const hay =
          `${bp.name} ${bp.email} ${bp.ownerName} ${bp.verificationId}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })
  }, [businessProfiles, scopeTab, categoryFilter, stateFilter, search])

  const allSelected =
    filtered.length > 0 && filtered.every((b) => selectedIds.includes(b.id))

  const toggleAll = () => {
    if (allSelected) {
      setSelectedIds([])
    } else {
      setSelectedIds(filtered.map((b) => b.id))
    }
  }

  const toggleOne = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  const displayedTotal =
    scopeTab === "me" ? myProfilesCount : allProfilesCount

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
            {
              key: "all" as const,
              label: "All business profiles",
              count: allProfilesCount,
            },
            {
              key: "me" as const,
              label: "Created by me",
              count: myProfilesCount,
            },
          ] as const
        ).map((tab) => {
          const active = scopeTab === tab.key
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => {
                setScopeTab(tab.key)
                setPage(1)
              }}
              className={cn(
                "relative flex cursor-pointer items-center gap-2 pb-3 text-xs font-semibold transition-colors",
                active ? "text-brand" : "text-slate-500 hover:text-slate-800"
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

      {/* Table Card */}
      <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-2xs">
        {/* Filter bar */}
        <div className="flex flex-wrap items-center gap-2.5 border-b border-slate-100 p-4">
          <div className="relative min-w-[220px] flex-1 sm:max-w-[280px]">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <Input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search business name, owner or ID"
              className="h-9 rounded-xl border-slate-200 bg-white pr-3 pl-9 text-xs shadow-none"
            />
          </div>

          <Select
            value={scopeTab}
            onValueChange={(val) => setScopeTab(val as ScopeTab)}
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
              <SelectItem value="me" className="text-xs">
                Created by: Me
              </SelectItem>
              <SelectItem value="all" className="text-xs">
                Created by: All
              </SelectItem>
            </SelectContent>
          </Select>

          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="h-9 w-[150px] rounded-xl border-slate-200 bg-white text-xs font-medium text-slate-700 shadow-none">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="rounded-xl border-slate-200 bg-white">
              <SelectItem value="all" className="text-xs">
                Category: All
              </SelectItem>
              {BUSINESS_CATEGORIES.map((cat) => (
                <SelectItem key={cat} value={cat} className="text-xs">
                  {cat}
                </SelectItem>
              ))}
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
              {statesList.map((st) => (
                <SelectItem key={st} value={st} className="text-xs">
                  {st}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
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
                    aria-label="Select all business profiles"
                    className="h-4 w-4 rounded border-slate-300 accent-brand"
                  />
                </TableHead>
                <TableHead className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                  Business
                </TableHead>
                <TableHead className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                  Verification ID
                </TableHead>
                <TableHead className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                  Category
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
              {filtered.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={8}
                    className="py-12 text-center text-xs text-slate-500"
                  >
                    No business profiles match your current filters.
                  </TableCell>
                </TableRow>
              ) : (
                filtered.map((bp) => (
                  <TableRow
                    key={bp.id}
                    className="border-slate-100 transition-colors hover:bg-slate-50/60"
                  >
                    <TableCell className="pl-5">
                      <input
                        type="checkbox"
                        checked={selectedIds.includes(bp.id)}
                        onChange={() => toggleOne(bp.id)}
                        aria-label={`Select ${bp.name}`}
                        className="h-4 w-4 rounded border-slate-300 accent-brand"
                      />
                    </TableCell>
                    <TableCell className="py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-[11px] font-bold text-brand">
                          {bp.initials}
                        </div>
                        <div className="min-w-0">
                          <p className="truncate text-xs font-semibold text-slate-900">
                            {bp.name}
                          </p>
                          <p className="truncate text-[11px] text-slate-400">
                            {bp.email}
                          </p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="font-mono text-xs font-bold text-slate-800">
                      {bp.verificationId}
                    </TableCell>
                    <TableCell className="text-xs text-slate-600">
                      {bp.category}
                    </TableCell>
                    <TableCell className="text-xs text-slate-600">
                      {bp.state}
                    </TableCell>
                    <TableCell className="text-xs text-slate-500">
                      {bp.createdAt}
                    </TableCell>
                    <TableCell>
                      {bp.status === "verified" ? (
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
                          setOpenMenuId(openMenuId === bp.id ? null : bp.id)
                        }
                        aria-label="Business profile actions"
                        className="cursor-pointer rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                      >
                        <MoreVertical className="h-4 w-4" />
                      </button>
                      {openMenuId === bp.id && (
                        <div className="absolute right-6 z-20 mt-1 w-44 rounded-xl border border-slate-200 bg-white p-1 text-left shadow-lg">
                          <button
                            type="button"
                            onClick={async () => {
                              await navigator.clipboard.writeText(
                                bp.verificationId
                              )
                              toast.success("Verification ID copied")
                              setOpenMenuId(null)
                            }}
                            className="w-full cursor-pointer rounded-lg px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
                          >
                            Copy verification ID
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              toggleBusinessProfileStatus(bp.id)
                              toast.success(
                                bp.status === "verified"
                                  ? "Marked as pending"
                                  : "Marked as verified"
                              )
                              setOpenMenuId(null)
                            }}
                            className="w-full cursor-pointer rounded-lg px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
                          >
                            {bp.status === "verified"
                              ? "Mark as pending"
                              : "Mark as verified"}
                          </button>
                        </div>
                      )}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>

        {/* Footer Pagination */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 px-5 py-3.5 text-xs text-slate-500">
          <p>
            Showing 1–{filtered.length} of{" "}
            <span className="font-semibold text-slate-800">
              {displayedTotal.toLocaleString()}
            </span>{" "}
            business profiles{scopeTab === "me" ? " created by you" : ""}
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

      {/* Create Business Profile Modal (Formik + UI Input/Select) */}
      {createOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-xs"
          onClick={() => setCreateOpen(false)}
        >
          <form
            onSubmit={createFormik.handleSubmit}
            onClick={(e) => e.stopPropagation()}
            noValidate
            className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between pb-4">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Create business profile
                </h3>
                <p className="text-xs text-slate-500">
                  A verification ID will be generated automatically.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setCreateOpen(false)}
                className="cursor-pointer rounded-lg p-1 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-3.5">
              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-slate-700">
                  Business name *
                </label>
                <Input
                  name="name"
                  value={createFormik.values.name}
                  onChange={createFormik.handleChange}
                  onBlur={createFormik.handleBlur}
                  placeholder="e.g. Lagos Artisan Bakery"
                  className="h-10 rounded-xl border-slate-200 text-xs shadow-none"
                />
                {createFormik.touched.name && createFormik.errors.name && (
                  <p className="text-[11px] font-medium text-rose-600">
                    {createFormik.errors.name}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-slate-700">
                  Business email *
                </label>
                <Input
                  name="email"
                  type="email"
                  value={createFormik.values.email}
                  onChange={createFormik.handleChange}
                  onBlur={createFormik.handleBlur}
                  placeholder="hello@business.ng"
                  className="h-10 rounded-xl border-slate-200 text-xs shadow-none"
                />
                {createFormik.touched.email && createFormik.errors.email && (
                  <p className="text-[11px] font-medium text-rose-600">
                    {createFormik.errors.email}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-slate-700">
                    Category
                  </label>
                  <Select
                    value={createFormik.values.category}
                    onValueChange={(val) =>
                      createFormik.setFieldValue("category", val)
                    }
                  >
                    <SelectTrigger className="h-10 w-full rounded-xl border-slate-200 bg-white text-xs shadow-none">
                      <SelectValue placeholder="Category" />
                    </SelectTrigger>
                    <SelectContent className="rounded-xl border-slate-200 bg-white">
                      {BUSINESS_CATEGORIES.map((cat) => (
                        <SelectItem key={cat} value={cat} className="text-xs">
                          {cat}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-slate-700">
                    State
                  </label>
                  <Select
                    value={createFormik.values.state}
                    onValueChange={(val) =>
                      createFormik.setFieldValue("state", val)
                    }
                  >
                    <SelectTrigger className="h-10 w-full rounded-xl border-slate-200 bg-white text-xs shadow-none">
                      <SelectValue placeholder="State" />
                    </SelectTrigger>
                    <SelectContent className="rounded-xl border-slate-200 bg-white">
                      {statesList.map((st) => (
                        <SelectItem key={st} value={st} className="text-xs">
                          {st}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            <div className="mt-5 flex justify-end gap-2.5 border-t border-slate-100 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => setCreateOpen(false)}
                className="h-9 rounded-full px-4 text-xs font-semibold"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="h-9 rounded-full px-5 text-xs font-semibold"
              >
                Create profile
              </Button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}
