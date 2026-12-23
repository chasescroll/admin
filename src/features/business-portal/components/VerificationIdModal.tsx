import { Check, Copy, ShieldCheck, X } from "lucide-react"
import { useState } from "react"
import toast from "react-hot-toast"
import { Button } from "@/components/ui/button"

export interface VerificationIdTarget {
  fullName: string
  verificationId: string
  location?: string
}

interface VerificationIdModalProps {
  target: VerificationIdTarget | null
  onClose: () => void
}

export function VerificationIdModal({
  target,
  onClose,
}: VerificationIdModalProps) {
  const [copied, setCopied] = useState(false)

  if (!target) return null

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(target.verificationId)
      setCopied(true)
      toast.success("Verification ID copied to clipboard")
      setTimeout(() => setCopied(false), 2000)
    } catch {
      toast.error("Unable to copy ID")
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-brand">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">
                Verification ID Card
              </h3>
              <p className="text-xs text-slate-500">
                Share this code with the participant
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-600"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 rounded-2xl border border-indigo-100 bg-gradient-to-br from-indigo-50/70 to-white p-5 text-center">
          <p className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
            Unique Verification ID
          </p>
          <p className="mt-2 font-mono text-2xl font-bold tracking-wider text-brand">
            {target.verificationId}
          </p>
          <p className="mt-2 text-xs font-medium text-slate-700">
            {target.fullName}
          </p>
          {target.location && (
            <p className="text-[11px] text-slate-400">{target.location}</p>
          )}
        </div>

        <div className="mt-5 flex items-center gap-2.5">
          <Button
            variant="outline"
            onClick={onClose}
            className="h-10 flex-1 rounded-full text-xs font-semibold"
          >
            Close
          </Button>
          <Button
            onClick={handleCopy}
            className="h-10 flex-1 gap-1.5 rounded-full text-xs font-semibold"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4" />
                Copied
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                Copy ID
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  )
}
