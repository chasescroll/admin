import { useMutation } from "@tanstack/react-query"
import { useFormik } from "formik"
import * as Yup from "yup"
import Cookies from "js-cookie"
import toast from "react-hot-toast"
import { useNavigate } from "react-router-dom"
import type { AxiosError, AxiosResponse } from "axios"
import type { AuthResponse, LoginCredentials } from "@/types"
import { API_ENDPOINTS } from "@/services/endpoints"
import {
  AUTH_TOKEN_COOKIE,
  AUTH_USER_ID_COOKIE,
  publicHttpClient,
} from "@/services/httpClient"

const loginSchema = Yup.object({
  username: Yup.string().trim().required("Email or username is required"),
  password: Yup.string().required("Password is required"),
})

interface ErrorBody {
  message?: string
  error?: string
}

export function useAuth() {
  const navigate = useNavigate()

  const { mutate: signIn, isPending: isSigningIn } = useMutation({
    mutationFn: (credentials: LoginCredentials) =>
      publicHttpClient.post<AuthResponse>(
        API_ENDPOINTS.AUTH_ADMIN_SIGNIN,
        credentials
      ),
    onError: (error: AxiosError<ErrorBody>) => {
      const status = error.response?.status
      const serverMessage = error.response?.data?.message
      if (status === 401 || status === 403) {
        toast.error(
          serverMessage || "Access denied. Only admin accounts can sign in."
        )
        return
      }
      toast.error(serverMessage || "Invalid admin credentials. Please try again.")
    },
    onSuccess: (response: AxiosResponse<AuthResponse>) => {
      const token = response.data?.access_token
      if (!token) {
        toast.error("Sign-in succeeded without a valid admin token.")
        return
      }
      Cookies.set(AUTH_TOKEN_COOKIE, token)
      if (response.data?.user_id) {
        Cookies.set(AUTH_USER_ID_COOKIE, response.data.user_id)
      }
      toast.success("Welcome back! Admin login successful.")
      navigate("/dashboard")
    },
  })

  const formik = useFormik<LoginCredentials>({
    initialValues: {
      username: "",
      password: "",
    },
    validationSchema: loginSchema,
    onSubmit: (values) => {
      signIn({
        username: values.username.trim(),
        password: values.password,
      })
    },
  })

  return {
    formik,
    isSigningIn,
  }
}
