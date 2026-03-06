# Mentors Feature Documentation

## Overview
The Mentors feature enables students to discover, connect with, and book appointments with experienced counselors and mentors for personalized guidance across different specializations.

## Features Implemented

### 1. **Mentors Listing Page** (`/mentors`)
- Browse all available mentors with comprehensive profiles
- Filter by:
  - **Specialization**: Choose from 7 different counseling categories
  - **Consultation Fee**: View mentors by pricing (Free, ₹150, ₹200, ₹250, ₹300 per session)
  - **Availability**: Show only currently available mentors
- Search functionality by mentor name, title, or specialization
- Responsive grid layout (1 column mobile, 2 columns tablet/desktop)

### 2. **Mentor Cards**
Each mentor card displays:
- Name and professional title
- College/Institute affiliation
- Specialization area (displayed as a badge)
- Star rating (out of 5)
- Number of reviews and sessions completed
- Consultation fee in Indian Rupees (₹)
- Availability status badge (Available/Busy)
- Quick action buttons:
  - **Chat**: Start direct messaging with the mentor
  - **Book**: Schedule an appointment

### 3. **Mentor Detail Page** (`/mentors/[id]`)
Comprehensive profile page featuring:
- Full mentor profile with photo, name, and credentials
- Professional biography and experience summary
- Detailed expertise and specializations
- Languages spoken (English, Hindi, Tamil, Telugu, Gujarati, etc.)
- Complete rating and review information
- Session statistics
- Contact information
- **Booking Sidebar** with:
  - Clear fee display
  - Prominent booking button
  - Chat messaging option
  - Availability indicator

### 4. **Appointment Booking Modal**
Interactive booking form with:
- Mentor information preview
- Personal information fields (name, email, phone)
- Date selection (next 7 days available)
- Time slot selection (10 AM - 5 PM, hourly slots)
- Reason for meeting (text area)
- Confirmation screen with success message
- Form validation

### 5. **Chat Interface** (`/mentors/[id]/chat`)
Real-time messaging system featuring:
- Conversation history with timestamps
- Mentor profile information in header
- Status indicator (Online/Offline)
- Message input with send button
- Auto-responses from mentors (simulated)
- Professional message styling
- Option to return to mentor profile or book a video session

## Data Structure

### Mentor Interface
```typescript
interface Mentor {
  id: string                    // Unique identifier (m1, m2, etc.)
  name: string                 // Full name
  title: string               // Professional title
  college: string             // College/Institute
  specialization: string      // Area of expertise
  rating: number              // Star rating (0-5)
  reviews: number             // Number of reviews
  sessions: number            // Sessions completed
  languages: string[]         // Languages spoken
  fee: string                 // Consultation fee (Free or ₹XXX/session)
  available: boolean          // Current availability
  image: string               // Profile image URL
}
```

### Available Mentors (6 mentors)
1. **Dr. Priya Sharma** - Engineering & JEE Guidance (IIT Delhi) - Free
2. **Rahul Verma** - Medical Career Guidance (AIIMS Delhi) - ₹200/session
3. **Ananya Gupta** - Commerce & CA Preparation (SRCC Delhi) - ₹150/session
4. **Vikram Singh** - Software & AI Careers (IIT Bombay) - ₹300/session
5. **Dr. Meena Patel** - Student Mental Health & Stress (NIMHANS) - Free
6. **Arjun Reddy** - Civil Services Preparation (JNU Delhi) - ₹250/session

## File Structure

```
/app/mentors/
├── page.tsx                 # Mentors listing page with filters
├── [id]/
│   ├── page.tsx            # Mentor detail/profile page
│   └── chat/
│       └── page.tsx        # Chat interface with mentor
│
/components/mentors/
├── mentor-card.tsx         # Mentor card component
├── mentor-filters.tsx      # Filter sidebar component
├── booking-modal.tsx       # Appointment booking modal
└── index.ts               # Component exports

/lib/
└── mock-data.ts           # Mentor data and interfaces
```

## Key Styling Features
- Soft, rounded card designs with subtle shadows
- Professional color scheme with primary accent colors
- Responsive typography using serif fonts for headings
- Badge-based categorization for specializations
- Status indicators (Green for available, Red for busy)
- Star rating visualizations
- Consistent spacing and padding using Tailwind utilities
- Mobile-first responsive design

## Color Scheme & Design Tokens
- **Primary Color**: Used for active selections and action buttons
- **Background**: Light neutral background
- **Cards**: Soft white cards with subtle borders
- **Text**: Foreground for primary text, muted-foreground for secondary
- **Accents**: Yellow for star ratings, Green for available status, Red for busy status

## Component Features

### MentorCard
- Links to mentor detail page
- Quick chat and booking actions
- Availability badge
- Star rating system
- Session and review statistics

### MentorFilters
- Sticky sidebar on desktop (scrolls with page)
- Multiple filter options
- Active state styling
- Responsive button styling
- Checkbox for availability filtering

### BookingModal
- Modal overlay with form validation
- Date/time selection with dropdowns
- Success confirmation screen
- Automatic close after booking
- Mentor info preview in modal

### ChatInterface
- Message history display
- Real-time-like messaging (with simulated delays)
- Timestamp on each message
- Different styling for user vs. mentor messages
- Informational banner with tips

## Navigation Integration
The Mentors link is integrated into the main navigation menu:
- Desktop: Visible in top navigation bar
- Mobile: Available in sidebar menu
- Active state indicated with underline

## Usage Examples

### Accessing the Mentors Page
```
/mentors - View all mentors with filters
```

### Viewing a Specific Mentor
```
/mentors/m1 - View Dr. Priya Sharma's profile
/mentors/m2 - View Rahul Verma's profile
```

### Chatting with a Mentor
```
/mentors/m1/chat - Chat with Dr. Priya Sharma
```

## Future Enhancement Opportunities
1. Real backend integration for live chat and bookings
2. Payment gateway integration for fee collection
3. Video calling feature for sessions
4. Session history and past interactions
5. Reviews and ratings system
6. Calendar integration for availability
7. SMS/Email notifications
8. Cancellation and rescheduling system
9. Rating mentors after sessions
10. Personalized mentor recommendations based on user profile

## Notes
- All fees are displayed in Indian Rupees (₹)
- Mentors database can be easily extended
- Component structure allows for reusability
- Responsive design works across all device sizes
- Form validation ensures data quality for bookings
- Professional UI maintains consistency with Guidely branding
