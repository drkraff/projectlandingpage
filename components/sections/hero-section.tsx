"use client"

import { useRef, type ReactNode } from "react"
import Link from "next/link"
import Image from "next/image"
import { ArrowRight, CirclePlay } from "lucide-react"
import { track } from "@vercel/analytics"
import { Button } from "@/components/ui/button"
import { TradeMarks } from "@/components/marketing-art"
import { HeroDemo, type DemoHandle } from "@/components/sections/hero-demo"
import siteConfig from "@/lib/site.config"

function Headline({ text }: { text: string }) {
  const words = text.trim().split(/\s+/)
  const last = words.pop() ?? ""
  const rest = words.join(" ")
  return (
    <h1 className="max-w-3xl font-sans text-balance text-[2.15rem] font-semibold leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
      {rest && <>{rest} </>}
      <span className="text-primary">{last}</span>
    </h1>
  )
}

interface HeroProps {
  headline?: string
  lead?: string
  children?: ReactNode
}

export function HeroSection({ headline, lead, children }: HeroProps) {
  const demo = useRef<DemoHandle>(null)
  const hero = siteConfig.sections.hero
  if (!hero.enabled) return null

  return (
    <section className="relative px-4 pb-12 pt-22 md:px-6 md:pb-16 md:pt-32">
      <div className="relative mx-auto grid max-w-5xl lg:grid-cols-[minmax(0,1fr)_18.5rem] lg:grid-rows-[auto_1fr] lg:gap-x-12">
        <div className="min-w-0 animate-fade-up lg:pt-6">
          {hero.badge && (
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-sm font-medium text-muted-foreground md:mb-8">
              <span aria-hidden className="size-1.5 rounded-full bg-primary" />
              {hero.badge}
            </span>
          )}
          <Headline text={headline ?? hero.headline} />
          <p className="mt-4 max-w-xl text-base leading-relaxed text-pretty text-muted-foreground md:mt-6 md:text-lg">
            {lead ?? hero.lead}
          </p>
          <div className="mt-5 flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-4 md:mt-8">
            <Button asChild size="lg" className="h-12 rounded-full px-6 font-semibold focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background">
              <Link href={hero.primaryCta.href} onClick={() => track("cta_click", { location: "hero" })}>
                {hero.primaryCta.label}
                <ArrowRight className="ms-2 size-4" aria-hidden />
              </Link>
            </Button>
            <Button
              type="button"
              variant="ghost"
              className="h-12 cursor-pointer gap-2 rounded-full px-4 font-semibold focus-visible:ring-primary"
              aria-controls="vela-demo-video"
              onClick={() => demo.current?.watch()}
            >
              <CirclePlay className="size-5 text-primary" aria-hidden />
              {hero.demoLabel}
            </Button>
          </div>
          {hero.socialProofLine && <p className="mt-6 text-sm text-muted-foreground">{hero.socialProofLine}</p>}
        </div>

        <div className="mx-auto mt-6 w-full min-w-0 max-w-[18.5rem] animate-fade-up lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-0">
          <HeroDemo ref={demo} />
        </div>

        <div className="mt-8 lg:col-start-1 lg:row-start-2 lg:mt-10">
          {children ?? <TradeMarks linkElectrician eager className="justify-center lg:justify-start" />}
        </div>

        {/* Optional configured media stays below the hero copy. */}
        {hero.media && (
          <div
            className="animate-fade-up mt-20 lg:col-span-2"
            style={{ animationDelay: "600ms" }}
          >
            <div className="relative overflow-hidden border border-border/50 bg-card shadow-2xl shadow-black/40">
              {/* Left-edge orange accent bar */}
              <div
                aria-hidden
                className="absolute inset-y-0 left-0 w-0.5 bg-primary"
              />
              {hero.media.type === "image" ? (
                <Image
                  src={hero.media.image.src}
                  alt={hero.media.image.alt}
                  width={hero.media.image.width}
                  height={hero.media.image.height}
                  className="w-full object-cover"
                  priority
                />
              ) : (
                <video
                  src={hero.media.src}
                  poster={hero.media.poster}
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="w-full"
                />
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
