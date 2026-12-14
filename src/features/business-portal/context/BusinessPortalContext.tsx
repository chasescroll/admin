import React, { createContext, useContext, useMemo, useState } from "react"
import {
  generateVerificationId,
  INITIAL_BUSINESS_PROFILES,
  INITIAL_PARTICIPANTS,
  type BusinessProfileRecord,
  type Participant,
} from "../data/mockParticipants"

const BASE_TOTAL_OFFSET = 2476
const BASE_VERIFIED_OFFSET = 1926
const BASE_REGISTERED_BY_YOU = 312
const BASE_ALL_PROFILES_OFFSET = 1194 // 1194 + 10 = 1,204
const BASE_MY_PROFILES_OFFSET = 304 // 304 + 8 = 312

export interface NewParticipantInput {
  firstName: string
  lastName: string
  email: string
  phone: string
  dob?: string
  gender?: string
  state: string
  lga: string
  address?: string
  idType: string
  idNumber: string
}

export interface NewBusinessProfileInput {
  name: string
  email: string
  category: string
  state: string
}

interface BusinessPortalContextValue {
  participants: Participant[]
  businessProfiles: BusinessProfileRecord[]
  globalSearch: string
  setGlobalSearch: (value: string) => void
  totalCount: number
  verifiedCount: number
  pendingCount: number
  registeredByYouCount: number
  verificationRate: number
  allProfilesCount: number
  myProfilesCount: number
  addParticipant: (input: NewParticipantInput) => Participant
  updateParticipant: (id: string, patch: Partial<Participant>) => void
  removeParticipant: (id: string) => void
  resendParticipantId: (id: string) => void
  toggleParticipantStatus: (id: string) => void
  addBusinessProfile: (input: NewBusinessProfileInput) => BusinessProfileRecord
  toggleBusinessProfileStatus: (id: string) => void
}

const BusinessPortalContext = createContext<BusinessPortalContextValue | null>(
  null
)

function formatNowStrings() {
  const now = new Date()
  const dateOnly = new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(now)
  const timeOnly = new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(now)
  return { dateOnly, timestamp: `${dateOnly}, ${timeOnly}` }
}

