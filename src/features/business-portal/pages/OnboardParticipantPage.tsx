import { useMemo, useState } from "react"
import { AlertCircle, Check, Info, MapPin, Search } from "lucide-react"
import { useNavigate } from "react-router-dom"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useFormik } from "formik"
import * as Yup from "yup"
import Cookies from "js-cookie"
import toast from "react-hot-toast"
import type { AxiosError } from "axios"
import type { CreateBusinessProfilePayload, IBusinessProfile } from "@/types"
import { API_ENDPOINTS } from "@/services/endpoints"
import { AUTH_USER_ID_COOKIE, httpClient } from "@/services/httpClient"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { CustomButton } from "@/components/shared"
import { cn } from "@/lib/utils"
import {
  LAGOS_CENTRES,
  PROGRAM_OPTIONS,
  SKILL_OPTIONS,
} from "../data/lagosCentres"
import { ParticipantSuccessCard } from "../components/ParticipantSuccessCard"

interface OnboardFormValues {
  firstName: string
  lastName: string
  email: string
  phone: string
  stateOfResidency: string
  centre: string
  program: string
  customProgram: string
  skill: string
  customSkill: string
  yearOfGraduation: string
  consent: boolean
}

const INITIAL_VALUES: OnboardFormValues = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  stateOfResidency: "Lagos",
  centre: "",
  program: "",
  customProgram: "",
  skill: "",
  customSkill: "",
  yearOfGraduation: "",
  consent: true,
}

const FIELD_LABELS: Record<string, string> = {
  firstName: "first name",
  lastName: "last name",
  email: "email address",
  phone: "phone number",
  stateOfResidency: "state of residency",
  centre: "centre",
  program: "program",
  customProgram: "custom program",
  skill: "skill",
  customSkill: "custom skill",
  yearOfGraduation: "year of graduation",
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

const currentYear = new Date().getFullYear()
const GRADUATION_YEARS = Array.from(
  { length: currentYear - 2000 + 1 },
  (_, i) => String(currentYear - i)
)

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
  stateOfResidency: Yup.string().required("State of residency is required"),
  centre: Yup.string().trim().required("Centre is required"),
  program: Yup.string().required("Program is required"),
  customProgram: Yup.string().when("program", {
    is: "Other",
    then: (schema) => schema.trim().required("Please specify the program"),
    otherwise: (schema) => schema.notRequired(),
  }),
  skill: Yup.string().required("Skill is required"),
  customSkill: Yup.string().when("skill", {
    is: "Other",
    then: (schema) => schema.trim().required("Please specify the skill"),
    otherwise: (schema) => schema.notRequired(),
  }),
  yearOfGraduation: Yup.string().required("Year of graduation is required"),
  consent: Yup.boolean().oneOf([true], "Participant consent is required"),
})

