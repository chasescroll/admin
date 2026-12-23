import { useState } from "react"
import { Check, X } from "lucide-react"
import { useNavigate } from "react-router-dom"
import type { IBusinessProfile } from "@/types"
import { formatDate, formatTime } from "@/utils/format"
import { Button } from "@/components/ui/button"
import { VerificationIdModal } from "./VerificationIdModal"

interface ParticipantSuccessCardProps {
  profile: IBusinessProfile
  onRegisterAnother: () => void
}

export function ParticipantSuccessCard({
  profile,
  onRegisterAnother,
}: ParticipantSuccessCardProps) {
  const navigate = useNavigate()
  const [showToast, setShowToast] = useState(true)
  const [showIdModal, setShowIdModal] = useState(false)

  const fullName = `${profile.firstName} ${profile.lastName}`.trim()
  const verificationCode = profile.code || profile.id
  const creatorName = profile.creator
    ? `${profile.creator.firstName ?? ""} ${profile.creator.lastName ?? ""}`.trim() ||
      profile.creator.username
    : "Admin"
  const isPaid = profile.paymentStatus === "PAID"

  return (
    <div className="relative flex min-h-[calc(100vh-140px)] flex-col items-center justify-center py-6">
      {showToast && (
        <div className="mb-4 flex w-full max-w-[340px] items-start justify-between gap-3 rounded-2xl border border-slate-200/90 bg-white px-4 py-3 shadow-lg sm:absolute sm:top-0 sm:right-0 sm:mb-0">
          <div className="flex items-start gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
              <Check className="h-4 w-4 stroke-[2.5]" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-900">
                Business profile registered
              </p>
              <p className="mt-0.5 text-[11px] text-slate-500">
                Verification ID{" "}
                <span className="font-mono font-semibold text-slate-700">
                  {verificationCode}
                </span>{" "}
                generated.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setShowToast(false)}
            aria-label="Dismiss notification"
            className="cursor-pointer rounded-md p-0.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      <div className="w-full max-w-[540px] rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs sm:p-8">
        <div className="flex flex-col items-center text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-600 text-white shadow-xs">
              <Check className="h-6 w-6 stroke-[2.5]" />
            </div>
          </div>

          <h2 className="mt-5 text-xl font-bold tracking-tight text-slate-900">
            Participant registered successfully
          </h2>
          <p className="mt-1.5 max-w-sm text-xs leading-relaxed text-slate-500">
            {fullName} has been added to your business profiles list and a
            verification ID has been generated.
          </p>
        </div>

        <div className="mt-6 space-y-3 rounded-2xl bg-[#F7F8FC] p-5 text-xs">
          <SummaryRow label="Full name" value={fullName} />
          <SummaryRow label="Email address" value={profile.email} />
          <SummaryRow label="Phone number" value={profile.phone} />
          <SummaryRow
            label="Location"
            value={
              profile.centre
                ? `${profile.centre}, ${profile.stateOfResidency}`
                : profile.stateOfResidency
            }
          />
          <SummaryRow label="Program" value={profile.program || "—"} />
          <SummaryRow label="Skill" value={profile.skill || "—"} />
          <SummaryRow label="Registered by" value={creatorName} />
          <SummaryRow
            label="Date"
            value={`${formatDate(profile.createdDate)}, ${formatTime(profile.createdDate)}`}
          />
          <div className="flex items-center justify-between gap-4">
            <span className="text-slate-400">Verification ID</span>
            <span className="font-mono font-bold text-brand">
              {verificationCode}
            </span>
          </div>
          <div className="flex items-center justify-between gap-4">
            <span className="text-slate-400">Status</span>
            {isPaid ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-200/60">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Verified
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-700 ring-1 ring-amber-200/60">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                Pending verification
              </span>
            )}
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Button
            variant="outline"
            onClick={onRegisterAnother}
            className="h-11 flex-1 rounded-full border-slate-200 text-xs font-semibold text-slate-800 hover:bg-slate-50"
          >
            Register another
          </Button>
          <Button
            onClick={() =>
              profile.id
                ? navigate(`/business/participants/${profile.id}`)
                : setShowIdModal(true)
            }
            className="h-11 flex-1 rounded-full text-xs font-semibold shadow-xs shadow-brand/25"
          >
            View profile
          </Button>
        </div>
      </div>

      <VerificationIdModal
        target={
          showIdModal
            ? {
                fullName,
                verificationId: verificationCode,
                location: profile.stateOfResidency,
              }
            : null
        }
        onClose={() => setShowIdModal(false)}
      />
    </div>
  )
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span className="text-slate-400">{label}</span>
      <span className="text-right font-semibold text-slate-900">{value}</span>
    </div>
  )
}
