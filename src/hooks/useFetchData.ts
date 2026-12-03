import { useQuery } from "@tanstack/react-query"
import {
  fetchPublicData,
  fetchSecureData,
  type QueryParams,
} from "@/services/api"

export function useFetchData<T>(
  endpoint: string,
  queryName: string,
  params?: QueryParams,
  options?: { enabled?: boolean }
) {
  return useQuery<T>({
    queryKey: [queryName, endpoint, params],
    queryFn: () => fetchSecureData<T>(endpoint, params),
    enabled: options?.enabled ?? true,
  })
}

export function usePublicFetchData<T>(endpoint: string, queryName: string) {
  return useQuery<T>({
    queryKey: [queryName, endpoint],
    queryFn: () => fetchPublicData<T>(endpoint),
  })
}
