import { ArrowLeftRight, Bell, Menu, Search } from "lucide-react"
import { useNavigate } from "react-router-dom"
import { useAdminProfile } from "@/hooks/useAdminProfile"
import { UserAvatar } from "@/components/shared"
import { Button } from "@/components/ui/button"

interface TopbarProps {
  onOpenMobileMenu: () => void
}

export function Topbar({ onOpenMobileMenu }: TopbarProps) {
  const navigate = useNavigate()
  const { admin, fullName } = useAdminProfile()
  return (
    <header className="sticky top-0 z-20 flex h-16 shrink-0 items-center justify-between gap-4 border-b border-slate-200/80 bg-white/90 px-4 backdrop-blur-md sm:px-6">
      <div className="flex items-center gap-3">
        <Button
          variant="ghost"
          size="icon"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
          className="lg:hidden"
        >
          <Menu className="h-5 w-5" />
        </Button>

        <div className="relative hidden w-72 sm:block">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            placeholder="Search users, events, businesses..."
            className="h-9 w-full rounded-xl border border-slate-200 bg-slate-50/80 pr-3 pl-9 text-xs text-slate-700 placeholder:text-slate-400 transition-colors focus:border-brand focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <Button
          variant="outline"
          size="sm"
          onClick={() => navigate("/business")}
          className="hidden h-9 gap-1.5 rounded-full border-slate-200 px-3.5 text-xs font-semibold text-slate-700 hover:border-brand/40 hover:bg-indigo-50 hover:text-brand sm:inline-flex"
        >
          <ArrowLeftRight className="h-3.5 w-3.5 text-brand" />
          Business Portal
        </Button>

        <button
          type="button"
          aria-label="Notifications"
          className="relative flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 transition-colors hover:bg-slate-50 hover:text-slate-800"
        >
          <Bell className="h-4 w-4" />
          <span className="absolute top-2 right-2 h-1.5 w-1.5 rounded-full bg-rose-500" />
        </button>

        <div className="flex items-center gap-2.5 rounded-xl border border-slate-200/80 bg-slate-50/60 py-1 pr-3 pl-1.5">
          <UserAvatar user={admin} name={fullName} size="sm" />
          <div className="hidden flex-col sm:flex">
            <span className="max-w-[140px] truncate text-xs font-semibold leading-tight text-slate-800">
              {fullName}
            </span>
            <span className="text-[10px] leading-tight text-slate-400">
              Super Admin
            </span>
          </div>
        </div>
      </div>
    </header>
  )
}
