import { consentParts } from "@/lib/consent"

// Submitting the form is the agreement (William 2026-12-22, no checkbox): this line sits right
// under the submit button. The consent to calls, texts and emails is section 2 of the Terms
// (/terms#contact-consent). Links open in a new tab so the seller keeps their answers.
export function AgreementLine({ companyName = "" }: { companyName?: string }) {
  return (
    <p className="text-center text-balance text-xs text-[#5A6B7D] leading-snug">
      {consentParts(companyName).map((p, i) => p.href
        ? <a key={i} href={p.href} target="_blank" rel="noopener" className="font-medium text-[#1B2A4A] underline">{p.text}</a>
        : <span key={i}>{p.text}</span>)}
    </p>
  )
}
