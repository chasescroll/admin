import {
  ArrowLeftRight,
  Bell,
  ChevronDown,
  Menu,
  Search,
} from "lucide-react"
import { useLocation, useNavigate } from "react-router-dom"
import { useAdminProfile } from "@/hooks/useAdminProfile"
import { UserAvatar } from "@/components/shared"
import { Button } from "@/components/ui/button"
import { useBusinessPortal } from "../context/BusinessPortalContext"

interface BusinessTopbarProps {
  onOpenMobileMenu: () => void
}

export function BusinessTopbar({ onOpenMobileMenu }: BusinessTopbarProps) {
  const location = useLocation()
  const navigate = useNavigate()
  const { admin, fullName } = useAdminProfile()
  const { participants, totalCount, globalSearch, setGlobalSearch } =
    useBusinessPortal()

  const formattedToday = new Intl.DateTimeFormat("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date())

  const headerMeta = (() => {
    if (
      location.pathname.includes("/onboard") ||
      location.pathname.includes("/participants/new")
    ) {
      return {
        title: "Onboard participant",
        subtitle: "Participants  /  Register new",
      }
    }
    const detailMatch = location.pathname.match(/^\/business\/participants\/([^/]+)$/)
    if (detailMatch && detailMatch[1] !== "new") {
      const found = participants.find((p) => p.id === detailMatch[1])
      const name = found ? `${found.firstName} ${found.lastName}` : "Details"
      return {
        title: "Participant details",
        subtitle: `Participants  /  ${name}`,
      }
    }
    if (location.pathname.startsWith("/business/participants")) {
      return {
        title: "Participants",
        subtitle: `${totalCount.toLocaleString()} participants onboarded`,
      }
    }
    if (location.pathname.startsWith("/business/profile")) {
      return {
        title: "Business profiles",
        subtitle: "Dashboard  /  Business profiles",
      }
    }
    return {
      title: "Dashboard",
      subtitle: formattedToday,
    }
  })()

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (
      e.key === "Enter" &&
      !location.pathname.startsWith("/business/participants")
    ) {
      navigate("/business/participants")
    }
  }

  return (
    <header className="sticky top-0 z-20 flex h-16 shrink-0 items-center justify-between gap-4 border-b border-slate-200/80 bg-white/95 px-4 backdrop-blur-md sm:px-6 lg:px-8">
      <div className="flex min-w-0 items-center gap-3">
        <Button
          variant="ghost"
          size="icon"
          onClick={onOpenMobileMenu}
          aria-label="Open menu"
          className="lg:hidden"
        >
          <Menu className="h-5 w-5" />
        </Button>

        <div className="min-w-0">
          <h1 className="truncate text-base font-bold text-slate-900 sm:text-lg">
            {headerMeta.title}
          </h1>
          <p className="truncate text-[11px] font-medium text-slate-400">
            {headerMeta.subtitle}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2.5 sm:gap-3">
        {/* Global search */}
        <div className="relative hidden w-60 md:block lg:w-72">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={globalSearch}
            onChange={(e) => setGlobalSearch(e.target.value)}
            onKeyDown={handleSearchKeyDown}
            placeholder="Search participants or IDs.."
            className="h-9 w-full rounded-full border border-slate-200/90 bg-slate-50/90 pr-3.5 pl-9 text-xs text-slate-700 placeholder:text-slate-400 transition-colors focus:border-brand focus:bg-white focus:outline-none"
          />
        </div>

        {/* Quick switch to Main Dashboard */}
        <Button
          variant="outline"
          size="sm"
          onClick={() => navigate("/dashboard")}
          className="hidden h-9 gap-1.5 rounded-full border-slate-200 px-3.5 text-xs font-semibold text-slate-700 hover:border-brand/40 hover:bg-indigo-50 hover:text-brand xl:inline-flex"
        >
          <ArrowLeftRight className="h-3.5 w-3.5 text-brand" />
          Main Dashboard
        </Button>

        {/* Notifications */}
        <button
          type="button"
          aria-label="Notifications"
          className="relative flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 transition-colors hover:bg-slate-50 hover:text-slate-800"
        >
          <Bell className="h-4 w-4" />
          <span className="absolute top-2 right-2.5 h-1.5 w-1.5 rounded-full bg-rose-500" />
        </button>

        {/* Profile pill */}
        <div className="flex items-center gap-2.5 rounded-full py-1 pr-2 pl-1">
          <UserAvatar user={admin} name={fullName} size="sm" />
          <div className="hidden flex-col sm:flex">
            <span className="max-w-[140px] truncate text-xs font-semibold leading-tight text-slate-900">
              {fullName}
            </span>
            <span className="text-[10px] leading-tight text-slate-400">
              Super Admin
            </span>
          </div>
          <ChevronDown className="hidden h-3.5 w-3.5 text-slate-400 sm:block" />
        </div>
      </div>
    </header>
  )
}
