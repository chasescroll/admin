import {
  LayoutDashboard,
  Users,
  CalendarCheck,
  HandHeart,
  BriefcaseBusiness,
  UsersRound,
  CreditCard,
  Mail,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react"

export interface NavItem {
  title: string
  url: string
  icon: LucideIcon
  badge?: string
  disabled?: boolean
}

export interface NavGroup {
  label: string
  items: NavItem[]
}

export const SIDEBAR_NAV_GROUPS: NavGroup[] = [
  {
    label: "Overview",
    items: [
      {
        title: "Dashboard",
        url: "/dashboard",
        icon: LayoutDashboard,
      },
      {
        title: "Transactions",
        url: "/dashboard/transaction",
        icon: CreditCard,
      },
    ],
  },
  {
    label: "Management",
    items: [
      {
        title: "Users",
        url: "/dashboard/user",
        icon: Users,
      },
      {
        title: "Events",
        url: "/dashboard/event",
        icon: CalendarCheck,
      },
      {
        title: "Fundraising",
        url: "/dashboard/fundraiser",
        icon: HandHeart,
      },
      {
        title: "Businesses",
        url: "/dashboard/business",
        icon: BriefcaseBusiness,
      },
      {
        title: "Communities",
        url: "/dashboard/community",
        icon: UsersRound,
      },
    ],
  },
  {
    label: "System",
    items: [
      {
        title: "Mail Blast",
        url: "/dashboard/mail-blast",
        icon: Mail,
        badge: "Soon",
        disabled: true,
      },
      {
        title: "Role Management",
        url: "/dashboard/roles",
        icon: ShieldCheck,
        badge: "Soon",
        disabled: true,
      },
    ],
  },
]
