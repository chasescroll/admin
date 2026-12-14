import { useState } from "react"
import { AlertCircle, Info } from "lucide-react"
import { useNavigate } from "react-router-dom"
import { useFormik } from "formik"
import * as Yup from "yup"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { cn } from "@/lib/utils"
import {
  GENDER_OPTIONS,
  ID_TYPES,
  NIGERIAN_STATES_LGAS,
  type Participant,
} from "../data/mockParticipants"
import { useBusinessPortal } from "../context/BusinessPortalContext"
import { ParticipantSuccessCard } from "../components/ParticipantSuccessCard"

interface OnboardFormValues {
  firstName: string
  lastName: string
  email: string
  phone: string
  dob: string
  gender: string
  state: string
  lga: string
  address: string
  idType: string
  idNumber: string
  consent: boolean
}

const INITIAL_VALUES: OnboardFormValues = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  dob: "",
  gender: "",
  state: "",
  lga: "",
  address: "",
  idType: "",
  idNumber: "",
  consent: true,
}

const FIELD_LABELS: Record<string, string> = {
  firstName: "first name",
  lastName: "last name",
  email: "email address",
  phone: "phone number",
  state: "state",
  lga: "LGA",
  idType: "ID type",
  idNumber: "ID number",
  consent: "consent agreement",
}

function formatReadableFieldList(keys: string[]): string {
  const labels = keys.map((k) => FIELD_LABELS[k] ?? k)
  if (labels.length === 0) return ""
  if (labels.length === 1) {
    return `${labels[0].charAt(0).toUpperCase()}${labels[0].slice(1)} needs your attention.`
  }
  const head = labels.slice(0, -1).join(", ")
  const last = labels[labels.length - 1]
  const sentence = `${head} and ${last} need your attention.`
  return sentence.charAt(0).toUpperCase() + sentence.slice(1)
}

function formatNigerianPhone(raw: string): string {
  const digits = raw.replace(/\D/g, "")
  if (digits.startsWith("234") && digits.length === 13) {
    const rest = digits.slice(3)
    return `+234 ${rest.slice(0, 3)} ${rest.slice(3, 6)} ${rest.slice(6)}`
  }
  if (digits.startsWith("0") && digits.length === 11) {
    const rest = digits.slice(1)
    return `+234 ${rest.slice(0, 3)} ${rest.slice(3, 6)} ${rest.slice(6)}`
  }
  return raw.trim()
}

const onboardSchema = Yup.object({
  firstName: Yup.string().trim().required("First name is required"),
  lastName: Yup.string().trim().required("Last name is required"),
  email: Yup.string()
    .trim()
    .email("Enter a valid email, e.g. name@example.com")
    .required("Enter a valid email, e.g. name@example.com"),
  phone: Yup.string()
    .trim()
    .test("ng-phone", "Phone number must be 11 digits", (val) => {
      if (!val) return false
      const digits = val.replace(/\D/g, "")
      return (
        digits.length === 11 ||
        (digits.startsWith("234") && digits.length === 13)
      )
    })
    .required("Phone number must be 11 digits"),
  dob: Yup.string(),
  gender: Yup.string(),
  state: Yup.string().required("State is required"),
  lga: Yup.string().required("LGA is required"),
  address: Yup.string(),
  idType: Yup.string().required("ID type is required"),
  idNumber: Yup.string().trim().required("ID number is required"),
  consent: Yup.boolean().oneOf([true], "Participant consent is required"),
})

