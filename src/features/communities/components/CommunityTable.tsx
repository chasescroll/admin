import { useState } from "react"
import { Search } from "lucide-react"
import type { IGroup, IPagination } from "@/types"
import { API_ENDPOINTS } from "@/services/endpoints"
import { useFetchData } from "@/hooks/useFetchData"
import { formatDate, formatNumber } from "@/utils/format"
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
import { CommunityDetailDrawer } from "./CommunityDetailDrawer"

export function CommunityTable() {
  const [page, setPage] = useState(0)
  const [search, setSearch] = useState("")

  const { data, isLoading } = useFetchData<IPagination<IGroup>>(
    API_ENDPOINTS.GROUPS_LIST,
    "groups",
    {
      page,
      size: 15,
      ...(search.trim() ? { searchText: search.trim() } : {}),
    }
  )

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-4">
        <div>
          <h3 className="text-sm font-semibold text-slate-900">Communities</h3>
          <p className="text-xs text-slate-500">
            Monitor public and private groups across Chasescroll
          </p>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value)
              setPage(0)
            }}
            placeholder="Search communities..."
            className="h-9 w-full rounded-xl border border-slate-200 bg-slate-50/70 pr-3 pl-9 text-xs text-slate-700 placeholder:text-slate-400 focus:border-brand focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      <DataState
        isLoading={isLoading}
        isEmpty={!data?.content?.length}
        emptyTitle="No communities found"
        emptyDescription="Try adjusting your search query or check back later."
      >
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="border-slate-100 bg-slate-50/70 hover:bg-slate-50/70">
                <TableHead className="px-5 text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                  Community Name
                </TableHead>
                <TableHead className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                  Created By
                </TableHead>
                <TableHead className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                  Date
                </TableHead>
                <TableHead className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                  Type
                </TableHead>
                <TableHead className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                  Members
                </TableHead>
                <TableHead className="px-5 text-right text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                  Action
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data?.content?.map((community) => {
                const creatorName =
                  `${community.creator?.firstName ?? ""} ${community.creator?.lastName ?? ""}`.trim() ||
                  community.creator?.username ||
                  "Unknown"
                const isPublic = community.data?.isPublic ?? true

                return (
                  <TableRow
                    key={community.id}
                    className="border-slate-100 transition-colors hover:bg-slate-50/70"
                  >
                    <TableCell className="max-w-[220px] truncate px-5 py-3.5 text-sm font-semibold text-slate-800">
                      {community.data?.name || "Unnamed Community"}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2.5">
                        <UserAvatar
                          user={community.creator}
                          name={creatorName}
                          size="sm"
                        />
                        <span className="text-sm text-slate-700">
                          {creatorName}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="text-sm text-slate-600">
                      {formatDate(community.createdOn)}
                    </TableCell>
                    <TableCell>
                      <StatusBadge
                        label={isPublic ? "Public" : "Private"}
                        variant={isPublic ? "info" : "warning"}
                        showDot={false}
                      />
                    </TableCell>
                    <TableCell className="text-sm text-slate-600">
                      {formatNumber(community.data?.memberCount ?? 0)} Members
                    </TableCell>
                    <TableCell className="px-5 text-right">
                      <DetailDrawer
                        title="Community Information"
                        description="Review community profile, visibility, and moderation options"
                      >
                        <CommunityDetailDrawer community={community} />
                      </DetailDrawer>
                    </TableCell>
                  </TableRow>
                )
              })}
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
