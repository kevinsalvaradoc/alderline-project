"use client"

import { ThemeProvider as NextThemesProvider } from "next-themes"

/** Light and dark themes via a `.dark` class on <html>; follows the OS by default */
function ThemeProvider({
  children,
  ...props
}: React.ComponentProps<typeof NextThemesProvider>) {
  return (
    <NextThemesProvider
      attribute="class"
      // Brief v2: one light customer-facing theme
      forcedTheme="light"
      defaultTheme="light"
      enableSystem={false}
      disableTransitionOnChange
      {...props}
    >
      {children}
    </NextThemesProvider>
  )
}

export { ThemeProvider }
