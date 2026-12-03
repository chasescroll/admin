import { useState } from "react"
import { ArrowRight, Search } from "lucide-react"
import { useNavigate } from "react-router-dom"
import type { IPagination, IUser } from "@/types"
import { API_ENDPOINTS } from "@/services/endpoints"
import { useFetchData } from "@/hooks/useFetchData"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  DataState,
  DetailDrawer,
  PaginationControls,
  StatusBadge,
  UserAvatar,
} from "@/components/shared"
import { UserDetailDrawer } from "./UserDetailDrawer"

interface UserTableProps {
  compact?: boolean
}

export function UserTable({ compact = false }: UserTableProps) {
  const [page, setPage] = useState(0)
  const [search, setSearch] = useState("")
  const navigate = useNavigate()

  const pageSize = compact ? 6 : 20

  const { data, isLoading } = useFetchData<IPagination<IUser>>(
    API_ENDPOINTS.USERS_SEARCH,
    "users",
    {
      page,
      size: pageSize,
      ...(search.trim() ? { searchText: search.trim() } : {}),
    }
  )

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-xs">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-4">
        <div>
          <h3 className="text-sm font-semibold text-slate-900">
            {compact ? "Recently Created Accounts" : "All Users"}
          </h3>
          <p className="text-xs text-slate-500">
            {compact
              ? "Newest registered users on the platform"
              : "Manage and review all registered Chasescroll accounts"}
          </p>
        </div>

        {compact ? (
          <Button
            size="sm"
            onClick={() => navigate("/dashboard/user/alluser")}
            className="h-9 gap-1.5 rounded-xl px-4 text-xs font-semibold"
          >
            View All Users
            <ArrowRight className="h-3.5 w-3.5" />
          </Button>
        ) : (
          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value)
                setPage(0)
              }}
              placeholder="Search users..."
              className="h-9 w-full rounded-xl border border-slate-200 bg-slate-50/70 pr-3 pl-9 text-xs text-slate-700 placeholder:text-slate-400 focus:border-brand focus:bg-white focus:outline-none"
            />
          </div>
        )}
      </div>

      {/* Table */}
      <DataState
        isLoading={isLoading}
        isEmpty={!data?.content?.length}
        emptyTitle="No users found"
        emptyDescription="Try adjusting your search query or check back later."
      >
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="border-slate-100 bg-slate-50/70 hover:bg-slate-50/70">
                <TableHead className="px-5 text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                  User
                </TableHead>
                <TableHead className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                  Email
                </TableHead>
                <TableHead className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                  Events
                </TableHead>
                <TableHead className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                  Posts
                </TableHead>
                <TableHead className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                  Status
                </TableHead>
                <TableHead className="px-5 text-right text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                  Action
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data?.content?.map((user) => (
                <TableRow
                  key={user.userId ?? user.email}
                  className="border-slate-100 transition-colors hover:bg-slate-50/70"
                >
                  <TableCell className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <UserAvatar user={user} size="sm" />
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-slate-800">
                          {user.username || `${user.firstName} ${user.lastName}`}
                        </p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm text-slate-600">
                    {user.email}
                  </TableCell>
                  <TableCell className="text-sm text-slate-600">
                    <UserEventCountCell userId={user.userId} />
                  </TableCell>
                  <TableCell className="text-sm text-slate-600">
                    0 Posts
                  </TableCell>
                  <TableCell>
                    <StatusBadge
                      label={user.active !== false ? "Active" : "Suspended"}
                      variant={user.active !== false ? "success" : "danger"}
                    />
                  </TableCell>
                  <TableCell className="px-5 text-right">
                    <DetailDrawer
                      title="User Profile"
                      description="Inspect account details, activity, and moderation controls"
                    >
                      <UserDetailDrawer user={user} />
                    </DetailDrawer>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        <PaginationControls
          currentPage={page + 1}
          totalPages={data?.totalPages ?? 1}
          totalItems={data?.totalElements}
          onPageChange={(nextPage) => setPage(nextPage - 1)}
        />
      </DataState>
    </div>
  )
}

function UserEventCountCell({ userId }: { userId?: string }) {
  const { data, isLoading } = useFetchData<number>(
    userId ? API_ENDPOINTS.EVENTS_USER_COUNT(userId) : "",
    "user-event-count",
    undefined,
    { enabled: Boolean(userId) }
  )

  if (isLoading) {
    return <span className="text-slate-400">...</span>
  }

  const count = typeof data === "number" ? data : 0
  return (
    <span>
      {count.toLocaleString()} {count === 1 ? "Event" : "Events"}
    </span>
  )
}
