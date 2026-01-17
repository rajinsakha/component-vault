"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import registry from "@/registry.json"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"

export function AppSidebar() {
  const pathname = usePathname()

  // Group components by category
  const componentsByCategory = Object.entries(registry).reduce(
    (acc, [slug, component]) => {
      const category = component.category || "other"
      if (!acc[category]) {
        acc[category] = []
      }
      acc[category].push({ slug, ...component })
      return acc
    },
    {} as Record<string, Array<{ slug: string; name: string; category: string }>>
  )

  const categories = Object.keys(componentsByCategory).sort()

  return (
    <Sidebar>
      <SidebarHeader className="p-4">
        <h2 className="text-lg font-semibold">Component Vault</h2>
      </SidebarHeader>
      <SidebarContent>
        {categories.map((category) => (
          <SidebarGroup key={category}>
            <SidebarGroupLabel>{category.toUpperCase()}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {componentsByCategory[category].map((component) => {
                  const href = `/components/${component.category}/${component.slug}`
                  const isActive = pathname === href
                  return (
                    <SidebarMenuItem key={component.slug}>
                      <SidebarMenuButton asChild isActive={isActive}>
                        <Link href={href}>
                          <span>{component.name}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  )
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
    </Sidebar>
  )
}
