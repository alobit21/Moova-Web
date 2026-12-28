import { useId, useRef, useState, type CSSProperties, type FocusEvent, type KeyboardEvent, type PointerEvent } from "react"
import { CircleChevronDown } from "lucide-react"
import { Link } from "react-router-dom"
import type { NavMenu } from "@/lib/site-links"
import { cn } from "@/lib/utils"

interface NavDropdownProps {
  menu: NavMenu
  /** Which edge of the button the pills line up with */
  align?: "left" | "right"
  /** Styles of the button itself: a tab in the bar, or the More pill */
  className?: string
}

const pillClass =
  "block rounded-full border-2 border-ink bg-white px-5 py-[11px] text-label leading-none font-semibold whitespace-nowrap text-ink shadow-ink transition-[background-color,color,box-shadow] duration-150 hover:bg-action hover:text-white hover:shadow-ink-lg focus-visible:bg-action focus-visible:text-white focus-visible:shadow-ink-lg focus-visible:outline-none"

/**
 * A header button that drops its pages as floating pills, one after another (the reference's nav
 * dropdowns). A mouse opens it by hovering; touch and the keyboard open it by pressing the button.
 */
export function NavDropdown({ menu, align = "left", className }: NavDropdownProps) {
  const [open, setOpen] = useState(false)
  const hoveredRef = useRef(false)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const listId = useId()

  const onPointerEnter = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return
    hoveredRef.current = true
    setOpen(true)
  }
  const onPointerLeave = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return
    hoveredRef.current = false
    setOpen(false)
  }
  const onBlur = (event: FocusEvent) => {
    if (!hoveredRef.current && !event.currentTarget.contains(event.relatedTarget)) setOpen(false)
  }
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key !== "Escape" || !open) return
    setOpen(false)
    buttonRef.current?.focus()
  }

  return (
    <div className="relative" onPointerEnter={onPointerEnter} onPointerLeave={onPointerLeave} onBlur={onBlur} onKeyDown={onKeyDown}>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={listId}
        // Under a mouse it is already open: a click must not close it
        onClick={() => setOpen((wasOpen) => hoveredRef.current || !wasOpen)}
        className={cn(className, "flex cursor-pointer items-center gap-2 whitespace-nowrap")}
      >
        {menu.label}
        <CircleChevronDown
          className={cn("size-[1.05em] transition-[rotate] duration-300 ease-spring", open && "rotate-180")}
          strokeWidth={1.8}
          aria-hidden
        />
      </button>

      {/* The padding bridges the gap to the button, so the mouse can cross it */}
      <ul
        id={listId}
        inert={!open}
        className={cn(
          "absolute top-full flex w-max flex-col gap-2.5 pt-4",
          align === "left" ? "-left-1.5 items-start" : "-right-1 items-end",
          !open && "pointer-events-none"
        )}
      >
        {menu.links.map((link, index) => (
          <li
            key={link.label}
            style={{ "--pill-delay": `${index * 45}ms` } as CSSProperties}
            className={cn(
              "origin-top transition-[opacity,transform] delay-(--pill-delay) duration-[200ms,350ms] ease-[ease,var(--ease-spring)]",
              !open && "-translate-y-3.5 scale-[0.92] opacity-0"
            )}
          >
            {"href" in link ? (
              <Link to={link.href} onClick={() => setOpen(false)} className={pillClass}>
                {link.label}
              </Link>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setOpen(false)
                  link.onSelect()
                }}
                className={cn(pillClass, "cursor-pointer")}
              >
                {link.label}
              </button>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}
