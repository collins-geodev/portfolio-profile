import { useCallback, useEffect, useState } from 'react'

export type Theme = 'dark' | 'light'

const read = (): Theme =>
  document.documentElement.classList.contains('dark') ? 'dark' : 'light'

/**
 * The site theme, kept as the `dark` class on <html> (set before first paint
 * by the script in index.html) and saved to localStorage. Every component
 * using this hook re-renders when any of them toggles it.
 */
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(read)

  useEffect(() => {
    const observer = new MutationObserver(() => setTheme(read()))
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
    return () => observer.disconnect()
  }, [])

  const toggle = useCallback(() => {
    const next: Theme = read() === 'dark' ? 'light' : 'dark'
    document.documentElement.classList.toggle('dark', next === 'dark')
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', next === 'dark' ? '#000000' : '#f7f7f8')
    try {
      localStorage.setItem('theme', next)
    } catch {
      /* storage unavailable -- the toggle still works for this visit */
    }
  }, [])

  return { theme, toggle }
}
