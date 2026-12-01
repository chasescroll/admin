import { useState } from "react"
import type { IUser } from "@/types"
import { resolveMediaUrl } from "@/services/endpoints"
import { cn } from "@/lib/utils"

interface UserAvatarProps {
  user?: Partial<IUser> | null
  name?: string
  size?: "sm" | "md" | "lg" | "xl"
  className?: string
}

const SIZE_MAP = {
  sm: "h-7 w-7 text-[11px]",
  md: "h-9 w-9 text-xs",
  lg: "h-12 w-12 text-sm",
  xl: "h-24 w-24 text-2xl",
}

export function UserAvatar({
  user,
  name,
  size = "md",
  className,
}: UserAvatarProps) {
  const [imgError, setImgError] = useState(false)

  const rawImg = user?.data?.imgMain?.value
  const imgSrc = rawImg ? resolveMediaUrl(rawImg) : ""

  const initials = (() => {
    if (user?.firstName || user?.lastName) {
      return `${user.firstName?.charAt(0) ?? ""}${user.lastName?.charAt(0) ?? ""}`.toUpperCase()
    }
    if (name) {
      const parts = name.trim().split(/\s+/)
      return `${parts[0]?.charAt(0) ?? ""}${parts[1]?.charAt(0) ?? ""}`.toUpperCase()
    }
    return "U"
  })()

  return (
    <div
      className={cn(
        "relative flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-indigo-50 font-semibold text-brand ring-1 ring-indigo-100",
        SIZE_MAP[size],
        className
      )}
    >
      {imgSrc && !imgError ? (
        <img
          src={imgSrc}
          alt={name ?? user?.username ?? "User avatar"}
          onError={() => setImgError(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <span>{initials}</span>
      )}
    </div>
  )
}
