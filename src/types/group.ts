import type { IUser } from "./user"

export interface GroupData {
  address?: string
  contactNumber?: string
  email?: string
  name: string
  join_setting?: string
  isPublic: boolean
  memberCount: number
  picUrls?: string[]
  imgSrc?: string
  description?: string
  publicChatAccess?: boolean
}

export interface IGroup {
  id: string
  createdOn: number
  creator?: IUser
  active: boolean
  joinStatus?: string
  data: GroupData
  lastModifiedDate?: number
  isSuspended?: boolean
}

export interface AuthAnalytics {
  totalUsers: number
  totalGoogleSigninUsers: number
  totalEmailSigninUsers: number
}

export interface EventAdminAnalytics {
  totalEvents: number
  upcomingEvents: number
  paidEvents: number
  freeEvents: number
  totalTicketSalesQty: number
  totalTicketSalesAmount: number
}

export interface GroupAdminAnalytics {
  totalGroups: number
  totalPublicGroup: number
  totalPrivateGroup: number
}

export interface BookingAdminAnalytics {
  totalBusinesses: number
  totalProducts: number
  totalRentals: number
  totalBookings: number
  totalOrders: number
  totalReciepts: number
}

export interface BookingAdminRevenue {
  serviceRevenue: number
  rentalRevenue: number
  orderRevenue: number
}

export interface MutationStatusResponse {
  updated: boolean
  message: string
}
