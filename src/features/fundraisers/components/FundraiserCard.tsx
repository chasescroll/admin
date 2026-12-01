import { Calendar, HandHeart } from "lucide-react"
import type { IFundraising } from "@/types"
import { resolveMediaUrl } from "@/services/endpoints"
import { formatCurrency, formatShortDate } from "@/utils/format"
import { DetailDrawer } from "@/components/shared"
import { FundraiserDetailDrawer } from "./FundraiserDetailDrawer"

interface FundraiserCardProps {
  fundraiser: IFundraising
}

export function FundraiserCard({ fundraiser }: FundraiserCardProps) {
  const goal = fundraiser.goal || 0
  const raised = fundraiser.total || 0
  const progress = goal > 0 ? Math.min(100, Math.round((raised / goal) * 100)) : 0

  return (
    <div className="flex flex-col gap-4 rounded-xl border border-slate-200/80 bg-white p-4 shadow-2xs transition-all hover:border-slate-300 hover:shadow-xs sm:flex-row sm:items-center">
      {/* Thumbnail */}
      <div className="h-32 w-full shrink-0 overflow-hidden rounded-xl bg-slate-100 sm:h-28 sm:w-44">
        {fundraiser.bannerImage ? (
          <img
            src={resolveMediaUrl(fundraiser.bannerImage)}
            alt={fundraiser.name}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-indigo-50 to-slate-100 text-brand">
            <HandHeart className="h-7 w-7" />
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="truncate text-sm font-bold text-slate-900">
              {fundraiser.name}
            </p>
            <p className="mt-0.5 inline-flex items-center gap-1.5 text-xs text-slate-500">
              <Calendar className="h-3.5 w-3.5 text-slate-400" />
              Created {formatShortDate(fundraiser.createdDate)}
            </p>
          </div>

          <DetailDrawer
            title="Fundraising Details"
            description="Review campaign funding progress, donor activity, and controls"
          >
            <FundraiserDetailDrawer fundraiser={fundraiser} />
          </DetailDrawer>
        </div>

        {/* Progress bar */}
        <div className="space-y-1.5">
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-brand"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="grid grid-cols-3 gap-2 pt-1 text-xs">
            <div>
              <p className="text-[11px] text-slate-400">Target</p>
              <p className="font-bold text-slate-800">{formatCurrency(goal)}</p>
            </div>
            <div>
              <p className="text-[11px] text-slate-400">Raised</p>
              <p className="font-bold text-brand">{formatCurrency(raised)}</p>
            </div>
            <div className="text-right">
              <p className="text-[11px] text-slate-400">Progress</p>
              <p className="font-bold text-emerald-600">{progress}%</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
