"use client"

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { LucideIcon } from "lucide-react"

export interface ICustomDropdown<T> {
  placeholder: string
  options: T[]
  handleChange?: (value: string) => void
  defaultValue?: string
  getValue: (item: T) => string | number
  getLabel: (item: T) => string
  Icon?: LucideIcon
  className?: string
}

/**
 * A generic, reusable dropdown component with customizable options
 */
export function CustomDropdown<T>({
  placeholder,
  options,
  handleChange,
  defaultValue,
  getValue,
  getLabel,
  Icon,
  className,
}: ICustomDropdown<T>) {
  return (
    <Select
      defaultValue={defaultValue}
      onValueChange={(value) => handleChange && handleChange(value)}
    >
      <SelectTrigger
        className={`h-9! text-foreground text-sm border rounded-full px-2 focus:outline bg-background hover:bg-accent cursor-pointer data-placeholder:text-xs w-fit ${className}`}
      >
        {Icon && <Icon className="size-4" />}
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>

      <SelectContent className="z-[1000] max-h-[200px]" align="start">
        {options.map((option, index) => (
          <SelectItem key={index} value={getValue(option).toString()}>
            {getLabel(option)}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
