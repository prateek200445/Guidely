"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"

function IllustrationCircle() {
  return (
    <div className="relative w-48 h-48 lg:w-64 lg:h-64 animate-float">
      <div className="absolute inset-0 rounded-full bg-card border border-border shadow-lg flex items-center justify-center overflow-hidden">
        <svg viewBox="0 0 200 200" className="w-40 h-40 lg:w-52 lg:h-52" fill="none" stroke="hsl(350 50% 75%)" strokeWidth="1.2">
          <rect x="60" y="70" width="40" height="28" rx="2" />
          <path d="M55 98 h50" />
          <line x1="66" y1="78" x2="88" y2="78" />
          <line x1="66" y1="84" x2="82" y2="84" />
          <line x1="66" y1="90" x2="92" y2="90" />
          <circle cx="140" cy="50" r="12" />
          <path d="M134 46 c2-4 10-4 12 0" />
          <path d="M134 54 c2 4 10 4 12 0" />
          <line x1="140" y1="44" x2="140" y2="38" />
          <line x1="100" y1="80" x2="128" y2="52" strokeDasharray="3 3" />
          <line x1="140" y1="62" x2="140" y2="100" strokeDasharray="3 3" />
          <rect x="30" y="120" width="30" height="22" rx="1" />
          <line x1="45" y1="120" x2="45" y2="142" />
          <line x1="35" y1="127" x2="43" y2="127" />
          <line x1="47" y1="127" x2="55" y2="127" />
          <line x1="35" y1="133" x2="43" y2="133" />
          <line x1="47" y1="133" x2="55" y2="133" />
          <circle cx="130" cy="110" r="6" />
          <circle cx="155" cy="130" r="6" />
          <circle cx="120" cy="145" r="6" />
          <line x1="136" y1="112" x2="149" y2="128" />
          <line x1="149" y1="134" x2="126" y2="143" />
          <line x1="120" y1="139" x2="126" y2="114" />
          <circle cx="80" cy="50" r="3" fill="hsl(350 50% 75%)" stroke="none" opacity="0.3" />
          <circle cx="165" cy="80" r="2" fill="hsl(350 50% 75%)" stroke="none" opacity="0.3" />
          <circle cx="50" cy="105" r="2.5" fill="hsl(350 50% 75%)" stroke="none" opacity="0.3" />
          <path d="M70 150 l15 -8 l15 8 l-15 8 z" />
          <line x1="85" y1="150" x2="85" y2="165" />
          <path d="M78 153 v8 c0 4 14 4 14 0 v-8" />
        </svg>
      </div>
    </div>
  )
}

export function HeroSection() {
  return (
    <section className="relative py-10 lg:py-16 overflow-hidden">
      <div className="container mx-auto px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12">
          <div className="flex-1 max-w-xl">
            <div className="inline-block mb-4">
              <span className="inline-block px-4 py-1.5 rounded-full bg-primary/20 text-sm font-medium text-foreground italic font-serif">
                {"Enjoy Your..."}
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-foreground leading-tight text-balance mb-4">
              {"Let's Navigate Your Future, Creatively"}
            </h1>
            <p className="text-base lg:text-lg text-muted-foreground mb-8 leading-relaxed">
              AI powered guidance for your unique journey
            </p>
            <Link href="/guidance/assessment">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 py-5 rounded-full text-base shadow-md transition-all hover:shadow-lg"
              >
                Get Started
              </Button>
            </Link>
          </div>
          <div className="flex-shrink-0">
            <IllustrationCircle />
          </div>
        </div>
      </div>
    </section>
  )
}
