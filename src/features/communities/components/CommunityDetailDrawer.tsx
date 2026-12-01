import { Globe, Lock, Users } from "lucide-react"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import toast from "react-hot-toast"
import type { IGroup, MutationStatusResponse } from "@/types"
import { API_ENDPOINTS, resolveMediaUrl } from "@/services/endpoints"
import { httpClient } from "@/services/httpClient"
import { formatDate, formatNumber } from "@/utils/format"
import { Button } from "@/components/ui/button"
import { SheetClose } from "@/components/ui/sheet"
import { CustomButton, StatusBadge, UserAvatar } from "@/components/shared"

interface CommunityDetailDrawerProps {
  community: IGroup
}

export function CommunityDetailDrawer({ community }: CommunityDetailDrawerProps) {
  const queryClient = useQueryClient()

  const { mutate: suspendGroup, isPending } = useMutation({
    mutationFn: async () => {
      const response = await httpClient.put<MutationStatusResponse>(
        API_ENDPOINTS.GROUPS_ADMIN_SUSPEND(community.id)
      )
      return response.data
    },
    onSuccess: (res) => {
      toast.success(res?.message || "Community suspension status updated")
      queryClient.invalidateQueries({ queryKey: ["groups"] })
      queryClient.invalidateQueries({ queryKey: ["groups-admin-analytics"] })
    },
    onError: () => {
      toast.error("Failed to update community status. Please try again.")
    },
  })

  const groupName = community.data?.name || "Unnamed Community"
  const isPublic = community.data?.isPublic ?? true
  const coverImage = community.data?.imgSrc || community.data?.picUrls?.[0]
  const creatorName =
    `${community.creator?.firstName ?? ""} ${community.creator?.lastName ?? ""}`.trim() ||
    community.creator?.username ||
    "Unknown Creator"

  return (
    <div className="flex flex-col gap-6 pb-4">
      {/* Header card */}
      <div className="flex items-start gap-4 rounded-xl border border-slate-200/80 bg-slate-50/70 p-4">
        <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 text-xl font-bold text-white shadow-xs">
          {coverImage ? (
            <img
              src={resolveMediaUrl(coverImage)}
              alt={groupName}
              className="h-full w-full object-cover"
            />
          ) : (
            groupName.slice(0, 2).toUpperCase()
          )}
        </div>
        <div className="min-w-0 flex-1 space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-base font-bold text-slate-900">{groupName}</h3>
            <StatusBadge
              label={isPublic ? "Public" : "Private"}
              variant={isPublic ? "info" : "warning"}
              showDot={false}
            />
            {community.isSuspended && (
              <StatusBadge label="Suspended" variant="danger" />
            )}
          </div>
          <p className="text-xs leading-relaxed text-slate-600">
            {community.data?.description || "No description provided."}
          </p>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 gap-3">
        <div className="flex items-center gap-3 rounded-xl border border-slate-100 bg-white p-3.5 shadow-2xs">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-50 text-brand">
            <Users className="h-4 w-4" />
          </div>
          <div>
            <p className="text-[11px] text-slate-400">Members</p>
            <p className="text-sm font-bold text-slate-900">
              {formatNumber(community.data?.memberCount ?? 0)}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-xl border border-slate-100 bg-white p-3.5 shadow-2xs">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-50 text-amber-600">
            {isPublic ? (
              <Globe className="h-4 w-4" />
            ) : (
              <Lock className="h-4 w-4" />
            )}
          </div>
          <div>
            <p className="text-[11px] text-slate-400">Visibility</p>
            <p className="text-sm font-bold text-slate-900">
              {isPublic ? "Public" : "Private"}
            </p>
          </div>
        </div>
      </div>

      {/* Creator */}
      <div className="space-y-2.5">
        <h4 className="text-xs font-semibold tracking-wider text-brand uppercase">
          Creator Information
        </h4>
        <div className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/70 p-3.5">
          <div className="flex items-center gap-3">
            <UserAvatar user={community.creator} name={creatorName} size="md" />
            <div>
              <p className="text-sm font-semibold text-slate-900">
                {creatorName}
              </p>
              <p className="text-xs text-slate-500">
                Created on {formatDate(community.createdOn)}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-3 border-t border-slate-100 pt-4">
        <CustomButton
          variant="destructive"
          isLoading={isPending}
          loadingText="Updating..."
          onClick={() => suspendGroup()}
          className="h-10 flex-1 rounded-xl text-xs font-semibold"
        >
          {community.isSuspended ? "Unsuspend Community" : "Suspend Community"}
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
