import type { IUser } from "./user"

export interface FundraisingGroup {
  id: string
  createdDate: number
  createdAt: string
  lastModifiedBy?: string | null
  createdBy: string
  lastModifiedDate: number
  isDeleted: boolean
  status: string
  creatorID: string
  name: string
  bannerImage: string
  description: string
  expirationDate: number
}

export interface IFundraising {
  id: string
  createdDate: number
  lastModifiedBy?: string | null
  createdBy: IUser
  lastModifiedDate: number
  isDeleted: boolean
  status?: string | null
  statusCode: number
  returnMessage: string
  user: IUser
  name: string
  description: string
  bannerImage: string
  fundRaisers?: unknown
  expirationDate?: number | null
  fundRasingGroupId?: FundraisingGroup
  goal: number
  total: number
  visibility: string
  collaborators?: IUser[] | null
  purpose: string
  funnelID?: string | null
  funnelType?: string | null
  endDate: number
  isCollaborator: boolean
  totalInGroup: number
}
