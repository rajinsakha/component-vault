"use client"

import { useState } from "react"
import { SearchBox } from "@/registry/ui/search-box"
import { CustomDropdown } from "@/registry/ui/custom-dropdown"
import { Filter } from "lucide-react"

interface ComponentPreviewWrapperProps {
  componentName: string
}

export function ComponentPreviewWrapper({
  componentName,
}: ComponentPreviewWrapperProps) {
  // For now, we'll hardcode the previews
  // In a production system, you'd use dynamic imports
  const [value, setValue] = useState("")

  if (componentName === "SearchBox") {
    return <SearchBox value={value} onChange={setValue} placeholder="Search..." />
  }

  if (componentName === "CustomDropdown") {
    const options = [
      { id: 1, name: "Option 1" },
      { id: 2, name: "Option 2" },
      { id: 3, name: "Option 3" },
      { id: 4, name: "Option 4" },
      { id: 5, name: "Option 5" },
    ]

    return (
      <CustomDropdown
        placeholder="Select an option"
        options={options}
        handleChange={(value) => {
          console.log("Selected:", value)
        }}
        getValue={(item) => item.id}
        getLabel={(item) => item.name}
        Icon={Filter}
      />
    )
  }

  return (
    <div className="text-muted-foreground">
      Preview for {componentName} not implemented
    </div>
  )
}
