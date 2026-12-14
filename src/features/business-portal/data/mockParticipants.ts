export type ParticipantStatus = "verified" | "pending"

export interface ParticipantActivity {
  id: string
  title: string
  timestamp: string
  actor: string
}

export interface Participant {
  id: string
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
  verificationId: string
  registeredBy: string
  registrationChannel?: string
  onboardedAt: string
  onboardedTimestamp: string
  status: ParticipantStatus
  activities?: ParticipantActivity[]
}

export interface BusinessProfileRecord {
  id: string
  name: string
  email: string
  initials: string
  verificationId: string
  category: string
  state: string
  createdAt: string
  createdBy: "me" | "team"
  ownerName: string
  status: ParticipantStatus
}

export const NIGERIAN_STATES_LGAS: Record<string, string[]> = {
  Lagos: [
    "Eti-Osa",
    "Ikeja",
    "Lagos Island",
    "Surulere",
    "Lekki",
    "Alimosho",
    "Yaba",
  ],
  "Abuja (FCT)": [
    "Abuja Municipal (AMAC)",
    "Gwarinpa",
    "Bwari",
    "Gwagwalada",
    "Kuje",
  ],
  Oyo: ["Ibadan North", "Ibadan South-West", "Ogbomosho North", "Oyo West"],
  Kano: ["Kano Municipal", "Nassarawa", "Fagge", "Tarauni"],
  Enugu: ["Enugu North", "Enugu South", "Enugu East", "Nsukka"],
  Anambra: ["Awka South", "Onitsha North", "Nnewi North", "Idemili North"],
  "Akwa Ibom": ["Uyo", "Eket", "Ikot Ekpene", "Oron"],
  Rivers: ["Port Harcourt", "Obio-Akpor", "Eleme", "Bonny"],
  Kaduna: ["Kaduna North", "Kaduna South", "Zaria", "Chikun"],
}

export const ID_TYPES = [
  "National ID (NIN)",
  "International Passport",
  "Driver's License",
  "Voter's Card (PVC)",
]

export const GENDER_OPTIONS = ["Female", "Male", "Prefer not to say"]

export const BUSINESS_CATEGORIES = [
  "Food & drinks",
  "Technology",
  "Beauty",
  "Events",
  "Agriculture",
  "Rentals",
  "Retail",
  "Health & fitness",
]

