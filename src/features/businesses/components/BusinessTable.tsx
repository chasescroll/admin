import { useState } from "react"
import { Search } from "lucide-react"
import type {
  BusinessFilterType,
  IBusiness,
  IPagination,
  IProduct,
  IRental,
} from "@/types"
import { API_ENDPOINTS } from "@/services/endpoints"
import { useFetchData } from "@/hooks/useFetchData"
import {
  formatCategoryLabel,
  formatCurrency,
  formatDate,
} from "@/utils/format"
import { cn } from "@/lib/utils"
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

const FILTER_TABS: Array<{
  value: BusinessFilterType
  label: string
  endpoint: string
  title: string
  subtitle: string
  searchPlaceholder: string
}> = [
  {
    value: "service",
    label: "Services",
    endpoint: API_ENDPOINTS.BUSINESS_ADMIN_SEARCH,
    title: "Business Services",
    subtitle: "Manage vendor services, pricing, and business profiles",
    searchPlaceholder: "Search services...",
  },
  {
    value: "product",
    label: "Products",
    endpoint: API_ENDPOINTS.PRODUCTS_ADMIN_SEARCH,
    title: "Kiosk Products",
    subtitle: "Manage marketplace products, inventory, and sales",
    searchPlaceholder: "Search products...",
  },
  {
    value: "rental",
    label: "Rentals",
    endpoint: API_ENDPOINTS.RENTALS_ADMIN_SEARCH,
    title: "Rental Listings",
    subtitle: "Manage rental equipment, venues, and daily rates",
    searchPlaceholder: "Search rentals...",
  },
]

type ListingRecord = IBusiness | IProduct | IRental

interface BusinessTableProps {
  activeFilter: BusinessFilterType
  onFilterChange: (filter: BusinessFilterType) => void
}

export function BusinessTable({
  activeFilter,
  onFilterChange,
}: BusinessTableProps) {
  const [page, setPage] = useState(0)
  const [search, setSearch] = useState("")

  const currentTab =
    FILTER_TABS.find((tab) => tab.value === activeFilter) ?? FILTER_TABS[0]

  const { data, isLoading } = useFetchData<IPagination<ListingRecord>>(
    currentTab.endpoint,
    `business-listings-${activeFilter}`,
    {
      page,
      size: 15,
      ...(search.trim() ? { name: search.trim() } : {}),
    }
  )

  const handleTabChange = (nextFilter: BusinessFilterType) => {
    onFilterChange(nextFilter)
    setPage(0)
  }

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-xs">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-4">
        <div>
          <h3 className="text-sm font-semibold text-slate-900">
            {currentTab.title}
          </h3>
          <p className="text-xs text-slate-500">{currentTab.subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Segmented filter tabs */}
          <div className="inline-flex rounded-xl bg-slate-100 p-1">
            {FILTER_TABS.map((tab) => (
              <button
                key={tab.value}
                type="button"
                onClick={() => handleTabChange(tab.value)}
                className={cn(
                  "cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all",
                  activeFilter === tab.value
                    ? "bg-white text-brand shadow-2xs"
                    : "text-slate-500 hover:text-slate-800"
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Search input */}
          <div className="relative w-full sm:w-56">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value)
                setPage(0)
              }}
              placeholder={currentTab.searchPlaceholder}
              className="h-9 w-full rounded-xl border border-slate-200 bg-slate-50/70 pr-3 pl-9 text-xs text-slate-700 placeholder:text-slate-400 focus:border-brand focus:bg-white focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Table */}
      <DataState
        isLoading={isLoading}
        isEmpty={!data?.content?.length}
        emptyTitle={`No ${currentTab.label.toLowerCase()} found`}
        emptyDescription={`There are no ${currentTab.label.toLowerCase()} matching your current filter.`}
      >
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="border-slate-100 bg-slate-50/70 hover:bg-slate-50/70">
                <TableHead className="px-5 text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                  Name
                </TableHead>
                <TableHead className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                  {activeFilter === "service" ? "Vendor" : "Creator"}
                </TableHead>
                <TableHead className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                  Date Created
                </TableHead>
                <TableHead className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                  {activeFilter === "rental" ? "Rate" : "Price"}
                </TableHead>
                <TableHead className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                  Category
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
              {data?.content?.map((record) => {
                const owner =
                  activeFilter === "service"
                    ? (record as IBusiness).vendor
                    : (record as IProduct | IRental).creator
                const ownerName =
                  `${owner?.firstName ?? ""} ${owner?.lastName ?? ""}`.trim() ||
                  owner?.username ||
                  "Unknown"

                const priceValue =
                  activeFilter === "rental"
                    ? ((record as IRental).dailyPrice ?? record.price)
                    : record.price

                return (
                  <TableRow
                    key={record.id}
                    className="border-slate-100 transition-colors hover:bg-slate-50/70"
                  >
                    <TableCell className="max-w-[220px] truncate px-5 py-3.5 text-sm font-semibold text-slate-800">
                      {record.name}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2.5">
                        <UserAvatar user={owner} name={ownerName} size="sm" />
                        <span className="text-sm text-slate-700">
                          {ownerName}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="text-sm text-slate-600">
                      {formatDate(record.createdDate)}
                    </TableCell>
                    <TableCell className="text-sm font-medium text-slate-800">
                      {formatCurrency(priceValue)}
                    </TableCell>
                    <TableCell>
                      <StatusBadge
                        label={formatCategoryLabel(record.category)}
                        variant="neutral"
                        showDot={false}
                      />
                    </TableCell>
                    <TableCell>
                      <StatusBadge
                        label={record.isSuspended ? "Suspended" : "Active"}
                        variant={record.isSuspended ? "danger" : "success"}
                      />
                    </TableCell>
                    <TableCell className="px-5 text-right">
                      <DetailDrawer
                        title={`${currentTab.label.slice(0, -1)} Details`}
                        description={`Review ${currentTab.label.toLowerCase()} media, pricing, and moderation controls`}
                      >
                        {activeFilter === "service" && (
                          <BusinessDetailDrawer
                            type="service"
                            item={record as IBusiness}
                          />
                        )}
                        {activeFilter === "product" && (
                          <BusinessDetailDrawer
                            type="product"
                            item={record as IProduct}
                          />
                        )}
                        {activeFilter === "rental" && (
                          <BusinessDetailDrawer
                            type="rental"
                            item={record as IRental}
                          />
                        )}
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
