"use client"

import Link from "next/link"
import { Navigation } from "@/components/guidely/navigation"
import { HeroSection } from "@/components/guidely/hero-section"
import { DashboardPanel } from "@/components/guidely/dashboard-panel"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <HeroSection />
        <section className="container mx-auto px-6 lg:px-10 pb-16 lg:pb-24">
          <DashboardPanel />
        </section>
      </main>
    </div>
  )
}