export function BusinessPortalProvider({
  children,
}: {
  children: React.ReactNode
}) {
  const [participants, setParticipants] = useState<Participant[]>(
    INITIAL_PARTICIPANTS
  )
  const [businessProfiles, setBusinessProfiles] = useState<
    BusinessProfileRecord[]
  >(INITIAL_BUSINESS_PROFILES)
  const [globalSearch, setGlobalSearch] = useState("")
  const [addedByYou, setAddedByYou] = useState(0)

  const addParticipant = (input: NewParticipantInput): Participant => {
    const { dateOnly, timestamp } = formatNowStrings()
    const created: Participant = {
      id: `p-${Date.now()}`,
      ...input,
      verificationId: generateVerificationId("CHS"),
      registeredBy: "Adaeze Okafor",
      registrationChannel: "Admin portal",
      onboardedAt: dateOnly,
      onboardedTimestamp: timestamp,
      status: "pending",
      activities: [
        {
          id: `act-${Date.now()}-1`,
          title: "Verification ID sent via SMS and email",
          timestamp,
          actor: "Adaeze Okafor",
        },
        {
          id: `act-${Date.now()}-2`,
          title: "Participant registered",
          timestamp,
          actor: "Adaeze Okafor",
        },
      ],
    }

    setParticipants((prev) => [created, ...prev])
    setAddedByYou((prev) => prev + 1)
    return created
  }

  const updateParticipant = (id: string, patch: Partial<Participant>) => {
    const { timestamp } = formatNowStrings()
    setParticipants((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item
        const existing = item.activities ?? []
        return {
          ...item,
          ...patch,
          activities: [
            {
              id: `act-${Date.now()}`,
              title: "Participant details updated",
              timestamp,
              actor: "Adaeze Okafor",
            },
            ...existing,
          ],
        }
      })
    )
  }

  const removeParticipant = (id: string) => {
    setParticipants((prev) => prev.filter((item) => item.id !== id))
  }

  const resendParticipantId = (id: string) => {
    const { timestamp } = formatNowStrings()
    setParticipants((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item
        const existing = item.activities ?? []
        return {
          ...item,
          activities: [
            {
              id: `act-${Date.now()}`,
              title: "Verification ID resent via SMS and email",
              timestamp,
              actor: "Adaeze Okafor",
            },
            ...existing,
          ],
        }
      })
    )
  }

  const toggleParticipantStatus = (id: string) => {
    const { timestamp } = formatNowStrings()
    setParticipants((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item
        const nextStatus = item.status === "verified" ? "pending" : "verified"
        const existing = item.activities ?? []
        return {
          ...item,
          status: nextStatus,
          activities: [
            {
              id: `act-${Date.now()}`,
              title:
                nextStatus === "verified"
                  ? "Participant marked as verified"
                  : "Participant marked as pending verification",
              timestamp,
              actor: "Adaeze Okafor",
            },
            ...existing,
          ],
        }
      })
    )
  }

  const addBusinessProfile = (
    input: NewBusinessProfileInput
  ): BusinessProfileRecord => {
    const { dateOnly } = formatNowStrings()
    const words = input.name.trim().split(/\s+/)
    const initials = (
      (words[0]?.[0] ?? "B") + (words[1]?.[0] ?? words[0]?.[1] ?? "P")
    ).toUpperCase()

    const created: BusinessProfileRecord = {
      id: `bp-${Date.now()}`,
      name: input.name.trim(),
      email: input.email.trim(),
      initials,
      verificationId: generateVerificationId("CHS-B").replace("CHS-B-", "CHS-B"),
      category: input.category,
      state: input.state,
      createdAt: dateOnly,
      createdBy: "me",
      ownerName: "Adaeze Okafor",
      status: "pending",
    }

    setBusinessProfiles((prev) => [created, ...prev])
    return created
  }

  const toggleBusinessProfileStatus = (id: string) => {
    setBusinessProfiles((prev) =>
      prev.map((bp) =>
        bp.id === id
          ? { ...bp, status: bp.status === "verified" ? "pending" : "verified" }
          : bp
      )
    )
  }

  const value = useMemo<BusinessPortalContextValue>(() => {
    const verifiedInList = participants.filter(
      (p) => p.status === "verified"
    ).length
    const totalCount = BASE_TOTAL_OFFSET + participants.length
    const verifiedCount = BASE_VERIFIED_OFFSET + verifiedInList
    const pendingCount = Math.max(0, totalCount - verifiedCount)
    const verificationRate =
      totalCount > 0 ? Number(((verifiedCount / totalCount) * 100).toFixed(1)) : 0

    const myProfilesInList = businessProfiles.filter(
      (b) => b.createdBy === "me"
    ).length

    return {
      participants,
      businessProfiles,
      globalSearch,
      setGlobalSearch,
      totalCount,
      verifiedCount,
      pendingCount,
      registeredByYouCount: BASE_REGISTERED_BY_YOU + addedByYou,
      verificationRate,
      allProfilesCount: BASE_ALL_PROFILES_OFFSET + businessProfiles.length,
      myProfilesCount: BASE_MY_PROFILES_OFFSET + myProfilesInList,
      addParticipant,
      updateParticipant,
      removeParticipant,
      resendParticipantId,
      toggleParticipantStatus,
      addBusinessProfile,
      toggleBusinessProfileStatus,
    }
  }, [participants, businessProfiles, globalSearch, addedByYou])

  return (
    <BusinessPortalContext.Provider value={value}>
      {children}
    </BusinessPortalContext.Provider>
  )
}

export function useBusinessPortal() {
  const ctx = useContext(BusinessPortalContext)
  if (!ctx) {
    throw new Error(
      "useBusinessPortal must be used within a BusinessPortalProvider"
    )
  }
  return ctx
}
