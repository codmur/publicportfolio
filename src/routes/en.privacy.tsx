import { createFileRoute } from '@tanstack/react-router'
import { LegalPage, LegalSection } from '#/components/LegalPage'
import { seo } from '#/lib/seo'

const EMAIL = 'juan.penalver@outlook.com'

export const Route = createFileRoute('/en/privacy')({
  head: () =>
    seo({
      title: 'Privacy Policy · Juan Peñalver',
      description: 'How personal data is handled on this portfolio under the GDPR: what is collected, why, for how long and your rights.',
      canonicalPath: '/en/privacy',
    }),
  component: PrivacyPage,
})

function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="14 June 2026">
      <p className="text-base leading-relaxed text-muted">
        In line with the General Data Protection Regulation (GDPR), this policy explains how the
        technical and personal information you share is collected, processed and protected, and what
        your legal rights are.
      </p>
      <LegalSection title="1. Data controller">
        <p>
          The data controller is the owner of this portfolio. Contact for data protection:{' '}
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
        </p>
      </LegalSection>
      <LegalSection title="2. What data is collected and why">
        <p>Only what is needed to answer enquiries and consider professional collaborations:</p>
        <ul className="space-y-2">
          <li>
            <strong>Contact and form data:</strong> your name, email address and the message you
            write, in order to answer your questions or consider job offers and projects.
          </li>
          <li>
            <strong>Browsing and analytics data:</strong> if you accept the cookie banner, analytics
            tools and Microsoft Clarity record how the site is used, anonymously, to improve it.
          </li>
        </ul>
      </LegalSection>
      <LegalSection title="3. Secure handling of messages">
        <p>
          Contact form messages are sent encrypted over HTTPS straight to a secure inbox. This
          information is never shared or stored in external databases for advertising.
        </p>
      </LegalSection>
      <LegalSection title="4. Legal basis">
        <ul className="space-y-2">
          <li>
            <strong>Messages and enquiries:</strong> legitimate interest in replying to emails you
            choose to send.
          </li>
          <li>
            <strong>Analytics and usability:</strong> your free and explicit consent, given by
            accepting the cookie banner.
          </li>
        </ul>
      </LegalSection>
      <LegalSection title="5. How long data is kept">
        <p>
          Contact data is kept for as long as it takes to resolve your enquiry. If we start a
          professional or contractual relationship, it is kept under the applicable invoicing rules.
          Analytics data is kept anonymously for up to 13 months.
        </p>
      </LegalSection>
      <LegalSection title="6. Your rights">
        <p>
          You have the right to access, rectify, erase, restrict or object to the processing of your
          personal data, and the right to data portability. To exercise these rights, write to{' '}
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
        </p>
      </LegalSection>
      <p className="border-t border-border pt-6 text-base">
        <a href="/en/cookies" className="font-semibold text-brand underline">
          Read the Cookie Policy
        </a>
      </p>
    </LegalPage>
  )
}
