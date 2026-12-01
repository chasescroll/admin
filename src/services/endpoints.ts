export const IMAGE_URL = (import.meta.env.VITE_APP_RESOURCE_URL as string) ?? ""

export const API_ENDPOINTS = {
  // Auth
  AUTH_ADMIN_SIGNIN: "/auth/admin/signin",
  AUTH_ANALYTICS: "/auth/analytics",
  AUTH_SUSPEND_USER: (userId: string) => `/auth/suspension/suspend-user/${userId}`,
  AUTH_UNSUSPEND_USER: (userId: string) =>
    `/auth/suspension/remove-user-suspension/${userId}`,

  // Users
  USERS_SEARCH: "/user/search-users",
  USERS_INACTIVE: "/user/inactive-users",

  // Events
  EVENTS: "/events/events",
  EVENTS_PAST: "/events/get-past-events",
  EVENTS_ADMIN_ANALYTICS: "/events/admin-analytics",
  EVENTS_DELETE: (eventId: string) => `/events/delete-event/${eventId}`,

  // Groups / Communities
  GROUPS_LIST: "/group/group",
  GROUPS_ADMIN_ANALYTICS: "/group/admin/analytics/get-total",
  GROUPS_ADMIN_SUSPEND: (groupId: string) => `/group/admin/suspend-group/${groupId}`,

  // Booking / Businesses
  BUSINESS_ADMIN_SEARCH: "/business-service/admin/search",
  BUSINESS_ADMIN_SUSPEND: (businessId: string) =>
    `/business-service/admin/suspend/${businessId}`,
  BOOKING_ADMIN_ANALYTICS: "/booking/admin/analytics",
  BOOKING_ADMIN_REVENUE: "/booking/admin/revenue",

  // Fundraisers (existing)
  FUNDRAISER_SEARCH: "/fund-raiser/search",
} as const

export function resolveMediaUrl(path?: string | null): string {
  if (!path) return ""
  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path
  }
  return `${IMAGE_URL}${path}`
}
