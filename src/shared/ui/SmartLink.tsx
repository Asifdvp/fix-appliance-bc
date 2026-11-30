import Link from "next/link";
import type { AnchorHTMLAttributes } from "react";

type SmartLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

/**
 * Internal routes use next/link; hashes (also "/page#section"), tel:, mailto: and external URLs render a plain anchor,
 * so the browser moves the keyboard focus start point to the target section (WCAG 2.4.3).
 */
export function SmartLink({ href, children, ...rest }: SmartLinkProps) {
  if (href.startsWith("/") && !href.includes("#")) {
    return (
      <Link href={href} {...rest}>
        {children}
      </Link>
    );
  }
  const external = href.startsWith("http");
  return (
    <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...rest}>
      {children}
    </a>
  );
}
