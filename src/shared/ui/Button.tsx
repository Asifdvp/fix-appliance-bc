import type { ReactNode } from "react";
import { ArrowRightIcon } from "@/shared/icons";
import { cn } from "@/shared/lib/utils";
import { SmartLink } from "./SmartLink";

type ButtonVariant = "primary" | "secondary";
type ButtonSize = "md" | "lg";

const VARIANTS: Record<ButtonVariant, string> = {
  primary:
    "bg-brand text-white shadow-cta hover:bg-brand-hover hover:text-white hover:-translate-y-px motion-reduce:hover:translate-y-0",
  secondary: "bg-surface-muted text-ink-800 hover:bg-line hover:text-ink-800",
};

const SIZES: Record<ButtonSize, string> = {
  md: "min-h-11 px-5 py-2.5 text-sm",
  lg: "min-h-13 px-7 py-3.5 text-base",
};

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  block?: boolean;
  /** Trailing arrow, on by default (design: labels end with the arrow icon). */
  arrow?: boolean;
  className?: string;
  "aria-label"?: string;
};

export function buttonClasses({
  variant = "primary",
  size = "md",
  block = false,
  className,
}: Pick<ButtonProps, "variant" | "size" | "block" | "className">) {
  return cn(
    "inline-flex items-center justify-center gap-2 rounded-full font-bold transition-all duration-180",
    VARIANTS[variant],
    SIZES[size],
    block && "w-full",
    className,
  );
}

export function Button({ href, children, variant, size, block, arrow = true, className, ...rest }: ButtonProps) {
  return (
    <SmartLink href={href} className={buttonClasses({ variant, size, block, className })} {...rest}>
      {children}
      {arrow && <ArrowRightIcon className={size === "lg" ? "size-4" : "size-3.75"} />}
    </SmartLink>
  );
}

type TextLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
};

/** "View All …" style link: brand-hover, bold, trailing arrow. */
export function TextLink({ href, children, className }: TextLinkProps) {
  return (
    <SmartLink
      href={href}
      className={cn("inline-flex items-center gap-2 text-[15px] font-bold lg:gap-1.5 lg:text-sm", className)}
    >
      {children}
      <ArrowRightIcon className="size-3.75" />
    </SmartLink>
  );
}
