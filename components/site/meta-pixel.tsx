"use client"

import { useEffect, useRef } from "react"
import Script from "next/script"
import { usePathname } from "next/navigation"

const pixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID

/**
 * Meta Pixel, only when NEXT_PUBLIC_META_PIXEL_ID is set (brief v2).
 * - Automatic form-data collection is off (`autoConfig` false) and no
 *   advanced-matching data is passed to `init`; also keep Automatic Advanced
 *   Matching switched off in Events Manager.
 * - A browser Global Privacy Control signal revokes consent, so nothing is sent.
 * - PageView fires on the first load and on each client-side navigation.
 *   Lead is sent from the estimate form after an accepted inquiry (lib/analytics.ts).
 */
export function MetaPixel() {
  const pathname = usePathname()
  const first = useRef(true)

  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    window.fbq?.("track", "PageView")
  }, [pathname])

  if (!pixelId || !/^\d+$/.test(pixelId)) return null
  return (
    <Script id="meta-pixel" strategy="afterInteractive">
      {[
        "!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');",
        "if(navigator.globalPrivacyControl){fbq('consent','revoke');}",
        `fbq('set','autoConfig',false,'${pixelId}');`,
        `fbq('init','${pixelId}');`,
        "fbq('track','PageView');",
      ].join("")}
    </Script>
  )
}
