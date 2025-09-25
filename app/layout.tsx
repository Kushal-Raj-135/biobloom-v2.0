import type React from "react"
import type { Metadata } from "next"
import { Space_Grotesk, DM_Sans } from "next/font/google"
import { LanguageProvider } from "@/components/language-provider"
import "./globals.css"

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-space-grotesk",
})

const dmSans = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-dm-sans",
})

export const metadata: Metadata = {
  title: "BioBloom - AI-Powered Agricultural Platform",
  description: "Empowering Indian farmers with intelligent AI-driven solutions for sustainable agriculture",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${dmSans.variable} antialiased`}>
      <body className="font-sans">
        {/* Wrapped children with LanguageProvider for global translation context */}
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  )
}