export const INITIAL_PARTICIPANTS: Participant[] = [
  {
    id: "p-1",
    firstName: "Amaka",
    lastName: "Bello",
    email: "amaka.bello@gmail.com",
    phone: "+234 803 412 7765",
    dob: "14 Mar 1996",
    gender: "Female",
    state: "Lagos",
    lga: "Eti-Osa",
    address: "14 Adeola Odeku Street, Victoria Island",
    idType: "National ID (NIN)",
    idNumber: "48291047901",
    verificationId: "CHS-7K2Q-9M4T",
    registeredBy: "Adaeze Okafor",
    registrationChannel: "Admin portal",
    onboardedAt: "12 Nov 2026",
    onboardedTimestamp: "12 Nov 2026, 10:14 AM",
    status: "pending",
    activities: [
      {
        id: "act-1",
        title: "Reminder sent via SMS",
        timestamp: "19 Nov 2026, 9:02 AM",
        actor: "System",
      },
      {
        id: "act-2",
        title: "Verification ID sent via SMS and email",
        timestamp: "12 Nov 2026, 10:15 AM",
        actor: "Adaeze Okafor",
      },
      {
        id: "act-3",
        title: "Participant registered",
        timestamp: "12 Nov 2026, 10:14 AM",
        actor: "Adaeze Okafor",
      },
    ],
  },
  {
    id: "p-2",
    firstName: "Tunde",
    lastName: "Oyelaran",
    email: "tunde.oye@yahoo.com",
    phone: "+234 806 220 1934",
    dob: "08 Jun 1992",
    gender: "Male",
    state: "Oyo",
    lga: "Ibadan North",
    address: "22 Bodija Estate, Ibadan",
    idType: "National ID (NIN)",
    idNumber: "73910482911",
    verificationId: "CHS-3XH8-2LPA",
    registeredBy: "Adaeze Okafor",
    registrationChannel: "Admin portal",
    onboardedAt: "1 Dec 2026",
    onboardedTimestamp: "1 Dec 2026, 2:14 PM",
    status: "verified",
  },
  {
    id: "p-3",
    firstName: "Fatima",
    lastName: "Ibrahim",
    email: "fatima.ibrahim@gmail.com",
    phone: "+234 809 771 0042",
    dob: "21 Jan 1995",
    gender: "Female",
    state: "Kano",
    lga: "Kano Municipal",
    address: "8 Ahmadu Bello Way, Kano",
    idType: "International Passport",
    idNumber: "A04829172",
    verificationId: "CHS-9QWE-5RT2",
    registeredBy: "Adaeze Okafor",
    registrationChannel: "Admin portal",
    onboardedAt: "30 Nov 2026",
    onboardedTimestamp: "30 Nov 2026, 4:05 PM",
    status: "verified",
  },
  {
    id: "p-4",
    firstName: "Chinedu",
    lastName: "Eze",
    email: "chinedu.eze@outlook.com",
    phone: "+234 812 334 9087",
    dob: "03 Sep 1990",
    gender: "Male",
    state: "Enugu",
    lga: "Enugu North",
    address: "11 Independence Layout, Enugu",
    idType: "National ID (NIN)",
    idNumber: "55820194821",
    verificationId: "CHS-4MNB-8VC1",
    registeredBy: "Adaeze Okafor",
    registrationChannel: "Admin portal",
    onboardedAt: "30 Nov 2026",
    onboardedTimestamp: "30 Nov 2026, 11:22 AM",
    status: "pending",
  },
  {
    id: "p-5",
    firstName: "Grace",
    lastName: "Adeyemi",
    email: "grace.adeyemi@gmail.com",
    phone: "+234 701 555 2210",
    dob: "17 Apr 1997",
    gender: "Female",
    state: "Lagos",
    lga: "Ikeja",
    address: "5 Allen Avenue, Ikeja",
    idType: "National ID (NIN)",
    idNumber: "31948271055",
    verificationId: "CHS-6TYU-1OP3",
    registeredBy: "Adaeze Okafor",
    registrationChannel: "Admin portal",
    onboardedAt: "29 Nov 2026",
    onboardedTimestamp: "29 Nov 2026, 3:40 PM",
    status: "verified",
  },
  {
    id: "p-6",
    firstName: "Emeka",
    lastName: "Okonkwo",
    email: "emeka.ok@gmail.com",
    phone: "+234 803 998 1123",
    dob: "29 Nov 1991",
    gender: "Male",
    state: "Anambra",
    lga: "Awka South",
    address: "19 Zik Avenue, Awka",
    idType: "Driver's License",
    idNumber: "ANM-8492014",
    verificationId: "CHS-2ZXC-7BN4",
    registeredBy: "Adaeze Okafor",
    registrationChannel: "Admin portal",
    onboardedAt: "29 Nov 2026",
    onboardedTimestamp: "29 Nov 2026, 10:15 AM",
    status: "verified",
  },
  {
    id: "p-7",
    firstName: "Halima",
    lastName: "Abubakar",
    email: "halima.abubakar@gmail.com",
    phone: "+234 805 667 4456",
    dob: "11 Jul 1994",
    gender: "Female",
    state: "Abuja (FCT)",
    lga: "Abuja Municipal (AMAC)",
    address: "42 Aminu Kano Crescent, Wuse II",
    idType: "National ID (NIN)",
    idNumber: "66291048231",
    verificationId: "CHS-8LKJ-3HG5",
    registeredBy: "Adaeze Okafor",
    registrationChannel: "Admin portal",
    onboardedAt: "28 Nov 2026",
    onboardedTimestamp: "28 Nov 2026, 1:50 PM",
    status: "pending",
  },
  {
    id: "p-8",
    firstName: "David",
    lastName: "Akpan",
    email: "david.akpan@yahoo.com",
    phone: "+234 818 223 7789",
    dob: "02 Feb 1993",
    gender: "Male",
    state: "Akwa Ibom",
    lga: "Uyo",
    address: "7 Oron Road, Uyo",
    idType: "National ID (NIN)",
    idNumber: "99481023745",
    verificationId: "CHS-5POI-9UY6",
    registeredBy: "Adaeze Okafor",
    registrationChannel: "Admin portal",
    onboardedAt: "28 Nov 2026",
    onboardedTimestamp: "28 Nov 2026, 9:30 AM",
    status: "verified",
  },
  {
    id: "p-9",
    firstName: "Ngozi",
    lastName: "Obi",
    email: "ngozi.obi@gmail.com",
    phone: "+234 807 112 3344",
    dob: "15 Aug 1996",
    gender: "Female",
    state: "Rivers",
    lga: "Port Harcourt",
    address: "31 Peter Odili Road, Port Harcourt",
    idType: "International Passport",
    idNumber: "A07721948",
    verificationId: "CHS-1QAZ-4WS7",
    registeredBy: "Adaeze Okafor",
    registrationChannel: "Admin portal",
    onboardedAt: "27 Nov 2026",
    onboardedTimestamp: "27 Nov 2026, 4:45 PM",
    status: "verified",
  },
  {
    id: "p-10",
    firstName: "Sadiq",
    lastName: "Bello",
    email: "sadiq.bello@gmail.com",
    phone: "+234 902 445 6678",
    dob: "25 Dec 1992",
    gender: "Male",
    state: "Kaduna",
    lga: "Kaduna North",
    address: "10 Barnawa GRA, Kaduna",
    idType: "National ID (NIN)",
    idNumber: "81239405812",
    verificationId: "CHS-7EDC-6RF8",
    registeredBy: "Adaeze Okafor",
    registrationChannel: "Admin portal",
    onboardedAt: "27 Nov 2026",
    onboardedTimestamp: "27 Nov 2026, 12:08 PM",
    status: "pending",
  },
]

