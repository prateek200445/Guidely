# Mentors Feature - Visual Guide

## 🎨 User Interface Layout

### Mentors Listing Page (`/mentors`)

```
┌─────────────────────────────────────────────────────────────────┐
│  Guidely              [Home] [Courses] [Mentors] [Dashboard]  🔍 │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│ Expert Mentors                                                   │
│ Connect with experienced mentors for personalized guidance      │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────┐ ┌──────────────────────────────────────────────┐
│  FILTERS        │ │ Search mentors by name, specialization...    │
├─────────────────┤ │ [Search Box]                                 │
│                 │ │                                              │
│ Specialization  │ │ ┌──────────────┐ ┌──────────────┐          │
│ ┌─────────────┐ │ │ Mentor Card  │ │ Mentor Card  │          │
│ │All (select) │ │ │              │ │              │          │
│ │Engineering  │ │ │ Dr. Priya    │ │ Rahul Verma  │          │
│ │Medical      │ │ │ 4.9⭐ (128)  │ │ 4.8⭐ (95)   │          │
│ │Commerce     │ │ │ Free         │ │ ₹200/session │          │
│ │Software     │ │ │ [Chat][Book] │ │ [Chat][Book] │          │
│ │Mental Health│ │ │ ✅Available  │ │ ✅Available  │          │
│ │Civil Service│ │ │              │ │              │          │
│ └─────────────┘ │ └──────────────┘ └──────────────┘          │
│                 │ ┌──────────────┐ ┌──────────────┐          │
│ Fee             │ │ Mentor Card  │ │ Mentor Card  │          │
│ ┌─────────────┐ │ │              │ │              │          │
│ │All (select) │ │ │ Ananya Gupta │ │ Vikram Singh │          │
│ │Free         │ │ │ 4.7⭐ (72)   │ │ 4.9⭐ (200)  │          │
│ │₹150/session │ │ │ ₹150/session │ │ ₹300/session │          │
│ │₹200/session │ │ │ [Chat][Book] │ │ [Chat][Book] │          │
│ │₹250/session │ │ │ ❌Busy       │ │ ✅Available  │          │
│ │₹300/session │ │ │              │ │              │          │
│ └─────────────┘ │ └──────────────┘ └──────────────┘          │
│                 │ ┌──────────────┐ ┌──────────────┐          │
│ Availability    │ │ Mentor Card  │ │ Mentor Card  │          │
│ ☑ All Mentors   │ │              │ │              │          │
│ ☐ Available Now │ │ Dr. Meena    │ │ Arjun Reddy  │          │
│                 │ │ 4.8⭐ (180)  │ │ 4.6⭐ (60)   │          │
│                 │ │ Free         │ │ ₹250/session │          │
│                 │ │ [Chat][Book] │ │ [Chat][Book] │          │
│                 │ │ ✅Available  │ │ ✅Available  │          │
│                 │ │              │ │              │          │
│                 │ └──────────────┘ └──────────────┘          │
└─────────────────┘ └──────────────────────────────────────────┘
```

### Mentor Detail Page (`/mentors/m1`)

```
┌────────────────────────────────────────────────────────────────────┐
│  ← Back to Mentors                                                  │
└────────────────────────────────────────────────────────────────────┘

┌──────────────────────────────────┐ ┌────────────────────────────────┐
│                                  │ │                                │
│ Dr. Priya Sharma        [Available] │ Fee: Free                    │
│ Career Counselor                 │ │ [Book Appointment Button]    │
│ IIT Delhi                        │ │ [Send Message Button]        │
│                                  │ │                              │
│ ⭐⭐⭐⭐⭐ 4.9 (128 reviews)      │ │ Phone: +91 9876543210        │
│ 340+ sessions                    │ │ Email: contact@mentor.com    │
│                                  │ │                              │
│ Specialization                   │ │ ⚠️ Availability Banner      │
│ [Engineering & JEE Guidance]     │ │                              │
│                                  │ │                              │
│ Languages                        │ │                              │
│ [English] [Hindi]                │ │                              │
│                                  │ │                              │
│ About                            │ │                              │
│ Dr. Priya Sharma is a highly    │ │                              │
│ experienced Career Counselor...  │ │                              │
│                                  │ │                              │
│ Experience                       │ │                              │
│ ★ 340+ coaching sessions        │ │                              │
│ ★ 128 verified reviews          │ │                              │
│ ★ Specializing in Engineering   │ │                              │
│                                  │ │                              │
└──────────────────────────────────┘ └────────────────────────────────┘
```

