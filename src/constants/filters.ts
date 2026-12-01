export interface SelectOption {
  value: string
  label: string
}

export const DATE_FILTER_OPTIONS: SelectOption[] = [
  { value: "all", label: "All Time" },
  { value: "3-month", label: "Last 3 Months" },
  { value: "6-month", label: "Last 6 Months" },
  { value: "12-month", label: "Last 12 Months" },
  { value: "18-month", label: "Last 18 Months" },
]