export const INITIAL_BUSINESS_PROFILES: BusinessProfileRecord[] = [
  {
    id: "bp-1",
    name: "Mama Kitchen Ltd",
    email: "info@mamakitchen.ng",
    initials: "MK",
    verificationId: "CHS-B4K9-2QX7",
    category: "Food & drinks",
    state: "Lagos",
    createdAt: "2 Dec 2026",
    createdBy: "me",
    ownerName: "Adaeze Okafor",
    status: "verified",
  },
  {
    id: "bp-2",
    name: "Abuja Tech Hub",
    email: "hello@abujatechhub.com",
    initials: "AT",
    verificationId: "CHS-B7PL-5MN2",
    category: "Technology",
    state: "Abuja (FCT)",
    createdAt: "1 Dec 2026",
    createdBy: "me",
    ownerName: "Adaeze Okafor",
    status: "pending",
  },
  {
    id: "bp-3",
    name: "Glow Skincare",
    email: "care@glowskin.ng",
    initials: "GS",
    verificationId: "CHS-B2WE-8RT4",
    category: "Beauty",
    state: "Lagos",
    createdAt: "30 Nov 2026",
    createdBy: "me",
    ownerName: "Adaeze Okafor",
    status: "verified",
  },
  {
    id: "bp-4",
    name: "Kano Events Co.",
    email: "events@kanoevents.ng",
    initials: "KE",
    verificationId: "CHS-B9ZX-1CV6",
    category: "Events",
    state: "Kano",
    createdAt: "29 Nov 2026",
    createdBy: "me",
    ownerName: "Adaeze Okafor",
    status: "verified",
  },
  {
    id: "bp-5",
    name: "Enugu Fresh Farms",
    email: "sales@enugufresh.com",
    initials: "EF",
    verificationId: "CHS-B3HJ-7KL8",
    category: "Agriculture",
    state: "Enugu",
    createdAt: "28 Nov 2026",
    createdBy: "me",
    ownerName: "Adaeze Okafor",
    status: "pending",
  },
  {
    id: "bp-6",
    name: "Port Harcourt Rentals",
    email: "book@phrentals.ng",
    initials: "PH",
    verificationId: "CHS-B6YU-4OP1",
    category: "Rentals",
    state: "Rivers",
    createdAt: "27 Nov 2026",
    createdBy: "me",
    ownerName: "Adaeze Okafor",
    status: "verified",
  },
  {
    id: "bp-7",
    name: "Ibadan Bookshop",
    email: "shop@ibadanbooks.ng",
    initials: "IB",
    verificationId: "CHS-B8QA-3WS5",
    category: "Retail",
    state: "Oyo",
    createdAt: "26 Nov 2026",
    createdBy: "me",
    ownerName: "Adaeze Okafor",
    status: "verified",
  },
  {
    id: "bp-8",
    name: "Lekki Fitness Studio",
    email: "join@lekkifit.ng",
    initials: "LF",
    verificationId: "CHS-B1ED-6RF9",
    category: "Health & fitness",
    state: "Lagos",
    createdAt: "25 Nov 2026",
    createdBy: "me",
    ownerName: "Adaeze Okafor",
    status: "pending",
  },
  {
    id: "bp-9",
    name: "Zaria Textiles Guild",
    email: "hello@zariatextiles.ng",
    initials: "ZT",
    verificationId: "CHS-B5TR-9MN3",
    category: "Retail",
    state: "Kaduna",
    createdAt: "24 Nov 2026",
    createdBy: "team",
    ownerName: "Sadiq Bello",
    status: "verified",
  },
  {
    id: "bp-10",
    name: "Uyo Sound & Lights",
    email: "bookings@uyosound.ng",
    initials: "US",
    verificationId: "CHS-B2KL-8PQ4",
    category: "Events",
    state: "Akwa Ibom",
    createdAt: "22 Nov 2026",
    createdBy: "team",
    ownerName: "David Akpan",
    status: "verified",
  },
]

