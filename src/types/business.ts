import type { IUser } from "./user"

export type BusinessFilterType = "service" | "product" | "rental"

export interface BusinessLocation {
  link?: string | null
  address?: string | null
  country?: string | null
  street?: string | null
  city?: string | null
  zipcode?: string | null
  state?: string
  locationDetails?: string | null
  latlng?: string | null
  placeIds?: string | null
  toBeAnnounced?: boolean | null
}

export interface IBusiness {
  id: string
  createdDate: number
  lastModifiedDate: number
  isDeleted: boolean
  name: string
  category: string
  openingHours?: Record<string, unknown> | null
  images: string[]
  price: string | number
  hasFixedPrice: boolean
  discount: number
  description: string
  rating: number
  vendor: IUser
  totalBooking: number
  isOnline: boolean
  address?: string | null
  email: string
  phone: string
  socialMediaHandles?: Record<string, string>[]
  website?: string
  location?: BusinessLocation
  state: string
  hasBought: boolean
  hasReviewed: boolean
  isSuspended?: boolean
}

export interface IProduct {
  id: string
  createdDate: number
  lastModifiedDate?: number
  isDeleted?: boolean
  status?: string
  creator?: IUser
  name: string
  description: string
  category: string
  images: string[]
  price: number
  quantity: number
  outOfStock?: boolean
  hasDiscount?: boolean
  discountPrice?: number
  published?: boolean
  rating?: number
  location?: BusinessLocation
  totalSales?: number
  state?: string
  phone?: string
  email?: string
  isSuspended?: boolean
}

export interface IRental {
  id: string
  createdDate: number
  lastModifiedDate?: number
  isDeleted?: boolean
  status?: string
  creator?: IUser
  name: string
  description: string
  category: string
  location?: BusinessLocation
  maximiumNumberOfDays?: number
  price: number
  dailyPrice?: number
  hourlyPrice?: number
  images: string[]
  address?: string
  frequency?: string
  totalOrders?: number
  state?: string
  isNegotiable?: boolean
  rating?: number
  phone?: string
  email?: string
  isSuspended?: boolean
}

export type BusinessProfilePaymentStatus = "PENDING_PAYMENT" | "PAID"

export interface CreateBusinessProfilePayload {
  firstName: string
  lastName: string
  email: string
  phone: string
  stateOfResidency: string
  program: string
  skill: string
  centre: string
  yearOfGraduation: string
  creatorId?: string
}

export interface IBusinessProfile {
  id: string
  createdDate: number
  lastModifiedDate?: number
  lastModifiedBy?: IUser
  createdBy?: IUser
  creator?: IUser
  isDeleted?: boolean
  status?: string
  statusCode?: number
  returnMessage?: string
  firstName: string
  lastName: string
  email: string
  phone: string
  stateOfResidency: string
  program: string
  skill: string
  centre: string
  yearOfGraduation: string
  paymentStatus?: BusinessProfilePaymentStatus
  paymentDate?: number
  code?: string
}

export interface IBusinessProfileActivity {
  id?: string
  action?: string
  description?: string
  message?: string
  createdDate?: number
  createdBy?: IUser
  actor?: string
}
