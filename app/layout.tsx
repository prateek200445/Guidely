import React from "react"
import type { Metadata, Viewport } from "next"
import { Playfair_Display, Inter } from "next/font/google"
import { AuthGuard } from "@/components/guidely/auth-guard"
import { UserProvider } from "@/lib/user-context"

import "./globals.css"

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
})
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

export const metadata: Metadata = {
  title: "Guidely - Navigate Your Future, Creatively",
  description:
    "AI powered guidance for your unique journey. Explore courses, career paths, mentors, and more with Guidely.",
  keywords: ["career guidance", "AI counseling", "education", "courses", "mentors", "career paths"],
}

export const viewport: Viewport = {
  themeColor: "#f5efe9",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${playfair.variable} ${inter.variable} font-sans antialiased`}>
        <UserProvider>
          <AuthGuard>{children}</AuthGuard>
        </UserProvider>
      </body>
    </html>
  )
}