export interface TrendPoint {
  period: string
  verified: number
  pending: number
}

export const ONBOARDING_TREND_DATA: Record<"7D" | "30D" | "12W", TrendPoint[]> = {
  "7D": [
    { period: "Mon", verified: 28, pending: 9 },
    { period: "Tue", verified: 34, pending: 11 },
    { period: "Wed", verified: 31, pending: 8 },
    { period: "Thu", verified: 39, pending: 12 },
    { period: "Fri", verified: 44, pending: 10 },
    { period: "Sat", verified: 36, pending: 7 },
    { period: "Sun", verified: 29, pending: 6 },
  ],
  "30D": [
    { period: "Wk 1", verified: 145, pending: 38 },
    { period: "Wk 2", verified: 168, pending: 42 },
    { period: "Wk 3", verified: 184, pending: 45 },
    { period: "Wk 4", verified: 210, pending: 51 },
  ],
  "12W": [
    { period: "W1", verified: 112, pending: 38 },
    { period: "W2", verified: 126, pending: 40 },
    { period: "W3", verified: 122, pending: 39 },
    { period: "W4", verified: 142, pending: 44 },
    { period: "W5", verified: 150, pending: 45 },
    { period: "W6", verified: 158, pending: 44 },
    { period: "W7", verified: 146, pending: 43 },
    { period: "W8", verified: 168, pending: 48 },
    { period: "W9", verified: 182, pending: 50 },
    { period: "W10", verified: 190, pending: 54 },
    { period: "W11", verified: 196, pending: 56 },
    { period: "W12", verified: 215, pending: 62 },
  ],
}

export function generateVerificationId(prefix = "CHS"): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"
  const block = (len: number) =>
    Array.from({ length: len }, () =>
      chars.charAt(Math.floor(Math.random() * chars.length))
    ).join("")
  return `${prefix}-${block(4)}-${block(4)}`
}

export function maskIdNumber(idNumber: string): string {
  if (!idNumber) return "—"
  const trimmed = idNumber.trim()
  if (trimmed.length <= 3) return trimmed
  return `••••• ••• ${trimmed.slice(-3)}`
}
