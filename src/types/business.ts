import type { IUser } from "./user"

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
}
