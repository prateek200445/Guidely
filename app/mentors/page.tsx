"use client"

import { useState } from "react"
import { Navigation } from "@/components/guidely/navigation"
import { mentors } from "@/lib/mock-data"
import { MentorCard } from "@/components/mentors/mentor-card"
import { MentorFilters } from "@/components/mentors/mentor-filters"
import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"

const specializations = [
  "All",
  "Engineering & JEE Guidance",
  "Medical Career Guidance",
  "Commerce & CA Preparation",
  "Software & AI Careers",
  "Student Mental Health & Stress",
  "Civil Services Preparation"
]

const fees = ["All", "Free", "₹150/session", "₹200/session", "₹250/session", "₹300/session"]

export default function MentorsPage() {
  const [search, setSearch] = useState("")
  const [selectedSpec, setSelectedSpec] = useState("All")
  const [selectedFee, setSelectedFee] = useState("All")
  const [selectedAvailability, setSelectedAvailability] = useState<"all" | "available">("all")

  const filtered = mentors.filter((mentor) => {
    const matchesSearch = 
      mentor.name.toLowerCase().includes(search.toLowerCase()) ||
      mentor.specialization.toLowerCase().includes(search.toLowerCase()) ||
      mentor.title.toLowerCase().includes(search.toLowerCase())
    
    const matchesSpec = selectedSpec === "All" || mentor.specialization === selectedSpec
    
    let matchesFee = selectedFee === "All"
    if (selectedFee !== "All") {
      matchesFee = mentor.fee === selectedFee
    }

    const matchesAvailability = selectedAvailability === "all" || mentor.available

    return matchesSearch && matchesSpec && matchesFee && matchesAvailability
  })

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="container mx-auto px-6 lg:px-10 py-10">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl lg:text-4xl font-serif font-bold text-foreground mb-2">Expert Mentors</h1>
          <p className="text-muted-foreground">Connect with experienced mentors for personalized guidance and counseling</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar Filters */}
          <div className="lg:col-span-1">
            <MentorFilters
              specializations={specializations}
              selectedSpec={selectedSpec}
              onSpecChange={setSelectedSpec}
              fees={fees}
              selectedFee={selectedFee}
              onFeeChange={setSelectedFee}
              selectedAvailability={selectedAvailability}
              onAvailabilityChange={setSelectedAvailability}
            />
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Search */}
            <div className="mb-6">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search mentors by name, specialization..."
                  className="pl-10 bg-card border-border rounded-xl"
                />
              </div>
            </div>

            {/* Results */}
            {filtered.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground text-lg">No mentors found matching your criteria</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {filtered.map((mentor) => (
                  <MentorCard key={mentor.id} mentor={mentor} />
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
