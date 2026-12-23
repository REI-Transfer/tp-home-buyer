// Proof of the agreement, built on the server and saved with every lead (`consent`).
// Server only: imported by app/api/submit/route.ts, never by a component.
//
// Two-step form: the seller agrees on the contact screen (the early post), but the lead we
// keep is the later "complete" or "disqualified" post. So the early response hands the browser
// a sealed copy of the stamp (consent_token) and the later posts send it back. The seal is
// checked here: a changed token, or one made for another phone number, is ignored.
import { createHmac, timingSafeEqual } from "crypto"
import { LEGAL_VERSION, SUBMIT_LABEL, consentText } from "./consent"

const digits = (v: unknown) => String(v ?? "").replace(/\D/g, "").replace(/^1(?=\d{10}$)/, "")

function newStamp(request: Request, ip: string, companyName: string, stage: string) {
  const h = request.headers
  const host = h.get("x-forwarded-host") || h.get("host") || ""
  return {
    agreed: true,
    agreed_at: new Date().toISOString(),
    // Which post made the stamp: "early" = the contact screen of the two-step form.
    stamped_on: stage,
    ip,
    user_agent: (h.get("user-agent") || "").slice(0, 400),
    page: (h.get("referer") || "").slice(0, 1000),
    wording: consentText(companyName),
    button: SUBMIT_LABEL,
    terms_url: `https://${host}/terms`,
    privacy_url: `https://${host}/privacy`,
    legal_version: LEGAL_VERSION,
    // The exact site version that was live: the Terms as shown can be read back from it.
    site_version: process.env.VERCEL_GIT_COMMIT_SHA || "",
  }
}
export type ConsentStamp = ReturnType<typeof newStamp>

// The lead webhook address is already a server-only secret on every site, so sealing
// needs no new setting.
const seal = (body: string) =>
  createHmac("sha256", `consent-v1:${process.env.WEBHOOK_URL || ""}`).update(body).digest("base64url")

/** Sealed copy of the stamp for the two-step form's later posts. */
export function sealConsent(stamp: ConsentStamp, phone: unknown): string | undefined {
  if (!process.env.WEBHOOK_URL) return undefined
  const body = Buffer.from(JSON.stringify({ p: digits(phone), s: stamp })).toString("base64url")
  return `${body}.${seal(body)}`
}

function openConsent(token: unknown, phone: unknown): ConsentStamp | null {
  if (typeof token !== "string" || token.length > 8000 || !process.env.WEBHOOK_URL) return null
  const [body, sig] = token.split(".")
  if (!body || !sig) return null
  const want = Buffer.from(seal(body))
  const got = Buffer.from(sig)
  if (want.length !== got.length || !timingSafeEqual(want, got)) return null
  try {
    const t = JSON.parse(Buffer.from(body, "base64url").toString("utf8")) as { p: string; s: ConsentStamp }
    return t.p === digits(phone) ? t.s : null
  } catch {
    return null
  }
}

/** The stamp to save with this post: the one from the contact screen when it comes back
 *  intact, else a new one. null = the form did not say the seller agreed. */
export function consentFor(
  request: Request, ip: string, companyName: string,
  data: { tcpa_consent?: unknown; consent_token?: unknown; phone?: unknown }, stage: string,
): ConsentStamp | null {
  if (data.tcpa_consent !== true) return null
  try {
    return openConsent(data.consent_token, data.phone) ?? newStamp(request, ip, companyName, stage)
  } catch (e) {
    // Never lose a lead over its stamp.
    console.error("[consent] stamp failed", (e as Error)?.message)
    return null
  }
}
