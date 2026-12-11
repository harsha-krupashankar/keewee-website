import Link from "next/link";
import { ReactNode } from "react";

import { linkTarget } from "@/lib/link-target";
import { safeHref } from "@/lib/safe-href";

type ButtonProps = {
  href: string;
  children: ReactNode;
  /**
   * `on-dark` only swaps the hard shadow: the ink one it normally casts is
   * invisible against an ink panel. `lime-on-dark` is the louder one, for a
   * full-width ink band.
   */
  variant?: "primary" | "primary-on-dark" | "lime-on-dark" | "ghost";
  className?: string;
  /** Calendly opens in a new tab regardless; see `linkTarget`. */
  openInNewTab?: boolean | null;
  onClick?: () => void;
};

const SKIN = {
  primary:
    "bg-green text-white shadow-[3px_3px_0_#1C1B19] hover:shadow-[1px_1px_0_#1C1B19]",
  "primary-on-dark":
    "bg-green text-white shadow-[3px_3px_0_rgba(0,0,0,0.5)] hover:shadow-[1px_1px_0_rgba(0,0,0,0.5)]",
  "lime-on-dark":
    "bg-lime text-ink hover:text-ink shadow-[3px_3px_0_#F6F4EF] hover:shadow-[1px_1px_0_#F6F4EF]",
};

export default function Button({
  href,
  children,
  variant = "primary",
  className = "",
  openInNewTab,
  onClick,
}: ButtonProps) {
  if (variant === "ghost") {
    return (
      <Link
        href={safeHref(href)}
        {...linkTarget(href, openInNewTab)}
        onClick={onClick}
        className={`inline-block rounded-xl border-2 border-white/40 font-display font-bold text-paper transition-colors duration-150 hover:bg-paper hover:text-ink ${className}`}
      >
        {children}
      </Link>
    );
  }

  return (
    <Link
      href={safeHref(href)}
      {...linkTarget(href, openInNewTab)}
      onClick={onClick}
      className={`inline-block rounded-xl font-display font-bold transition-all duration-150 hover:translate-x-[2px] hover:translate-y-[2px] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-lime-bright focus-visible:outline-offset-[3px] ${SKIN[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}
