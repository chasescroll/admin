import { useState } from "react"
import { Check, ChevronLeft, Clock, Copy, X } from "lucide-react"
import { useNavigate, useParams } from "react-router-dom"
import { useFormik } from "formik"
import * as Yup from "yup"
import toast from "react-hot-toast"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useBusinessPortal } from "../context/BusinessPortalContext"
import {
  GENDER_OPTIONS,
  maskIdNumber,
  NIGERIAN_STATES_LGAS,
} from "../data/mockParticipants"

const editParticipantSchema = Yup.object({
  firstName: Yup.string().trim().required("First name is required"),
  lastName: Yup.string().trim().required("Last name is required"),
  email: Yup.string()
    .trim()
    .email("Enter a valid email")
    .required("Email is required"),
  phone: Yup.string().trim().required("Phone number is required"),
  dob: Yup.string(),
  gender: Yup.string(),
  state: Yup.string().required("State is required"),
  lga: Yup.string().required("LGA is required"),
  address: Yup.string(),
})

export default function ParticipantDetailsPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const {
    participants,
    removeParticipant,
    updateParticipant,
    resendParticipantId,
  } = useBusinessPortal()

  const participant = participants.find((p) => p.id === id)

  const [copied, setCopied] = useState(false)
  const [editOpen, setEditOpen] = useState(false)

  const editFormik = useFormik({
    enableReinitialize: true,
    initialValues: {
      firstName: participant?.firstName ?? "",
      lastName: participant?.lastName ?? "",
      email: participant?.email ?? "",
      phone: participant?.phone ?? "",
      dob: participant?.dob ?? "",
      gender: participant?.gender ?? "",
      state: participant?.state ?? "",
      lga: participant?.lga ?? "",
      address: participant?.address ?? "",
    },
    validationSchema: editParticipantSchema,
    onSubmit: (values) => {
      if (!participant) return
      updateParticipant(participant.id, {
        firstName: values.firstName.trim(),
        lastName: values.lastName.trim(),
        email: values.email.trim(),
        phone: values.phone.trim(),
        dob: values.dob.trim() || undefined,
        gender: values.gender || undefined,
        state: values.state,
        lga: values.lga,
        address: values.address.trim() || undefined,
      })
      toast.success("Participant details updated")
      setEditOpen(false)
    },
  })

  if (!participant) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-200/80 bg-white py-20 text-center">
        <p className="text-base font-bold text-slate-900">
          Participant not found
        </p>
        <p className="mt-1 text-xs text-slate-500">
          This participant may have been removed.
        </p>
        <Button
          onClick={() => navigate("/business/participants")}
          className="mt-5 h-9 rounded-full px-5 text-xs font-semibold"
        >
          Back to participants
        </Button>
      </div>
    )
  }

  const fullName = `${participant.firstName} ${participant.lastName}`
  const initials =
    `${participant.firstName.charAt(0)}${participant.lastName.charAt(0)}`.toUpperCase()

  const activities = participant.activities ?? [
    {
      id: "default-1",
      title: "Verification ID sent via SMS and email",
      timestamp: participant.onboardedTimestamp,
      actor: participant.registeredBy,
    },
    {
      id: "default-2",
      title: "Participant registered",
      timestamp: participant.onboardedTimestamp,
      actor: participant.registeredBy,
    },
  ]

  const handleCopyId = async () => {
    try {
      await navigator.clipboard.writeText(participant.verificationId)
      setCopied(true)
      toast.success("Verification ID copied")
      setTimeout(() => setCopied(false), 2000)
    } catch {
      toast.error("Unable to copy ID")
    }
  }

  const handleResendId = () => {
    resendParticipantId(participant.id)
    toast.success(`Verification ID resent to ${participant.phone}`)
  }

  const handleRemove = () => {
    removeParticipant(participant.id)
    toast.success(`${fullName} removed from participants`)
    navigate("/business/participants")
  }

  const statesList = Object.keys(NIGERIAN_STATES_LGAS)
  const lgaList = editFormik.values.state
    ? (NIGERIAN_STATES_LGAS[editFormik.values.state] ?? [])
    : []

  return (
    <div className="flex flex-col gap-5">
      {/* Back link */}
      <div>
        <button
          type="button"
          onClick={() => navigate("/business/participants")}
          className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-brand hover:underline"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
          Back to participants
        </button>
      </div>

      {/* Hero Header Card */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs sm:flex-row sm:items-center sm:px-6">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-lg font-bold text-brand">
            {initials}
          </div>
          <div>
            <h2 className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
              {fullName}
            </h2>
            <div className="mt-1 flex flex-wrap items-center gap-2.5">
              {participant.status === "verified" ? (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Verified
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                  Pending verification
                </span>
              )}
              <span className="text-xs text-slate-400">
                Onboarded {participant.onboardedAt} by{" "}
                {participant.registeredBy}
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Button
            variant="outline"
            onClick={handleRemove}
            className="h-9 rounded-full border-slate-200 bg-white px-4 text-xs font-semibold text-rose-600 hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700"
          >
            Remove
          </Button>
          <Button
            variant="outline"
            onClick={() => setEditOpen(true)}
            className="h-9 rounded-full border-slate-200 bg-white px-4 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            Edit details
          </Button>
          <Button
            onClick={handleResendId}
            className="h-9 rounded-full px-5 text-xs font-semibold shadow-xs shadow-brand/25"
          >
            Resend ID
          </Button>
        </div>
      </div>

      {/* Main 2-Column Content */}
      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12">
        {/* Left Column */}
        <div className="flex flex-col gap-5 lg:col-span-8">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-2xs">
            <h3 className="text-[15px] font-bold text-slate-900">
              Personal details
            </h3>
            <div className="mt-5 grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2">
              <DetailItem label="First name" value={participant.firstName} />
              <DetailItem label="Last name" value={participant.lastName} />
              <DetailItem label="Email address" value={participant.email} />
              <DetailItem label="Phone number" value={participant.phone} />
              <DetailItem
                label="Date of birth"
                value={participant.dob || "—"}
              />
              <DetailItem label="Gender" value={participant.gender || "—"} />
              <DetailItem label="State" value={participant.state} />
              <DetailItem label="LGA" value={participant.lga} />
              <DetailItem
                label="Residential address"
                value={participant.address || "—"}
              />
              <DetailItem
                label="Participant since"
                value={participant.onboardedAt}
              />
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-2xs">
            <h3 className="text-[15px] font-bold text-slate-900">
              Identification
            </h3>
            <div className="mt-5 grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2">
              <DetailItem label="ID type" value={participant.idType} />
              <DetailItem
                label="ID number"
                value={maskIdNumber(participant.idNumber)}
              />
              <DetailItem
                label="Registered by"
                value={participant.registeredBy}
              />
              <DetailItem
                label="Registration channel"
                value={participant.registrationChannel || "Admin portal"}
              />
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="flex flex-col gap-5 lg:col-span-4">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-[15px] font-bold text-slate-900">
                Verification
              </h3>
              {participant.status === "verified" ? (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Verified
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                  Pending verification
                </span>
              )}
            </div>

            <div className="mt-4 flex items-center justify-between rounded-xl bg-indigo-50/75 px-4 py-3.5">
              <div>
                <p className="text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
                  Verification ID
                </p>
                <p className="mt-0.5 font-mono text-base font-bold tracking-wide text-brand">
                  {participant.verificationId}
                </p>
              </div>
              <button
                type="button"
                onClick={handleCopyId}
                aria-label="Copy verification ID"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg bg-white text-brand shadow-2xs transition-colors hover:bg-indigo-100"
              >
                {copied ? (
                  <Check className="h-4 w-4 text-emerald-600" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </div>

            <ol className="mt-5 space-y-4">
              <TimelineStep
                done
                title="Registered"
                subtitle={participant.onboardedTimestamp}
              />
              <TimelineStep
                done
                title="Verification ID issued"
                subtitle={participant.onboardedTimestamp}
              />
              <TimelineStep
                done
                title="ID sent via SMS and email"
                subtitle={participant.onboardedTimestamp}
              />
              <TimelineStep
                done={participant.status === "verified"}
                title="Participant completes verification"
                subtitle={
                  participant.status === "verified"
                    ? "Verified on Chasescroll"
                    : "Waiting for participant · 22 days"
                }
              />
            </ol>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs">
            <h3 className="text-[15px] font-bold text-slate-900">Activity</h3>
            <ul className="mt-4 space-y-4">
              {activities.map((item) => (
                <li key={item.id} className="flex items-start gap-3">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-brand" />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-slate-800">
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-400">
                      {item.timestamp} · {item.actor}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Edit Details Modal (Formik + UI Input/Select) */}
      {editOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-xs"
          onClick={() => setEditOpen(false)}
        >
          <form
            onSubmit={editFormik.handleSubmit}
            onClick={(e) => e.stopPropagation()}
            noValidate
            className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between pb-4">
              <h3 className="text-base font-bold text-slate-900">
                Edit participant details
              </h3>
              <button
                type="button"
                onClick={() => setEditOpen(false)}
                className="cursor-pointer rounded-lg p-1 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <ModalField
                label="First name"
                error={
                  editFormik.touched.firstName
                    ? editFormik.errors.firstName
                    : undefined
                }
              >
                <Input
                  name="firstName"
                  value={editFormik.values.firstName}
                  onChange={editFormik.handleChange}
                  onBlur={editFormik.handleBlur}
                  className="h-9 rounded-xl border-slate-200 text-xs shadow-none"
                />
              </ModalField>

              <ModalField
                label="Last name"
                error={
                  editFormik.touched.lastName
                    ? editFormik.errors.lastName
                    : undefined
                }
              >
                <Input
                  name="lastName"
                  value={editFormik.values.lastName}
                  onChange={editFormik.handleChange}
                  onBlur={editFormik.handleBlur}
                  className="h-9 rounded-xl border-slate-200 text-xs shadow-none"
                />
              </ModalField>

              <ModalField
                label="Email address"
                error={
                  editFormik.touched.email ? editFormik.errors.email : undefined
                }
              >
                <Input
                  name="email"
                  type="email"
                  value={editFormik.values.email}
                  onChange={editFormik.handleChange}
                  onBlur={editFormik.handleBlur}
                  className="h-9 rounded-xl border-slate-200 text-xs shadow-none"
                />
              </ModalField>

              <ModalField
                label="Phone number"
                error={
                  editFormik.touched.phone ? editFormik.errors.phone : undefined
                }
              >
                <Input
                  name="phone"
                  value={editFormik.values.phone}
                  onChange={editFormik.handleChange}
                  onBlur={editFormik.handleBlur}
                  className="h-9 rounded-xl border-slate-200 text-xs shadow-none"
                />
              </ModalField>

              <ModalField label="Date of birth">
                <Input
                  name="dob"
                  value={editFormik.values.dob}
                  onChange={editFormik.handleChange}
                  onBlur={editFormik.handleBlur}
                  className="h-9 rounded-xl border-slate-200 text-xs shadow-none"
                />
              </ModalField>

              <ModalField label="Gender">
                <Select
                  value={editFormik.values.gender}
                  onValueChange={(val) =>
                    editFormik.setFieldValue("gender", val)
                  }
                >
                  <SelectTrigger className="h-9 w-full rounded-xl border-slate-200 bg-white text-xs shadow-none">
                    <SelectValue placeholder="Select gender" />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl border-slate-200 bg-white">
                    {GENDER_OPTIONS.map((g) => (
                      <SelectItem key={g} value={g} className="text-xs">
                        {g}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </ModalField>

              <ModalField label="State">
                <Select
                  value={editFormik.values.state}
                  onValueChange={(val) => {
                    editFormik.setFieldValue("state", val)
                    editFormik.setFieldValue("lga", "")
                  }}
                >
                  <SelectTrigger className="h-9 w-full rounded-xl border-slate-200 bg-white text-xs shadow-none">
                    <SelectValue placeholder="Select state" />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl border-slate-200 bg-white">
                    {statesList.map((st) => (
                      <SelectItem key={st} value={st} className="text-xs">
                        {st}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </ModalField>

              <ModalField
                label="LGA"
                error={
                  editFormik.touched.lga ? editFormik.errors.lga : undefined
                }
              >
                <Select
                  value={editFormik.values.lga}
                  onValueChange={(val) => editFormik.setFieldValue("lga", val)}
                >
                  <SelectTrigger className="h-9 w-full rounded-xl border-slate-200 bg-white text-xs shadow-none">
                    <SelectValue placeholder="Select LGA" />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl border-slate-200 bg-white">
                    {lgaList.map((lga) => (
                      <SelectItem key={lga} value={lga} className="text-xs">
                        {lga}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </ModalField>

              <div className="sm:col-span-2">
                <ModalField label="Residential address">
                  <Input
                    name="address"
                    value={editFormik.values.address}
                    onChange={editFormik.handleChange}
                    onBlur={editFormik.handleBlur}
                    className="h-9 rounded-xl border-slate-200 text-xs shadow-none"
                  />
                </ModalField>
              </div>
            </div>

            <div className="mt-5 flex justify-end gap-2.5 border-t border-slate-100 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => setEditOpen(false)}
                className="h-9 rounded-full px-4 text-xs font-semibold"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="h-9 rounded-full px-5 text-xs font-semibold"
              >
                Save changes
              </Button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}

function DetailItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-[11px] font-medium text-slate-400">{label}</p>
      <p className="mt-1 text-xs font-semibold text-slate-900">{value}</p>
    </div>
  )
}

function TimelineStep({
  done,
  title,
  subtitle,
}: {
  done: boolean
  title: string
  subtitle: string
}) {
  return (
    <li className="flex items-start gap-3">
      {done ? (
        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white">
          <Check className="h-3 w-3 stroke-[3]" />
        </span>
      ) : (
        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-50 text-amber-600 ring-1 ring-amber-200">
          <Clock className="h-3 w-3" />
        </span>
      )}
      <div>
        <p
          className={
            done
              ? "text-xs font-semibold text-slate-900"
              : "text-xs font-semibold text-amber-700"
          }
        >
          {title}
        </p>
        <p className="mt-0.5 text-[11px] text-slate-400">{subtitle}</p>
      </div>
    </li>
  )
}

function ModalField({
  label,
  error,
  children,
}: {
  label: string
  error?: string
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-xs font-semibold text-slate-700">{label}</label>
      {children}
      {error && (
        <p className="text-[11px] font-medium text-rose-600">{error}</p>
      )}
    </div>
  )
}
