"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, BookOpen, GraduationCap, Sparkles, Users } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden py-16 md:py-24">
      {/* Background Pattern */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,hsl(var(--primary)/0.15),transparent)]" />
      </div>

      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-sm font-medium text-primary">
            <Sparkles className="h-4 w-4" />
            Your Career Journey Starts Here
          </div>

          <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl">
            Discover Your Path{" "}
            <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              After Class 10
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground md:text-xl">
            Explore thousands of courses, exams, certifications, and training programs across Science, Commerce, Arts, Vocational, Skill-based, and Sports domains. Find the perfect path tailored to your interests and goals.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button size="lg" className="gap-2">
              <BookOpen className="h-5 w-5" />
              Explore All Paths
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline" className="gap-2 bg-transparent">
              <Users className="h-5 w-5" />
              Talk to AI Counsellor
            </Button>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-2 gap-8 md:grid-cols-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-foreground md:text-4xl">500+</div>
              <div className="mt-1 text-sm text-muted-foreground">Courses</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-foreground md:text-4xl">200+</div>
              <div className="mt-1 text-sm text-muted-foreground">Entrance Exams</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-foreground md:text-4xl">10K+</div>
              <div className="mt-1 text-sm text-muted-foreground">Colleges</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-foreground md:text-4xl">50K+</div>
              <div className="mt-1 text-sm text-muted-foreground">Students Guided</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
