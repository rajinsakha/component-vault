# Component Vault

A static component registry website for browsing, previewing, and copying reusable UI components. Built with Next.js, Tailwind CSS, and shadcn/ui.

![Component Vault](https://img.shields.io/badge/Next.js-16.1.3-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-38bdf8?style=flat-square&logo=tailwind-css)

## ✨ Features

- 📦 **Copy-Paste Ready Components** - Components are meant to be copied, not imported as packages
- 🎨 **Live Interactive Previews** - See components in action with real state management
- 🌓 **Dark Mode Support** - Built-in light/dark theme with system preference detection
- 📱 **Fully Responsive** - Mobile-friendly sidebar with collapsible navigation
- 🔍 **Component Documentation** - Full source code, usage examples, and dependencies for each component
- ⚡ **Static Generation** - Fully static, no backend required
- 🎯 **Metadata-Driven** - Easy to add new components via `registry.json`

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository:

```bash
git clone https://github.com/yourusername/component-vault.git
cd component-vault
```

2. Install dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📁 Project Structure

```
component-vault/
├── app/                    # Next.js App Router
│   ├── components/         # Dynamic component pages
│   ├── layout.tsx          # Root layout with sidebar
│   └── page.tsx            # Homepage
├── components/             # Docs website components
│   ├── app-sidebar.tsx     # Navigation sidebar
│   ├── code-block.tsx      # Code display with copy button
│   ├── component-preview.tsx
│   └── ui/                 # shadcn/ui components
├── registry/               # Component source files (copy-paste ready)
│   └── ui/
│       ├── search-box.tsx
│       └── custom-dropdown.tsx
├── registry.json           # Component metadata (single source of truth)
└── lib/
    └── utils.ts            # Utility functions
```

## 📦 Adding a New Component

### Step 1: Create the Component File

Create your component in the `registry` folder:

```bash
registry/ui/my-component.tsx
```

Example:

```tsx
"use client"

import { Button } from "@/components/ui/button"

export function MyComponent() {
  return <Button>Hello World</Button>
}
```

### Step 2: Register in `registry.json`

Add an entry to `registry.json`:

```json
{
  "my-component": {
    "name": "MyComponent",
    "category": "ui",
    "path": "registry/ui/my-component.tsx",
    "description": "A brief description of the component",
    "dependencies": ["shadcn/ui"],
    "requires": ["lib/utils.ts"]
  }
}
```

### Step 3: Add Preview (Optional)

Update `components/component-preview-wrapper.tsx` to add an interactive preview:

```tsx
if (componentName === "MyComponent") {
  return <MyComponent />
}
```

That's it! The component will automatically appear in the sidebar and be accessible at `/components/ui/my-component`.

## 🛠️ Tech Stack

- **[Next.js 16](https://nextjs.org/)** - React framework with App Router
- **[TypeScript](https://www.typescriptlang.org/)** - Type safety
- **[Tailwind CSS 4](https://tailwindcss.com/)** - Utility-first CSS
- **[shadcn/ui](https://ui.shadcn.com/)** - Component library
- **[next-themes](https://github.com/pacocoursey/next-themes)** - Theme management
- **[lucide-react](https://lucide.dev/)** - Icon library
- **[Radix UI](https://www.radix-ui.com/)** - Primitives (via shadcn/ui)

## 📜 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🎨 Components

Current components in the registry:

- **SearchBox** - Search input with icon and clear button
- **CustomDropdown** - Generic dropdown with customizable options

## 🏗️ How It Works

### Two-Part Architecture

1. **Registry Source** (`/registry`) - Raw component files meant for copy-paste
2. **Docs Website** (`/app`, `/components`) - Renders previews + code from registry

### `registry.json` - The Single Source of Truth

`registry.json` serves as the metadata catalog that:

- Powers the sidebar navigation
- Provides component information for pages
- Defines routing structure
- Lists dependencies and requirements

### Static Generation

Components are read at build time using Node.js `fs`, making the site fully static and deployable to any static host.

## 🌐 Deployment

### Deploy to Vercel

The easiest way to deploy is using [Vercel](https://vercel.com):

```bash
npm install -g vercel
vercel
```

Or connect your GitHub repository to Vercel for automatic deployments.

### Deploy as Static Site

Build the static export:

```bash
npm run build
```

The `out` folder contains the static files ready for deployment to any static host (Netlify, GitHub Pages, etc.).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-component`)
3. Commit your changes (`git commit -m 'Add some amazing component'`)
4. Push to the branch (`git push origin feature/amazing-component`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Built with [shadcn/ui](https://ui.shadcn.com/) components
- Inspired by the shadcn/ui documentation site
- Uses [Next.js](https://nextjs.org/) for the framework

---

Made with ❤️ using Next.js and shadcn/ui
