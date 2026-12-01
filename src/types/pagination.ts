export interface SortInfo {
  sorted: boolean
  unsorted: boolean
  empty: boolean
}

export interface PageableInfo {
  sort: SortInfo
  offset: number
  pageNumber: number
  pageSize: number
  paged: boolean
  unpaged: boolean
}

export interface IPagination<T = unknown> {
  content: T[]
  pageable: PageableInfo
  totalPages: number
  totalElements: number
  last: boolean
  number: number
  sort: SortInfo
  size: number
  first: boolean
  numberOfElements: number
  empty: boolean
}
