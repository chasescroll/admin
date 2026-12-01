import React from "react"
import { Eye } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

interface DetailDrawerProps {
  children: React.ReactNode
  title?: string
  description?: string
  triggerLabel?: string
  trigger?: React.ReactNode
}

export function DetailDrawer({
  children,
  title,
  description,
  triggerLabel = "View",
  trigger,
}: DetailDrawerProps) {
  return (
    <Sheet>
      <SheetTrigger asChild>
        {trigger ?? (
          <Button
            variant="outline"
            size="sm"
            className="h-8 gap-1.5 rounded-lg border-slate-200 px-3 text-xs font-semibold text-brand hover:border-brand/40 hover:bg-indigo-50 hover:text-brand"
          >
            <Eye className="h-3.5 w-3.5" />
            {triggerLabel}
          </Button>
        )}
      </SheetTrigger>
      <SheetContent className="flex w-full flex-col gap-0 overflow-hidden bg-white p-0 sm:max-w-[520px]">
        {(title || description) && (
          <SheetHeader className="border-b border-slate-100 px-6 py-4">
            {title && (
              <SheetTitle className="text-lg font-semibold text-slate-900">
                {title}
              </SheetTitle>
            )}
            {description && (
              <SheetDescription className="text-xs text-slate-500">
                {description}
              </SheetDescription>
            )}
          </SheetHeader>
        )}
        <div className="flex-1 overflow-y-auto px-6 py-5">{children}</div>
      </SheetContent>
    </Sheet>
  )
}
