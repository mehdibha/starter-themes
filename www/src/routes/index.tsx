import { createFileRoute } from '@tanstack/react-router'
import { useTheme } from 'starter-themes'

import { ThemeSwitcher, useHydrated } from '@/components/theme-switcher'

export const Route = createFileRoute('/')({
  component: HomePage,
})

const installCommand = 'pnpm add starter-themes'

const usageSnippet = `// src/routes/__root.tsx
import { ThemeProvider } from 'starter-themes'

function RootComponent() {
  return (
    <html suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <ThemeProvider>
          <Outlet />
        </ThemeProvider>
        <Scripts />
      </body>
    </html>
  )
}`

const toggleSnippet = `import { useTheme } from 'starter-themes'

function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  return (
    <button
      onClick={() =>
        setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')
      }
    >
      Toggle theme
    </button>
  )
}`

const features = [
  {
    title: 'No flash',
    description:
      'A blocking script applies the theme class before the body paints. No flash of the wrong theme, even with SSR.',
  },
  {
    title: 'System theme',
    description:
      'Follows prefers-color-scheme and reacts to OS changes live, without a reload.',
  },
  {
    title: 'Cross-tab sync',
    description:
      'Switch the theme in one tab and every open tab follows instantly.',
  },
  {
    title: 'Built for TanStack Start',
    description:
      'Uses createIsomorphicFn, createClientOnlyFn and ScriptOnce. No typeof window checks, no Next.js-flavored dependency.',
  },
  {
    title: 'Familiar API',
    description:
      'ThemeProvider + useTheme with forcedTheme, storageKey, disableTransitionOnChange and CSP nonce support.',
  },
  {
    title: 'Tiny',
    description:
      'A single provider, zero dependencies beyond your existing TanStack Start setup.',
  },
]

function HomePage() {
  return (
    <div className="mx-auto flex min-h-screen w-full max-w-3xl flex-col px-6">
      <header className="flex items-center justify-between py-6">
        <span className="font-mono text-sm font-semibold">starter-themes</span>
        <div className="flex items-center gap-4">
          <a
            href="https://github.com/mehdibha/starter-themes"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            GitHub
          </a>
          <a
            href="https://www.npmjs.com/package/starter-themes"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            npm
          </a>
        </div>
      </header>

      <main className="flex-1">
        <section className="flex flex-col items-center gap-6 py-20 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-balance sm:text-5xl">
            Theme management for TanStack Start
          </h1>
          <p className="max-w-xl text-lg text-balance text-muted-foreground">
            Light, dark and system themes with no flash of the wrong theme, live
            system-preference tracking and cross-tab sync.
          </p>
          <ThemeSwitcher />
          <ThemeReadout />
          <code className="rounded-lg border border-border bg-muted px-4 py-2 font-mono text-sm">
            {installCommand}
          </code>
        </section>

        <section className="grid gap-4 py-12 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-xl border border-border p-5"
            >
              <h2 className="font-semibold">{feature.title}</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </section>

        <section className="flex flex-col gap-8 py-12">
          <div>
            <h2 className="text-xl font-semibold">Wrap your root route once</h2>
            <CodeBlock code={usageSnippet} />
          </div>
          <div>
            <h2 className="text-xl font-semibold">Toggle from anywhere</h2>
            <CodeBlock code={toggleSnippet} />
          </div>
        </section>
      </main>

      <footer className="flex items-center justify-between border-t border-border py-6 text-sm text-muted-foreground">
        <span>MIT License</span>
        <a
          href="https://x.com/mehdibha"
          className="transition-colors hover:text-foreground"
        >
          Built by mehdibha
        </a>
      </footer>
    </div>
  )
}

function ThemeReadout() {
  const { theme, resolvedTheme, systemTheme } = useTheme()
  const hydrated = useHydrated()

  return (
    <p className="font-mono text-xs text-muted-foreground">
      {hydrated
        ? `theme: ${theme} · resolvedTheme: ${resolvedTheme} · systemTheme: ${systemTheme}`
        : 'theme: … · resolvedTheme: … · systemTheme: …'}
    </p>
  )
}

function CodeBlock({ code }: { code: string }) {
  return (
    <pre className="mt-4 overflow-x-auto rounded-xl border border-border bg-muted p-5 font-mono text-sm leading-relaxed">
      <code>{code}</code>
    </pre>
  )
}
