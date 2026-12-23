import type { ReactNode } from "react"

// Shared look for the Terms and Privacy pages.
export function LegalSection({ id, title, children }: { id?: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="mb-8 scroll-mt-6">
      <h2 className="text-xl font-semibold text-[#0F1D2F] mb-3">{title}</h2>
      <div className="space-y-3 text-[#5A6B7D] leading-relaxed">{children}</div>
    </section>
  )
}

export function LegalList({ items }: { items: ReactNode[] }) {
  return (
    <ul className="list-disc pl-6 space-y-2">
      {items.map((item, i) => <li key={i}>{item}</li>)}
    </ul>
  )
}
