import { notFound } from "next/navigation"
import { readFile } from "fs/promises"
import { join } from "path"
import registry from "@/registry.json"
import { Separator } from "@/components/ui/separator"
import { CodeBlock } from "@/components/code-block"
import { ComponentPreview } from "@/components/component-preview"
import { ComponentPreviewWrapper } from "@/components/component-preview-wrapper"

interface PageProps {
  params: Promise<{ category: string; slug: string }>
}

async function getComponentData(slug: string) {
  const component = registry[slug as keyof typeof registry]
  if (!component) {
    return null
  }

  // Read the source code from the registry path
  const filePath = join(process.cwd(), component.path)
  let sourceCode = ""
  try {
    sourceCode = await readFile(filePath, "utf-8")
  } catch (error) {
    console.error(`Failed to read file: ${filePath}`, error)
  }

  return {
    ...component,
    sourceCode,
  }
}

function generateUsageExample(component: {
  name: string
  category: string
  path: string
}) {
  // Extract the component name from the path
  const importPath = `@/${component.path.replace(".tsx", "")}`
  
  // Generate component-specific examples
  if (component.name === "CustomDropdown") {
    return `import { useState } from "react";
import { CustomDropdown } from "${importPath}";
import { Filter } from "lucide-react";

export function Example() {
  const [selectedValue, setSelectedValue] = useState<string>();
  
  const options = [
    { id: 1, name: "Option 1" },
    { id: 2, name: "Option 2" },
    { id: 3, name: "Option 3" },
  ];

  return (
    <CustomDropdown
      placeholder="Select an option"
      options={options}
      handleChange={setSelectedValue}
      defaultValue={selectedValue}
      getValue={(item) => item.id}
      getLabel={(item) => item.name}
      Icon={Filter}
    />
  );
}`
  }
  
  // Default example for SearchBox and other components
  return `import { useState } from "react";
import { ${component.name} } from "${importPath}";

export function Example() {
  const [value, setValue] = useState("");

  return (
    <${component.name}
      value={value}
      onChange={setValue}
      placeholder="Search..."
    />
  );
}`
}

export default async function ComponentPage({ params }: PageProps) {
  const { category, slug } = await params
  const component = await getComponentData(slug)

  if (!component || component.category !== category) {
    notFound()
  }

  const usageExample = generateUsageExample(component)

  return (
    <div className="max-w-4xl mx-auto p-8 space-y-8">
          {/* Title */}
          <div>
            <h1 className="text-3xl font-bold">{component.name}</h1>
          </div>

          {/* Description */}
          {component.description && (
            <>
              <p className="text-muted-foreground text-lg">{component.description}</p>
              <Separator />
            </>
          )}

          {/* Live Preview */}
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">Preview</h2>
            <ComponentPreview>
              <ComponentPreviewWrapper
                componentName={component.name}
              />
            </ComponentPreview>
            <Separator />
          </div>

          {/* Usage Example */}
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">Usage</h2>
            <CodeBlock code={usageExample} language="tsx" />
            <Separator />
          </div>

          {/* Full Source Code */}
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">Source Code</h2>
            <CodeBlock code={component.sourceCode} language="tsx" />
            <Separator />
          </div>

          {/* Dependencies / Requirements */}
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">Dependencies</h2>
            <div className="space-y-2">
              {component.dependencies && component.dependencies.length > 0 && (
                <div>
                  <h3 className="text-sm font-medium mb-2">Dependencies:</h3>
                  <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                    {component.dependencies.map((dep) => (
                      <li key={dep}>{dep}</li>
                    ))}
                  </ul>
                </div>
              )}
              {component.requires && component.requires.length > 0 && (
                <div>
                  <h3 className="text-sm font-medium mb-2">Required files:</h3>
                  <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                    {component.requires.map((req) => (
                      <li key={req}>{req}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
  )
}
