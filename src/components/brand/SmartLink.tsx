import type { ComponentProps } from "react"
import { Link } from "react-router-dom"
import { isExternalHref } from "@/lib/site-links"

type SmartLinkProps = Omit<ComponentProps<"a">, "href"> & {
  /** Undefined while the destination doesn't exist yet: renders the same content without a link. */
  href: string | undefined
}

/** One link for every href: router navigation inside the site, a new tab outside it, plain text with none. */
export function SmartLink({ href, children, ...rest }: SmartLinkProps) {
  if (!href) {
    return <span {...(rest as ComponentProps<"span">)}>{children}</span>
  }

  if (isExternalHref(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>
        {children}
      </a>
    )
  }

  return (
    <Link to={href} {...rest}>
      {children}
    </Link>
  )
}
