import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react"
import { useLocation } from "react-router-dom"

export type Theme = "dark" | "light"

const STORAGE_KEY = "moova-theme"

/** Pages that have a dark design. Every other page (Treelink, review, rate, 404) stays light. */
export const isThemablePath = (pathname: string) =>
  /^\/(track(ing)?(\/.*)?|(terms-and-conditions|privacy-policy|delete-account)\/?)?$/.test(pathname)

/** What a visitor sees until they pick one: the home page opens light, the other pages dark. */
export const defaultTheme = (pathname: string): Theme => (pathname === "/" ? "light" : "dark")

/** The visitor's own pick, or null while they have not chosen. */
function readChoice(): Theme | null {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored === "dark" || stored === "light" ? stored : null
  } catch {
    return null
  }
}

const ThemeContext = createContext<{ theme: Theme; toggle: () => void; themable: boolean }>({
  theme: "dark",
  toggle: () => {},
  themable: true,
})

export function ThemeProvider({ children }: { children: ReactNode }) {
  const { pathname } = useLocation()
  const [choice, setChoice] = useState<Theme | null>(readChoice)
  const themable = isThemablePath(pathname)
  const effective: Theme = themable ? (choice ?? defaultTheme(pathname)) : "light"

  useEffect(() => {
    document.documentElement.classList.toggle("dark", effective === "dark")
  }, [effective])

  const value = useMemo(
    () => ({
      theme: effective,
      themable,
      toggle: () => {
        const next: Theme = effective === "dark" ? "light" : "dark"
        setChoice(next)
        try {
          localStorage.setItem(STORAGE_KEY, next)
        } catch {
          // private mode: the choice just lasts until the page is closed
        }
      },
    }),
    [effective, themable]
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export const useTheme = () => useContext(ThemeContext)
