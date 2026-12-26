import assert from "node:assert/strict"
import { describe, it } from "node:test"
import { electriciansPage } from "./electricians-page.ts"
import {
  buildPageMetadata,
  electriciansBreadcrumb,
  legalDocument,
  sitemapEntries,
} from "./indexed-pages.ts"
import siteConfig from "./site.config.ts"

const lead =
  "Tell Vela how many lights, outlets and labor hours to include. Check your prices and the total before you send it to the homeowner."

const homeDescription =
  "Turn a voice note into an itemized estimate using your own prices. Watch Vela’s 24-second demo and join the pre-launch waitlist."

const privacyDescription =
  "How Vela collects, uses and protects your data. The only personal data this waitlist site collects is the email address you submit."

const termsDescription =
  "The terms for using the Vela website and joining the Vela waitlist. The site is a pre-MVP waitlist, and joining is email-only."

const cookiesDescription =
  "Which cookies Vela uses, why, and how to change your choice. Strictly necessary cookies and optional analytics. Clear local storage to change your choice."

const stubImage = {
  url: "https://www.velaquote.com/og-image.png",
  width: 1200,
  height: 630,
  alt: "stub",
  type: "image/png",
}

describe("indexed page copy", () => {
  it("gives each product page its own search title and description", () => {
    assert.equal(siteConfig.seo.title, "Create Contractor Estimates by Voice | Vela")
    assert.equal(siteConfig.seo.description, homeDescription)
    assert.equal(electriciansPage.title, "Estimating App for Residential Electricians | Vela")
    assert.equal(
      electriciansPage.description,
      "See how a voice note becomes a written electrical estimate. Check prices for lights, outlets and labor in a sample kitchen job. Join Vela’s waitlist.",
    )
    for (const description of [homeDescription, electriciansPage.description]) {
      assert.ok(description.length <= 160)
    }
  })

  it("keeps the electricians lead and pre-launch FAQ answer", () => {
    assert.equal(electriciansPage.lead, lead)
    assert.notEqual(electriciansPage.lead, electriciansPage.description)
    const answer = electriciansPage.faq.find((item) => item.question === "Is Vela live?")?.answer
    assert.equal(
      answer,
      "Vela is pre-launch. Join the waitlist and we’ll email you when it’s ready to try.",
    )
  })

  it("describes the legal pages without the home sentence", () => {
    assert.equal(legalDocument("privacy").description, privacyDescription)
    assert.equal(legalDocument("terms").description, termsDescription)
    assert.equal(legalDocument("cookies").description, cookiesDescription)
    assert.equal(/voice note/i.test(legalDocument("privacy").description), false)

    const metadata = buildPageMetadata({
      pathname: "/privacy",
      origin: "https://www.velaquote.com",
      siteName: "Vela",
      image: stubImage,
      description: privacyDescription,
    })
    assert.equal(metadata.description, privacyDescription)
    assert.equal(metadata.openGraph?.description, privacyDescription)
    assert.equal(metadata.twitter?.description, privacyDescription)
    assert.notEqual(metadata.description, homeDescription)
    assert.equal(metadata.alternates?.canonical, "https://www.velaquote.com/privacy")
    const images = metadata.openGraph?.images
    assert.deepEqual(Array.isArray(images) ? images[0] : undefined, stubImage)
  })
})

describe("home waitlist copy", () => {
  it("defines the demo label, shared waitlist target and early price review FAQ", () => {
    const { hero, faq } = siteConfig.sections
    assert.equal(hero.demoLabel, "Watch the 24-second demo")
    assert.equal(hero.primaryCta.href, electriciansPage.cta.href)
    for (const items of [faq.items, electriciansPage.faq]) {
      const review = items.slice(0, 2).find(item => item.question === "Can I check the prices before sending?")
      assert.match(review?.answer ?? "", /edit quantities and prices/)
    }
  })

  it("states the pre-launch badge, subheadline, and FAQ answers", () => {
    const faq = siteConfig.sections.faq
    assert.equal(siteConfig.sections.hero.badge, "Pre-launch waitlist")
    assert.equal(faq.subheadline, "Pre-launch. No spin.")
    const live = faq.items.find((item) => item.question === "Is it live?")
    const cost = faq.items.find((item) => item.question === "What does it cost?")
    assert.equal(
      live?.answer,
      "Not yet. Vela is pre-launch. Join the waitlist and Vela will email you when it’s ready to try.",
    )
    assert.equal(cost?.answer, "Pricing isn’t set yet. Waitlist members hear first.")
  })
})

describe("sitemapEntries", () => {
  it("lists home, the trade page, the free template and the three legal paths", () => {
    const entries = sitemapEntries({
      origin: "https://www.velaquote.com",
      tradePath: electriciansPage.path,
    })
    assert.deepEqual(entries, [
      {
        url: "https://www.velaquote.com",
        lastModified: "2026-12-26",
        changeFrequency: "weekly",
        priority: 1,
      },
      {
        url: "https://www.velaquote.com/voice-to-quote-electricians",
        lastModified: "2026-12-26",
        changeFrequency: "weekly",
        priority: 0.8,
      },
      {
        url: "https://www.velaquote.com/electrical-estimate-template",
        lastModified: "2026-12-26",
        changeFrequency: "monthly",
        priority: 0.8,
      },
      {
        url: "https://www.velaquote.com/privacy",
        lastModified: "2026-10-27",
        changeFrequency: "yearly",
        priority: 0.3,
      },
      {
        url: "https://www.velaquote.com/terms",
        lastModified: "2026-10-27",
        changeFrequency: "yearly",
        priority: 0.3,
      },
      {
        url: "https://www.velaquote.com/cookies",
        lastModified: "2026-10-27",
        changeFrequency: "yearly",
        priority: 0.3,
      },
    ])
    for (const entry of entries) {
      assert.equal(typeof entry.lastModified, "string")
      assert.equal(entry.lastModified instanceof Date, false)
    }
  })
})

describe("electriciansBreadcrumb", () => {
  it("names Home then Electricians on the given path", () => {
    assert.deepEqual(electriciansBreadcrumb("https://www.velaquote.com", electriciansPage.path), {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.velaquote.com",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Electricians",
          item: "https://www.velaquote.com/voice-to-quote-electricians",
        },
      ],
    })
  })
})