### Booking Modal

```
┌─────────────────────────────────────────────────┐
│ Book Appointment                            ✕   │
├─────────────────────────────────────────────────┤
│                                                 │
│ ┌───────────────────────────────────────────┐  │
│ │ Dr. Priya Sharma                          │  │
│ │ Engineering & JEE Guidance                │  │
│ │ Free                                      │  │
│ └───────────────────────────────────────────┘  │
│                                                 │
│ Your Name                                       │
│ [Text Input]                                    │
│                                                 │
│ Email Address                                   │
│ [Text Input]                                    │
│                                                 │
│ Phone Number                                    │
│ [Text Input]                                    │
│                                                 │
│ Preferred Date                                  │
│ [Select Dropdown ▼]                            │
│ (Shows next 7 days)                            │
│                                                 │
│ Preferred Time                                  │
│ [Select Dropdown ▼]                            │
│ (10 AM - 5 PM hourly)                         │
│                                                 │
│ Reason for Meeting                              │
│ [Text Area]                                     │
│ Tell us what you'd like to discuss...          │
│                                                 │
│ [Cancel Button] [Confirm Booking Button]      │
│                                                 │
└─────────────────────────────────────────────────┘
```

### Chat Interface (`/mentors/m1/chat`)

```
┌──────────────────────────────────────────────────────┐
│ Dr. Priya Sharma              [Available] ☎️ ⋯       │
│ Engineering & JEE Guidance                          │
└──────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────┐
│                                                      │
│ Mentor ←                                             │
│ Hi! Thanks for reaching out. How can I help?        │
│ 2:45 PM                                              │
│                                                      │
│                             → You                   │
│              I'm confused about stream selection    │
│                                         3:10 PM     │
│                                                      │
│ Mentor ←                                             │
│ That's important! Let me ask a few questions.      │
│ 3:11 PM                                              │
│                                                      │
│                                                      │
└──────────────────────────────────────────────────────┘

💡 Pro Tip
   For detailed guidance, consider booking a video session.

┌──────────────────────────────────────────────────────┐
│ [Type your question here...          ] [Send Button] │
└──────────────────────────────────────────────────────┘

← Back to Profile
```

---

## 🔄 User Flow Diagram

### Discovery Flow
```
Homepage
   ↓
[Click "Mentors" in Nav]
   ↓
/mentors (Listing Page)
   ├─ [Search] → Filter results
   ├─ [Specialization Filter] → Filter by category
   ├─ [Fee Filter] → Filter by price
   └─ [Availability Filter] → Show only available
   ↓
[Click Mentor Card]
   ↓
/mentors/[id] (Profile Page)
```

### Booking Flow
```
Mentor Card / Profile Page
   ↓
[Click "Book" Button]
   ↓
Booking Modal Opens
   ├─ Enter Personal Info
   ├─ Select Date (next 7 days)
   ├─ Select Time (10 AM - 5 PM)
   ├─ Enter Reason
   └─ Click "Confirm Booking"
   ↓
Success Message
   ↓
Modal Closes (after 2 seconds)
```

### Chat Flow
```
Mentor Card / Profile Page
   ↓
[Click "Chat" Button]
   ↓
/mentors/[id]/chat (Chat Page)
   ├─ See conversation history
   ├─ Read timestamps
   ├─ See mentor status
   └─ Type and send messages
   ↓
[Type Message]
   ↓
[Click Send]
   ↓
Message Appears
   ↓
Mentor Response (simulated)
```

---

## 🎨 Color Scheme

### Theme Colors
```
Primary Color: #F5C2C7 (Soft Pink)
  Used for: Active buttons, highlights, selections

Foreground: #1F0A0F (Dark Brown)
  Used for: Main text, headings

Background: #F3F3F0 (Off-white)
  Used for: Page background

Card: #EDEDE8 (Light Gray)
  Used for: Card backgrounds, containers

Muted Foreground: #6B5B56 (Gray Brown)
  Used for: Secondary text, help text

Green (Available): #22C55E
  Used for: Available status badge

Red (Busy): #EF4444
  Used for: Busy status badge

Yellow (Rating): #FBBF24
  Used for: Star ratings
```

