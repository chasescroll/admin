import React from "react"
import { Inbox } from "lucide-react"
import { Skeleton } from "@/components/ui/skeleton"

interface DataStateProps {
  children: React.ReactNode
  isLoading: boolean
  isEmpty?: boolean
  emptyTitle?: string
  emptyDescription?: string
  skeletonRows?: number
}

export function DataState({
  children,
  isLoading,
  isEmpty = false,
  emptyTitle = "No records found",
  emptyDescription = "There are no items to display at the moment.",
  skeletonRows = 5,
}: DataStateProps) {
  if (isLoading) {
    return (
      <div className="w-full space-y-3 rounded-xl border border-slate-200/80 bg-white p-5">
        <div className="flex items-center justify-between pb-2">
          <Skeleton className="h-5 w-40 bg-slate-100" />
          <Skeleton className="h-8 w-24 rounded-lg bg-slate-100" />
        </div>
        {Array.from({ length: skeletonRows }).map((_, idx) => (
          <div key={idx} className="flex items-center gap-4 py-1.5">
            <Skeleton className="h-9 w-9 rounded-full bg-slate-100" />
            <Skeleton className="h-4 flex-1 bg-slate-100" />
            <Skeleton className="h-4 w-28 bg-slate-100" />
            <Skeleton className="h-6 w-16 rounded-full bg-slate-100" />
          </div>
        ))}
      </div>
    )
  }

  if (isEmpty) {
    return (
      <div className="flex w-full flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 bg-white px-6 py-14 text-center">
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-400">
          <Inbox className="h-6 w-6" />
        </div>
        <p className="text-sm font-semibold text-slate-800">{emptyTitle}</p>
        <p className="mt-1 max-w-xs text-xs text-slate-500">{emptyDescription}</p>
      </div>
    )
  }

  return <>{children}</>
}
