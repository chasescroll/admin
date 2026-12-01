import type { IUser } from "./user"

export interface EventLocation {
  link?: string
  links?: string[][]
  address?: string
  locationDetails?: string
  latlng?: string
  placeIds?: string | null
  toBeAnnounced?: boolean
}

export interface EventTicketType {
  totalNumberOfTickets: number
  ticketPrice: number
  ticketType: string
  ticketsSold: number
  sale?: unknown
  minTicketBuy: number
  maxTicketBuy: number
  rerouteURL?: string
  clickThroughCount?: number | null
  startTime: number
  endTime: number
  startDate: number
  endDate: number
}

export interface EventAffiliate {
  affiliateType: string
  percent?: number | null
}

export interface IEvent {
  id: string
  createdDate: number
  lastModifiedBy?: IUser
  createdBy: IUser
  lastModifiedDate: number
  isDeleted: boolean
  picUrls: string[]
  eventMemberRole?: string | null
  eventName: string
  eventDescription: string
  eventType: string
  locationType: string
  currency: string
  currentPicUrl: string
  eventFunnelGroupID?: string
  mediaType?: string | null
  currentVideoUrl?: string | null
  donationName?: string | null
  affiliateID?: string | null
  isPublic: boolean
  isExclusive: boolean
  mask: boolean
  isOrganizer: boolean
  attendeesVisibility: boolean
  isJoined: boolean
  isSaved: boolean
  isFree: boolean
  isBought: boolean
  ticketBought: boolean
  externalEvent?: boolean | null
  donationEnabled?: boolean | null
  minPrice: number
  maxPrice: number
  donationTargetAmount?: number | null
  totalDonated?: number | null
  startTime: number
  endTime: number
  startDate: number
  endDate: number
  expirationDate?: number | null
  memberCount: number
  boughtTickets: number
  scannedTickets: number
  prStatus: string
  location?: EventLocation
  productTypeData?: EventTicketType[]
  interestedUsers?: IUser[]
  collaborators?: IUser[]
  admins?: IUser[]
  acceptedCollaborators?: IUser[]
  acceptedAdmins?: IUser[]
  affiliates?: EventAffiliate[]
}
