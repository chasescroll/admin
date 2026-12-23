import { useState } from "react"
import {
  ArrowLeftRight,
  BriefcaseBusiness,
  HelpCircle,
  LayoutGrid,
  LogOut,
  Settings,
  Users,
} from "lucide-react"
import { useLocation, useNavigate } from "react-router-dom"
import toast from "react-hot-toast"
import { useAdminProfile } from "@/hooks/useAdminProfile"
import { LogoutConfirmModal, UserAvatar } from "@/components/shared"
import { cn } from "@/lib/utils"
import { useBusinessPortal } from "../context/BusinessPortalContext"

interface BusinessSidebarProps {
  onNavigate?: () => void
}

export function BusinessSidebar({ onNavigate }: BusinessSidebarProps) {
  const location = useLocation()
  const navigate = useNavigate()
  const { totalCount } = useBusinessPortal()
  const { admin, fullName } = useAdminProfile()
  const [logoutOpen, setLogoutOpen] = useState(false)

  const menuItems = [
    {
      title: "Dashboard",
      url: "/business",
      icon: LayoutGrid,
      match: (path: string) => path === "/business",
    },
    {
      title: "Business Profile",
      url: "/business/profile",
      icon: BriefcaseBusiness,
      match: (path: string) =>
        path.startsWith("/business/profile") ||
        path.startsWith("/business/onboard"),
    },
    {
      title: "Participants",
      url: "/business/participants",
      icon: Users,
      badge: totalCount.toLocaleString(),
      match: (path: string) => path.startsWith("/business/participants"),
    },
  ]

  const systemItems = [
    {
      title: "Settings",
      url: "/business/settings",
      icon: Settings,
      disabled: true,
    },
    {
      title: "Help & support",
      url: "/business/help",
      icon: HelpCircle,
      disabled: true,
    },
  ]

  const handleNav = (url: string, disabled?: boolean) => {
    if (disabled) {
      toast("This section is coming soon.", { icon: "🚧" })
      return
    }
    navigate(url)
    onNavigate?.()
  }

  return (
    <aside className="flex h-full w-[250px] flex-col border-r border-slate-200/80 bg-white">
      {/* Brand Header */}
      <div className="flex h-16 shrink-0 items-center gap-2.5 px-5">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full border border-slate-200 bg-slate-50">
          <img
            src="/images/logo.jpg"
            alt="Chasescroll"
            className="h-full w-full object-cover"
          />
        </div>
        <span className="text-[15px] font-bold tracking-tight text-slate-900">
          Chasescroll
        </span>
        <span className="rounded-md bg-indigo-50 px-2 py-0.5 text-[10px] font-semibold text-brand">
          Admin
        </span>
      </div>

      {/* Super Admin Workspace Switcher */}
      <div className="px-4 pb-3">
        <button
          type="button"
          onClick={() => {
            navigate("/dashboard")
            onNavigate?.()
          }}
          className="group flex w-full cursor-pointer items-center justify-between rounded-xl border border-indigo-100 bg-indigo-50/60 px-3 py-2 text-left transition-all hover:border-brand/40 hover:bg-indigo-50"
        >
          <div className="min-w-0">
            <p className="text-[10px] font-semibold tracking-wider text-brand uppercase">
              Business Portal
            </p>
            <p className="truncate text-[11px] font-medium text-slate-600">
              Switch to Main Admin
            </p>
          </div>
          <ArrowLeftRight className="h-3.5 w-3.5 shrink-0 text-brand transition-transform group-hover:scale-110" />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-6 overflow-y-auto px-3.5 py-2">
        <div className="space-y-1">
          <p className="px-3 pb-1 text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
            MENU
          </p>
          {menuItems.map((item) => {
            const active = item.match(location.pathname)
            const Icon = item.icon
            return (
              <button
                key={item.title}
                type="button"
                onClick={() => handleNav(item.url)}
                className={cn(
                  "flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2.5 text-[13px] font-medium transition-all",
                  active
                    ? "bg-indigo-50/90 font-semibold text-brand"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                )}
              >
                <span className="flex items-center gap-3">
                  <Icon
                    className={cn(
                      "h-[17px] w-[17px]",
                      active ? "text-brand" : "text-slate-400"
                    )}
                  />
                  <span>{item.title}</span>
                </span>
                {item.badge && (
                  <span
                    className={cn(
                      "rounded-full px-2 py-0.5 text-[10px] font-semibold",
                      active
                        ? "bg-brand text-white"
                        : "bg-slate-100 text-slate-600"
                    )}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            )
          })}
        </div>

        <div className="space-y-1">
          <p className="px-3 pb-1 text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
            SYSTEM
          </p>
          {systemItems.map((item) => {
            const Icon = item.icon
            return (
              <button
                key={item.title}
                type="button"
                onClick={() => handleNav(item.url, item.disabled)}
                className="flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-medium text-slate-500 transition-colors hover:bg-slate-50 hover:text-slate-800"
              >
                <Icon className="h-[17px] w-[17px] text-slate-400" />
                <span>{item.title}</span>
              </button>
            )
          })}
        </div>
      </nav>

      {/* Bottom Profile Card */}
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
