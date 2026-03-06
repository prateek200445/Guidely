# Mentors Feature - Usage Examples

## 🎯 Integration Examples

### 1. Using MentorPreview on Homepage

```tsx
// app/page.tsx
import { Navigation } from "@/components/guidely/navigation"
import { MentorPreview } from "@/components/mentors"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="container mx-auto px-6 lg:px-10 py-10">
        {/* Other sections */}
        
        {/* Featured Mentors Section */}
        <MentorPreview />
        
        {/* Other sections */}
      </main>
    </div>
  )
}
```

### 2. Using Individual Components

```tsx
// Example: Custom mentor listing
import { MentorCard, MentorFilters } from "@/components/mentors"
import { mentors } from "@/lib/mock-data"

export function CustomMentorSection() {
  const [selectedSpec, setSelectedSpec] = useState("All")
  
  const filtered = mentors.filter(m => 
    selectedSpec === "All" || m.specialization === selectedSpec
  )
  
  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      <MentorFilters 
        specializations={["All", ...new Set(mentors.map(m => m.specialization))]}
        selectedSpec={selectedSpec}
        onSpecChange={setSelectedSpec}
        // ... other props
      />
      
      <div className="lg:col-span-3 grid grid-cols-2 gap-4">
        {filtered.map(mentor => (
          <MentorCard key={mentor.id} mentor={mentor} />
        ))}
      </div>
    </div>
  )
}
```

### 3. Filtering Logic Examples

#### Filter by Fee Range
```tsx
const affordableMentors = mentors.filter(m => 
  m.fee === "Free" || m.fee === "₹150/session" || m.fee === "₹200/session"
)
```

#### Filter by Rating
```tsx
const topRatedMentors = mentors.filter(m => m.rating >= 4.8)
```

#### Filter by Specialization and Availability
```tsx
const availableEngineeringMentors = mentors.filter(m => 
  m.specialization === "Engineering & JEE Guidance" && m.available
)
```

#### Multi-field Search
```tsx
const search = (query) => {
  return mentors.filter(m =>
    m.name.toLowerCase().includes(query.toLowerCase()) ||
    m.title.toLowerCase().includes(query.toLowerCase()) ||
    m.specialization.toLowerCase().includes(query.toLowerCase()) ||
    m.languages.some(l => l.toLowerCase().includes(query.toLowerCase()))
  )
}
```

## 📊 Data Access Examples

### Getting Mentor Information

```tsx
import { mentors } from "@/lib/mock-data"

// Get a specific mentor
const mentor = mentors.find(m => m.id === "m1")
// Result: Dr. Priya Sharma's full information

// Get all available mentors
const availableMentors = mentors.filter(m => m.available)

// Get mentors by college
const iitMentors = mentors.filter(m => 
  m.college.toLowerCase().includes("iit")
)

// Get free mentors
const freeMentors = mentors.filter(m => m.fee === "Free")

// Sort mentors by rating
const topMentors = [...mentors].sort((a, b) => b.rating - a.rating)

// Get mentors who speak specific language
const hindiMentors = mentors.filter(m => 
  m.languages.includes("Hindi")
)
```

## 🎨 Custom Styling Examples

### Custom Mentor Card with Different Style

```tsx
import { Mentor } from "@/lib/mock-data"
import Link from "next/link"

export function CustomMentorCard({ mentor }: { mentor: Mentor }) {
  return (
    <Link href={`/mentors/${mentor.id}`}>
      <div className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-xl p-6 cursor-pointer hover:shadow-lg transition-shadow">
        <div className="flex justify-between items-start mb-3">
          <div>
            <h4 className="font-bold text-lg text-foreground">{mentor.name}</h4>
            <p className="text-sm text-muted-foreground">{mentor.title}</p>
          </div>
          <div className="text-2xl font-serif font-bold text-primary">
            {mentor.rating}⭐
          </div>
        </div>
        
        <p className="text-sm text-muted-foreground mb-4">
          {mentor.specialization}
        </p>
        
        <div className="flex justify-between items-center">
          <span className="text-lg font-bold text-foreground">{mentor.fee}</span>
          <span className={`text-xs font-medium ${
            mentor.available 
              ? "text-green-600" 
              : "text-red-600"
          }`}>
            {mentor.available ? "Available" : "Busy"}
          </span>
        </div>
      </div>
    </Link>
  )
}
```

### Custom Filter Design

```tsx
export function SimpleFilter() {
  const [selected, setSelected] = useState("All")
  
  const specializations = [
    "All",
    "Engineering & JEE Guidance",
    "Medical Career Guidance",
    "Commerce & CA Preparation"
  ]
  
  return (
    <div className="flex gap-2 flex-wrap">
      {specializations.map(spec => (
        <button
          key={spec}
          onClick={() => setSelected(spec)}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
            selected === spec
              ? "bg-primary text-primary-foreground shadow-md"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          }`}
        >
          {spec}
        </button>
      ))}
    </div>
  )
}
```

## 🔧 Backend Integration Examples

### Connecting to Your API

```tsx
// app/mentors/page.tsx
"use client"

import { useState, useEffect } from "react"
import { MentorCard } from "@/components/mentors"

