import localFont from "next/font/local"

export const satoshi = localFont({
  src: [
    {
      path: "../app/fonts/Satoshi-Variable.woff2",
      weight: "300 900",
      style: "normal",
    },
  ],
  variable: "--font-satoshi",
  display: "swap",
})

export const gambetta = localFont({
  src: [
    {
      path: "../app/fonts/Gambetta-Variable.woff2",
      weight: "300 700",
      style: "normal",
    },
  ],
  variable: "--font-gambetta",
  display: "swap",
  adjustFontFallback: "Times New Roman",
  fallback: ["Georgia", "Times New Roman", "serif"],
})
