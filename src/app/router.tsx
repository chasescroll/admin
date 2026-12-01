import { lazy, Suspense } from "react"
import {
  createBrowserRouter,
  Navigate,
} from "react-router-dom"
import { Loader2 } from "lucide-react"
import { DashboardLayout } from "@/components/layout"
import { ProtectedRoute } from "@/features/auth/components/ProtectedRoute"

const LoginPage = lazy(() => import("@/features/auth/pages/LoginPage"))
const DashboardPage = lazy(() => import("@/features/dashboard/pages/DashboardPage"))
const UsersPage = lazy(() => import("@/features/users/pages/UsersPage"))
const AllUsersPage = lazy(() => import("@/features/users/pages/AllUsersPage"))
const EventsPage = lazy(() => import("@/features/events/pages/EventsPage"))
const BusinessesPage = lazy(() => import("@/features/businesses/pages/BusinessesPage"))
const FundraisersPage = lazy(() => import("@/features/fundraisers/pages/FundraisersPage"))
const CommunitiesPage = lazy(() => import("@/features/communities/pages/CommunitiesPage"))
const TransactionsPage = lazy(() => import("@/features/transactions/pages/TransactionsPage"))

function RouteFallback() {
  return (
    <div className="flex min-h-[300px] w-full items-center justify-center">
      <Loader2 className="h-6 w-6 animate-spin text-brand" />
    </div>
  )
}

function withSuspense(element: React.ReactNode) {
  return <Suspense fallback={<RouteFallback />}>{element}</Suspense>
}

export const router = createBrowserRouter([
  {
    path: "/",
    element: withSuspense(<LoginPage />),
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        path: "/dashboard",
        element: <DashboardLayout />,
        children: [
          {
            index: true,
            element: withSuspense(<DashboardPage />),
          },
          {
            path: "user",
            children: [
              { index: true, element: withSuspense(<UsersPage />) },
              { path: "alluser", element: withSuspense(<AllUsersPage />) },
            ],
          },
          {
            path: "event",
            element: withSuspense(<EventsPage />),
          },
          {
            path: "business",
            element: withSuspense(<BusinessesPage />),
          },
          {
            path: "fundraiser",
            element: withSuspense(<FundraisersPage />),
          },
          {
            path: "community",
            element: withSuspense(<CommunitiesPage />),
          },
          {
            path: "transaction",
            element: withSuspense(<TransactionsPage />),
          },
        ],
      },
    ],
  },
  {
    path: "*",
    element: <Navigate to="/dashboard" replace />,
  },
])
