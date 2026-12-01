import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import type { SelectOption } from "@/constants/filters"
import { cn } from "@/lib/utils"

interface CustomSelectProps {
  placeholder: string
  options: SelectOption[]
  label?: string
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  className?: string
}

export default function CustomSelect({
  placeholder,
  options,
  label,
  value,
  defaultValue,
  onValueChange,
  className,
}: CustomSelectProps) {
  return (
    <Select
      value={value}
      defaultValue={defaultValue}
      onValueChange={onValueChange}
    >
      <SelectTrigger
        className={cn(
          "h-9 w-full rounded-lg border-slate-200 bg-white text-xs font-medium text-slate-700 shadow-none focus:ring-2 focus:ring-brand/15",
          className
        )}
      >
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent className="rounded-xl border-slate-200 bg-white shadow-md">
        <SelectGroup>
          {label && (
            <SelectLabel className="text-xs text-slate-400">{label}</SelectLabel>
          )}
          {options.map((option) => (
            <SelectItem
              key={option.value}
              value={option.value}
              className="cursor-pointer rounded-lg text-xs"
            >
              {option.label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}
