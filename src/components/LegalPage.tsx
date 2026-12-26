import type { ReactNode } from 'react'

/** Estructura común de las páginas legales en inglés. */
export function LegalPage({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <main className="min-h-screen bg-background px-4 py-12 sm:px-8">
      <div className="mx-auto max-w-3xl space-y-8">
        <header>
          <a href="/en" className="text-base font-semibold text-brand underline-offset-4 hover:underline">
            Back to home
          </a>
          <h1 className="mt-6 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">{title}</h1>
          <p className="mt-2 text-sm text-muted">Last updated: {updated}</p>
        </header>
        {children}
      </div>
    </main>
  )
}

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-3 text-base leading-relaxed text-muted [&_a]:font-semibold [&_a]:text-brand [&_a]:underline [&_li]:ml-5 [&_li]:list-disc [&_strong]:text-foreground">
      <h2 className="text-xl font-bold text-foreground">{title}</h2>
      {children}
    </section>
  )
}