export default function OnboardParticipantPage() {
  const navigate = useNavigate()
  const { addParticipant } = useBusinessPortal()
  const [createdParticipant, setCreatedParticipant] =
    useState<Participant | null>(null)

  const formik = useFormik<OnboardFormValues>({
    initialValues: INITIAL_VALUES,
    validationSchema: onboardSchema,
    onSubmit: (values) => {
      const participant = addParticipant({
        firstName: values.firstName.trim(),
        lastName: values.lastName.trim(),
        email: values.email.trim(),
        phone: formatNigerianPhone(values.phone),
        dob: values.dob.trim() || undefined,
        gender: values.gender || undefined,
        state: values.state,
        lga: values.lga,
        address: values.address.trim() || undefined,
        idType: values.idType,
        idNumber: values.idNumber.trim(),
      })
      setCreatedParticipant(participant)
    },
  })

  const statesList = Object.keys(NIGERIAN_STATES_LGAS)
  const lgaOptions = formik.values.state
    ? (NIGERIAN_STATES_LGAS[formik.values.state] ?? [])
    : []

  if (createdParticipant) {
    return (
      <ParticipantSuccessCard
        participant={createdParticipant}
        onRegisterAnother={() => {
          formik.resetForm()
          setCreatedParticipant(null)
        }}
      />
    )
  }

  const showError = (field: keyof OnboardFormValues) =>
    Boolean((formik.touched[field] || formik.submitCount > 0) && formik.errors[field])

  const visibleErrorKeys =
    formik.submitCount > 0 ? Object.keys(formik.errors) : []

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
          Register a new participant
        </h2>
        <p className="mt-0.5 text-xs text-slate-500">
          Fill in the participant&apos;s details. A unique verification ID is
          generated as soon as you submit.
        </p>
      </div>

      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12">
        {/* Form Card */}
        <form
          onSubmit={formik.handleSubmit}
          noValidate
          className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-2xs lg:col-span-8"
        >
          {/* Validation summary banner */}
          {visibleErrorKeys.length > 0 && (
            <div className="mb-6 flex items-start gap-3 rounded-xl border border-rose-200 bg-rose-50/80 px-4 py-3.5 text-xs">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
              <div>
                <p className="font-bold text-rose-900">
                  Fix {visibleErrorKeys.length}{" "}
                  {visibleErrorKeys.length === 1 ? "field" : "fields"} to
                  continue
                </p>
                <p className="mt-0.5 text-rose-700">
                  {formatReadableFieldList(visibleErrorKeys)}
                </p>
              </div>
            </div>
          )}

          {/* Section 1: Personal details */}
          <SectionHeading number={1} title="Personal details" />
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field
              label="First name"
              required
              error={showError("firstName") ? formik.errors.firstName : undefined}
            >
              <Input
                name="firstName"
                value={formik.values.firstName}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                placeholder="Enter first name"
                className={inputClass(showError("firstName"))}
              />
            </Field>

            <Field
              label="Last name"
              required
              error={showError("lastName") ? formik.errors.lastName : undefined}
            >
              <Input
                name="lastName"
                value={formik.values.lastName}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                placeholder="Enter last name"
                className={inputClass(showError("lastName"))}
              />
            </Field>

            <Field
              label="Email address"
              required
              error={showError("email") ? formik.errors.email : undefined}
            >
              <Input
                name="email"
                type="email"
                value={formik.values.email}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                placeholder="name@example.com"
                className={inputClass(showError("email"))}
              />
            </Field>

            <Field
              label="Phone number"
              required
              error={showError("phone") ? formik.errors.phone : undefined}
            >
              <Input
                name="phone"
                type="tel"
                value={formik.values.phone}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                placeholder="+234 803 412 7765"
                className={inputClass(showError("phone"))}
              />
            </Field>

            <Field label="Date of birth">
              <Input
                name="dob"
                value={formik.values.dob}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                placeholder="DD / MM / YYYY"
                className={inputClass(false)}
              />
            </Field>

            <Field label="Gender">
              <Select
                value={formik.values.gender}
                onValueChange={(val) => formik.setFieldValue("gender", val)}
              >
                <SelectTrigger className={selectTriggerClass(false)}>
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
            </Field>
          </div>

          {/* Section 2: Location */}
          <div className="mt-7">
            <SectionHeading number={2} title="Location" />
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field
                label="State"
                required
                error={showError("state") ? formik.errors.state : undefined}
              >
                <Select
                  value={formik.values.state}
                  onValueChange={(val) => {
                    formik.setFieldValue("state", val)
                    formik.setFieldValue("lga", "")
                  }}
                >
                  <SelectTrigger
                    className={selectTriggerClass(showError("state"))}
                  >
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
              </Field>

              <Field
                label="LGA"
                required
                error={showError("lga") ? formik.errors.lga : undefined}
              >
                <Select
                  value={formik.values.lga}
                  onValueChange={(val) => formik.setFieldValue("lga", val)}
                  disabled={!formik.values.state}
                >
                  <SelectTrigger
                    className={selectTriggerClass(showError("lga"))}
                  >
                    <SelectValue placeholder="Select LGA" />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl border-slate-200 bg-white">
                    {lgaOptions.map((lga) => (
                      <SelectItem key={lga} value={lga} className="text-xs">
                        {lga}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>

              <div className="sm:col-span-2">
                <Field label="Residential address">
                  <Input
                    name="address"
                    value={formik.values.address}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    placeholder="14 Adeola Odeku Street, Victoria Island"
                    className={inputClass(false)}
                  />
                </Field>
              </div>
            </div>
          </div>

          {/* Section 3: Identification */}
          <div className="mt-7">
            <SectionHeading number={3} title="Identification" />
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field
                label="ID type"
                required
                error={showError("idType") ? formik.errors.idType : undefined}
              >
                <Select
                  value={formik.values.idType}
                  onValueChange={(val) => formik.setFieldValue("idType", val)}
                >
                  <SelectTrigger
                    className={selectTriggerClass(showError("idType"))}
                  >
                    <SelectValue placeholder="Select ID type" />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl border-slate-200 bg-white">
                    {ID_TYPES.map((type) => (
                      <SelectItem key={type} value={type} className="text-xs">
                        {type}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>

              <Field
                label="ID number"
                required
                error={
                  showError("idNumber") ? formik.errors.idNumber : undefined
                }
              >
                <Input
                  name="idNumber"
                  value={formik.values.idNumber}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  placeholder="Enter 11-digit NIN"
                  className={inputClass(showError("idNumber"))}
                />
              </Field>
            </div>
          </div>

          {/* Consent checkbox */}
          <div className="mt-6">
            <label className="flex cursor-pointer items-center gap-2.5 text-xs text-slate-600">
              <input
                type="checkbox"
                name="consent"
                checked={formik.values.consent}
                onChange={formik.handleChange}
                className="h-4 w-4 rounded border-slate-300 accent-brand"
              />
              <span>
                The participant agrees to Chasescroll storing these details to
                verify their identity.
              </span>
            </label>
            {showError("consent") && (
              <p className="mt-1 text-[11px] font-medium text-rose-600">
                {formik.errors.consent}
              </p>
            )}
          </div>

          {/* Footer actions */}
          <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
            <span className="text-[11px] text-slate-400">
              * Required fields
            </span>
            <div className="flex items-center gap-2.5">
              <Button
                type="button"
                variant="outline"
                onClick={() => navigate("/business/participants")}
                className="h-10 rounded-full border-slate-200 px-5 text-xs font-semibold text-slate-700"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="h-10 rounded-full px-6 text-xs font-semibold shadow-xs shadow-brand/25"
              >
                Register participant
              </Button>
            </div>
          </div>
        </form>

        {/* Right Helper Card: What happens next */}
        <aside className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs lg:col-span-4">
          <h3 className="text-sm font-bold text-slate-900">
            What happens next
          </h3>

          <ol className="mt-5 space-y-5">
            <StepItem
              step={1}
              title="Submit details"
              description="Confirm the details with the participant before you submit."
            />
            <StepItem
              step={2}
              title="ID is generated"
              description="A unique verification ID like CHS-7K2Q-9M4T is created instantly."
            />
            <StepItem
              step={3}
              title="Participant verifies"
              description="They use the ID to finish verification on Chasescroll. Their status changes to Verified."
            />
          </ol>

          <div className="mt-6 flex items-start gap-2.5 rounded-xl bg-slate-50 p-3.5 text-[11px] leading-relaxed text-slate-500">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
            <span>Phone numbers must be Nigerian (+234) and 11 digits.</span>
          </div>
        </aside>
      </div>
    </div>
  )
}

function inputClass(hasError: boolean) {
  return cn(
    "h-10 rounded-xl border bg-white px-3.5 text-xs text-slate-800 shadow-none placeholder:text-slate-400 focus-visible:ring-2",
    hasError
      ? "border-rose-400 focus-visible:border-rose-500 focus-visible:ring-rose-500/15"
      : "border-slate-200 focus-visible:border-brand focus-visible:ring-brand/15"
  )
}

function selectTriggerClass(hasError: boolean) {
  return cn(
    "h-10 w-full rounded-xl border bg-white px-3.5 text-xs text-slate-800 shadow-none focus:ring-2",
    hasError
      ? "border-rose-400 focus:ring-rose-500/15"
      : "border-slate-200 focus:border-brand focus:ring-brand/15"
  )
}

function SectionHeading({ number, title }: { number: number; title: string }) {
  return (
    <div className="flex items-center gap-2.5">
      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-indigo-50 text-[11px] font-bold text-brand">
        {number}
      </span>
      <h3 className="text-xs font-bold text-slate-900">{title}</h3>
    </div>
  )
}

function Field({
  label,
  required,
  error,
  children,
}: {
  label: string
  required?: boolean
  error?: string
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-semibold text-slate-700">
        {label}
        {required && <span className="ml-0.5 text-rose-500">*</span>}
      </label>
      {children}
      {error && (
        <p className="text-[11px] font-medium text-rose-600">{error}</p>
      )}
    </div>
  )
}

function StepItem({
  step,
  title,
  description,
}: {
  step: number
  title: string
  description: string
}) {
  return (
    <li className="flex items-start gap-3">
      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand text-[11px] font-bold text-white">
        {step}
      </span>
      <div>
        <p className="text-xs font-bold text-slate-900">{title}</p>
        <p className="mt-0.5 text-[11px] leading-relaxed text-slate-500">
          {description}
        </p>
      </div>
    </li>
  )
}
