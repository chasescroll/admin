import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

interface PaginationControlsProps {
  currentPage?: number
  totalPages?: number
  totalItems?: number
  onPageChange?: (page: number) => void
}

export function PaginationControls({
  currentPage = 1,
  totalPages = 1,
  totalItems,
  onPageChange,
}: PaginationControlsProps) {
  const safeTotal = Math.max(1, totalPages)
  const pages = Array.from({ length: Math.min(safeTotal, 5) }, (_, i) => i + 1)

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 bg-white px-5 py-3.5">
      <p className="text-xs text-slate-500">
        Page <span className="font-semibold text-slate-800">{currentPage}</span> of{" "}
        <span className="font-semibold text-slate-800">{safeTotal}</span>
        {typeof totalItems === "number" && (
          <span className="ml-1.5 text-slate-400">
            ({totalItems.toLocaleString()} total)
          </span>
        )}
      </p>

      <div className="flex items-center gap-1.5">
        <Button
          variant="outline"
          size="sm"
          disabled={currentPage <= 1}
          onClick={() => onPageChange?.(currentPage - 1)}
          className="h-8 gap-1 rounded-lg border-slate-200 px-2.5 text-xs text-slate-600"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
          Prev
        </Button>

        {pages.map((page) => (
          <Button
            key={page}
            variant={page === currentPage ? "default" : "ghost"}
            size="sm"
            onClick={() => onPageChange?.(page)}
            className="h-8 w-8 rounded-lg p-0 text-xs"
          >
            {page}
          </Button>
        ))}

        <Button
          variant="outline"
          size="sm"
          disabled={currentPage >= safeTotal}
          onClick={() => onPageChange?.(currentPage + 1)}
          className="h-8 gap-1 rounded-lg border-slate-200 px-2.5 text-xs text-slate-600"
        >
          Next
          <ChevronRight className="h-3.5 w-3.5" />
        </Button>
      </div>
    </div>
  )
}
