import type { ComponentProps } from "react"
import { Link } from "react-router-dom"
import { isExternalHref } from "@/lib/site-links"

type SmartLinkProps = Omit<ComponentProps<"a">, "href"> & {
  /** Undefined while the destination doesn't exist yet: renders the same content without a link. */
  href: string | undefined
}

/**
 * One link for every href: router navigation inside the site, a new tab outside it, the dialer or mail
 * app for tel: and mailto:, a scroll to the section for #anchors, plain text with none.
 */
export function SmartLink({ href, children, ...rest }: SmartLinkProps) {
  if (!href) {
    return <span {...(rest as ComponentProps<"span">)}>{children}</span>
  }

  // Phone and mail links open the dialer or the mail app in place; anchors scroll within the page
  if (/^(tel:|mailto:|#)/.test(href)) {
    return (
      <a href={href} {...rest}>
        {children}
      </a>
    )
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
