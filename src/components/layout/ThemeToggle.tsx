import { Moon, Sun } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useTheme } from "@/lib/theme"
import { cn } from "@/lib/utils"

/** Sun/moon button for the header. Hidden on pages that only have a light design. */
export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggle, themable } = useTheme()
  if (!themable) return null
  const label = theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggle}
      aria-label={label}
      title={label}
      className={cn("h-9 w-9 shrink-0 rounded-full sm:h-10 sm:w-10", className)}
    >
      {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
    </Button>
  )
}
