import { useState } from "react"
import type { IFundraising, IPagination } from "@/types"
import { API_ENDPOINTS } from "@/services/endpoints"
import { useFetchData } from "@/hooks/useFetchData"
import { cn } from "@/lib/utils"
import { DataState, PaginationControls } from "@/components/shared"
import { FundraiserCard } from "./FundraiserCard"

export function FundraiserList() {
  const [page, setPage] = useState(0)
  const [filter, setFilter] = useState<"ongoing" | "completed">("ongoing")

  const { data, isLoading } = useFetchData<IPagination<IFundraising>>(
    API_ENDPOINTS.FUNDRAISER_SEARCH,
    "fundraisers",
    { page, size: 10 }
  )

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-xs">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-4">
        <div>
          <h3 className="text-sm font-semibold text-slate-900">
            Fundraising Campaigns
          </h3>
          <p className="text-xs text-slate-500">
            Track ongoing and completed community fundraising drives
          </p>
        </div>

        <div className="inline-flex rounded-xl bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => setFilter("ongoing")}
            className={cn(
              "cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all",
              filter === "ongoing"
                ? "bg-white text-brand shadow-2xs"
                : "text-slate-500 hover:text-slate-800"
            )}
          >
            Ongoing
          </button>
          <button
            type="button"
            onClick={() => setFilter("completed")}
            className={cn(
              "cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all",
              filter === "completed"
                ? "bg-white text-brand shadow-2xs"
                : "text-slate-500 hover:text-slate-800"
            )}
          >
            Completed
          </button>
        </div>
      </div>

      {/* Cards list */}
      <div className="p-5">
        <DataState
          isLoading={isLoading}
          isEmpty={!data?.content?.length}
          emptyTitle="No fundraising campaigns found"
          emptyDescription="There are no campaigns available in this category right now."
        >
          <div className="space-y-3">
            {data?.content?.map((item) => (
              <FundraiserCard key={item.id} fundraiser={item} />
            ))}
          </div>
        </DataState>
      </div>

      {data && data.content?.length > 0 && (
        <PaginationControls
          currentPage={page + 1}
          totalPages={data.totalPages ?? 1}
          totalItems={data.totalElements}
          onPageChange={(nextPage) => setPage(nextPage - 1)}
        />
      )}
    </div>
  )
}
