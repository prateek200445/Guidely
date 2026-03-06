"use client"

import Link from "next/link"
import { Mentor } from "@/lib/mock-data"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Star, MessageCircle, Calendar } from "lucide-react"
import Image from "next/image"

interface MentorCardProps {
  mentor: Mentor
}

export function MentorCard({ mentor }: MentorCardProps) {
  return (
    <div className="soft-card rounded-2xl p-6 flex flex-col h-full hover:shadow-md transition-shadow">
      {/* Header with availability badge */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="font-serif font-bold text-lg text-foreground">{mentor.name}</h3>
          <p className="text-sm text-muted-foreground">{mentor.title}</p>
        </div>
        <Badge 
          className={`text-xs ${mentor.available ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}
          variant="outline"
        >
          {mentor.available ? "Available" : "Busy"}
        </Badge>
      </div>

      {/* College */}
      <p className="text-xs text-muted-foreground mb-3">{mentor.college}</p>

      {/* Specialization */}
      <div className="mb-4">
        <Badge variant="outline" className="text-xs border-primary/30 text-primary">
          {mentor.specialization}
        </Badge>
      </div>

      {/* Rating and Sessions */}
      <div className="flex items-center gap-4 text-sm mb-4 pb-4 border-b border-border">
        <div className="flex items-center gap-1">
          <div className="flex items-center gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-3.5 h-3.5 ${i < Math.floor(mentor.rating) ? "fill-yellow-400 text-yellow-400" : "text-border"}`}
              />
            ))}
          </div>
          <span className="text-muted-foreground">
            {mentor.rating} ({mentor.reviews} reviews)
          </span>
        </div>
      </div>

      {/* Session Info */}
      <div className="text-xs text-muted-foreground mb-4">
        <p>{mentor.sessions}+ sessions conducted</p>
        <p>Languages: {mentor.languages.join(", ")}</p>
      </div>

      {/* Fee */}
      <div className="mb-4">
        <p className="text-lg font-serif font-bold text-foreground">
          {mentor.fee}
        </p>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3 mt-auto">
        <Link href={`/mentors/${mentor.id}/chat`} className="flex-1">
          <Button 
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg"
            size="sm"
          >
            <MessageCircle className="w-4 h-4 mr-2" />
            Chat
          </Button>
        </Link>
        <Link href={`/mentors/${mentor.id}`} className="flex-1">
          <Button 
            variant="outline" 
            className="w-full rounded-lg"
            size="sm"
          >
            <Calendar className="w-4 h-4 mr-2" />
            Book
          </Button>
        </Link>
      </div>
    </div>
  )
}
