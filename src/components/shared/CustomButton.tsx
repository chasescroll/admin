import React from "react"
import { Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"

interface CustomButtonProps extends React.ComponentProps<typeof Button> {
  isLoading?: boolean
  loadingText?: string
}

export default function CustomButton({
  children,
  isLoading = false,
  loadingText = "Loading...",
  disabled,
  ...props
}: CustomButtonProps) {
  return (
    <Button disabled={isLoading || disabled} {...props}>
      {isLoading ? (
        <span className="inline-flex items-center justify-center gap-2">
          <Loader2 className="h-4 w-4 animate-spin" />
          {loadingText}
        </span>
      ) : (
        children
      )}
    </Button>
  )
}
