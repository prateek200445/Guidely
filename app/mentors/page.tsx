"use client"

import { useState } from "react"
import Link from "next/link"
import { Navigation } from "@/components/guidely/navigation"
import { mentors } from "@/lib/mock-data"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Search, Star, MessageCircle, Calendar, MapPin, Globe,
  Users, Filter, X,
} from "lucide-react"

const specializations = [
  "All",
  "Engineering & JEE Guidance",
  "Medical Career Guidance",
  "Commerce & CA Preparation",
  "Software & AI Careers",
  "Student Mental Health & Stress",
  "Civil Services Preparation",
]

const feeFilters = ["All", "Free", "₹150/session", "₹200/session", "₹250/session", "₹300/session"]

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <Star
          key={s}
          className={`w-3.5 h-3.5 ${
            s <= Math.floor(rating)
              ? "fill-amber-400 text-amber-400"
              : s - rating < 1 && s - rating > 0
              ? "fill-amber-200 text-amber-300"
              : "text-muted-foreground/30 fill-muted-foreground/10"
          }`}
        />
      ))}
    </div>
  )
}

function MentorInitials({ name }: { name: string }) {
  const parts = name.replace("Dr. ", "").split(" ")
  return parts
    .slice(0, 2)
    .map((p) => p[0])
    .join("")
    .toUpperCase()
}

const specializationColors: Record<string, string> = {
  "Engineering & JEE Guidance": "bg-blue-50 text-blue-700 border-blue-200",
  "Medical Career Guidance": "bg-green-50 text-green-700 border-green-200",
  "Commerce & CA Preparation": "bg-amber-50 text-amber-700 border-amber-200",
  "Software & AI Careers": "bg-purple-50 text-purple-700 border-purple-200",
  "Student Mental Health & Stress": "bg-teal-50 text-teal-700 border-teal-200",
  "Civil Services Preparation": "bg-orange-50 text-orange-700 border-orange-200",
}

const initailsBg: Record<string, string> = {
  "Engineering & JEE Guidance": "bg-blue-100 text-blue-700",
  "Medical Career Guidance": "bg-green-100 text-green-700",
  "Commerce & CA Preparation": "bg-amber-100 text-amber-700",
  "Software & AI Careers": "bg-purple-100 text-purple-700",
  "Student Mental Health & Stress": "bg-teal-100 text-teal-700",
  "Civil Services Preparation": "bg-orange-100 text-orange-700",
}

