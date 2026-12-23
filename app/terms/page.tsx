import { Metadata } from "next"
import Link from "next/link"
import config from "@/lib/config"
import { buildBrand } from "@/lib/brand"
import { LEGAL_VERSION_LABEL } from "@/lib/consent"
import { TermsBody } from "@/components/legal-pages"
import { FooterLinks } from "@/components/polar/footer-links"

export const metadata: Metadata = {
  title: `${config.companyName} | Terms & Conditions`,
}

export default function TermsPage() {
  const brand = buildBrand()
  return (
    <main className="min-h-screen bg-white" style={{ ["--brand-accent" as string]: brand.accentColor }}>
      <div className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
          <Link href="/">
            {brand.logoUrl ? (
              <img src={brand.logoUrl} alt={brand.companyName} className="h-16 w-auto" />
            ) : (
              <span className="text-lg font-bold text-[#0F1D2F]">{brand.companyName}</span>
            )}
          </Link>
          <Link href="/" className="text-sm font-medium text-[color:var(--brand-accent)] hover:opacity-80 transition-colors">
            ← Back to Home
          </Link>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-6 py-16">
        <h1 className="text-3xl font-bold text-[#0F1D2F] mb-2">{brand.companyName} Terms &amp; Conditions</h1>
        <p className="text-sm text-[#5A6B7D] mb-10">Last updated: {LEGAL_VERSION_LABEL}</p>
        <TermsBody companyName={brand.companyName} phoneDisplay={brand.phoneDisplay} phoneHref={brand.phoneHref} />
      </div>

      <FooterLinks brand={brand} />
    </main>
  )
}
