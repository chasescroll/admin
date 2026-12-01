import { useState } from "react"
import { Lock, Mail } from "lucide-react"
import { CustomButton, FormInput } from "@/components/shared"
import { useAuth } from "../hooks/useAuth"

export default function LoginPage() {
  const { formik, isSigningIn } = useAuth()
  const [rememberMe, setRememberMe] = useState(false)

  return (
    <div className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-slate-950 p-4">
      {/* Background image with refined gradient overlay */}
      <img
        src="/images/auth.jpg"
        alt=""
        className="pointer-events-none fixed inset-0 h-full w-full object-cover opacity-40"
      />
      <div className="pointer-events-none fixed inset-0 bg-gradient-to-br from-slate-950/85 via-indigo-950/75 to-slate-950/90" />

      {/* Login card */}
      <div className="relative z-10 w-full max-w-[430px] rounded-2xl border border-white/15 bg-white p-8 shadow-2xl sm:p-10">
        <div className="mb-8 flex flex-col items-center text-center">
          <div className="mb-4 flex h-14 w-14 items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 shadow-sm">
            <img
              src="/images/logo.jpg"
              alt="Chasescroll logo"
              className="h-full w-full object-cover"
            />
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Chasescroll Admin
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Sign in to access the administration console
          </p>
        </div>

        <form onSubmit={formik.handleSubmit} className="space-y-5" noValidate>
          <FormInput
            name="username"
            label="Email Address or Username"
            placeholder="admin@chasescroll.com"
            autoComplete="username"
            leftIcon={<Mail className="h-4 w-4" />}
            value={formik.values.username}
            onChange={(val) => formik.setFieldValue("username", val)}
            onBlur={formik.handleBlur}
            error={formik.errors.username}
            touched={formik.touched.username}
          />

          <FormInput
            name="password"
            label="Password"
            type="password"
            placeholder="Enter your password"
            autoComplete="current-password"
            leftIcon={<Lock className="h-4 w-4" />}
            value={formik.values.password}
            onChange={(val) => formik.setFieldValue("password", val)}
            onBlur={formik.handleBlur}
            error={formik.errors.password}
            touched={formik.touched.password}
          />

          <div className="flex items-center justify-between">
            <label className="flex cursor-pointer items-center gap-2 text-xs font-medium text-slate-600">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 accent-brand"
              />
              Remember me
            </label>
          </div>

          <CustomButton
            type="submit"
            isLoading={isSigningIn}
            loadingText="Signing in..."
            className="h-11 w-full rounded-xl text-sm font-semibold shadow-sm shadow-brand/20"
          >
            Sign In
          </CustomButton>
        </form>
      </div>
    </div>
  )
}
