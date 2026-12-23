import { useState } from "react"
import { ArrowLeftRight, LogOut } from "lucide-react"
import { useLocation, useNavigate } from "react-router-dom"
import toast from "react-hot-toast"
import { SIDEBAR_NAV_GROUPS } from "@/constants/navigation"
import { useAdminProfile } from "@/hooks/useAdminProfile"
import { LogoutConfirmModal, UserAvatar } from "@/components/shared"
import { cn } from "@/lib/utils"

interface SidebarProps {
  onNavigate?: () => void
}

export function Sidebar({ onNavigate }: SidebarProps) {
  const location = useLocation()
  const navigate = useNavigate()
  const { admin, fullName } = useAdminProfile()
  const [logoutOpen, setLogoutOpen] = useState(false)

  const isRouteActive = (url: string) => {
    if (url === "/dashboard") {
      return location.pathname === "/dashboard"
    }
    return location.pathname === url || location.pathname.startsWith(`${url}/`)
  }

  const handleNavClick = (url: string, disabled?: boolean) => {
    if (disabled) {
      toast("This module is coming soon.", { icon: "🚧" })
      return
    }
    navigate(url)
    onNavigate?.()
  }

  return (
    <aside className="flex h-full w-[260px] flex-col border-r border-slate-200/80 bg-white">
      {/* Brand header */}
      <div className="flex h-16 shrink-0 items-center gap-3 border-b border-slate-100 px-5">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-slate-50 shadow-2xs">
          <img
            src="/images/logo.jpg"
            alt="Chasescroll"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="flex flex-col">
          <span className="text-sm font-bold tracking-tight text-slate-900">
            Chasescroll
          </span>
          <span className="text-[11px] font-medium text-slate-400">
            Admin Console
          </span>
        </div>
      </div>

      {/* Super Admin Workspace Switcher */}
      <div className="px-3.5 pt-4">
        <button
          type="button"
          onClick={() => {
            navigate("/business")
            onNavigate?.()
          }}
          className="group flex w-full cursor-pointer items-center justify-between rounded-xl border border-indigo-100 bg-indigo-50/60 px-3 py-2 text-left transition-all hover:border-brand/40 hover:bg-indigo-50"
        >
          <div className="min-w-0">
            <p className="text-[10px] font-semibold tracking-wider text-brand uppercase">
              Main Admin
            </p>
            <p className="truncate text-[11px] font-medium text-slate-600">
              Switch to Business Portal
            </p>
          </div>
          <ArrowLeftRight className="h-3.5 w-3.5 shrink-0 text-brand transition-transform group-hover:scale-110" />
        </button>
      </div>

      {/* Navigation groups */}
      <nav className="flex-1 space-y-6 overflow-y-auto px-3.5 py-5">
        {SIDEBAR_NAV_GROUPS.map((group) => (
          <div key={group.label} className="space-y-1">
            <p className="px-3 pb-1 text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
              {group.label}
            </p>
            {group.items.map((item) => {
              const active = !item.disabled && isRouteActive(item.url)
              const Icon = item.icon

              return (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => handleNavClick(item.url, item.disabled)}
                  className={cn(
                    "group flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-150",
                    active
                      ? "bg-brand text-white shadow-xs shadow-brand/25"
                      : item.disabled
                        ? "cursor-not-allowed text-slate-400 hover:bg-slate-50"
                        : "text-slate-600 hover:bg-slate-100/80 hover:text-slate-900"
                  )}
                >
                  <span className="flex items-center gap-3">
                    <Icon
                      className={cn(
                        "h-[18px] w-[18px] shrink-0 transition-colors",
                        active
                          ? "text-white"
                          : item.disabled
                            ? "text-slate-300"
                            : "text-slate-400 group-hover:text-slate-700"
                      )}
                    />
                    <span>{item.title}</span>
                  </span>

                  {item.badge && (
                    <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-500">
                      {item.badge}
                    </span>
                  )}
                </button>
              )
            })}
          </div>
        ))}
      </nav>

      {/* Bottom Profile & Logout Card (matches Business Portal) */}
      <div className="p-3.5">
        <div className="flex items-center justify-between gap-2 rounded-2xl border border-slate-100 bg-slate-50/80 p-2.5">
          <div className="flex min-w-0 items-center gap-2.5">
            <UserAvatar user={admin} name={fullName} size="md" />
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold text-slate-900">
                {fullName}
              </p>
              <p className="truncate text-[11px] text-slate-400">Super Admin</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setLogoutOpen(true)}
            aria-label="Sign out"
            title="Sign out"
            className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-rose-500 transition-colors hover:bg-rose-50"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>

      <LogoutConfirmModal
        open={logoutOpen}
        onClose={() => setLogoutOpen(false)}
      />
    </aside>
  )
}
