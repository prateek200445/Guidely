"use client"

import { useState } from "react"
import { useParams } from "next/navigation"
import { Navigation } from "@/components/guidely/navigation"
import { mentors } from "@/lib/mock-data"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { BookingModal } from "@/components/mentors/booking-modal"
import { Star, Calendar, MapPin, Phone, Mail } from "lucide-react"
import Link from "next/link"

export default function MentorDetailPage() {
  const params = useParams()
  const mentorId = params.id as string
  const [showBooking, setShowBooking] = useState(false)

  const mentor = mentors.find((m) => m.id === mentorId)

  if (!mentor) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <main className="container mx-auto px-6 lg:px-10 py-10">
          <div className="text-center py-20">
            <p className="text-muted-foreground text-lg">Mentor not found</p>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="container mx-auto px-6 lg:px-10 py-10">
        {/* Back Link */}
        <Link href="/mentors" className="text-primary text-sm font-medium mb-6 hover:underline">
          ← Back to Mentors
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Profile */}
          <div className="lg:col-span-2">
            <div className="soft-card rounded-2xl p-8">
              {/* Header */}
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h1 className="text-4xl font-serif font-bold text-foreground mb-2">{mentor.name}</h1>
                  <p className="text-lg text-muted-foreground mb-2">{mentor.title}</p>
                  <p className="text-sm text-muted-foreground">{mentor.college}</p>
                </div>
                <Badge 
                  className={`text-sm ${mentor.available ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}
                  variant="outline"
                >
                  {mentor.available ? "Available" : "Busy"}
                </Badge>
              </div>

              {/* Rating Section */}
              <div className="mb-8 pb-8 border-b border-border">
                <div className="flex items-center gap-4 mb-3">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-5 h-5 ${i < Math.floor(mentor.rating) ? "fill-yellow-400 text-yellow-400" : "text-border"}`}
                      />
                    ))}
                  </div>
                  <span className="text-lg font-semibold text-foreground">{mentor.rating}</span>
                  <span className="text-muted-foreground">({mentor.reviews} reviews)</span>
                </div>
                <p className="text-muted-foreground text-sm">{mentor.sessions}+ sessions completed</p>
              </div>

              {/* Specialization */}
              <div className="mb-8">
                <h2 className="text-lg font-serif font-bold text-foreground mb-3">Specialization</h2>
                <Badge className="text-sm border-primary/30 text-primary bg-primary/10">
                  {mentor.specialization}
                </Badge>
              </div>

              {/* Languages */}
              <div className="mb-8">
                <h2 className="text-lg font-serif font-bold text-foreground mb-3">Languages</h2>
                <div className="flex flex-wrap gap-2">
                  {mentor.languages.map((lang) => (
                    <Badge key={lang} variant="outline" className="border-border text-muted-foreground">
                      {lang}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* About Section */}
              <div className="mb-8">
                <h2 className="text-lg font-serif font-bold text-foreground mb-3">About</h2>
                <p className="text-muted-foreground leading-relaxed">
                  {mentor.name} is a highly experienced {mentor.title.toLowerCase()} with expertise in {mentor.specialization.toLowerCase()}. 
                  With {mentor.sessions}+ successful sessions and a {mentor.rating} star rating, they provide personalized guidance tailored to each student's needs.
                </p>
              </div>

              {/* Experience */}
              <div className="mb-8">
                <h2 className="text-lg font-serif font-bold text-foreground mb-3">Experience</h2>
                <div className="space-y-3">
                  <p className="text-muted-foreground flex items-center gap-2">
                    <span className="text-primary font-semibold">★</span> {mentor.sessions}+ coaching sessions
                  </p>
                  <p className="text-muted-foreground flex items-center gap-2">
                    <span className="text-primary font-semibold">★</span> {mentor.reviews} verified reviews from students
                  </p>
                  <p className="text-muted-foreground flex items-center gap-2">
                    <span className="text-primary font-semibold">★</span> Specializing in {mentor.specialization}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar - Booking Card */}
          <div>
            <div className="soft-card rounded-2xl p-6 sticky top-20 h-fit">
              {/* Fee */}
              <div className="mb-6">
                <p className="text-sm text-muted-foreground mb-1">Consultation Fee</p>
                <p className="text-3xl font-serif font-bold text-foreground">{mentor.fee}</p>
              </div>

              {/* Booking Button */}
              <Button
                onClick={() => setShowBooking(true)}
                disabled={!mentor.available}
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg mb-3"
              >
                <Calendar className="w-4 h-4 mr-2" />
                Book Appointment
              </Button>

              {/* Chat Button */}
              <Link href={`/mentors/${mentor.id}/chat`} className="block">
                <Button
                  variant="outline"
                  className="w-full rounded-lg"
                >
                  Send Message
                </Button>
              </Link>

              {/* Contact Info */}
              <div className="mt-6 pt-6 border-t border-border space-y-3">
                <div className="flex items-center gap-3 text-sm">
                  <Phone className="w-4 h-4 text-muted-foreground" />
                  <span className="text-muted-foreground">+91 9876543210</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Mail className="w-4 h-4 text-muted-foreground" />
                  <span className="text-muted-foreground text-xs break-all">contact@mentor.com</span>
                </div>
              </div>

              {/* Info Banner */}
              {!mentor.available && (
                <div className="mt-6 p-3 bg-yellow-100 border border-yellow-300 rounded-lg text-xs text-yellow-800">
                  Currently unavailable. Book now for future slots.
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Booking Modal */}
      {showBooking && (
        <BookingModal 
          mentor={mentor} 
          onClose={() => setShowBooking(false)} 
        />
      )}
    </div>
  )
}
