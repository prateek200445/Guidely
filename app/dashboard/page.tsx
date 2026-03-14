"use client"

import Link from "next/link"
import {
  BookOpen,
  BookText,
  CalendarClock,
  CheckCircle2,
  Compass,
  GraduationCap,
  HeartPulse,
  Languages,
  Lightbulb,
  MapPin,
  Sparkles,
  Target,
  TrendingUp,
  Trophy,
  UserRound,
  Users,
} from "lucide-react"
import { Navigation } from "@/components/guidely/navigation"
import { Badge } from "@/components/ui/badge"
import { useUser, type EducationLevel } from "@/lib/user-context"
import {
  careerPaths,
  courses,
  deadlines,
  events,
  mentors,
  resources,
} from "@/lib/mock-data"

const educationLabelMap: Record<EducationLevel, string> = {
  "class-8": "Class 8",
  "class-9": "Class 9",
  "class-10": "Class 10",
  "class-11": "Class 11",
  "class-12": "Class 12",
  college: "College",
  graduate: "Graduate",
}

interface RecommendedBook {
  id: string
  title: string
  author: string
  forLevels: Array<"Class 8-10" | "Class 11-12" | "College" | "All">
  focusAreas: string[]
  pathTags: string[]
  description: string
}

const recommendedBookCatalog: RecommendedBook[] = [
  {
    id: "b1",
    title: "Concepts of Physics",
    author: "H.C. Verma",
    forLevels: ["Class 11-12"],
    focusAreas: ["Physics", "JEE", "Problem Solving"],
    pathTags: ["JEE Engineer Path", "Engineering", "Science"],
    description: "Build deep physics fundamentals with strong numericals for JEE-level prep.",
  },
  {
    id: "b2",
    title: "Objective Biology",
    author: "Dinesh",
    forLevels: ["Class 11-12"],
    focusAreas: ["Biology", "NEET", "Medical"],
    pathTags: ["NEET Doctor Path", "Medical Career Guidance"],
    description: "High-volume practice and chapter-wise MCQs aligned with NEET patterns.",
  },
  {
    id: "b3",
    title: "How to Prepare for Quantitative Aptitude",
    author: "Arun Sharma",
    forLevels: ["Class 11-12", "College"],
    focusAreas: ["Quant", "CAT", "Reasoning"],
    pathTags: ["MBA Roadmap", "Government Exams Roadmap", "Banking"],
    description: "Strong quantitative base for MBA, banking, and aptitude-heavy exams.",
  },
  {
    id: "b4",
    title: "Atomic Habits",
    author: "James Clear",
    forLevels: ["All"],
    focusAreas: ["Productivity", "Discipline", "Consistency"],
    pathTags: ["All"],
    description: "A practical system to build habits that improve daily study consistency.",
  },
  {
    id: "b5",
    title: "Deep Work",
    author: "Cal Newport",
    forLevels: ["College", "Class 11-12"],
    focusAreas: ["Focus", "Career", "Learning"],
    pathTags: ["Internship to Job Roadmap", "Software & AI Careers"],
    description: "Improve concentration and output for competitive prep and project work.",
  },
  {
    id: "b6",
    title: "Rich Dad Poor Dad",
    author: "Robert T. Kiyosaki",
    forLevels: ["Class 11-12", "College"],
    focusAreas: ["Finance", "Commerce", "Business"],
    pathTags: ["CA Path", "Commerce Stream Path", "Banking & Finance Mentor"],
    description: "Simple mental models for personal finance and business thinking.",
  },
  {
    id: "b7",
    title: "You Can Win",
    author: "Shiv Khera",
    forLevels: ["All"],
    focusAreas: ["Motivation", "Communication", "Confidence"],
    pathTags: ["All"],
    description: "Useful for confidence building, interviews, and goal-driven routines.",
  },
  {
    id: "b8",
    title: "Let Us C",
    author: "Yashavant Kanetkar",
    forLevels: ["Class 11-12", "College"],
    focusAreas: ["Coding", "Programming", "Computer Science"],
    pathTags: ["Internship to Job Roadmap", "Software & AI Careers", "Engineering"],
    description: "Beginner-friendly introduction to programming logic and fundamentals.",
  },
  {
    id: "b9",
    title: "A Modern Approach to Verbal & Non-Verbal Reasoning",
    author: "R.S. Aggarwal",
    forLevels: ["Class 8-10", "Class 11-12", "College"],
    focusAreas: ["Reasoning", "Aptitude", "Competitive Exams"],
    pathTags: ["Government Exams Roadmap", "NDA Army Path", "CUET Prep"],
    description: "Comprehensive reasoning practice for entrance and competitive exams.",
  },
  {
    id: "b10",
    title: "The Lean Startup",
    author: "Eric Ries",
    forLevels: ["College", "All"],
    focusAreas: ["Startup", "Innovation", "Business"],
    pathTags: ["Internship to Job Roadmap", "MBA Roadmap"],
    description: "Core startup principles for product thinking, validation, and execution.",
  },
]

