import { useSyncExternalStore } from 'react'
import { MonitorIcon, MoonIcon, SunIcon } from 'lucide-react'
import { useTheme, type ThemeMode } from 'starter-themes'

const options: { value: ThemeMode; label: string; icon: typeof SunIcon }[] = [
  { value: 'light', label: 'Light', icon: SunIcon },
  { value: 'system', label: 'System', icon: MonitorIcon },
  { value: 'dark', label: 'Dark', icon: MoonIcon },
]

const noopSubscribe = () => () => {}

// The server renders with defaultTheme, so theme-dependent markup must wait
// for hydration to avoid a mismatch.
export function useHydrated() {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  )
}

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme()
  const hydrated = useHydrated()

  return (
    <div className="inline-flex items-center gap-1 rounded-full border border-border p-1">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-label={option.label}
          onClick={() => setTheme(option.value)}
          className={`flex size-8 cursor-pointer items-center justify-center rounded-full transition-colors ${
            hydrated && theme === option.value
              ? 'bg-muted text-foreground'
              : 'text-muted-foreground hover:text-foreground'
          }`}
        >
          <option.icon className="size-4" />
        </button>
      ))}
    </div>
  )
}
