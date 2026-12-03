import {
  Calendar,
  Clock,
  Package,
  Star,
  Tag,
} from "lucide-react"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import toast from "react-hot-toast"
import type {
  BusinessFilterType,
  IBusiness,
  IProduct,
  IRental,
  MutationStatusResponse,
} from "@/types"
import { API_ENDPOINTS } from "@/services/endpoints"
import { httpClient } from "@/services/httpClient"
import {
  formatCategoryLabel,
  formatCurrency,
  formatDate,
  formatNumber,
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

type BusinessEntity =
  | { type: "service"; item: IBusiness }
  | { type: "product"; item: IProduct }
  | { type: "rental"; item: IRental }

const ENTITY_LABELS: Record<BusinessFilterType, string> = {
  service: "Service",
  product: "Product",
  rental: "Rental",
}

export function BusinessDetailDrawer({ type, item }: BusinessEntity) {
  const queryClient = useQueryClient()

  const { mutate: toggleSuspend, isPending } = useMutation({
    mutationFn: async () => {
      if (type === "service") {
        const res = await httpClient.put<MutationStatusResponse>(
          API_ENDPOINTS.BUSINESS_ADMIN_SUSPEND(item.id)
        )
        return res.data
      }
      if (type === "product") {
        const res = await httpClient.patch<MutationStatusResponse>(
          API_ENDPOINTS.PRODUCTS_ADMIN_SUSPEND(item.id)
        )
        return res.data
      }
      const res = await httpClient.post<MutationStatusResponse>(
        API_ENDPOINTS.RENTALS_ADMIN_SUSPEND(item.id)
      )
      return res.data
    },
    onSuccess: (res) => {
      toast.success(
        res?.message || `${ENTITY_LABELS[type]} suspension status updated`
      )
      queryClient.invalidateQueries({ queryKey: [`business-listings-${type}`] })
      queryClient.invalidateQueries({ queryKey: ["booking-admin-analytics"] })
    },
    onError: () => {
      toast.error(
        `Failed to update ${ENTITY_LABELS[type].toLowerCase()} status. Please try again.`
      )
    },
  })

  const owner = type === "service" ? item.vendor : item.creator
  const ownerName =
    `${owner?.firstName ?? ""} ${owner?.lastName ?? ""}`.trim() ||
    owner?.username ||
    "Owner"

  const priceDisplay =
    type === "rental"
      ? formatCurrency(item.dailyPrice ?? item.price)
      : formatCurrency(item.price)

  return (
    <div className="flex flex-col gap-6 pb-4">
      {/* Gallery */}
      <ImageCarousel images={item.images} height="220px" />

      {/* Title & price */}
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-1.5">
              <StatusBadge
                label={formatCategoryLabel(item.category)}
                variant="info"
                showDot={false}
              />
              {item.isSuspended && (
                <StatusBadge label="Suspended" variant="danger" />
              )}
            </div>
            <h3 className="mt-2 text-lg font-bold text-slate-900">
              {item.name}
            </h3>
          </div>
          <div className="text-right">
            <p className="text-[11px] font-medium text-slate-400">
              {type === "rental" ? "Daily Rate" : "Price"}
            </p>
            <p className="text-xl font-bold text-brand">{priceDisplay}</p>
          </div>
        </div>

        {/* Type-specific metrics */}
        {type === "product" && (
          <div className="grid grid-cols-2 gap-3">
            <div className="flex items-center gap-2.5 rounded-xl border border-slate-100 bg-slate-50/70 p-3">
              <Package className="h-4 w-4 shrink-0 text-brand" />
              <div>
                <p className="text-[11px] font-medium text-slate-400">Stock</p>
                <p className="text-xs font-semibold text-slate-800">
                  {item.outOfStock
                    ? "Out of stock"
                    : `${formatNumber(item.quantity)} available`}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2.5 rounded-xl border border-slate-100 bg-slate-50/70 p-3">
              <Tag className="h-4 w-4 shrink-0 text-emerald-600" />
              <div>
                <p className="text-[11px] font-medium text-slate-400">
                  Total Sales
                </p>
                <p className="text-xs font-semibold text-slate-800">
                  {formatNumber(item.totalSales ?? 0)} sold
                </p>
              </div>
            </div>
          </div>
        )}

        {type === "rental" && (
          <div className="grid grid-cols-2 gap-3">
            <div className="flex items-center gap-2.5 rounded-xl border border-slate-100 bg-slate-50/70 p-3">
              <Clock className="h-4 w-4 shrink-0 text-brand" />
              <div>
                <p className="text-[11px] font-medium text-slate-400">
                  Frequency
                </p>
                <p className="text-xs font-semibold text-slate-800">
                  {item.frequency || "Daily"}
                  {item.isNegotiable ? " (Negotiable)" : ""}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2.5 rounded-xl border border-slate-100 bg-slate-50/70 p-3">
              <Tag className="h-4 w-4 shrink-0 text-violet-600" />
              <div>
                <p className="text-[11px] font-medium text-slate-400">
                  Total Orders
                </p>
                <p className="text-xs font-semibold text-slate-800">
                  {formatNumber(item.totalOrders ?? 0)} rentals
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Date & Time */}
        <div className="grid grid-cols-2 gap-3">
          <div className="flex items-center gap-2.5 rounded-xl border border-slate-100 bg-slate-50/70 p-3">
            <Calendar className="h-4 w-4 shrink-0 text-brand" />
            <div className="min-w-0">
              <p className="text-[11px] font-medium text-slate-400">Created</p>
              <p className="truncate text-xs font-semibold text-slate-800">
                {formatDate(item.createdDate)}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 rounded-xl border border-slate-100 bg-slate-50/70 p-3">
            <Clock className="h-4 w-4 shrink-0 text-brand" />
            <div className="min-w-0">
              <p className="text-[11px] font-medium text-slate-400">Time</p>
              <p className="truncate text-xs font-semibold text-slate-800">
                {formatTime(item.createdDate)}
              </p>
            </div>
          </div>
        </div>

        {/* Description */}
        <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5">
          <p className="text-[11px] font-medium text-slate-400">Description</p>
          <p className="mt-1 text-xs leading-relaxed text-slate-700">
            {item.description || "No description available."}
          </p>
        </div>
      </div>

      {/* Owner card */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-indigo-100 bg-indigo-50/40 p-4">
        <div className="flex items-center gap-3">
          <UserAvatar user={owner} name={ownerName} size="md" />
          <div>
            <p className="text-[11px] font-medium text-brand">
              {type === "service" ? "Business Owner" : "Listed By"}
            </p>
            <p className="text-sm font-semibold text-slate-900">{ownerName}</p>
          </div>
        </div>

        <span className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 ring-1 ring-slate-200/80">
          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
          {item.rating ?? 0}
        </span>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-3 border-t border-slate-100 pt-4">
        <CustomButton
          variant="destructive"
          isLoading={isPending}
          loadingText="Updating..."
          onClick={() => toggleSuspend()}
          className="h-10 flex-1 rounded-xl text-xs font-semibold"
        >
          {item.isSuspended
            ? `Unsuspend ${ENTITY_LABELS[type]}`
            : `Suspend ${ENTITY_LABELS[type]}`}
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