export default function MentorsPage() {
  const [mentors, setMentors] = useState([])
  const [loading, setLoading] = useState(true)
  
  useEffect(() => {
    // Fetch from your API
    fetch("/api/mentors")
      .then(res => res.json())
      .then(data => {
        setMentors(data)
        setLoading(false)
      })
      .catch(err => {
        console.error("Failed to fetch mentors:", err)
        setLoading(false)
      })
  }, [])
  
  if (loading) return <div>Loading mentors...</div>
  
  return (
    <div className="grid grid-cols-3 gap-4">
      {mentors.map(mentor => (
        <MentorCard key={mentor.id} mentor={mentor} />
      ))}
    </div>
  )
}
```

### Booking API Integration

```tsx
// components/mentors/booking-modal.tsx
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault()
  
  try {
    const response = await fetch("/api/bookings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        mentorId: mentor.id,
        ...formData,
      }),
    })
    
    if (response.ok) {
      setIsBooked(true)
      // Wait 2 seconds then close
      setTimeout(onClose, 2000)
    }
  } catch (error) {
    console.error("Booking failed:", error)
    // Show error message
  }
}
```

## 📱 Mobile Responsive Patterns

### Responsive Mentor Grid

```tsx
<div className="grid 
  grid-cols-1 
  sm:grid-cols-2 
  lg:grid-cols-3 
  xl:grid-cols-4 
  gap-4">
  {mentors.map(mentor => (
    <MentorCard key={mentor.id} mentor={mentor} />
  ))}
</div>
```

### Responsive Filters

```tsx
// Desktop: Sidebar
// Mobile: Dropdown

import { useIsMobile } from "@/hooks/use-mobile"

export function ResponsiveFilters() {
  const isMobile = useIsMobile()
  
  if (isMobile) {
    return <FilterDropdown />
  }
  
  return <FilterSidebar />
}
```

## 🧮 Analytics Examples

### Tracking Mentor Views

```tsx
function MentorCard({ mentor }: { mentor: Mentor }) {
  const handleClick = () => {
    // Track mentor profile view
    trackEvent("mentor_viewed", {
      mentor_id: mentor.id,
      mentor_name: mentor.name,
      specialization: mentor.specialization,
      fee: mentor.fee,
      timestamp: new Date(),
    })
  }
  
  return (
    <Link href={`/mentors/${mentor.id}`} onClick={handleClick}>
      {/* Card content */}
    </Link>
  )
}
```

### Tracking Booking Attempts

```tsx
const handleBooking = async () => {
  trackEvent("booking_started", {
    mentor_id: mentor.id,
    timestamp: new Date(),
  })
  
  try {
    await submitBooking()
    trackEvent("booking_completed", {
      mentor_id: mentor.id,
      timestamp: new Date(),
    })
  } catch (error) {
    trackEvent("booking_failed", {
      mentor_id: mentor.id,
      error: error.message,
      timestamp: new Date(),
    })
  }
}
```

## 🎯 Advanced Filtering Examples

### Complex Filter with Multiple Criteria

```tsx
interface FilterCriteria {
  specializations: string[]
  maxFee: number
  minRating: number
  availableOnly: boolean
  languagesRequired: string[]
}

function filterMentors(criteria: FilterCriteria) {
  return mentors.filter(m => {
    // Specialization check
    if (criteria.specializations.length > 0 && 
        !criteria.specializations.includes(m.specialization)) {
      return false
    }
    
    // Fee check
    const mentorFee = m.fee === "Free" ? 0 : parseInt(m.fee.match(/\d+/)[0])
    if (mentorFee > criteria.maxFee) {
      return false
    }
    
    // Rating check
    if (m.rating < criteria.minRating) {
      return false
    }
    
    // Availability check
    if (criteria.availableOnly && !m.available) {
      return false
    }
    
    // Language check
    if (criteria.languagesRequired.length > 0) {
      const hasRequiredLanguages = criteria.languagesRequired.some(lang =>
        m.languages.includes(lang)
      )
      if (!hasRequiredLanguages) {
        return false
      }
    }
    
    return true
  })
}
```

## 🔍 Search Implementation

### Full-Text Search with Highlighting

```tsx
function searchMentors(query: string) {
  const q = query.toLowerCase()
  
  return mentors
    .map(mentor => {
      let score = 0
      
      if (mentor.name.toLowerCase().includes(q)) score += 10
      if (mentor.title.toLowerCase().includes(q)) score += 7
      if (mentor.specialization.toLowerCase().includes(q)) score += 5
      if (mentor.languages.some(l => l.toLowerCase().includes(q))) score += 3
      if (mentor.college.toLowerCase().includes(q)) score += 2
      
      return { mentor, score }
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .map(({ mentor }) => mentor)
}
```

## 📞 Contact Integration

### Sending Booking Confirmation Email

```tsx
async function sendBookingConfirmation(booking: Booking) {
  await fetch("/api/email/send", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      to: booking.email,
      subject: `Booking Confirmed with ${booking.mentorName}`,
      template: "booking_confirmation",
      data: {
        studentName: booking.name,
        mentorName: booking.mentorName,
        date: booking.date,
        time: booking.time,
        fee: booking.fee,
        specialization: booking.specialization,
        bookingId: booking.id,
      },
    }),
  })
}
```

---

**These examples provide various ways to use and integrate the Mentors feature!**
