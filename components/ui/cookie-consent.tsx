"use client"

import { useSyncExternalStore } from "react"
import { Button } from "@/components/ui/button"

const STORAGE_KEY = "cookie-consent"
const CHANGE_EVENT = "cookie-consent-changed"

function subscribe(onStoreChange: () => void) {
  window.addEventListener(CHANGE_EVENT, onStoreChange)
  window.addEventListener("storage", onStoreChange)
  return () => {
    window.removeEventListener(CHANGE_EVENT, onStoreChange)
    window.removeEventListener("storage", onStoreChange)
  }
}

function getSnapshot() {
  return !localStorage.getItem(STORAGE_KEY)
}

function getServerSnapshot() {
  return false
}

export function CookieConsent() {
  const visible = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)

  function accept() {
    localStorage.setItem(STORAGE_KEY, "accepted")
    window.dispatchEvent(new Event("cookie-consent-accepted"))
    window.dispatchEvent(new Event(CHANGE_EVENT))
  }

  function decline() {
    localStorage.setItem(STORAGE_KEY, "declined")
    window.dispatchEvent(new Event(CHANGE_EVENT))
  }

  if (!visible) return null

  return (
    <div
      id="cookie-consent"
      role="dialog"
      aria-label="Cookie consent"
      aria-live="polite"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-card"
    >
      <div className="mx-auto flex max-w-5xl flex-col gap-2 px-4 py-3 sm:flex-row sm:gap-4 sm:py-4 sm:items-center sm:justify-between md:px-6">
        <p className="font-sans text-sm leading-5 text-foreground">
          We save your cookie choice. Vercel analytics run only if you accept.{" "}
          <a
            href="/cookies"
            className="underline underline-offset-2 transition-colors hover:text-foreground"
          >
            Cookie policy
          </a>
        </p>
        <div className="grid shrink-0 grid-cols-2 items-center gap-3 sm:flex">
          <Button
            variant="outline"
            size="sm"
            onClick={decline}
            className="h-11 cursor-pointer rounded-full border-[#6e6e6e] bg-transparent px-4 font-sans text-sm font-medium text-foreground hover:bg-background"
          >
            Decline
          </Button>
          <Button
            size="sm"
            onClick={accept}
            className="h-11 cursor-pointer rounded-full bg-primary px-4 font-sans text-sm font-semibold text-primary-foreground hover:bg-primary/90"
          >
            Accept
          </Button>
        </div>
      </div>
    </div>
  )
}
