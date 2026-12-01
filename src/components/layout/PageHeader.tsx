import { ChevronRight, Download, Plus } from "lucide-react"
import { Link, useLocation } from "react-router-dom"
import { Button } from "@/components/ui/button"

const SEGMENT_LABELS: Record<string, string> = {
  user: "Users",
  alluser: "All Users",
  event: "Events",
  fundraiser: "Fundraising",
  business: "Businesses",
  community: "Communities",
  transaction: "Transactions",
}

export function PageHeader() {
  const location = useLocation()
  const isOverview = location.pathname === "/dashboard"

  const segments = location.pathname
    .replace(/^\/dashboard\/?/, "")
    .split("/")
    .filter(Boolean)

  const currentTitle = isOverview
    ? "Welcome back, Admin"
    : SEGMENT_LABELS[segments[segments.length - 1]] ??
      segments[segments.length - 1]

  return (
    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
      <div>
        {!isOverview && (
          <nav
            aria-label="Breadcrumb"
            className="mb-1 flex items-center gap-1 text-xs font-medium text-slate-400"
          >
            <Link
              to="/dashboard"
              className="transition-colors hover:text-brand"
            >
              Dashboard
            </Link>
            {segments.map((segment, idx) => {
              const label = SEGMENT_LABELS[segment] ?? segment
              const isLast = idx === segments.length - 1
              const path = `/dashboard/${segments.slice(0, idx + 1).join("/")}`

              return (
                <span key={path} className="inline-flex items-center gap-1">
                  <ChevronRight className="h-3.5 w-3.5 text-slate-300" />
                  {isLast ? (
                    <span className="capitalize text-slate-700">{label}</span>
                  ) : (
                    <Link
                      to={path}
                      className="capitalize transition-colors hover:text-brand"
                    >
                      {label}
                    </Link>
                  )}
                </span>
              )
            })}
          </nav>
        )}

        <h1 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
          {currentTitle}
        </h1>
        {isOverview && (
          <p className="mt-0.5 text-xs text-slate-500">
            Monitor platform activity, users, events, and revenue at a glance.
          </p>
        )}
      </div>

      {isOverview && (
        <div className="flex items-center gap-2.5">
          <Button variant="outline" size="sm" className="h-9 gap-1.5 px-3.5 text-xs font-semibold">
            <Download className="h-3.5 w-3.5" />
            Export
          </Button>
          <Button size="sm" className="h-9 gap-1.5 px-4 text-xs font-semibold">
            <Plus className="h-4 w-4" />
            Create
          </Button>
        </div>
      )}
    </div>
  )
}
