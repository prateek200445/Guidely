"use client"

import Link from "next/link"
import { mentors } from "@/lib/mock-data"
import { MentorCard } from "./mentor-card"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

/**
 * Mentor Preview Component
 * Displays a subset of featured mentors for homepage or dashboard
 * Can be used to showcase top-rated or available mentors
 */
export function MentorPreview() {
  // Show only available mentors, limited to 3
  const featuredMentors = mentors
    .filter((m) => m.available)
    .slice(0, 3)

  return (
    <section className="py-12">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-serif font-bold text-foreground mb-2">Expert Mentors</h2>
          <p className="text-muted-foreground">Get personalized guidance from experienced counselors</p>
        </div>
        <Link href="/mentors">
          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
            View All Mentors
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {featuredMentors.map((mentor) => (
          <MentorCard key={mentor.id} mentor={mentor} />
        ))}
      </div>
    </section>
  )
}
