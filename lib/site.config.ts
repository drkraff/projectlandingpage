import type { SiteConfig } from "@/types/site-config";

const siteConfig: SiteConfig = {
  // -------------------------------------------------------------------------
  // SEO
  // -------------------------------------------------------------------------
  seo: {
    siteName: "Vela",
    title: "Create Contractor Estimates by Voice | Vela",
    titleTemplate: "%s | Vela",
    description:
      "Turn a voice note into an itemized estimate using your own prices. Watch Vela’s 24-second demo and join the pre-launch waitlist.",
    // Absolute so og:image / twitter:image do not depend on the request host.
    ogImage: "https://www.velaquote.com/og-image.png",
    // Apex velaquote.com redirects here.
    canonicalUrl: "https://www.velaquote.com",
    noIndex: false,
    // Intended mailboxes. Pending DNS — vela.io is not purchased or pointed.
    // These addresses are not live; do not assume mail is received.
    contactEmail: "ofer@velaquote.com",
    privacyEmail: "privacy@vela.io",
  },

  // -------------------------------------------------------------------------
  // Theme
  // -------------------------------------------------------------------------
  theme: {
    // Visual tokens live in app/globals.css (screenshot-matched; quoteSnap
    // theme files were not readable from this environment).
    defaultMode: "dark",
    primaryColor: "orange",
    accentColor: "orange",
    borderRadius: "lg",
  },

  // -------------------------------------------------------------------------
  // Locale
  // -------------------------------------------------------------------------
  locale: {
    defaultLocale: "en",
    locales: ["en"],
    direction: "ltr",
  },

  // -------------------------------------------------------------------------
  // Coming-soon mode (unused — waitlist landing uses hero + FAQ instead)
  // -------------------------------------------------------------------------
  comingSoon: {
    enabled: false,
    headline: "Talk the job. Send the quote before you leave.",
    subheadline:
      "Describe the work and your prices. Review the estimate before you leave.",
    collectEmails: true,
  },

  // -------------------------------------------------------------------------
  // Sections
  // -------------------------------------------------------------------------
  sections: {
    // -----------------------------------------------------------------------
    // Hero
    // -----------------------------------------------------------------------
    hero: {
      enabled: true,
      badge: "Pre-launch waitlist",
      headline: "Stop writing estimates at night.",
      lead:
        "Describe the job and your prices on your phone. Vela turns your voice note into an itemized estimate you can review before you leave.",
      primaryCta: { label: "Join the waitlist", href: "/#waitlist" },
      demoLabel: "Watch the 24-second demo",
    },

    // -----------------------------------------------------------------------
    // Social Proof — disabled. No invented traction.
    // -----------------------------------------------------------------------
    socialProof: {
      enabled: false,
      logos: [],
      metrics: [],
      testimonials: [],
    },

    // -----------------------------------------------------------------------
    // Features
    // -----------------------------------------------------------------------
    features: {
      enabled: true,
      headline: "From voice note to written estimate",
      subheadline:
        "Record the details while you’re still on site. Check the estimate before you send it.",
      layout: "list",
      items: [
        {
          icon: "mic",
          title: "Talk: describe the job in a voice note",
          description: "Capture the job as a voice note while you’re still there.",
        },
        {
          icon: "file-text",
          title: "Review: Vela turns it into an itemized quote",
          description: "Turn that note into a professional quote you can review.",
        },
        {
          icon: "send",
          title: "Share the estimate",
          description: "Share a link by text or WhatsApp, or attach the PDF to an email.",
        },
      ],
    },

    // -----------------------------------------------------------------------
    // Pricing — disabled. Cost is undecided.
    // -----------------------------------------------------------------------
    pricing: {
      enabled: false,
      headline: "",
      showBillingToggle: false,
      defaultInterval: "monthly",
      tiers: [],
    },

    // -----------------------------------------------------------------------
    // FAQ
    // -----------------------------------------------------------------------
    faq: {
      enabled: true,
      headline: "Straight answers",
      subheadline: "Pre-launch. No spin.",
      items: [
        {
          question: "What is Vela?",
          answer:
            "Vela turns a voice note about a job into an itemized estimate you can review on your phone.",
        },
        {
          question: "Can I check the prices before sending?",
          answer: "Yes. You can edit quantities and prices and review the total before sharing the estimate.",
        },
        {
          question: "How do I share an estimate?",
          answer: "Share a link by text or WhatsApp, or attach the PDF to an email.",
        },
        {
          question: "Who’s it for?",
          answer:
            "Electricians, plumbers and handymen — owner-operators and small crews who quote on-site or right after.",
        },
        {
          question: "Is it live?",
          answer:
            "Not yet. Vela is pre-launch. Join the waitlist and Vela will email you when it’s ready to try.",
        },
        {
          question: "What does it cost?",
          answer: "Pricing isn’t set yet. Waitlist members hear first.",
        },
      ],
    },

    // -----------------------------------------------------------------------
    // Waitlist / CTA
    // -----------------------------------------------------------------------
    waitlist: {
      enabled: true,
      headline: "Join the waitlist",
      subheadline: "For owner-operators who quote on-site.",
      inputPlaceholder: "you@email.com",
      submitLabel: "Join the waitlist",
      successMessage: "You’re on the list. We’ll email you when you can try Vela.",
      privacyNote:
        "We’ll email you when Vela is ready to try.",
      supabaseTable: "waitlist",
    },

    // -----------------------------------------------------------------------
    // Footer
    // -----------------------------------------------------------------------
    footer: {
      enabled: true,
      brand: {
        name: "Vela",
        tagline: "Turn a voice note into a written estimate before you leave.",
      },
      linkGroups: [
        {
          heading: "On this page",
          items: [
            { label: "How it works", href: "/#features" },
            { label: "FAQ", href: "/#faq" },
            { label: "Waitlist", href: "/#waitlist" },
          ],
        },
        {
          heading: "Electricians",
          items: [
            {
              label: "Voice to quote for electricians",
              href: "/voice-to-quote-electricians",
            },
            {
              label: "Free electrical estimate template",
              href: "/electrical-estimate-template",
            },
          ],
        },
      ],
      socials: [],
      legal: {
        privacyHref: "/privacy",
        termsHref: "/terms",
        cookiesHref: "/cookies",
      },
      copyright: `© ${new Date().getFullYear()} Vela`,
    },
  },
};

export default siteConfig;
