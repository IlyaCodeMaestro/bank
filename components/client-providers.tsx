'use client'

import { Toaster } from "@/components/ui/toaster"
import { Analytics } from "@vercel/analytics/next"

export function ClientProviders() {
  return (
    <>
      <Toaster />
      <Analytics />
    </>
  )
}

