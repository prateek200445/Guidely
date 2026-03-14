"use client"

import Link from "next/link"
import {
  BookOpen,
  BookText,
  Compass,
  GraduationCap,
  Lightbulb,
  MapPin,
  Sparkles,
  Target,
} from "lucide-react"
import { Navigation } from "@/components/guidely/navigation"
import { Badge } from "@/components/ui/badge"
import { useUser, type EducationLevel } from "@/lib/user-context"
import { careerPaths, resources } from "@/lib/mock-data"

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
    forLevels: ["Class 11-12", "College"],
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

export default function ResourcesPage() {
  const { profile } = useUser()

  const displayName = profile.name.trim() || "Learner"
  const educationLabel = educationLabelMap[profile.educationLevel]
  const location = [profile.city, profile.state].filter(Boolean).join(", ") || "Location not set"

  const levelQuery =
    profile.educationLevel === "college" || profile.educationLevel === "graduate"
      ? "College"
      : profile.educationLevel === "class-11" || profile.educationLevel === "class-12"
      ? "Class 11-12"
      : "Class 8-10"

  const matchedCareerPaths = careerPaths.filter((path) => path.level.includes(levelQuery)).slice(0, 5)

  const analysisSignals = [
    ...profile.interests,
    ...profile.dreamGoals,
    ...(profile.examTarget ? [profile.examTarget] : []),
    ...(profile.stream ? [profile.stream] : []),
    ...matchedCareerPaths.flatMap((path) => [path.title, ...path.skills, ...path.exams]),
  ].map((value) => value.toLowerCase())

  const suggestedResources = resources
    .filter((resource) => resource.level === levelQuery || resource.level === "All")
    .slice(0, 9)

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
        .slice(0, 3)

      return {
        ...book,
        levelAligned,
        matchScore: levelAligned ? matchScore + 2 : matchScore,
        reasons,
      }
    })
    .filter((book) => book.levelAligned || book.matchScore > 0)
    .sort((a, b) => b.matchScore - a.matchScore)
    .slice(0, 8)

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="container mx-auto px-6 lg:px-10 py-8 lg:py-12 space-y-6">
        <section className="soft-card rounded-3xl p-6 lg:p-8">
          <h1 className="text-3xl lg:text-4xl font-serif font-bold text-foreground">Knowledge Resources for {displayName}</h1>
          <div className="mt-3 flex flex-wrap gap-3 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1.5"><GraduationCap className="w-4 h-4" />{educationLabel}</span>
            <span className="inline-flex items-center gap-1.5"><MapPin className="w-4 h-4" />{location}</span>
            <span className="inline-flex items-center gap-1.5"><Target className="w-4 h-4" />{profile.examTarget || "No exam target set"}</span>
          </div>
          <p className="mt-3 text-muted-foreground">
            Recommendations are generated from your profile, goals, interests, and matched path analysis.
          </p>
        </section>

        <section className="grid grid-cols-1 xl:grid-cols-3 gap-4">
          <article className="soft-card rounded-2xl p-5 xl:col-span-2">
            <h2 className="text-xl font-serif font-bold text-foreground inline-flex items-center gap-2 mb-4"><BookText className="w-5 h-5 text-primary" />Book Recommendations By Analysis</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {recommendedBooks.map((book) => (
                <div key={book.id} className="rounded-xl border border-border bg-background/80 p-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold text-foreground">{book.title}</p>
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
          </article>

          <article className="soft-card rounded-2xl p-5">
            <h2 className="text-xl font-serif font-bold text-foreground inline-flex items-center gap-2 mb-4"><Compass className="w-5 h-5 text-primary" />Path Signals Used</h2>
            <div className="space-y-3">
              {matchedCareerPaths.map((path) => (
                <div key={path.id} className="rounded-xl border border-border bg-background/80 p-3">
                  <p className="text-sm font-semibold text-foreground">{path.title}</p>
                  <p className="text-xs text-muted-foreground mt-1">{path.timeline} • {path.difficulty}</p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {path.skills.slice(0, 3).map((skill) => (
                      <Badge key={skill} variant="outline" className="text-[11px]">{skill}</Badge>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </article>
        </section>

        <section className="soft-card rounded-2xl p-5">
          <h2 className="text-xl font-serif font-bold text-foreground inline-flex items-center gap-2 mb-4"><Lightbulb className="w-5 h-5 text-primary" />Other Resource Recommendations</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
            {suggestedResources.map((resource) => (
              <div key={resource.id} className="rounded-xl border border-border bg-background/80 p-3">
                <p className="text-sm font-medium text-foreground">{resource.title}</p>
                <div className="mt-1 flex items-center justify-between text-xs text-muted-foreground">
                  <span className="capitalize">{resource.type}</span>
                  <span>⭐ {resource.rating}</span>
                </div>
                <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
                  <span>{resource.category}</span>
                  <span>{resource.downloads.toLocaleString()} downloads</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="soft-card rounded-2xl p-5">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <h2 className="text-xl font-serif font-bold text-foreground inline-flex items-center gap-2"><Sparkles className="w-5 h-5 text-primary" />Improve Recommendations</h2>
            <Link href="/onboarding" className="text-sm font-medium text-foreground underline underline-offset-4">
              Update your profile
            </Link>
          </div>
          <p className="text-sm text-muted-foreground mt-3">
            Add your exam target, stream, goals, and interests so the system can better map resources to your intended path.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {(profile.interests.length > 0 ? profile.interests : ["No interests selected yet"]).map((item) => (
              <Badge key={item} variant="outline" className="inline-flex items-center gap-1"><BookOpen className="w-3 h-3" />{item}</Badge>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}
