import axios, { AxiosError, type InternalAxiosRequestConfig } from "axios"
import Cookies from "js-cookie"

const BASE_URL = import.meta.env.VITE_APP_BASE_URL as string

export const AUTH_TOKEN_COOKIE = "chase_token"
export const AUTH_USER_ID_COOKIE = "chase_user_id"

export const httpClient = axios.create({
  baseURL: BASE_URL,
})

export const publicHttpClient = axios.create({
  baseURL: BASE_URL,
})

publicHttpClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => Promise.reject(error)
)

httpClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = Cookies.get(AUTH_TOKEN_COOKIE)
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error: AxiosError) => Promise.reject(error)
)

export default httpClient
