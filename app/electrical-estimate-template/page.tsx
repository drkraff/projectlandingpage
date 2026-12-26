import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Mic, Play } from "lucide-react"
import { Header } from "@/components/layout/header"
import { FooterSection } from "@/components/sections/footer-section"
import { pageSocialMetadata } from "@/lib/seo"
import { Editor } from "./editor"
import s from "./template.module.css"

const title = "Free Electrical Estimate Template With Example | Vela"
export const metadata: Metadata = {
  title: { absolute: title },
  ...pageSocialMetadata("/electrical-estimate-template", {
    title,
    description: "Create an itemized electrical estimate with your own labor and material prices. Start blank or edit a kitchen example, then print or save a PDF for free.",
  }),
}

export default function TemplatePage() {
  return (
    <>
      <div className={s.screen}><Header /></div>
      <main id="main-content" className={s.page}>
        <div className={s.screen}>
          <h1>Free electrical estimate template<span>.</span></h1>
          <p className={s.lead}>Edit the example or start fresh. Print your estimate or save a PDF without signing up.</p>
        </div>
        <Editor />
        <section className={s.guide}>
          <div>
            <h2>How to write an electrical estimate</h2>
            <p>List the work by room or circuit. For hourly labor, enter hours as the quantity and your hourly price as the rate. If a fixture price includes installation, leave those hours out of the labor line.</p>
            <p>In this kitchen example, six lights at $85 and three GFCI outlets at $60 come to $690. Three hours at $95 plus $150 in materials bring the subtotal to $1,125. The example uses a fictional 8.25% tax rate.</p>
            <p>Include your contact details and the job address. Spell out what the price covers and who handles work like drywall repair or painting.</p>
          </div>
          <div className={s.voice}>
            <Mic size={24} />
            <h2>Prefer to talk through the job?</h2>
            <blockquote>“Six recessed lights at $85 each, three GFCI outlets at $60 each, three hours at $95 an hour, plus $150 for materials.”</blockquote>
            <Link href="/voice-to-quote-electricians">See how Vela turns a voice note into an estimate <ArrowRight size={17} /></Link>
            <details>
              <summary><Play size={16} /> Watch the 24-second demo</summary>
              <video controls playsInline muted preload="none" aria-label="Vela voice-to-estimate demonstration"
                src="/demo/vela-demo-web.mp4" poster="/demo/vela-demo-poster.jpg" />
            </details>
            <Link href="/#waitlist">Join the pre-launch waitlist <ArrowRight size={17} /></Link>
          </div>
        </section>
      </main>
      <div className={s.screen}><FooterSection /></div>
    </>
  )
}