---

## 📐 Component Sizes

### Mentor Card
- **Width**: 100% on mobile, 50% on tablet, 33% on desktop
- **Height**: Auto (adjusts to content)
- **Padding**: 1.5rem (24px)
- **Gap**: 1.25rem (20px) between cards
- **Border Radius**: 1rem (16px)

### Booking Modal
- **Width**: Max 28rem (448px)
- **Height**: Auto (scrollable if needed)
- **Form Fields**: Full width
- **Padding**: 1.5rem (24px)
- **Border Radius**: 1rem (16px)

### Chat Message
- **Max Width**: 20rem (320px) on mobile, 28rem (448px) on desktop
- **Padding**: 1rem (16px)
- **Border Radius**: 1rem (16px), bottom corner rounded differently
- **Font Size**: 0.875rem (14px)

---

## 📱 Responsive Breakpoints

### Mobile (≤640px)
```
- Single column layout for mentors
- Full-width cards
- Stacked filters
- Bottom sheet or modal filters
- Optimized button sizing
```

### Tablet (641-1024px)
```
- Two column layout for mentors
- Visible sidebar filters
- Adjusted spacing
- Touch-friendly interactions
```

### Desktop (1025px+)
```
- Three column layout for mentors
- Sticky sidebar filters
- Full spacing
- Hover effects on cards
- Optimized typography
```

---

## 🎯 Interactive Elements

### Buttons

#### Primary Button
```
Background: Primary color
Text: Primary foreground
Padding: 0.5rem 1.5rem (8px 24px)
Border Radius: 0.5rem (8px)
Hover: Lighter shade
Active: Darker shade
```

#### Secondary Button
```
Background: Transparent
Border: 1px solid border color
Text: Muted foreground
Padding: 0.5rem 1.5rem (8px 24px)
Border Radius: 0.5rem (8px)
Hover: Slightly darker border
```

### Badges

#### Specialization Badge
```
Background: Primary/10
Text: Primary
Border: 1px primary/30
Border Radius: 0.5rem (8px)
Padding: 0.25rem 0.75rem (4px 12px)
Font Size: 0.75rem (12px)
```

#### Status Badge
```
Available: Green background, green text
Busy: Red background, red text
Border: 1px matching color
Border Radius: 0.5rem (8px)
```

---

## 🔤 Typography

### Headings
```
H1 (Page Title): 2.25rem (36px), serif, font-bold
H2 (Section Title): 1.875rem (30px), serif, font-bold
H3 (Card Title): 1.125rem (18px), serif, font-bold
H4 (Subsection): 1rem (16px), serif, font-bold
```

### Body Text
```
Normal: 0.875-1rem (14-16px), sans-serif, medium
Small: 0.75rem (12px), sans-serif, regular
Muted: Same as normal but muted-foreground color
```

---

## 📊 Rating Display

### 5-Star Rating
```
⭐⭐⭐⭐⭐ 4.9 (128 reviews)

- Filled star: Yellow (#FBBF24)
- Empty star: Light gray (border color)
- Size: 1rem (16px) on cards, 1.25rem (20px) on profiles
- Spacing: 0.125rem (2px) between stars
```

---

## 🏷️ Badge Examples

```
Specialization:     [Engineering & JEE Guidance]
Status:             [Available] [Busy]
Fee:                Free | ₹150/session | ₹200/session
Language:           [English] [Hindi] [Tamil]
College:            [IIT Delhi] [AIIMS] [SRCC]
```

---

## 🎬 Animations & Interactions

### Hover Effects
```
Cards: Subtle shadow increase
Buttons: Background color change
Links: Text color change + underline
Filters: Border color highlight
```

### Transitions
```
Duration: 200-300ms
Easing: ease-in-out
Applied to: colors, backgrounds, shadows
```

### Modal
```
Entry: Fade in + slight scale
Exit: Fade out
Backdrop: Semi-transparent black overlay
```

---

## ✨ Visual Hierarchy

### Importance Levels
```
Level 1: Mentor name (large, bold, serif)
Level 2: Rating, specialization (medium, bold)
Level 3: Description, experience (regular)
Level 4: Timestamps, metadata (small, muted)
```

---

**This visual guide helps you understand the layout, colors, and interactions of the Mentors feature!**
