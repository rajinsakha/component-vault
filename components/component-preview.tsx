"use client"

import { ReactNode } from "react"
import { cn } from "@/lib/utils"

interface ComponentPreviewProps {
  children: ReactNode
  className?: string
}

export function ComponentPreview({
  children,
  className,
}: ComponentPreviewProps) {
  return (
    <div
      className={cn(
        "rounded-lg border bg-card p-8 flex items-center justify-center min-h-[200px]",
        className
      )}
    >
      {children}
    </div>
  )
}
