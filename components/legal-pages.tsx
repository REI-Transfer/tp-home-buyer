import Link from "next/link"
import { LegalSection, LegalList } from "@/components/legal-section"

// Text of the Terms & Conditions and Privacy Policy pages. The date on both pages is
// LEGAL_VERSION in lib/consent.ts: change it whenever this text changes.
type LegalProps = { companyName: string; phoneDisplay?: string; phoneHref?: string }

const linkClass = "text-[color:var(--brand-accent,#1B2A4A)] hover:underline"
const phoneLink = ({ phoneDisplay, phoneHref }: LegalProps) =>
  phoneDisplay ? <a href={`tel:${phoneHref}`} className={linkClass}>{phoneDisplay}</a> : null

export function TermsBody(props: LegalProps) {
  const { companyName } = props
  const phone = phoneLink(props)
  const privacyLink = <Link href="/privacy" className={linkClass}>Privacy Policy</Link>
  return (
    <>
      <LegalSection title="1. Agreement to These Terms">
        <p>
          These Terms &amp; Conditions (&quot;Terms&quot;) are an agreement between you and {companyName} (&quot;we,&quot;
          &quot;us,&quot; or &quot;our&quot;). By using this website or submitting a form, you agree to these Terms and to our{" "}
          {privacyLink}. If you do not agree, please do not use this website or submit a form.
        </p>
        <p>You agree that submitting a form on this website is your electronic signature and has the same effect as signing on paper.</p>
      </LegalSection>

      <LegalSection id="contact-consent" title="2. Consent to Calls, Texts and Emails">
        <p>
          By submitting a form with your contact information, you give {companyName}, and the service providers
          acting for us, your express written consent to contact you at the phone number and email address you provide,
          about your property, your inquiry and our services, including marketing. This contact may include:
        </p>
        <LegalList items={[
          "Live phone calls",
          "Calls and text messages sent using automated technology, including an automatic telephone dialing system",
          "Calls or voicemails that use a prerecorded or artificial voice",
          "Emails",
        ]} />
        <p>You also agree that:</p>
        <LegalList items={[
          "We may contact you even if your number is on a federal, state or company Do Not Call list, until you ask us to stop.",
          "Consent is not a condition of selling a property or of buying any goods or services.",
          "Message frequency varies. Message and data rates may apply.",
          "You are the owner or regular user of the phone number you provide, and you will tell us if it changes.",
          "Mobile carriers are not liable for delayed or undelivered messages.",
        ]} />
        <p>
          <strong className="text-[#0F1D2F]">How to stop.</strong> You can withdraw consent at any time in any reasonable way. Reply STOP
          to any text, use the unsubscribe link in any email, tell us on a call{phone ? <>, or call {phone}</> : null}. Reply HELP to a text for
          help. We may send one message confirming that you opted out.
        </p>
      </LegalSection>

      <LegalSection title="3. What We Do">
        <p>
          {companyName} is a real estate investment company that makes cash offers on residential properties. We are
          looking to buy for our own business purposes and intend to make a profit. We may buy a property ourselves, or we may
          assign our contract to another buyer where the law allows.
        </p>
        <p>
          Unless we tell you otherwise in writing, we do not represent you as a real estate agent or broker. Nothing on this
          website is legal, tax, financial or foreclosure advice. You are free to speak with an attorney, tax advisor, agent
          or housing counselor before you sign anything.
        </p>
      </LegalSection>

      <LegalSection title="4. No Obligation and No Guarantee">
        <p>
          Submitting a form does not require you to sell or us to buy. Nothing on this website is an offer to buy your property.
          We may decline any inquiry, for any lawful reason.
        </p>
        <p>
          Any price or estimate we discuss is preliminary until both sides sign a written purchase agreement, and it can change
          after we review the property, its title and its condition. Offer times and closing dates are goals, not guarantees.
          Our offer may be lower than what you could get by listing the property on the open market. If a signed purchase
          agreement conflicts with these Terms, the purchase agreement controls.
        </p>
      </LegalSection>

      <LegalSection title="5. Your Information">
        <p>By submitting a form, you confirm that:</p>
        <LegalList items={[
          "You are at least 18 years old",
          "You own the property, or you have the legal right to discuss selling it",
          "The information you give is true and complete to the best of your knowledge",
          "The contact information is your own, or you have permission to provide it",
          "You are not under an active listing agreement with a real estate agent for the property, or you will tell us about it",
        ]} />
        <p>
          You allow us to look up the property in public records and similar sources, and to use what we find to review your
          inquiry.
        </p>
      </LegalSection>

      <LegalSection title="6. Acceptable Use">
        <p>
          You agree not to submit false information or another person&apos;s information without permission, use bots or
          automated tools on this website, interfere with how it works, or use it for anything unlawful.
        </p>
      </LegalSection>

      <LegalSection title="7. Website Content">
        <p>
          The text, graphics, logos and images on this website belong to {companyName} or are used with permission. You
          may not copy or reuse them without our written consent. Testimonials and examples reflect individual experiences.
          Your results may be different.
        </p>
      </LegalSection>

      <LegalSection title="8. Outside Services">
        <p>
          This website uses or links to services run by other companies. We do not control those services and are not
          responsible for their content, availability or privacy practices.
        </p>
      </LegalSection>

      <LegalSection title="9. No Warranties">
        <p>
          This website is provided &quot;as is&quot; and &quot;as available.&quot; To the fullest extent the law allows, we make no
          warranties of any kind, express or implied, including that the website will be accurate, error free or always
          available.
        </p>
      </LegalSection>

      <LegalSection title="10. Limitation of Liability">
        <p>
          To the fullest extent the law allows, {companyName}, its owners, employees and service providers are not liable
          for any indirect, incidental, special, consequential or punitive damages arising from this website, your inquiry or
          our communications with you. Our total liability for any claim covered by these Terms will not exceed one hundred
          dollars ($100). These limits do not apply where the law does not allow them.
        </p>
      </LegalSection>

      <LegalSection title="11. Indemnification">
        <p>
          To the extent the law allows, you agree to cover losses and reasonable costs we incur from a third party&apos;s claim
          caused by false information you submitted, by submitting someone else&apos;s contact information without permission,
          or by your breach of these Terms.
        </p>
      </LegalSection>

      <LegalSection id="disputes" title="12. Disputes, Arbitration and Class Action Waiver">
        <p><strong className="text-[#0F1D2F]">Please read this section carefully. It affects your legal rights.</strong></p>
        <p>
          <strong className="text-[#0F1D2F]">Talk to us first.</strong> Before starting a claim, you and we agree to give the other side
          written notice and 30 days to try to resolve it.
        </p>
        <p>
          <strong className="text-[#0F1D2F]">Arbitration.</strong> If that does not resolve it, any dispute arising from these Terms, this
          website, your inquiry or our calls, texts or emails to you will be decided by binding individual arbitration, not in
          court. The American Arbitration Association will administer it under its Consumer Arbitration Rules, and the Federal
          Arbitration Act applies. The arbitration can take place by phone, by video or in the county where you live. Either of
          us may instead bring an individual claim in small claims court.
        </p>
        <p>
          <strong className="text-[#0F1D2F]">No class actions or jury trials.</strong> You and we agree to bring claims only individually, and
          not as part of a class, collective or representative action. You and we each give up the right to a jury trial for any
          dispute covered by this section.
        </p>
        <p>
          <strong className="text-[#0F1D2F]">Your right to opt out.</strong> You can opt out of this section within 30 days of first submitting a
          form by contacting us{phone ? <> at {phone}</> : null} with your name, phone number and a statement that you opt out of
          arbitration. Opting out will not affect your inquiry.
        </p>
        <p>
          If the class action waiver cannot be enforced for a claim, that claim will be decided in court and not in arbitration.
          This section does not cover disputes about a signed purchase agreement, which follow that agreement.
        </p>
      </LegalSection>

      <LegalSection title="13. Governing Law">
        <p>
          These Terms are governed by the law of the state where the property you ask us about is located, without regard to
          conflict of law rules, except where federal law or the consumer protection law of your home state applies.
        </p>
      </LegalSection>

      <LegalSection title="14. Changes and Other Terms">
        <p>
          We may update these Terms by posting a new version here with a new date. The version posted when you submit a form
          applies to that submission. If any part of these Terms cannot be enforced, the rest stays in effect. If we do not
          enforce a term right away, we do not give up the right to enforce it later. These Terms and the {privacyLink} are the
          entire agreement about your use of this website.
        </p>
      </LegalSection>

      <LegalSection title="15. Contact">
        <p>Questions about these Terms? Contact {companyName}{phone ? <> at {phone}</> : null}.</p>
      </LegalSection>
    </>
  )
}

