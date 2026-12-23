// The agreement line under the submit button. The form shows consentParts() and the server
// saves consentText() (lib/consent-server.ts), so the saved wording is always the wording
// the seller saw.

/** Date shown on the Terms and Privacy pages. Change it whenever either page or the line changes. */
export const LEGAL_VERSION = "2026-12-22"
export const LEGAL_VERSION_LABEL = "December 22, 2026"
export const SUBMIT_LABEL = "Get My Cash Offer"

export const consentParts = (companyName: string): { text: string; href?: string }[] => [
  { text: "By submitting, you agree to the " },
  { text: "Terms & Conditions", href: "/terms" },
  { text: " and " },
  { text: "Privacy Policy", href: "/privacy" },
  { text: `${companyName ? ` of ${companyName}` : ""}.` },
]
export const consentText = (companyName: string) => consentParts(companyName).map((p) => p.text).join("")
