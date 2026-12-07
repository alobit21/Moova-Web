import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react"
import { useLocation } from "react-router-dom"

export type Theme = "dark" | "light"

const STORAGE_KEY = "moova-theme"

/** Pages that have a dark design. Every other page (Treelink, review, rate, terms, 404) stays light. */
export const isThemablePath = (pathname: string) => /^\/(track(ing)?(\/.*)?)?$/.test(pathname)

function readStored(): Theme {
  try {
    return localStorage.getItem(STORAGE_KEY) === "light" ? "light" : "dark"
  } catch {
    return "dark"
  }
}

const ThemeContext = createContext<{ theme: Theme; toggle: () => void; themable: boolean }>({
  theme: "dark",
  toggle: () => {},
  themable: true,
})

export function ThemeProvider({ children }: { children: ReactNode }) {
  const { pathname } = useLocation()
  const [theme, setTheme] = useState<Theme>(readStored)
  const themable = isThemablePath(pathname)
  const effective: Theme = themable ? theme : "light"

  useEffect(() => {
    document.documentElement.classList.toggle("dark", effective === "dark")
  }, [effective])

  const value = useMemo(
    () => ({
      theme,
      themable,
      toggle: () =>
        setTheme((current) => {
          const next: Theme = current === "dark" ? "light" : "dark"
          try {
            localStorage.setItem(STORAGE_KEY, next)
          } catch {
            // private mode: the choice just lasts until the page is closed
          }
          return next
        }),
    }),
    [theme, themable]
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export const useTheme = () => useContext(ThemeContext)
