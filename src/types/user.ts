export interface UserProfileField {
  objectPublic: boolean
  value: string
}

export interface UserProfileData {
  mobilePhone?: UserProfileField
  country?: UserProfileField
  imgMain?: UserProfileField
  images?: UserProfileField
  gender?: UserProfileField
  city?: UserProfileField
  webAddress?: UserProfileField
  work?: UserProfileField
  about?: UserProfileField
  state?: UserProfileField
  userSchool?: UserProfileField
  maritalStatus?: UserProfileField
  favorites?: UserProfileField
}

export interface IUser {
  userId: string
  firstName: string
  lastName: string
  showEmail?: boolean | null
  username: string
  email: string
  active: boolean
  dob?: string | null
  publicProfile: boolean
  joinStatus: string
  data?: UserProfileData
  mutualFriends: number
}
