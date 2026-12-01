import { Calendar, Flag, HandHeart, Users } from "lucide-react"
import type { IFundraising } from "@/types"
import { resolveMediaUrl } from "@/services/endpoints"
import { formatCurrency, formatDate } from "@/utils/format"
import { Button } from "@/components/ui/button"

interface FundraiserDetailDrawerProps {
  fundraiser: IFundraising
}

export function FundraiserDetailDrawer({
  fundraiser,
}: FundraiserDetailDrawerProps) {
  const goal = fundraiser.goal || 0
  const raised = fundraiser.total || 0
  const progress = goal > 0 ? Math.min(100, Math.round((raised / goal) * 100)) : 0

  return (
    <div className="flex flex-col gap-6 pb-4">
      {/* Banner */}
      <div className="h-[210px] w-full overflow-hidden rounded-xl bg-slate-100">
        {fundraiser.bannerImage ? (
          <img
            src={resolveMediaUrl(fundraiser.bannerImage)}
            alt={fundraiser.name}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-slate-400">
            <HandHeart className="h-8 w-8" />
          </div>
        )}
      </div>

      {/* Title & reports */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[11px] font-semibold tracking-wider text-brand uppercase">
            Fundraising Campaign
          </p>
          <h3 className="mt-1 text-xl font-bold text-slate-900">
            {fundraiser.name}
          </h3>
        </div>
        <div className="flex shrink-0 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2">
          <Flag className="h-4 w-4 text-rose-500" />
          <div className="text-right">
            <p className="text-sm font-bold leading-none text-slate-900">0</p>
            <p className="text-[10px] text-slate-500">Reports</p>
          </div>
        </div>
      </div>

      {/* Progress card */}
      <div className="space-y-3 rounded-xl border border-slate-200/80 bg-slate-50/60 p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[11px] font-medium text-slate-400">Raised</p>
            <p className="text-lg font-bold text-slate-900">
              {formatCurrency(raised)}
            </p>
          </div>
          <div className="text-right">
            <p className="text-[11px] font-medium text-slate-400">Target Goal</p>
            <p className="text-lg font-bold text-slate-700">
              {formatCurrency(goal)}
            </p>
          </div>
        </div>

        <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
          <div
            className="h-full rounded-full bg-brand transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="flex items-center justify-between text-xs text-slate-500">
          <span className="inline-flex items-center gap-1.5">
            <Users className="h-3.5 w-3.5 text-slate-400" />
            0 donors contributed
          </span>
          <span className="font-semibold text-brand">{progress}% funded</span>
        </div>
      </div>

      {/* Metadata */}
      <div className="space-y-3">
        <div className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/70 px-4 py-3 text-xs">
          <span className="inline-flex items-center gap-2 font-medium text-slate-500">
            <Calendar className="h-4 w-4 text-slate-400" />
            Date Created
          </span>
          <span className="font-semibold text-slate-800">
            {formatDate(fundraiser.createdDate)}
          </span>
        </div>

        <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-4">
          <p className="text-[11px] font-medium text-slate-400">Description</p>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
            {fundraiser.description || "No campaign description provided."}
          </p>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col gap-2.5 border-t border-slate-100 pt-4">
        <Button className="h-10 w-full rounded-xl text-xs font-semibold">
          View User Reports
        </Button>
        <Button
          variant="outline"
          className="h-10 w-full rounded-xl border-rose-200 text-xs font-semibold text-rose-600 hover:bg-rose-50 hover:text-rose-700"
        >
          Suspend Fundraising
        </Button>
      </div>
    </div>
  )
}