export default function OnboardParticipantPage() {
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const [createdProfile, setCreatedProfile] =
    useState<IBusinessProfile | null>(null)
  const [centreSearch, setCentreSearch] = useState("")
  const [centreDropdownOpen, setCentreDropdownOpen] = useState(false)

  const { mutate: createProfile, isPending } = useMutation({
    mutationFn: async (payload: CreateBusinessProfilePayload) => {
      const response = await httpClient.post<IBusinessProfile>(
        API_ENDPOINTS.BUSINESS_PROFILE_CREATE,
        payload
      )
      return response.data
    },
    onSuccess: (data) => {
      toast.success("Business profile registered successfully")
      queryClient.invalidateQueries({ queryKey: ["business-profiles"] })
      setCreatedProfile(data)
    },
    onError: (error: AxiosError<{ message?: string }>) => {
      toast.error(
        error.response?.data?.message ||
        "Failed to create business profile. Please try again."
      )
    },
  })

  const formik = useFormik<OnboardFormValues>({
    initialValues: INITIAL_VALUES,
    validationSchema: onboardSchema,
    onSubmit: (values) => {
      const creatorId = Cookies.get(AUTH_USER_ID_COOKIE)
      const resolvedProgram =
        values.program === "Other"
          ? values.customProgram.trim()
          : values.program
      const resolvedSkill =
        values.skill === "Other" ? values.customSkill.trim() : values.skill

      const payload: CreateBusinessProfilePayload = {
        firstName: values.firstName.trim(),
        lastName: values.lastName.trim(),
        email: values.email.trim(),
        phone: values.phone.trim(),
        stateOfResidency: values.stateOfResidency,
        centre: values.centre.trim(),
        program: resolvedProgram,
        skill: resolvedSkill,
        yearOfGraduation: values.yearOfGraduation,
        ...(creatorId ? { creatorId } : {}),
      }
      createProfile(payload)
    },
  })

  const filteredCentres = useMemo(() => {
    const q = centreSearch.trim().toLowerCase()
    if (!q) return LAGOS_CENTRES
    return LAGOS_CENTRES.filter(
      (item) =>
        item.centre.toLowerCase().includes(q) ||
        item.lga.toLowerCase().includes(q) ||
        item.location.toLowerCase().includes(q) ||
        item.address.toLowerCase().includes(q) ||
        item.instructor.toLowerCase().includes(q) ||
        (item.phone ?? item.phoneRaw).toLowerCase().includes(q)
    )
  }, [centreSearch])

  if (createdProfile) {
    return (
      <ParticipantSuccessCard
        profile={createdProfile}
        onRegisterAnother={() => {
          formik.resetForm()
          setCentreSearch("")
          setCreatedProfile(null)
        }}
      />
    )
  }

  const showError = (field: keyof OnboardFormValues) =>
    Boolean(
      (formik.touched[field] || formik.submitCount > 0) && formik.errors[field]
    )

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
          </div>

          {/* Section 2: Location */}
          <div className="mt-7">
            <SectionHeading number={2} title="Location" />
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="State of residency" required>
                <Input
                  name="stateOfResidency"
                  value={formik.values.stateOfResidency}
                  readOnly
                  className={cn(
                    inputClass(false),
                    "cursor-not-allowed bg-slate-50 font-medium text-slate-700"
                  )}
                />
              </Field>

              <Field
                label="Centre"
                required
                error={showError("centre") ? formik.errors.centre : undefined}
              >
                <div className="relative">
                  <Search className="pointer-events-none absolute top-1/2 left-3.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                  <Input
                    value={centreSearch || formik.values.centre}
                    onFocus={() => setCentreDropdownOpen(true)}
                    onChange={(e) => {
                      const val = e.target.value
                      setCentreSearch(val)
                      formik.setFieldValue("centre", val)
                      setCentreDropdownOpen(true)
                    }}
                    onBlur={() => {
                      setTimeout(() => setCentreDropdownOpen(false), 180)
                    }}
                    placeholder="Search by center name, LGA, instructor or phone..."
                    className={cn(inputClass(showError("centre")), "pl-9")}
                  />

                  {centreDropdownOpen && (
                    <div className="absolute z-30 mt-1.5 max-h-60 w-full overflow-y-auto rounded-xl border border-slate-200 bg-white p-1.5 shadow-xl">
                      {filteredCentres.length === 0 ? (
                        <p className="px-3 py-2 text-xs text-slate-500">
                          No matching centres found.
                        </p>
                      ) : (
                        filteredCentres.map((item, idx) => {
                          const phone = item.phone || item.phoneRaw
                          const displayValue = [
                            item.centre || item.address,
                            item.instructor,
                            phone,
                          ]
                            .filter(Boolean)
                            .join(" · ")
                          const isSelected =
                            formik.values.centre === displayValue ||
                            formik.values.centre === item.centre
                          return (
                            <button
                              key={`${item.lga}-${item.centre}-${idx}`}
                              type="button"
                              onMouseDown={(e) => {
                                e.preventDefault()
                                formik.setFieldValue("centre", displayValue)
                                setCentreSearch(displayValue)
                                setCentreDropdownOpen(false)
                              }}
                              className={cn(
                                "flex w-full cursor-pointer items-start justify-between gap-2 rounded-lg px-3 py-2 text-left transition-colors hover:bg-indigo-50/70",
                                isSelected && "bg-indigo-50"
                              )}
                            >
                              <div className="min-w-0 space-y-0.5">
                                <p className="text-xs font-semibold text-slate-900">
                                  {item.centre || item.address}
                                </p>
                                <p className="flex items-center gap-1 text-[11px] text-slate-600">
                                  <MapPin className="h-3 w-3 shrink-0 text-slate-400" />
                                  <span>
                                    {item.lga}
                                    {item.location ? ` · ${item.location}` : ""}
                                  </span>
                                </p>
                                {item.address && item.centre && (
                                  <p className="text-[11px] text-slate-500">
                                    {item.address}
                                  </p>
                                )}
                                {(item.instructor || phone) && (
                                  <p className="text-[11px] font-medium text-indigo-700">
                                    {item.instructor}
                                    {item.instructor && phone ? " · " : ""}
                                    {phone}
                                  </p>
                                )}
                              </div>
                              {isSelected && (
                                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand" />
                              )}
                            </button>
                          )
                        })
                      )}
                    </div>
                  )}
                </div>
              </Field>
            </div>
          </div>

          {/* Section 3: Program & Training */}
          <div className="mt-7">
            <SectionHeading number={3} title="Program & Training" />
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field
                label="Program"
                required
                error={showError("program") ? formik.errors.program : undefined}
              >
                <Select
                  value={formik.values.program}
                  onValueChange={(val) => {
                    formik.setFieldValue("program", val)
                    if (val !== "Other") {
                      formik.setFieldValue("customProgram", "")
                    }
                  }}
                >
                  <SelectTrigger
                    className={selectTriggerClass(showError("program"))}
                  >
                    <SelectValue placeholder="Select program" />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl border-slate-200 bg-white">
                    {PROGRAM_OPTIONS.map((prog) => (
                      <SelectItem key={prog} value={prog} className="text-xs">
                        {prog}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>

              {formik.values.program === "Other" && (
                <Field
                  label="Specify program"
                  required
                  error={
                    showError("customProgram")
                      ? formik.errors.customProgram
                      : undefined
                  }
                >
                  <Input
                    name="customProgram"
                    value={formik.values.customProgram}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    placeholder="Enter program name"
                    className={inputClass(showError("customProgram"))}
                  />
                </Field>
              )}

              <Field
                label="Skill"
                required
                error={showError("skill") ? formik.errors.skill : undefined}
              >
                <Select
                  value={formik.values.skill}
                  onValueChange={(val) => {
                    formik.setFieldValue("skill", val)
                    if (val !== "Other") {
                      formik.setFieldValue("customSkill", "")
                    }
                  }}
                >
                  <SelectTrigger
                    className={selectTriggerClass(showError("skill"))}
                  >
                    <SelectValue placeholder="Select skill" />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl border-slate-200 bg-white">
                    {SKILL_OPTIONS.map((sk) => (
                      <SelectItem key={sk} value={sk} className="text-xs">
                        {sk}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>

              {formik.values.skill === "Other" && (
                <Field
                  label="Specify skill"
                  required
                  error={
                    showError("customSkill")
                      ? formik.errors.customSkill
                      : undefined
                  }
                >
                  <Input
                    name="customSkill"
                    value={formik.values.customSkill}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    placeholder="Enter skill name"
                    className={inputClass(showError("customSkill"))}
                  />
                </Field>
              )}

              <Field
                label="Year of graduation"
                required
                error={
                  showError("yearOfGraduation")
                    ? formik.errors.yearOfGraduation
                    : undefined
                }
              >
                <Select
                  value={formik.values.yearOfGraduation}
                  onValueChange={(val) =>
                    formik.setFieldValue("yearOfGraduation", val)
                  }
                >
                  <SelectTrigger
                    className={selectTriggerClass(
                      showError("yearOfGraduation")
                    )}
                  >
                    <SelectValue placeholder="Select graduation year" />
                  </SelectTrigger>
                  <SelectContent className="max-h-60 rounded-xl border-slate-200 bg-white">
                    {GRADUATION_YEARS.map((yr) => (
                      <SelectItem key={yr} value={yr} className="text-xs">
                        {yr}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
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
              <CustomButton
                type="submit"
                isLoading={isPending}
                loadingText="Registering..."
                className="h-10 rounded-full px-6 text-xs font-semibold shadow-xs shadow-brand/25"
              >
                Register participant
              </CustomButton>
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
