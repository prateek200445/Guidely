# Mentors Feature - Quick Start Guide

## 🚀 Quick Overview
The Mentors feature allows users to browse, connect with, and book appointments with expert counselors and mentors across different specializations.

## 📍 How to Access

### Main Mentors Page
Navigate to `/mentors` to see all available mentors with filtering options.

### Individual Mentor Profiles
Visit `/mentors/[mentorId]` (e.g., `/mentors/m1`) to view detailed information about a specific mentor.

### Chat with Mentor
Go to `/mentors/[mentorId]/chat` to start a conversation with a mentor.

## 🎯 Key Features at a Glance

### Filtering & Search
- **Specialization Filter**: Choose from 7 different counseling areas
- **Fee Filter**: Filter by pricing (Free, ₹150, ₹200, ₹250, ₹300)
- **Availability Filter**: Show only currently available mentors
- **Search Bar**: Search mentors by name, title, or specialization

### Mentor Actions
Each mentor card provides two main actions:
1. **Chat** - Send direct messages to discuss
2. **Book** - Schedule an appointment

### Mentor Information Displayed
- ⭐ Star rating and review count
- 🎓 College/Institute
- 🔖 Specialization area
- 💬 Languages spoken
- 📊 Number of sessions completed
- 💰 Consultation fee in Indian Rupees (₹)
- 🟢 Availability status

## 💬 Using the Chat Feature

1. Click the **Chat** button on any mentor card
2. You'll be taken to the chat interface
3. Start typing your questions
4. Mentors will respond (simulated responses in demo)
5. All messages are timestamped

**Perfect for:**
- Quick questions before booking
- Discussing your specific needs
- Getting recommendations
- Understanding the mentor's approach

## 📅 Booking an Appointment

### Method 1: From Mentor Card
1. Click **Book** on any mentor card
2. Fill in the booking form that appears

### Method 2: From Mentor Profile
1. Visit the mentor's detail page
2. Click **Book Appointment** button in the sidebar
3. Complete the booking form

### Booking Form Fields
- **Name**: Your full name
- **Email**: Your email address
- **Phone**: Your phone number
- **Date**: Select from next 7 days
- **Time**: Choose from 10 AM to 5 PM (hourly slots)
- **Reason**: Describe what you want to discuss

### Booking Confirmation
- You'll see a success message with confirmation
- Details will be sent to your email
- Mentor may reach out via phone if needed

## 👥 Available Mentors

### Free Consultations
- **Dr. Priya Sharma** - Engineering & JEE Guidance (IIT Delhi)
- **Dr. Meena Patel** - Student Mental Health & Stress (NIMHANS)

### Paid Consultations
- **Ananya Gupta** - ₹150/session (Commerce & CA Preparation)
- **Rahul Verma** - ₹200/session (Medical Career Guidance)
- **Arjun Reddy** - ₹250/session (Civil Services Preparation)
- **Vikram Singh** - ₹300/session (Software & AI Careers)

## 🔍 Finding the Right Mentor

### By Specialization
1. Go to `/mentors`
2. Click on the specialization you need from the sidebar
3. Browse matching mentors

### By Budget
1. Use the **Consultation Fee** filter
2. Start with free options to explore
3. Upgrade to paid mentors for specialized guidance

### By Availability
1. Enable "Available Now" filter
2. See only mentors ready for immediate consultation

## 🎓 Popular Use Cases

### Engineering Aspirants
→ **Dr. Priya Sharma** (Free) for JEE guidance
→ **Vikram Singh** (₹300) for tech career paths

### Medical Students
→ **Rahul Verma** (₹200) for NEET preparation

### Commerce Students
→ **Ananya Gupta** (₹150) for CA preparation

### Stressed/Mental Health
→ **Dr. Meena Patel** (Free) for wellness counseling

### Government Exams
→ **Arjun Reddy** (₹250) for UPSC preparation

## 💡 Tips for Best Results

1. **Be Specific**: When booking, clearly mention your goals in the "Reason" field
2. **Prepare Questions**: Have your questions ready before the session
3. **Choose Language**: Select a mentor who speaks your preferred language
4. **Check Reviews**: Look at the star rating and reviews (4.6-4.9 stars)
5. **Chat First**: Use chat to understand the mentor's approach before committing
6. **Book in Advance**: Reserve slots early for your preferred time

## 📊 Mentor Credibility Indicators

Each mentor shows:
- **Rating**: 4.6-4.9 out of 5 stars
- **Reviews**: 60-200+ reviews from actual students
- **Sessions**: 90-500+ completed sessions
- **College**: Affiliated with top institutions (IIT, AIIMS, SRCC, etc.)

## 🔗 Component Integration

### Using Mentor Preview on Homepage
```tsx
import { MentorPreview } from "@/components/mentors"

export default function HomePage() {
  return (
    <>
      {/* other content */}
      <MentorPreview />
      {/* other content */}
    </>
  )
}
```

## 🎨 Visual Guide

### Mentor Card Layout
```
┌─────────────────────────────────┐
│ Name          [Available Badge] │
│ Title                           │
│ College                         │
│ [Specialization Badge]          │
│                                 │
│ ⭐⭐⭐⭐⭐ 4.9 (128 reviews)        │
│ 340+ sessions                   │
│ Languages: English, Hindi       │
│                                 │
│ ₹XXX/session                    │
│                                 │
│ [Chat Button] [Book Button]     │
└─────────────────────────────────┘
```

## 🚨 Troubleshooting

### Mentor not showing in results?
- Check if filter criteria match
- Try "All" filters to reset
- Use search by mentor name

### Can't book appointment?
- Ensure mentor is marked as available
- All required fields must be filled
- Select future dates only

### Chat not responding?
- This is a demo - responses are simulated
- In production, mentors will respond within 24 hours

## 📱 Mobile Experience
All features are fully responsive:
- Filters collapse into dropdown on mobile
- Cards stack vertically
- Booking form is mobile-optimized
- Chat interface works perfectly on phones

## 🔮 Future Features Coming Soon
- Video call integration
- Payment gateway for booking
- Session history and notes
- Mentor ratings after sessions
- Automatic mentor recommendations
- Calendar sync for bookings
- Email/SMS notifications

## ❓ Need Help?
- Visit the mentor's detail page for full bio
- Chat with the mentor before committing
- Check the FAQ section (coming soon)
- Contact support via email

---

**Happy learning! Choose your mentor today and start your journey! 🎓**
