"use client"

import { useState } from "react"
import { useParams } from "next/navigation"
import Link from "next/link"
import { Navigation } from "@/components/guidely/navigation"
import { mentors } from "@/lib/mock-data"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Star, MapPin, Globe, Video, Phone, MessageCircle,
  ArrowLeft, CheckCircle, Calendar, Clock, ChevronRight,
} from "lucide-react"

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <Star
          key={s}
          className={`w-3.5 h-3.5 ${
            s <= Math.floor(rating)
              ? "fill-amber-400 text-amber-400"
              : "text-muted-foreground/30 fill-muted-foreground/10"
          }`}
        />
      ))}
    </div>
  )
}

function getInitials(name: string) {
  return name
    .replace("Dr. ", "")
    .split(" ")
    .slice(0, 2)
    .map((p) => p[0])
    .join("")
    .toUpperCase()
}

const initailsBg: Record<string, string> = {
  "Engineering & JEE Guidance": "bg-blue-100 text-blue-700",
  "Medical Career Guidance": "bg-green-100 text-green-700",
  "Commerce & CA Preparation": "bg-amber-100 text-amber-700",
  "Software & AI Careers": "bg-purple-100 text-purple-700",
  "Student Mental Health & Stress": "bg-teal-100 text-teal-700",
  "Civil Services Preparation": "bg-orange-100 text-orange-700",
}

const sessionTypes = [
  { id: "video", label: "Video Call", icon: Video, desc: "45 min face-to-face session" },
  { id: "audio", label: "Phone Call", icon: Phone, desc: "45 min audio session" },
  { id: "chat", label: "Chat Session", icon: MessageCircle, desc: "Async text-based session" },
]

const timeSlots = [
  "09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM",
  "11:00 AM", "11:30 AM", "12:00 PM", "02:00 PM",
  "02:30 PM", "03:00 PM", "04:00 PM", "05:00 PM",
  "06:00 PM", "07:00 PM", "07:30 PM", "08:00 PM",
]

const unavailableSlots = new Set(["10:00 AM", "11:30 AM", "02:30 PM", "07:00 PM"])

function getNextDays(n: number) {
  const days = []
  const now = new Date()
  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
  const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
  for (let i = 1; i <= n; i++) {
    const d = new Date(now)
    d.setDate(now.getDate() + i)
    days.push({
      key: d.toISOString().split("T")[0],
      day: dayNames[d.getDay()],
      date: d.getDate(),
      month: monthNames[d.getMonth()],
    })
  }
  return days
}

