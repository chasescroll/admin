import { useState } from "react"
import { Search } from "lucide-react"
import type { IBusiness, IPagination } from "@/types"
import { API_ENDPOINTS } from "@/services/endpoints"
import { useFetchData } from "@/hooks/useFetchData"
import {
  formatCategoryLabel,
  formatCurrency,
  formatDate,
} from "@/utils/format"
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
import { BusinessDetailDrawer } from "./BusinessDetailDrawer"

export function BusinessTable() {
  const [page, setPage] = useState(0)
  const [search, setSearch] = useState("")

  const { data, isLoading } = useFetchData<IPagination<IBusiness>>(
    API_ENDPOINTS.BUSINESS_ADMIN_SEARCH,
    "businesses",
    {
      page,
      size: 15,
      ...(search.trim() ? { name: search.trim() } : {}),
    }
  )

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-xs">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-4">
        <div>
          <h3 className="text-sm font-semibold text-slate-900">
            Business Listings
          </h3>
          <p className="text-xs text-slate-500">
            Manage vendor services, pricing, and business profiles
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
            placeholder="Search businesses..."
            className="h-9 w-full rounded-xl border border-slate-200 bg-slate-50/70 pr-3 pl-9 text-xs text-slate-700 placeholder:text-slate-400 focus:border-brand focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      {/* Table */}
      <DataState
        isLoading={isLoading}
        isEmpty={!data?.content?.length}
        emptyTitle="No businesses found"
        emptyDescription="There are no registered business services to display."
      >
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="border-slate-100 bg-slate-50/70 hover:bg-slate-50/70">
                <TableHead className="px-5 text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                  Business Name
                </TableHead>
                <TableHead className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                  Vendor
                </TableHead>
                <TableHead className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                  Date Created
                </TableHead>
                <TableHead className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                  Price
                </TableHead>
                <TableHead className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                  Category
                </TableHead>
                <TableHead className="px-5 text-right text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                  Action
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data?.content?.map((business) => {
                const vendorName =
                  `${business.vendor?.firstName ?? ""} ${business.vendor?.lastName ?? ""}`.trim() ||
                  "Unknown"
                return (
                  <TableRow
                    key={business.id}
                    className="border-slate-100 transition-colors hover:bg-slate-50/70"
                  >
                    <TableCell className="max-w-[220px] truncate px-5 py-3.5 text-sm font-semibold text-slate-800">
                      {business.name}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2.5">
                        <UserAvatar user={business.vendor} size="sm" />
                        <span className="text-sm text-slate-700">
                          {vendorName}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="text-sm text-slate-600">
                      {formatDate(business.createdDate)}
                    </TableCell>
                    <TableCell className="text-sm font-medium text-slate-800">
                      {formatCurrency(business.price)}
                    </TableCell>
                    <TableCell>
                      <StatusBadge
                        label={formatCategoryLabel(business.category)}
                        variant="neutral"
                        showDot={false}
                      />
                    </TableCell>
                    <TableCell className="px-5 text-right">
                      <DetailDrawer
                        title="Service Details"
                        description="Review business listing media, pricing, and vendor profile"
                      >
                        <BusinessDetailDrawer business={business} />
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
