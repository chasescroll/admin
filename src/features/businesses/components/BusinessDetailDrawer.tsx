import { Calendar, Clock, MessageSquare, Star } from "lucide-react"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import toast from "react-hot-toast"
import type { IBusiness, MutationStatusResponse } from "@/types"
import { API_ENDPOINTS } from "@/services/endpoints"
import { httpClient } from "@/services/httpClient"
import {
  formatCategoryLabel,
  formatCurrency,
  formatDate,
  formatTime,
} from "@/utils/format"
import { Button } from "@/components/ui/button"
import { SheetClose } from "@/components/ui/sheet"
import {
  CustomButton,
  ImageCarousel,
  StatusBadge,
  UserAvatar,
} from "@/components/shared"

interface BusinessDetailDrawerProps {
  business: IBusiness
}

export function BusinessDetailDrawer({ business }: BusinessDetailDrawerProps) {
  const queryClient = useQueryClient()

  const { mutate: suspendBusiness, isPending } = useMutation({
    mutationFn: async () => {
      const response = await httpClient.put<MutationStatusResponse>(
        API_ENDPOINTS.BUSINESS_ADMIN_SUSPEND(business.id)
      )
      return response.data
    },
    onSuccess: (res) => {
      toast.success(res?.message || "Business suspension status updated")
      queryClient.invalidateQueries({ queryKey: ["businesses"] })
      queryClient.invalidateQueries({ queryKey: ["booking-admin-analytics"] })
    },
    onError: () => {
      toast.error("Failed to update business status. Please try again.")
    },
  })

  const vendorName =
    `${business.vendor?.firstName ?? ""} ${business.vendor?.lastName ?? ""}`.trim() ||
    business.vendor?.username ||
    "Business Owner"

  return (
    <div className="flex flex-col gap-6 pb-4">
      {/* Gallery */}
      <ImageCarousel images={business.images} height="220px" />

      {/* Title & price */}
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div>
            <StatusBadge
              label={formatCategoryLabel(business.category)}
              variant="info"
              showDot={false}
            />
            <h3 className="mt-2 text-lg font-bold text-slate-900">
              {business.name}
            </h3>
          </div>
          <div className="text-right">
            <p className="text-[11px] font-medium text-slate-400">
              Starting Price
            </p>
            <p className="text-xl font-bold text-brand">
              {formatCurrency(business.price)}
            </p>
          </div>
        </div>

        {/* Date & Time */}
        <div className="grid grid-cols-2 gap-3">
          <div className="flex items-center gap-2.5 rounded-xl border border-slate-100 bg-slate-50/70 p-3">
            <Calendar className="h-4 w-4 shrink-0 text-brand" />
            <div className="min-w-0">
              <p className="text-[11px] font-medium text-slate-400">Created</p>
              <p className="truncate text-xs font-semibold text-slate-800">
                {formatDate(business.createdDate)}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 rounded-xl border border-slate-100 bg-slate-50/70 p-3">
            <Clock className="h-4 w-4 shrink-0 text-brand" />
            <div className="min-w-0">
              <p className="text-[11px] font-medium text-slate-400">Time</p>
              <p className="truncate text-xs font-semibold text-slate-800">
                {formatTime(business.createdDate)}
              </p>
            </div>
          </div>
        </div>

        {/* Description */}
        <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5">
          <p className="text-[11px] font-medium text-slate-400">
            Service Description
          </p>
          <p className="mt-1 text-xs leading-relaxed text-slate-700">
            {business.description || "No service description available."}
          </p>
        </div>
      </div>

      {/* Owner card */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-indigo-100 bg-indigo-50/40 p-4">
        <div className="flex items-center gap-3">
          <UserAvatar user={business.vendor} size="md" />
          <div>
            <p className="text-[11px] font-medium text-brand">Business Owner</p>
            <p className="text-sm font-semibold text-slate-900">{vendorName}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 ring-1 ring-slate-200/80">
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            {business.rating ?? 0}
          </span>
          <Button size="sm" className="h-8 gap-1.5 rounded-lg px-3 text-xs">
            <MessageSquare className="h-3.5 w-3.5" />
            Message
          </Button>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-3 border-t border-slate-100 pt-4">
        <CustomButton
          variant="destructive"
          isLoading={isPending}
          loadingText="Updating..."
          onClick={() => suspendBusiness()}
          className="h-10 flex-1 rounded-xl text-xs font-semibold"
        >
          Suspend Business
        </CustomButton>
        <SheetClose asChild>
          <Button
            variant="outline"
            className="h-10 flex-1 rounded-xl text-xs font-semibold"
          >
            Close
          </Button>
        </SheetClose>
      </div>
    </div>
  )
}
