import { Button } from '@heroui/react'
import { createFileRoute } from '@tanstack/react-router'
import { LegalPage, LegalSection } from '#/components/LegalPage'
import { seo } from '#/lib/seo'

export const Route = createFileRoute('/en/cookies')({
  head: () =>
    seo({
      title: 'Cookie Policy · Juan Peñalver',
      description: 'Which cookies this portfolio uses, what they are for and how to withdraw your consent at any time.',
      canonicalPath: '/en/cookies',
    }),
  component: CookiesPage,
})

function CookiesPage() {
  const reset = () => {
    localStorage.removeItem('cookie-consent')
    window.location.reload()
  }

  return (
    <LegalPage title="Cookie Policy" updated="14 June 2026">
      <LegalSection title="1. What are cookies?">
        <p>
          A cookie is a small piece of text that a website sends to your browser so it can remember
          information about your visit, such as your preferred language and other options.
        </p>
      </LegalSection>
      <LegalSection title="2. Which cookies does this site use?">
        <ul className="space-y-2">
          <li>
            <strong>Technical (necessary):</strong> <code>theme</code> stores your light or dark
            theme and <code>cookie-consent</code> stores your analytics choice, so you are not asked
            on every visit.
          </li>
          <li>
            <strong>Analytics (third party):</strong> Microsoft Clarity records anonymous browsing,
            clicks and heat maps to fix usability problems. It uses <code>_clck</code>,{' '}
            <code>_clsk</code> and <code>CLARITY</code>, stored for up to 13 months.
          </li>
        </ul>
      </LegalSection>
      <LegalSection title="3. Microsoft Clarity">
        <p>
          Clarity shows how people use the site, anonymously, through screen recordings and heat
          maps. The information is encrypted and is only used to improve the design and fix display
          problems. See the{' '}
          <a href="https://privacy.microsoft.com/en-gb/privacystatement" target="_blank" rel="noopener noreferrer">
            Microsoft Privacy Statement
          </a>
          .
        </p>
      </LegalSection>
      <LegalSection title="4. Change your preferences">
        <p>
          You can withdraw your consent to analytics cookies at any time. This button clears your
          choice and reloads the page so you can choose again. You can also block or delete cookies
          in your browser settings.
        </p>
        <Button onPress={reset} className="bg-primary font-semibold text-primary-foreground">
          Reset cookie preferences
        </Button>
      </LegalSection>
      <p className="border-t border-border pt-6 text-base">
        <a href="/en/privacy" className="font-semibold text-brand underline">
          Read the Privacy Policy
        </a>
      </p>
    </LegalPage>
  )
}
