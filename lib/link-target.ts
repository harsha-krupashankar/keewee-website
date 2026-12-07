/**
 * `target`/`rel` props for a rendered link.
 *
 * Opens a new tab when the editor ticked "Open in new tab", and always for the
 * Calendly booking page — whatever the flag says — so booking a call never
 * navigates a visitor off the site. Enforced here rather than trusted to each
 * Sanity link, because a CTA added without the tick would otherwise regress.
 */
const ALWAYS_NEW_TAB = /^https?:\/\/([a-z0-9-]+\.)*calendly\.com(\/|$)/i;

export function opensInNewTab(href: string | null | undefined, openInNewTab?: boolean | null) {
  return Boolean(openInNewTab) || (!!href && ALWAYS_NEW_TAB.test(href));
}

export function linkTarget(href: string | null | undefined, openInNewTab?: boolean | null) {
  return opensInNewTab(href, openInNewTab)
    ? { target: "_blank" as const, rel: "noopener noreferrer" }
    : {};
}