function getProfileCompletion(profile: ReturnType<typeof useUser>["profile"]) {
  const checks = [
    Boolean(profile.name.trim()),
    Boolean(profile.city.trim()),
    Boolean(profile.state.trim()),
    profile.interests.length > 0,
    profile.strengths.length > 0,
    profile.dreamGoals.length > 0,
    Boolean(profile.examTarget?.trim()),
    Boolean(profile.stream),
    profile.onboarded,
  ]

  const completed = checks.filter(Boolean).length
  return Math.round((completed / checks.length) * 100)
}

function getDaysLeft(dateStr: string) {
  const target = new Date(`${dateStr}T00:00:00`)
  const now = new Date()
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const diffMs = target.getTime() - today.getTime()
  return Math.ceil(diffMs / (1000 * 60 * 60 * 24))
}

export default function DashboardPage() {
  const { profile } = useUser()

  const profileCompletion = getProfileCompletion(profile)
  const displayName = profile.name.trim() || "Learner"
  const location = [profile.city, profile.state].filter(Boolean).join(", ") || "Location not set"
  const educationLabel = educationLabelMap[profile.educationLevel]

  const recommendedCourses = courses
    .filter((course) => {
      const query = `${course.title} ${course.category} ${course.description}`.toLowerCase()
      return profile.interests.some((interest) => query.includes(interest.toLowerCase()))
    })
    .slice(0, 4)

  const fallbackCourses = (recommendedCourses.length > 0 ? recommendedCourses : courses).slice(0, 4)

  const levelQuery =
    profile.educationLevel === "college" || profile.educationLevel === "graduate"
      ? "College"
      : profile.educationLevel === "class-11" || profile.educationLevel === "class-12"
      ? "Class 11-12"
      : "Class 8-10"

  const matchedCareerPaths = careerPaths.filter((path) => path.level.includes(levelQuery)).slice(0, 4)

  const analysisSignals = [
    ...profile.interests,
    ...profile.dreamGoals,
    ...(profile.examTarget ? [profile.examTarget] : []),
    ...(profile.stream ? [profile.stream] : []),
    ...matchedCareerPaths.flatMap((path) => [path.title, ...path.skills, ...path.exams]),
  ].map((value) => value.toLowerCase())

  const mentorRecommendations = mentors
    .filter((mentor) => {
      const query = `${mentor.specialization} ${mentor.bio} ${mentor.title}`.toLowerCase()
      const byInterest = profile.interests.some((interest) => query.includes(interest.toLowerCase()))
      const byTarget = profile.examTarget ? query.includes(profile.examTarget.toLowerCase()) : false
      return byInterest || byTarget
    })
    .slice(0, 4)

  const upcomingDeadlines = [...deadlines]
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .slice(0, 6)

  const inProgressCourses = courses.filter((course) => typeof course.progress === "number").slice(0, 5)

  const suggestedResources = resources
    .filter((resource) => resource.level === levelQuery || resource.level === "All")
    .slice(0, 5)

  const recommendedBooks = recommendedBookCatalog
    .map((book) => {
      const levelAligned = book.forLevels.includes(levelQuery) || book.forLevels.includes("All")
      const matchScore = [...book.focusAreas, ...book.pathTags].reduce((score, token) => {
        const tokenLower = token.toLowerCase()
        return analysisSignals.some((signal) => signal.includes(tokenLower) || tokenLower.includes(signal))
          ? score + 1
          : score
      }, 0)

      const reasons = [...book.focusAreas, ...book.pathTags]
        .filter((token) => analysisSignals.some((signal) => signal.includes(token.toLowerCase()) || token.toLowerCase().includes(signal)))
        .slice(0, 2)

      return {
        ...book,
        levelAligned,
        matchScore: levelAligned ? matchScore + 2 : matchScore,
        reasons,
      }
    })
    .filter((book) => book.levelAligned || book.matchScore > 0)
    .sort((a, b) => b.matchScore - a.matchScore)
    .slice(0, 5)

  const profileTags = {
    interests: profile.interests.length > 0 ? profile.interests : ["Add interests in onboarding"],
    strengths: profile.strengths.length > 0 ? profile.strengths : ["Add strengths in onboarding"],
    weaknesses: profile.weaknesses.length > 0 ? profile.weaknesses : ["Track areas to improve"],
    goals: profile.dreamGoals.length > 0 ? profile.dreamGoals : ["Set your dream goals"],
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="container mx-auto px-6 lg:px-10 py-8 lg:py-12 space-y-6 lg:space-y-8">
        <section className="soft-card rounded-3xl p-6 lg:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 rounded-2xl bg-primary/20 border border-primary/30 flex items-center justify-center text-2xl font-semibold text-foreground">
                {displayName.charAt(0).toUpperCase()}
              </div>
              <div>
                <h1 className="text-3xl lg:text-4xl font-serif font-bold text-foreground">{displayName}&apos;s Dashboard</h1>
                <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5"><GraduationCap className="w-4 h-4" />{educationLabel}</span>
                  <span className="inline-flex items-center gap-1.5"><MapPin className="w-4 h-4" />{location}</span>
                  <span className="inline-flex items-center gap-1.5"><Languages className="w-4 h-4" />{profile.language}</span>
                </div>
              </div>
            </div>

            <div className="lg:w-80 w-full">
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="font-medium text-foreground">Profile completion</span>
                <span className="font-semibold text-foreground">{profileCompletion}%</span>
              </div>
              <div className="w-full h-3 rounded-full bg-secondary overflow-hidden">
                <div className="h-full rounded-full bg-primary transition-all duration-700" style={{ width: `${profileCompletion}%` }} />
              </div>
              <p className="text-xs text-muted-foreground mt-2">Complete onboarding details to get sharper recommendations.</p>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <div className="soft-card rounded-2xl p-4">
            <p className="text-sm text-muted-foreground">Career Matches</p>
            <p className="text-3xl font-semibold text-foreground mt-1">{matchedCareerPaths.length}</p>
            <p className="text-xs text-muted-foreground mt-2 inline-flex items-center gap-1"><Compass className="w-3.5 h-3.5" />For your current level</p>
          </div>
          <div className="soft-card rounded-2xl p-4">
            <p className="text-sm text-muted-foreground">Active Mentors</p>
            <p className="text-3xl font-semibold text-foreground mt-1">{mentorRecommendations.filter((mentor) => mentor.available).length}</p>
            <p className="text-xs text-muted-foreground mt-2 inline-flex items-center gap-1"><Users className="w-3.5 h-3.5" />Matched to your profile</p>
          </div>
          <div className="soft-card rounded-2xl p-4">
            <p className="text-sm text-muted-foreground">Upcoming Deadlines</p>
            <p className="text-3xl font-semibold text-foreground mt-1">{upcomingDeadlines.length}</p>
            <p className="text-xs text-muted-foreground mt-2 inline-flex items-center gap-1"><CalendarClock className="w-3.5 h-3.5" />Exam and application windows</p>
          </div>
          <div className="soft-card rounded-2xl p-4">
            <p className="text-sm text-muted-foreground">Learning Momentum</p>
            <p className="text-3xl font-semibold text-foreground mt-1">{inProgressCourses.length}</p>
            <p className="text-xs text-muted-foreground mt-2 inline-flex items-center gap-1"><TrendingUp className="w-3.5 h-3.5" />Courses currently tracked</p>
          </div>
        </section>

        <section className="grid grid-cols-1 xl:grid-cols-3 gap-4 lg:gap-5">
          <article className="soft-card rounded-2xl p-5 xl:col-span-2">
            <h2 className="text-xl font-serif font-bold text-foreground mb-4 inline-flex items-center gap-2"><UserRound className="w-5 h-5 text-primary" />Profile Snapshot</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-5">
              <div className="rounded-xl bg-background/70 border border-border px-3 py-2">
                <p className="text-xs text-muted-foreground">Education Level</p>
                <p className="text-sm font-medium text-foreground">{educationLabel}</p>
              </div>
              <div className="rounded-xl bg-background/70 border border-border px-3 py-2">
                <p className="text-xs text-muted-foreground">Language</p>
                <p className="text-sm font-medium text-foreground capitalize">{profile.language}</p>
              </div>
              <div className="rounded-xl bg-background/70 border border-border px-3 py-2">
                <p className="text-xs text-muted-foreground">Exam Target</p>
                <p className="text-sm font-medium text-foreground">{profile.examTarget || "Not set"}</p>
              </div>
              <div className="rounded-xl bg-background/70 border border-border px-3 py-2">
                <p className="text-xs text-muted-foreground">Preferred Stream</p>
                <p className="text-sm font-medium text-foreground uppercase">{profile.stream || "Not set"}</p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-semibold text-foreground mb-2 inline-flex items-center gap-1.5"><Sparkles className="w-4 h-4 text-primary" />Interests</h3>
                <div className="flex flex-wrap gap-2">
                  {profileTags.interests.map((tag) => (
                    <Badge key={tag} variant="outline" className="bg-background/80">{tag}</Badge>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-foreground mb-2 inline-flex items-center gap-1.5"><Trophy className="w-4 h-4 text-primary" />Strengths</h3>
                <div className="flex flex-wrap gap-2">
                  {profileTags.strengths.map((tag) => (
                    <Badge key={tag} variant="outline" className="bg-background/80">{tag}</Badge>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-foreground mb-2 inline-flex items-center gap-1.5"><HeartPulse className="w-4 h-4 text-primary" />Growth Areas</h3>
                <div className="flex flex-wrap gap-2">
                  {profileTags.weaknesses.map((tag) => (
                    <Badge key={tag} variant="outline" className="bg-background/80">{tag}</Badge>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-foreground mb-2 inline-flex items-center gap-1.5"><Target className="w-4 h-4 text-primary" />Dream Goals</h3>
                <div className="flex flex-wrap gap-2">
                  {profileTags.goals.map((goal) => (
                    <Badge key={goal} className="bg-primary/15 text-foreground border-primary/30 hover:bg-primary/25">{goal}</Badge>
                  ))}
                </div>
              </div>
            </div>
          </article>

          <article className="soft-card rounded-2xl p-5">
            <h2 className="text-xl font-serif font-bold text-foreground mb-4 inline-flex items-center gap-2"><CalendarClock className="w-5 h-5 text-primary" />Priority Timeline</h2>
            <div className="space-y-3">
              {upcomingDeadlines.map((item) => {
                const daysLeft = getDaysLeft(item.date)
                const statusText = daysLeft < 0 ? "Closed" : daysLeft === 0 ? "Due today" : `${daysLeft} days left`
                return (
                  <div key={item.id} className="rounded-xl border border-border bg-background/75 p-3">
                    <p className="text-sm font-medium text-foreground">{item.title}</p>
                    <div className="mt-1 flex items-center justify-between text-xs text-muted-foreground">
                      <span className="capitalize">{item.category}</span>
                      <span>{item.date}</span>
                    </div>
                    <p className={`mt-2 text-xs font-semibold ${daysLeft < 0 ? "text-muted-foreground" : daysLeft <= 3 ? "text-rose-500" : "text-emerald-600"}`}>
                      {statusText}
                    </p>
                  </div>
                )
              })}
            </div>
          </article>
        </section>

        <section className="grid grid-cols-1 xl:grid-cols-2 gap-4 lg:gap-5">
          <article className="soft-card rounded-2xl p-5">
            <h2 className="text-xl font-serif font-bold text-foreground mb-4 inline-flex items-center gap-2"><BookOpen className="w-5 h-5 text-primary" />Recommended Courses</h2>
            <div className="space-y-3">
              {fallbackCourses.map((course) => (
                <div key={course.id} className="rounded-xl border border-border bg-background/80 p-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold text-foreground">{course.title}</p>
                      <p className="text-xs text-muted-foreground mt-1">{course.category} • {course.level}</p>
                    </div>
                    <Badge variant="outline">{course.duration}</Badge>
                  </div>
                  {typeof course.progress === "number" ? (
                    <div className="mt-3">
                      <div className="flex items-center justify-between text-xs text-muted-foreground mb-1">
                        <span>Progress</span>
                        <span>{course.progress}%</span>
                      </div>
                      <div className="h-2 rounded-full bg-secondary overflow-hidden">
                        <div className="h-full rounded-full bg-primary" style={{ width: `${course.progress}%` }} />
                      </div>
                    </div>
                  ) : null}
                </div>
              ))}
            </div>
          </article>

          <article className="soft-card rounded-2xl p-5">
            <h2 className="text-xl font-serif font-bold text-foreground mb-4 inline-flex items-center gap-2"><Users className="w-5 h-5 text-primary" />Mentor Matches</h2>
            <div className="space-y-3">
              {(mentorRecommendations.length > 0 ? mentorRecommendations : mentors.slice(0, 4)).map((mentor) => (
                <div key={mentor.id} className="rounded-xl border border-border bg-background/80 p-3">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold text-foreground">{mentor.name}</p>
                      <p className="text-xs text-muted-foreground mt-1">{mentor.specialization}</p>
                    </div>
                    <Badge className={mentor.available ? "bg-emerald-100 text-emerald-700 hover:bg-emerald-100" : "bg-muted text-muted-foreground hover:bg-muted"}>
                      {mentor.available ? "Available" : "Busy"}
                    </Badge>
                  </div>
                  <div className="mt-2 text-xs text-muted-foreground flex items-center gap-3">
                    <span>{mentor.experience}</span>
                    <span>⭐ {mentor.rating}</span>
                    <span>{mentor.sessions}+ sessions</span>
                  </div>
                </div>
              ))}
            </div>
          </article>
        </section>

        <section className="grid grid-cols-1 xl:grid-cols-3 gap-4 lg:gap-5">
          <article className="soft-card rounded-2xl p-5 xl:col-span-2">
            <h2 className="text-xl font-serif font-bold text-foreground mb-4 inline-flex items-center gap-2"><Compass className="w-5 h-5 text-primary" />Career Path Matches</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {matchedCareerPaths.map((path) => (
                <div key={path.id} className="rounded-xl border border-border bg-background/80 p-3">
                  <p className="text-sm font-semibold text-foreground">{path.title}</p>
                  <p className="text-xs text-muted-foreground mt-1">{path.timeline} • {path.salaryRange}</p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {path.skills.slice(0, 3).map((skill) => (
                      <Badge key={skill} variant="outline" className="text-[11px]">{skill}</Badge>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </article>

          <article className="soft-card rounded-2xl p-5">
            <h2 className="text-xl font-serif font-bold text-foreground mb-4 inline-flex items-center gap-2"><Lightbulb className="w-5 h-5 text-primary" />Knowledge & Resources</h2>

            <div>
              <p className="text-xs uppercase tracking-wide text-muted-foreground mb-2">Top resources for your level</p>
              <div className="space-y-3">
                {suggestedResources.map((resource) => (
                  <div key={resource.id} className="rounded-xl border border-border bg-background/80 p-3">
                    <p className="text-sm font-medium text-foreground">{resource.title}</p>
                    <div className="mt-1 flex items-center justify-between text-xs text-muted-foreground">
                      <span className="capitalize">{resource.type}</span>
                      <span>⭐ {resource.rating}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5">
              <p className="text-xs uppercase tracking-wide text-muted-foreground mb-2">Book recommendations by path analysis</p>
              <div className="space-y-3">
                {recommendedBooks.map((book) => (
                  <div key={book.id} className="rounded-xl border border-border bg-background/80 p-3">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-sm font-semibold text-foreground inline-flex items-center gap-1.5"><BookText className="w-4 h-4 text-primary" />{book.title}</p>
                        <p className="text-xs text-muted-foreground mt-1">by {book.author}</p>
                      </div>
                      <Badge variant="outline">Score {book.matchScore}</Badge>
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">{book.description}</p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {(book.reasons.length > 0 ? book.reasons : book.focusAreas.slice(0, 2)).map((reason) => (
                        <Badge key={reason} variant="outline" className="text-[11px]">{reason}</Badge>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </article>
        </section>

        <section className="soft-card rounded-2xl p-5">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <h2 className="text-xl font-serif font-bold text-foreground inline-flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-primary" />Recent Opportunities</h2>
            <Link href="/onboarding" className="text-sm font-medium text-foreground underline underline-offset-4">
              Update profile details
            </Link>
          </div>
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
            {events.slice(0, 6).map((event) => (
              <div key={event.id} className="rounded-xl border border-border bg-background/75 p-3">
                <p className="text-sm font-semibold text-foreground">{event.title}</p>
                <p className="text-xs text-muted-foreground mt-1">{event.date} • {event.mode}</p>
                <p className="text-xs text-muted-foreground mt-2 line-clamp-2">{event.description}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}
