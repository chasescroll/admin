import type { IUser } from "@/types"
import { API_ENDPOINTS } from "@/services/endpoints"
import { useFetchData } from "@/hooks/useFetchData"

export function useAdminProfile() {
  const { data: admin, isLoading } = useFetchData<IUser>(
    API_ENDPOINTS.USER_PRIVATE_PROFILE,
    "admin-private-profile"
  )

  const firstName = admin?.firstName?.trim() || ""
  const lastName = admin?.lastName?.trim() || ""
  const fullName =
    `${firstName} ${lastName}`.trim() || admin?.username || "Admin"

  const initials =
    firstName || lastName
      ? `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase()
      : fullName.slice(0, 2).toUpperCase()

  return {
    admin,
    firstName: firstName || fullName,
    fullName,
    initials,
    userId: admin?.userId,
    isLoading,
  }
}
