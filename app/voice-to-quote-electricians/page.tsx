import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Check } from "lucide-react"
import { Header } from "@/components/layout/header"
import { FaqTradeMarks, HowItWorksPanels } from "@/components/marketing-art"
import { HeroSection } from "@/components/sections/hero-section"
import { FooterSection } from "@/components/sections/footer-section"
import { JsonLd } from "@/components/seo/json-ld"
import { Reveal } from "@/components/ui/reveal"
import { Button } from "@/components/ui/button"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { electriciansPage } from "@/lib/electricians-page"
import { electriciansBreadcrumb } from "@/lib/indexed-pages"
import { faqPageJsonLd } from "@/lib/structured-data"
import { pageSocialMetadata, siteOrigin } from "@/lib/seo"

const page = electriciansPage

export const metadata: Metadata = {
  title: { absolute: page.title },
  ...pageSocialMetadata(page.path, {
    title: page.title,
    description: page.description,
  }),
}

const kitchenEstimate = [
  ["6 recessed lights", "$510.00"],
  ["3 GFCI outlets", "$180.00"],
  ["3 hours of labor", "$285.00"],
  ["Materials", "$150.00"],
  ["Subtotal", "$1,125.00"],
  ["Example tax (8.25%)", "$92.81"],
] as const

function SampleEstimate() {
  return (
    <figure className="grid items-center gap-6 rounded-3xl border border-border bg-card p-4 sm:p-8 lg:grid-cols-2 lg:gap-12 lg:p-10">
      <figcaption className="space-y-4">
        <span className="label-editorial">Kitchen · Voice note</span>
        <blockquote className="text-balance text-xl font-medium leading-snug tracking-tight sm:text-2xl">
          “Six recessed lights at $85 each, three GFCI outlets at $60 each, three hours at $95 an hour, plus $150 for materials.”
        </blockquote>
        <p className="text-sm text-muted-foreground">Sample estimate with fictional prices.</p>
        <Link
          href="/electrical-estimate-template"
          className="inline-flex min-h-11 items-center gap-2 font-semibold underline underline-offset-4"
        >
          Use the free electrical estimate template
          <ArrowRight className="size-4 shrink-0" aria-hidden />
        </Link>
      </figcaption>
      <div className="rounded-2xl border border-border bg-background p-4 sm:p-6">
        <table className="w-full text-left text-sm tabular-nums sm:text-base">
          <caption className="pb-4 text-left text-lg font-semibold">Reyes Electric · Kitchen estimate</caption>
          <tbody>
            {kitchenEstimate.map(([item, price]) => (
              <tr key={item} className="border-t border-border">
                <th scope="row" className="py-2 font-normal text-muted-foreground">{item}</th>
                <td className="text-right">{price}</td>
              </tr>
            ))}
          </tbody>
          <tfoot className="border-t border-border text-lg font-semibold">
            <tr>
              <th scope="row" className="pt-3">Total</th>
              <td className="pt-3 text-right text-primary">$1,217.81</td>
            </tr>
          </tfoot>
        </table>
      </div>
    </figure>
  )
}

export default function ElectriciansPage() {
  return (
    <>
      <JsonLd data={faqPageJsonLd(page.faq)} />
      <JsonLd data={electriciansBreadcrumb(siteOrigin, page.path)} />
      <Header localSections />
      <main id="main-content">
        <HeroSection headline={page.h1} lead={page.lead}>
          <div className="max-w-xl border-l-2 border-primary pl-5">
            <h2 className="text-lg font-semibold">{page.problem.heading}</h2>
            <p className="mt-2 text-pretty leading-relaxed text-muted-foreground">
              {page.problem.body}
            </p>
          </div>
        </HeroSection>

        <section id="features" className="relative px-4 pb-16 pt-6 md:px-6 md:pb-24">
          <div className="mx-auto max-w-5xl">
            <Reveal className="mb-8 flex max-w-3xl flex-col gap-3 md:mb-12">
              <h2 className="font-sans text-2xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl">
                How it works
              </h2>
            </Reveal>
            <Reveal delay={80} className="mb-8 md:mb-12">
              <SampleEstimate />
            </Reveal>
            <Reveal delay={150}>
              <HowItWorksPanels descriptions={page.steps.map((step) => step.description)} />
            </Reveal>
          </div>
        </section>

        <section className="relative px-4 py-16 md:px-6 md:py-24">
          <div className="mx-auto max-w-5xl">
            <Reveal className="mb-8 flex max-w-3xl flex-col gap-3 md:mb-12">
              <h2 className="font-sans text-2xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl">
                {page.jobs.heading}
              </h2>
            </Reveal>
            <Reveal delay={150}>
              <ul className="grid gap-3 sm:grid-cols-2">
                {page.jobs.items.map((job) => (
                  <li
                    key={job}
                    className="flex items-start gap-3 rounded-2xl border border-border bg-card p-5 font-sans text-base leading-relaxed text-foreground"
                  >
                    <Check className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
                    <span>{job}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        <section className="relative px-4 py-16 md:px-6 md:py-24">
          <div className="mx-auto max-w-5xl">
            <Reveal className="flex max-w-2xl flex-col gap-4">
              <h2 className="font-sans text-2xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl">
                {page.why.heading}
              </h2>
              <p className="font-sans text-base leading-relaxed text-pretty text-muted-foreground md:text-lg">
                {page.why.body}
              </p>
            </Reveal>
          </div>
        </section>

        <section id="faq" className="relative px-4 py-16 md:px-6 md:py-24">
          <div className="mx-auto max-w-5xl">
            <Reveal className="grid gap-8 lg:grid-cols-[minmax(16rem,0.8fr)_minmax(0,1.4fr)] lg:items-start lg:gap-16">
              <div className="flex min-w-0 max-w-md flex-col gap-3">
                <h2 className="font-sans text-2xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl">
                  FAQ
                </h2>
              </div>
              <Accordion
                type="single"
                collapsible
                className="min-w-0 w-full rounded-2xl border border-border bg-card px-4 sm:px-5"
              >
                {page.faq.map((item, index) => (
                  <AccordionItem
                    key={item.question}
                    value={`item-${index}`}
                    className="border-b border-border last:border-b-0"
                  >
                    <AccordionTrigger className="py-4 text-left font-sans text-base font-semibold text-foreground hover:no-underline [&>svg]:text-primary [&>svg]:shrink-0">
                      {item.question}
                    </AccordionTrigger>
                    <AccordionContent className="pb-6 font-sans text-sm leading-relaxed text-muted-foreground">
                      {item.answer}
                      <FaqTradeMarks question={item.question} />
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </Reveal>
          </div>
        </section>

        <section className="relative px-4 py-16 md:px-6 md:py-24">
          <div className="mx-auto max-w-5xl">
            <Reveal className="flex max-w-2xl flex-col items-start gap-6">
              <h2 className="font-sans text-2xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl">
                {page.cta.heading}
              </h2>
              <p className="font-sans text-base leading-relaxed text-pretty text-muted-foreground">
                {page.cta.body}
              </p>
              <WaitlistLink />
            </Reveal>
          </div>
        </section>
      </main>
      <FooterSection localSections />
    </>
  )
}

function WaitlistLink() {
  return (
    <Button
      asChild
      size="lg"
      className="h-12 cursor-pointer rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
    >
      <Link href={page.cta.href}>
        {page.cta.label}
        <ArrowRight className="ms-2 size-4" aria-hidden />
      </Link>
    </Button>
  )
}