export default function MentorBookPage() {
  const params = useParams()
  const mentorId = params.id as string
  const mentor = mentors.find((m) => m.id === mentorId)

  const days = getNextDays(14)

  const [selectedDate, setSelectedDate] = useState(days[0].key)
  const [selectedTime, setSelectedTime] = useState("")
  const [selectedType, setSelectedType] = useState("video")
  const [name, setName] = useState("")
  const [notes, setNotes] = useState("")
  const [booked, setBooked] = useState(false)
  const [errors, setErrors] = useState<{ name?: string; time?: string }>({})

  const handleBook = () => {
    const newErrors: { name?: string; time?: string } = {}
    if (!name.trim()) newErrors.name = "Please enter your name."
    if (!selectedTime) newErrors.time = "Please select a time slot."
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }
    setErrors({})
    setBooked(true)
  }

  const selectedDayObj = days.find((d) => d.key === selectedDate) ?? days[0]

  if (!mentor) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="flex items-center justify-center h-[60vh] flex-col gap-4">
          <p className="text-muted-foreground">Mentor not found.</p>
          <Link href="/mentors">
            <Button variant="outline" className="rounded-xl bg-transparent">
              Back to Mentors
            </Button>
          </Link>
        </div>
      </div>
    )
  }

  if (booked) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="flex items-center justify-center min-h-[70vh] px-6">
          <div className="soft-card rounded-2xl p-8 max-w-md w-full text-center">
            <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-5">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            <h2 className="text-2xl font-serif font-bold text-foreground mb-2">Booking Confirmed!</h2>
            <p className="text-muted-foreground text-sm mb-6">
              Your session with <span className="font-semibold text-foreground">{mentor.name}</span> has been scheduled.
            </p>

            <div className="bg-card rounded-xl border border-border p-4 text-left mb-6 space-y-3">
              <div className="flex items-center gap-3 text-sm">
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                    initailsBg[mentor.specialization] ?? "bg-primary/15 text-primary"
                  }`}
                >
                  {getInitials(mentor.name)}
                </div>
                <div>
                  <p className="font-semibold text-foreground">{mentor.name}</p>
                  <p className="text-xs text-muted-foreground">{mentor.title}</p>
                </div>
              </div>
              <div className="border-t border-border pt-3 space-y-2 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Calendar className="w-4 h-4 text-primary" />
                  <span>{selectedDayObj.day}, {selectedDayObj.date} {selectedDayObj.month}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Clock className="w-4 h-4 text-primary" />
                  <span>{selectedTime}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  {selectedType === "video" ? (
                    <Video className="w-4 h-4 text-primary" />
                  ) : selectedType === "audio" ? (
                    <Phone className="w-4 h-4 text-primary" />
                  ) : (
                    <MessageCircle className="w-4 h-4 text-primary" />
                  )}
                  <span>{sessionTypes.find((t) => t.id === selectedType)?.label}</span>
                </div>
                <div className="pt-1">
                  <span className="text-xs font-semibold text-foreground">Fee: </span>
                  <span className="text-xs text-muted-foreground">{mentor.fee}</span>
                </div>
              </div>
            </div>

            <p className="text-xs text-muted-foreground mb-6">
              A confirmation link will be sent to you. Please be ready 5 minutes before the session.
            </p>

            <div className="flex flex-col gap-3">
              <Link href={`/mentors/${mentor.id}/chat`}>
                <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl">
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Chat with {mentor.name.split(" ")[0]}
                </Button>
              </Link>
              <Link href="/mentors">
                <Button variant="outline" className="w-full border-border text-foreground rounded-xl bg-transparent">
                  Browse More Mentors
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="container mx-auto px-6 lg:px-10 py-10 max-w-4xl">

        {/* Back Link */}
        <Link
          href="/mentors"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Mentors
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Left: Mentor Summary */}
          <div className="lg:col-span-1">
            <div className="soft-card rounded-2xl p-5 sticky top-20">
              <div className="flex items-center gap-3 mb-4">
                <div
                  className={`w-14 h-14 rounded-full flex items-center justify-center font-bold text-base shrink-0 ${
                    initailsBg[mentor.specialization] ?? "bg-primary/15 text-primary"
                  }`}
                >
                  {getInitials(mentor.name)}
                </div>
                <div>
                  <h3 className="font-serif font-bold text-foreground leading-tight">{mentor.name}</h3>
                  <p className="text-xs text-muted-foreground">{mentor.title}</p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 text-xs text-primary mb-2">
                <MapPin className="w-3 h-3" />
                {mentor.college}
              </div>

              <div className="flex items-center gap-2 mb-3">
                <StarRating rating={mentor.rating} />
                <span className="text-xs font-semibold text-foreground">{mentor.rating}</span>
                <span className="text-xs text-muted-foreground">({mentor.reviews})</span>
              </div>

              <p className="text-xs text-muted-foreground leading-relaxed mb-3">{mentor.bio}</p>

              <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-4">
                <Globe className="w-3 h-3" />
                {mentor.languages.join(", ")}
              </div>

              <div className="border-t border-border pt-4">
                <p className="text-xs text-muted-foreground mb-1">Session Fee</p>
                <p className="text-2xl font-bold text-foreground">{mentor.fee}</p>
                <p className="text-xs text-muted-foreground">per session (45–60 min)</p>
              </div>

              <span
                className={`inline-block mt-3 text-xs px-2.5 py-1 rounded-full border ${
                  mentor.available
                    ? "bg-green-50 text-green-700 border-green-200"
                    : "bg-orange-50 text-orange-700 border-orange-200"
                }`}
              >
                {mentor.available ? "Available for bookings" : "Currently busy — check back soon"}
              </span>
            </div>
          </div>

          {/* Right: Booking Form */}
          <div className="lg:col-span-2 flex flex-col gap-5">
            <div>
              <h1 className="text-2xl font-serif font-bold text-foreground mb-1">
                Book a Session
              </h1>
              <p className="text-sm text-muted-foreground">
                Schedule a personalized {mentor.specialization.toLowerCase()} session
              </p>
            </div>

            {/* Session Type */}
            <div className="soft-card rounded-2xl p-5">
              <h3 className="font-semibold text-foreground mb-3 text-sm">Session Type</h3>
              <div className="grid grid-cols-3 gap-3">
                {sessionTypes.map((type) => {
                  const Icon = type.icon
                  return (
                    <button
                      key={type.id}
                      type="button"
                      onClick={() => setSelectedType(type.id)}
                      className={`flex flex-col items-center gap-2 p-3 rounded-xl border transition-all text-center ${
                        selectedType === type.id
                          ? "border-primary bg-primary/10 text-foreground"
                          : "border-border text-muted-foreground hover:border-primary/40 bg-transparent"
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="text-xs font-medium">{type.label}</span>
                      <span className="text-[10px] text-muted-foreground hidden sm:block">{type.desc}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Date Selection */}
            <div className="soft-card rounded-2xl p-5">
              <h3 className="font-semibold text-foreground mb-3 text-sm">Select a Date</h3>
              <div className="flex gap-2 overflow-x-auto pb-1">
                {days.map((d) => (
                  <button
                    key={d.key}
                    type="button"
                    onClick={() => {
                      setSelectedDate(d.key)
                      setSelectedTime("")
                    }}
                    className={`flex flex-col items-center gap-0.5 px-3.5 py-3 rounded-xl border shrink-0 transition-all ${
                      selectedDate === d.key
                        ? "border-primary bg-primary/10 text-foreground"
                        : "border-border text-muted-foreground hover:border-primary/40 bg-transparent"
                    }`}
                  >
                    <span className="text-[10px] uppercase font-medium">{d.day}</span>
                    <span className="text-base font-bold">{d.date}</span>
                    <span className="text-[10px]">{d.month}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Time Slots */}
            <div className="soft-card rounded-2xl p-5">
              <h3 className="font-semibold text-foreground mb-3 text-sm">Select a Time Slot</h3>
              <div className="grid grid-cols-4 sm:grid-cols-5 gap-2">
                {timeSlots.map((slot) => {
                  const isUnavailable = unavailableSlots.has(slot)
                  return (
                    <button
                      key={slot}
                      type="button"
                      disabled={isUnavailable}
                      onClick={() => {
                        setSelectedTime(slot)
                        setErrors((e) => ({ ...e, time: undefined }))
                      }}
                      className={`text-xs px-2 py-2.5 rounded-xl border transition-all ${
                        isUnavailable
                          ? "border-border text-muted-foreground/40 bg-muted/30 cursor-not-allowed line-through"
                          : selectedTime === slot
                          ? "border-primary bg-primary/10 text-foreground font-medium"
                          : "border-border text-muted-foreground hover:border-primary/40 hover:text-foreground bg-transparent"
                      }`}
                    >
                      {slot}
                    </button>
                  )
                })}
              </div>
              {errors.time && (
                <p className="text-xs text-destructive mt-2">{errors.time}</p>
              )}
              <p className="text-xs text-muted-foreground mt-2">Strikethrough slots are already booked</p>
            </div>

            {/* Your Details */}
            <div className="soft-card rounded-2xl p-5">
              <h3 className="font-semibold text-foreground mb-4 text-sm">Your Details</h3>
              <div className="flex flex-col gap-4">
                <div>
                  <label className="text-xs font-medium text-foreground mb-1.5 block">
                    Your Name <span className="text-destructive">*</span>
                  </label>
                  <Input
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value)
                      setErrors((er) => ({ ...er, name: undefined }))
                    }}
                    placeholder="Enter your full name"
                    className="bg-card border-border rounded-xl"
                  />
                  {errors.name && (
                    <p className="text-xs text-destructive mt-1">{errors.name}</p>
                  )}
                </div>
                <div>
                  <label className="text-xs font-medium text-foreground mb-1.5 block">
                    What would you like to discuss?
                    <span className="text-muted-foreground font-normal ml-1">(optional)</span>
                  </label>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={`e.g., I need help with ${mentor.specialization.toLowerCase()} and want a personalized study plan...`}
                    rows={3}
                    className="w-full bg-card border border-input rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                  />
                </div>
              </div>
            </div>

            {/* Booking Summary + CTA */}
            <div className="soft-card rounded-2xl p-5">
              <h3 className="font-semibold text-foreground mb-3 text-sm">Booking Summary</h3>
              <div className="space-y-2 mb-5">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Mentor</span>
                  <span className="text-foreground font-medium">{mentor.name}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Date</span>
                  <span className="text-foreground font-medium">
                    {selectedDayObj.day}, {selectedDayObj.date} {selectedDayObj.month}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Time</span>
                  <span className={`font-medium ${selectedTime ? "text-foreground" : "text-muted-foreground/50"}`}>
                    {selectedTime || "Not selected"}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Type</span>
                  <span className="text-foreground font-medium">
                    {sessionTypes.find((t) => t.id === selectedType)?.label}
                  </span>
                </div>
                <div className="flex justify-between text-sm border-t border-border pt-2 mt-2">
                  <span className="text-muted-foreground font-semibold">Session Fee</span>
                  <span className="text-foreground font-bold text-base">{mentor.fee}</span>
                </div>
              </div>

              <Button
                onClick={handleBook}
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl h-11 text-sm font-medium"
              >
                <Calendar className="w-4 h-4 mr-2" />
                Confirm Booking
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>

              <p className="text-xs text-muted-foreground text-center mt-3">
                You can cancel or reschedule up to 2 hours before the session.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
