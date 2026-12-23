import { lazy, Suspense } from "react"
import {
  createBrowserRouter,
  Navigate,
  useRouteError,
} from "react-router-dom"
import { AlertTriangle, Loader2, RefreshCw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DashboardLayout } from "@/components/layout"
import { ProtectedRoute } from "@/features/auth/components/ProtectedRoute"
import { BusinessLayout } from "@/features/business-portal/components/BusinessLayout"

const LoginPage = lazy(() => import("@/features/auth/pages/LoginPage"))
const DashboardPage = lazy(
  () => import("@/features/dashboard/pages/DashboardPage")
)
const UsersPage = lazy(() => import("@/features/users/pages/UsersPage"))
const AllUsersPage = lazy(() => import("@/features/users/pages/AllUsersPage"))
const EventsPage = lazy(() => import("@/features/events/pages/EventsPage"))
const BusinessesPage = lazy(
  () => import("@/features/businesses/pages/BusinessesPage")
)
const FundraisersPage = lazy(
  () => import("@/features/fundraisers/pages/FundraisersPage")
)
const CommunitiesPage = lazy(
  () => import("@/features/communities/pages/CommunitiesPage")
)
const TransactionsPage = lazy(
  () => import("@/features/transactions/pages/TransactionsPage")
)

// Business Portal routes
const BusinessDashboardPage = lazy(
  () => import("@/features/business-portal/pages/BusinessDashboardPage")
)
const ParticipantsPage = lazy(
  () => import("@/features/business-portal/pages/ParticipantsPage")
)
const OnboardParticipantPage = lazy(
  () => import("@/features/business-portal/pages/OnboardParticipantPage")
)
const BusinessProfilePage = lazy(
  () => import("@/features/business-portal/pages/BusinessProfilePage")
)
const ParticipantDetailsPage = lazy(
  () => import("@/features/business-portal/pages/ParticipantDetailsPage")
)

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

function RouteErrorBoundary() {
  const error = useRouteError() as Error | undefined
  const isChunkError =
    error?.message?.includes("dynamically imported module") ||
    error?.message?.includes("Failed to fetch")

  return (
    <div className="flex min-h-[400px] w-full flex-col items-center justify-center p-6 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-50 text-rose-600">
        <AlertTriangle className="h-6 w-6" />
      </div>
      <h2 className="mt-4 text-base font-bold text-slate-900">
        {isChunkError ? "Page failed to load" : "Something went wrong"}
      </h2>
      <p className="mt-1 max-w-sm text-xs text-slate-500">
        {isChunkError
          ? "A new update or dependency was loaded. Refresh the page to continue."
          : error?.message || "An unexpected error occurred."}
      </p>
      <Button
        type="button"
        onClick={() => window.location.reload()}
        className="mt-5 h-9 gap-1.5 rounded-full px-5 text-xs font-semibold"
      >
        <RefreshCw className="h-3.5 w-3.5" />
        Reload page
      </Button>
    </div>
  )
}

export const router = createBrowserRouter([
  {
    path: "/",
    errorElement: <RouteErrorBoundary />,
    element: withSuspense(<LoginPage />),
  },
  {
    element: <ProtectedRoute />,
    errorElement: <RouteErrorBoundary />,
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
      {
        path: "/business",
        element: <BusinessLayout />,
        children: [
          {
            index: true,
            element: withSuspense(<BusinessDashboardPage />),
          },
          {
            path: "participants",
            children: [
              { index: true, element: withSuspense(<ParticipantsPage />) },
              {
                path: "new",
                element: withSuspense(<OnboardParticipantPage />),
              },
              {
                path: ":id",
                element: withSuspense(<ParticipantDetailsPage />),
              },
            ],
          },
          {
            path: "onboard",
            element: withSuspense(<OnboardParticipantPage />),
          },
          {
            path: "profile",
            element: withSuspense(<BusinessProfilePage />),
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
