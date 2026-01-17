import { redirect } from "next/navigation"
import registry from "@/registry.json"

export default function Home() {
  // Find the first component in the registry
  const firstComponent = Object.entries(registry)[0]
  
  if (firstComponent) {
    const [slug, component] = firstComponent
    redirect(`/components/${component.category}/${slug}`)
  }

  // Fallback if no components exist
  return (
    <div className="flex-1 flex items-center justify-center p-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold mb-4">Component Vault</h1>
        <p className="text-muted-foreground">
          No components available. Add components to the registry to get started.
        </p>
      </div>
    </div>
  )
}
