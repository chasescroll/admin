import { LogOut, X } from "lucide-react"
import { useNavigate } from "react-router-dom"
import { useQueryClient } from "@tanstack/react-query"
import Cookies from "js-cookie"
import toast from "react-hot-toast"
import { AUTH_TOKEN_COOKIE, AUTH_USER_ID_COOKIE } from "@/services/httpClient"
import { Button } from "@/components/ui/button"

interface LogoutConfirmModalProps {
  open: boolean
  onClose: () => void
}

export function LogoutConfirmModal({ open, onClose }: LogoutConfirmModalProps) {
  const navigate = useNavigate()
  const queryClient = useQueryClient()

  if (!open) return null

  const handleConfirmLogout = () => {
    Cookies.remove(AUTH_TOKEN_COOKIE)
    Cookies.remove(AUTH_USER_ID_COOKIE)
    queryClient.clear()
    onClose()
    toast.success("Signed out successfully")
    navigate("/")
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-rose-50 text-rose-600">
            <LogOut className="h-5 w-5" />
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-600"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <h3 className="mt-4 text-base font-bold text-slate-900">
          Log out of Chasescroll Admin?
        </h3>
        <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
          You will need to sign in again with your admin credentials to access
          the dashboard.
        </p>

        <div className="mt-6 flex items-center gap-2.5">
          <Button
            type="button"
            variant="outline"
            onClick={onClose}
            className="h-10 flex-1 rounded-full border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            Cancel
          </Button>
          <Button
            type="button"
            variant="destructive"
            onClick={handleConfirmLogout}
            className="h-10 flex-1 rounded-full text-xs font-semibold"
          >
            Log out
          </Button>
        </div>
      </div>
    </div>
  )
}