export default function MentorsPage() {
  const [search, setSearch] = useState("")
  const [selectedSpec, setSelectedSpec] = useState("All")
  const [selectedFee, setSelectedFee] = useState("All")
  const [showMobileFilter, setShowMobileFilter] = useState(false)

  const filtered = mentors.filter((m) => {
    const matchesSearch =
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.specialization.toLowerCase().includes(search.toLowerCase()) ||
      m.title.toLowerCase().includes(search.toLowerCase()) ||
      m.college.toLowerCase().includes(search.toLowerCase())
    const matchesSpec = selectedSpec === "All" || m.specialization === selectedSpec
    const matchesFee = selectedFee === "All" || m.fee === selectedFee
    return matchesSearch && matchesSpec && matchesFee
  })

  const clearFilters = () => {
    setSelectedSpec("All")
    setSelectedFee("All")
    setSearch("")
  }

  const hasActiveFilters = selectedSpec !== "All" || selectedFee !== "All" || search !== ""

  function FilterSidebar() {
    return (
      <div className="flex flex-col gap-6">
        <div>
          <h3 className="font-semibold text-foreground mb-3 text-sm">Specialization</h3>
          <div className="flex flex-col gap-1.5">
            {specializations.map((spec) => (
              <button
                key={spec}
                type="button"
                onClick={() => setSelectedSpec(spec)}
                className={`text-left text-sm px-4 py-2.5 rounded-xl border transition-all ${
                  selectedSpec === spec
                    ? "border-primary bg-primary/10 text-foreground font-medium"
                    : "border-border text-muted-foreground hover:border-primary/40 hover:text-foreground bg-transparent"
                }`}
              >
                {spec}
              </button>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-semibold text-foreground mb-3 text-sm">Consultation Fee</h3>
          <div className="flex flex-col gap-1.5">
            {feeFilters.map((fee) => (
              <button
                key={fee}
                type="button"
                onClick={() => setSelectedFee(fee)}
                className={`text-left text-sm px-4 py-2.5 rounded-xl border transition-all ${
                  selectedFee === fee
                    ? "border-primary bg-primary/10 text-foreground font-medium"
                    : "border-border text-muted-foreground hover:border-primary/40 hover:text-foreground bg-transparent"
                }`}
              >
                {fee}
              </button>
            ))}
          </div>
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={clearFilters}
            className="flex items-center gap-2 text-sm text-primary hover:text-primary/80 transition-colors"
          >
            <X className="w-3.5 h-3.5" />
            Clear all filters
          </button>
        )}
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="container mx-auto px-6 lg:px-10 py-10">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl lg:text-4xl font-serif font-bold text-foreground mb-2">
            Expert Mentors
          </h1>
          <p className="text-muted-foreground">
            Connect with experienced mentors for personalized guidance and counseling
          </p>
        </div>

        <div className="flex gap-8">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block w-64 shrink-0">
            <div className="soft-card rounded-2xl p-5 sticky top-20">
              <FilterSidebar />
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1 min-w-0">
            {/* Search + Mobile Filter Toggle */}
            <div className="flex gap-3 mb-5">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search mentors by name, specialization..."
                  className="pl-11 bg-card border-border rounded-xl h-11"
                />
              </div>
              <Button
                variant="outline"
                onClick={() => setShowMobileFilter(!showMobileFilter)}
                className="lg:hidden border-border text-foreground bg-card rounded-xl h-11 px-4"
              >
                <Filter className="w-4 h-4 mr-2" />
                Filters
                {hasActiveFilters && (
                  <span className="ml-1 w-2 h-2 rounded-full bg-primary inline-block" />
                )}
              </Button>
            </div>

            {/* Mobile Filter Panel */}
            {showMobileFilter && (
              <div className="lg:hidden soft-card rounded-2xl p-5 mb-5">
                <FilterSidebar />
              </div>
            )}

            {/* Active Filter Pills */}
            {hasActiveFilters && (
              <div className="flex flex-wrap gap-2 mb-4">
                {selectedSpec !== "All" && (
                  <span className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full bg-primary/10 text-foreground border border-primary/20">
                    {selectedSpec}
                    <button type="button" onClick={() => setSelectedSpec("All")}>
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
                {selectedFee !== "All" && (
                  <span className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full bg-primary/10 text-foreground border border-primary/20">
                    {selectedFee}
                    <button type="button" onClick={() => setSelectedFee("All")}>
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
              </div>
            )}

            {/* Results Count */}
            <p className="text-sm text-muted-foreground mb-5">
              Showing <span className="font-semibold text-foreground">{filtered.length}</span> mentor{filtered.length !== 1 ? "s" : ""}
            </p>

            {/* Mentor Grid */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
              {filtered.map((mentor) => (
                <div
                  key={mentor.id}
                  className="soft-card rounded-2xl p-6 flex flex-col transition-all"
                >
                  {/* Card Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold shrink-0 ${
                          initailsBg[mentor.specialization] ?? "bg-primary/15 text-primary"
                        }`}
                      >
                        <MentorInitials name={mentor.name} />
                      </div>
                      <div>
                        <h3 className="font-serif font-bold text-foreground leading-tight">
                          {mentor.name}
                        </h3>
                        <p className="text-sm text-muted-foreground">{mentor.title}</p>
                      </div>
                    </div>
                    <span
                      className={`text-xs px-2.5 py-1 rounded-full border font-medium shrink-0 ${
                        mentor.available
                          ? "bg-green-50 text-green-700 border-green-200"
                          : "bg-orange-50 text-orange-700 border-orange-200"
                      }`}
                    >
                      {mentor.available ? "Available" : "Busy"}
                    </span>
                  </div>

                  {/* College */}
                  <div className="flex items-center gap-1.5 text-xs text-primary font-medium mb-2.5">
                    <MapPin className="w-3 h-3 shrink-0" />
                    {mentor.college}
                  </div>

                  {/* Specialization Badge */}
                  <span
                    className={`self-start text-xs px-2.5 py-1 rounded-full border mb-3 ${
                      specializationColors[mentor.specialization] ?? "bg-primary/5 text-primary border-primary/20"
                    }`}
                  >
                    {mentor.specialization}
                  </span>

                  {/* Bio */}
                  <p className="text-xs text-muted-foreground leading-relaxed mb-3 line-clamp-2">
                    {mentor.bio}
                  </p>

                  {/* Rating */}
                  <div className="flex items-center gap-2 mb-2">
                    <StarRating rating={mentor.rating} />
                    <span className="text-sm font-semibold text-foreground">{mentor.rating}</span>
                    <span className="text-xs text-muted-foreground">({mentor.reviews} reviews)</span>
                  </div>

                  {/* Stats */}
                  <div className="flex items-center gap-4 text-xs text-muted-foreground mb-1">
                    <span className="flex items-center gap-1">
                      <Users className="w-3 h-3" />
                      {mentor.sessions}+ sessions
                    </span>
                    <span>{mentor.experience} experience</span>
                  </div>

                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-4">
                    <Globe className="w-3 h-3" />
                    {mentor.languages.join(", ")}
                  </div>

                  {/* Fee */}
                  <div className="border-t border-border pt-4 mb-4">
                    <p className="text-xl font-bold text-foreground">{mentor.fee}</p>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3 mt-auto">
                    <Link href={`/mentors/${mentor.id}/chat`} className="flex-1">
                      <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl text-sm">
                        <MessageCircle className="w-4 h-4 mr-2" />
                        Chat
                      </Button>
                    </Link>
                    <Link href={`/mentors/${mentor.id}/book`} className="flex-1">
                      <Button
                        variant="outline"
                        className="w-full border-border text-foreground hover:bg-secondary rounded-xl bg-transparent text-sm"
                      >
                        <Calendar className="w-4 h-4 mr-2" />
                        Book
                      </Button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            {/* Empty State */}
            {filtered.length === 0 && (
              <div className="text-center py-20">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Search className="w-8 h-8 text-primary/50" />
                </div>
                <h3 className="font-semibold text-foreground mb-1">No mentors found</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Try adjusting your search or filters
                </p>
                <Button variant="outline" onClick={clearFilters} className="rounded-xl bg-transparent">
                  Clear filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
