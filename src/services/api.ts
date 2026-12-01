import { httpClient, publicHttpClient } from "./httpClient"

export interface ApiResponse<T> {
  data: T
  success?: boolean
}

export type QueryParams = Record<string, string | number | boolean | undefined | null>

export async function fetchPublicData<T>(endpoint: string): Promise<T> {
  const response = await publicHttpClient.get<ApiResponse<T>>(endpoint)
  return response.data?.data
}

export async function fetchSecureData<T>(
  endpoint: string,
  params?: QueryParams
): Promise<T> {
  const response = await httpClient.get<T>(endpoint, { params })
  return response.data
}