export function PrivacyBody(props: LegalProps) {
  const { companyName } = props
  const phone = phoneLink(props)
  const termsLink = <Link href="/terms" className={linkClass}>Terms &amp; Conditions</Link>
  return (
    <>
      <LegalSection title="1. About This Policy">
        <p>
          This Privacy Policy explains how {companyName} (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) collects, uses and
          shares information when you visit this website, submit a form, or call, text or email us. It works together with
          our {termsLink}.
        </p>
      </LegalSection>

      <LegalSection title="2. Information We Collect">
        <p><strong className="text-[#0F1D2F]">Information you give us:</strong></p>
        <LegalList items={[
          "Your name, phone number and email address",
          "The property address, type, condition, ownership and listing status",
          "When you bought the property, when we ask for it",
          "Your reason and timeline for selling, and anything else you choose to tell us",
          "Your calls, texts, voicemails and emails with us",
        ]} />
        <p><strong className="text-[#0F1D2F]">Information collected automatically:</strong></p>
        <LegalList items={[
          "IP address, browser and device type",
          "Pages you view, steps you complete on our form, and the ad or link that brought you here",
          "Cookies, pixels and similar identifiers",
        ]} />
        <p>
          <strong className="text-[#0F1D2F]">Information from other sources:</strong> we may look up a property in public records and similar
          sources, including ownership, estimated value, mortgage and listing information.
        </p>
      </LegalSection>

      <LegalSection title="3. How We Use Information">
        <LegalList items={[
          "Review your inquiry and decide whether we can make an offer",
          "Call, text and email you about your property, your inquiry and our services",
          "Run, protect and improve this website",
          "Measure our advertising and show ads to people who may be interested",
          "Prevent fraud, spam and misuse",
          "Keep records, including records of your consent, and meet legal obligations",
        ]} />
      </LegalSection>

      <LegalSection id="sms" title="4. Calls and Text Messages">
        <p>
          When you submit a form, you agree to be contacted as described in the{" "}
          <Link href="/terms#contact-consent" className="text-[color:var(--brand-accent,#1B2A4A)] hover:underline">contact consent section of our Terms</Link>.
          Message frequency varies. Message and data rates may apply. Reply STOP to opt out or HELP for help.
        </p>
        <p>
          <strong className="text-[#0F1D2F]">
            We do not share mobile phone numbers or text message consent with third parties or affiliates for their own marketing.
          </strong>{" "}
          Service providers that help us deliver messages may use them only to do that work.
        </p>
        <p>We may monitor or record calls for quality, training and recordkeeping where the law allows, and will give notice where the law requires it.</p>
      </LegalSection>

      <LegalSection title="5. How We Share Information">
        <p>We do not sell your name, phone number or email address for money. We may share information with:</p>
        <LegalList items={[
          "Service providers who work for us, such as marketing, website hosting, customer records, phone, text, email and property data providers",
          "Advertising and measurement partners, such as Meta, as described in the next section",
          "People involved in a possible purchase of your property, such as title companies, lenders, contractors, attorneys, business partners or another buyer, when needed for that purchase",
          "Government agencies, courts or others when the law requires it, or to protect rights, safety and property",
          "A new owner, if our business is sold or merged",
        ]} />
      </LegalSection>

      <LegalSection title="6. Cookies and Advertising">
        <p>
          We and our partners use cookies, pixels (including the Meta Pixel) and similar tools to run this website, count visits
          and form submissions, and measure and improve our ads. We may send Meta and similar partners information about a visit
          or form submission, which may include contact information, so they can match it to an ad.
        </p>
        <p>
          You can block or delete cookies in your browser settings, and you can change your ad preferences in your Facebook and
          Instagram settings. Some parts of this website may not work without cookies.
        </p>
      </LegalSection>

      <LegalSection title="7. Your Choices and Rights">
        <LegalList items={[
          "Texts: reply STOP to any message.",
          "Emails: use the unsubscribe link.",
          "Calls: ask us not to call again.",
        ]} />
        <p>
          Depending on where you live, you may have the right to ask for a copy of your personal information,
          correct it, delete it, or opt out of its sale or its use for targeted advertising. Contact us using the details below.
          We may need to confirm your identity first. If we deny a request, you can ask us to review that decision. We will not
          treat you unfairly for using these rights.
        </p>
      </LegalSection>

      <LegalSection title="8. How Long We Keep Information">
        <p>
          We keep information for as long as we need it for the purposes above, including to follow up on your inquiry, keep
          proof of consent and opt-out requests, resolve disputes and meet legal obligations.
        </p>
      </LegalSection>

      <LegalSection title="9. Security">
        <p>
          We use reasonable safeguards to protect personal information, but no website or method of transmission is completely
          secure. Please do not send Social Security numbers, bank details or passwords through our forms or by text.
        </p>
      </LegalSection>

      <LegalSection title="10. Children">
        <p>This website is for adults. We do not knowingly collect information from anyone under 18.</p>
      </LegalSection>

      <LegalSection title="11. Changes to This Policy">
        <p>We may update this policy by posting a new version here with a new date.</p>
      </LegalSection>

      <LegalSection title="12. Contact Us">
        <p>For privacy questions or requests, contact {companyName}{phone ? <> at {phone}</> : null}.</p>
      </LegalSection>
    </>
  )
}
