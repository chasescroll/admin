import { Navigate, Outlet } from "react-router-dom"
import Cookies from "js-cookie"
import { AUTH_TOKEN_COOKIE } from "@/services/httpClient"

export function ProtectedRoute() {
  const token = Cookies.get(AUTH_TOKEN_COOKIE)

  if (!token) {
    return <Navigate to="/" replace />
  }

  return <Outlet />
}
