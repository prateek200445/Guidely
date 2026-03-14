"use client"

import Link from "next/link"
import {
  AlertTriangle,
  BookOpen,
  CalendarClock,
  CheckCircle2,
  Compass,
  GraduationCap,
  MapPin,
  ShieldCheck,
  Sparkles,
  Target,
} from "lucide-react"
import { Navigation } from "@/components/guidely/navigation"
import { Badge } from "@/components/ui/badge"
import { useUser, type EducationLevel } from "@/lib/user-context"
import { careerPaths, certifications, deadlines, resources } from "@/lib/mock-data"

const educationLabelMap: Record<EducationLevel, string> = {
  "class-8": "Class 8",
  "class-9": "Class 9",
  "class-10": "Class 10",
  "class-11": "Class 11",
  "class-12": "Class 12",
  college: "College",
  graduate: "Graduate",
}

function getDaysLeft(dateStr: string) {
  const target = new Date(`${dateStr}T00:00:00`)
  const now = new Date()
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const diffMs = target.getTime() - today.getTime()
  return Math.ceil(diffMs / (1000 * 60 * 60 * 24))
}

function priorityScore(priority: "high" | "medium" | "low") {
  if (priority === "high") return 3
  if (priority === "medium") return 2
  return 1
}

export default function DeadlinesPage() {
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

  const matchedCareerPaths = careerPaths.filter((path) => path.level.includes(levelQuery)).slice(0, 4)

  const analysisSignals = [
    ...profile.interests,
    ...profile.dreamGoals,
    ...(profile.examTarget ? [profile.examTarget] : []),
    ...(profile.stream ? [profile.stream] : []),
    ...matchedCareerPaths.flatMap((path) => [path.title, ...path.skills, ...path.exams]),
  ].map((value) => value.toLowerCase())

  const prioritizedDeadlines = deadlines
    .map((item) => {
      const daysLeft = getDaysLeft(item.date)
      const titleLower = item.title.toLowerCase()
      const urgencyScore = daysLeft < 0 ? -2 : daysLeft <= 3 ? 5 : daysLeft <= 7 ? 4 : daysLeft <= 15 ? 3 : 2

      const relevanceMatches = analysisSignals.filter(
        (signal) => titleLower.includes(signal) || signal.includes(titleLower) || titleLower.includes(signal.split(" ")[0]),
      )

      const uniqueRelevanceMatches = Array.from(new Set(relevanceMatches))

      const examTargetBoost = profile.examTarget && titleLower.includes(profile.examTarget.toLowerCase()) ? 2 : 0
      const streamBoost = profile.stream && titleLower.includes(profile.stream.toLowerCase()) ? 1 : 0
      const score = urgencyScore + priorityScore(item.priority) + relevanceMatches.length + examTargetBoost + streamBoost

      const recommendedResources = resources
        .filter((resource) => {
          const text = `${resource.title} ${resource.category} ${resource.type}`.toLowerCase()
          const byDeadlineTitle = item.title
            .toLowerCase()
            .split(" ")
            .some((token) => token.length > 3 && text.includes(token))
          const bySignal = analysisSignals.some((signal) => text.includes(signal) || signal.includes(text))
          const byLevel = resource.level === levelQuery || resource.level === "All"
          return byLevel && (byDeadlineTitle || bySignal)
        })
        .slice(0, 2)

      const recommendedCerts = certifications
        .filter((cert) => {
          const text = `${cert.title} ${cert.value} ${cert.skills.join(" ")}`.toLowerCase()
          return analysisSignals.some((signal) => text.includes(signal) || signal.includes(text))
        })
        .slice(0, 1)

      return {
        ...item,
        daysLeft,
        score,
        relevanceMatches: uniqueRelevanceMatches.slice(0, 2),
        recommendedResources,
        recommendedCerts,
      }
    })
    .sort((a, b) => b.score - a.score)

  const activeDeadlines = prioritizedDeadlines.filter((item) => item.daysLeft >= 0)
  const overdueDeadlines = prioritizedDeadlines.filter((item) => item.daysLeft < 0)
  const urgentCount = activeDeadlines.filter((item) => item.daysLeft <= 7).length

  const primaryPath = matchedCareerPaths[0]

  const userPolicies = [
    {
      id: "p1",
      title: "Urgency Policy",
      detail:
        urgentCount > 0
          ? `Focus first on ${urgentCount} urgent deadline(s) due within 7 days before adding new tasks.`
          : "No immediate urgency. Keep a steady weekly review cycle.",
      icon: AlertTriangle,
    },
    {
      id: "p2",
      title: "Path Alignment Policy",
      detail: primaryPath
        ? `Current AI Guidance path: ${primaryPath.title}. Give higher priority to deadlines that support this path.`
        : "No clear path yet. Complete assessment to improve path-based prioritization.",
      icon: Compass,
    },
    {
      id: "p3",
      title: "Resource Usage Policy",
      detail:
        "For each high-priority exam/application deadline, pair at least one guide and one practice resource from recommendations.",
      icon: BookOpen,
    },
    {
      id: "p4",
      title: "Recovery Policy",
      detail:
        overdueDeadlines.length > 0
          ? `${overdueDeadlines.length} item(s) are overdue. Mark closed, reschedule, or escalate within 24 hours.`
          : "No overdue items. Maintain current tracking discipline.",
      icon: ShieldCheck,
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="container mx-auto px-6 lg:px-10 py-8 lg:py-12 space-y-6">
        <section className="soft-card rounded-3xl p-6 lg:p-8">
          <h1 className="text-3xl lg:text-4xl font-serif font-bold text-foreground">Upcoming Deadlines for {displayName}</h1>
          <div className="mt-3 flex flex-wrap gap-3 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1.5"><GraduationCap className="w-4 h-4" />{educationLabel}</span>
            <span className="inline-flex items-center gap-1.5"><MapPin className="w-4 h-4" />{location}</span>
            <span className="inline-flex items-center gap-1.5"><Target className="w-4 h-4" />{profile.examTarget || "No exam target set"}</span>
          </div>
          <p className="mt-3 text-muted-foreground">
            Deadlines are prioritized by urgency, your current pursuits, available resources, and AI Guidance Assessment path signals.
          </p>
        </section>

        <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <div className="soft-card rounded-2xl p-4">
            <p className="text-sm text-muted-foreground">Active Deadlines</p>
            <p className="text-3xl font-semibold text-foreground mt-1">{activeDeadlines.length}</p>
            <p className="text-xs text-muted-foreground mt-2 inline-flex items-center gap-1"><CalendarClock className="w-3.5 h-3.5" />Open and upcoming</p>
          </div>
          <div className="soft-card rounded-2xl p-4">
            <p className="text-sm text-muted-foreground">Urgent This Week</p>
            <p className="text-3xl font-semibold text-foreground mt-1">{urgentCount}</p>
            <p className="text-xs text-muted-foreground mt-2 inline-flex items-center gap-1"><AlertTriangle className="w-3.5 h-3.5" />Due in 7 days</p>
          </div>
          <div className="soft-card rounded-2xl p-4">
            <p className="text-sm text-muted-foreground">Overdue</p>
            <p className="text-3xl font-semibold text-foreground mt-1">{overdueDeadlines.length}</p>
            <p className="text-xs text-muted-foreground mt-2 inline-flex items-center gap-1"><ShieldCheck className="w-3.5 h-3.5" />Needs recovery action</p>
          </div>
          <div className="soft-card rounded-2xl p-4">
            <p className="text-sm text-muted-foreground">Primary AI Path</p>
            <p className="text-lg font-semibold text-foreground mt-1 line-clamp-2">{primaryPath?.title || "Not identified"}</p>
            <p className="text-xs text-muted-foreground mt-2 inline-flex items-center gap-1"><Compass className="w-3.5 h-3.5" />From guidance assessment</p>
          </div>
        </section>

        <section className="soft-card rounded-2xl p-5">
          <h2 className="text-xl font-serif font-bold text-foreground inline-flex items-center gap-2 mb-4"><Sparkles className="w-5 h-5 text-primary" />User Deadline Policies</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {userPolicies.map((policy) => (
              <div key={policy.id} className="rounded-xl border border-border bg-background/80 p-3">
                <p className="text-sm font-semibold text-foreground inline-flex items-center gap-1.5">
                  <policy.icon className="w-4 h-4 text-primary" />
                  {policy.title}
                </p>
                <p className="text-xs text-muted-foreground mt-2">{policy.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="grid grid-cols-1 xl:grid-cols-3 gap-4">
          <article className="soft-card rounded-2xl p-5 xl:col-span-2">
            <h2 className="text-xl font-serif font-bold text-foreground inline-flex items-center gap-2 mb-4"><CalendarClock className="w-5 h-5 text-primary" />Prioritized Deadline Queue</h2>
            <div className="space-y-3">
              {prioritizedDeadlines.map((item) => {
                const statusText =
                  item.daysLeft < 0
                    ? `Overdue by ${Math.abs(item.daysLeft)} day(s)`
                    : item.daysLeft === 0
                    ? "Due today"
                    : `${item.daysLeft} day(s) left`

                return (
                  <div key={item.id} className="rounded-xl border border-border bg-background/80 p-4">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <p className="text-sm font-semibold text-foreground">{item.title}</p>
                        <p className="text-xs text-muted-foreground mt-1">{item.date} • {item.category}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="capitalize">{item.priority}</Badge>
                        <Badge className={item.daysLeft < 0 ? "bg-muted text-muted-foreground" : item.daysLeft <= 3 ? "bg-rose-100 text-rose-700" : "bg-emerald-100 text-emerald-700"}>
                          {statusText}
                        </Badge>
                      </div>
                    </div>

                    <div className="mt-3">
                      <p className="text-xs font-medium text-foreground">Path relevance</p>
                      <div className="mt-1 flex flex-wrap gap-1.5">
                        {(item.relevanceMatches.length > 0 ? item.relevanceMatches : ["General planning"]).map((signal) => (
                          <Badge key={`${item.id}-${signal}`} variant="outline" className="text-[11px]">{signal}</Badge>
                        ))}
                      </div>
                    </div>

                    <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-2">
                      <div className="rounded-lg border border-border bg-background p-2.5">
                        <p className="text-[11px] font-semibold text-foreground uppercase">Resource support</p>
                        <div className="mt-1.5 space-y-1">
                          {(item.recommendedResources.length > 0 ? item.recommendedResources : resources.slice(0, 1)).map((resource) => (
                            <p key={`${item.id}-${resource.id}`} className="text-xs text-muted-foreground">
                              {resource.title}
                            </p>
                          ))}
                        </div>
                      </div>
                      <div className="rounded-lg border border-border bg-background p-2.5">
                        <p className="text-[11px] font-semibold text-foreground uppercase">Pursuit suggestion</p>
                        <div className="mt-1.5 space-y-1">
                          {(item.recommendedCerts.length > 0 ? item.recommendedCerts : certifications.slice(0, 1)).map((cert) => (
                            <p key={`${item.id}-${cert.id}`} className="text-xs text-muted-foreground">
                              {cert.title}
                            </p>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </article>

          <article className="soft-card rounded-2xl p-5">
            <h2 className="text-xl font-serif font-bold text-foreground inline-flex items-center gap-2 mb-4"><CheckCircle2 className="w-5 h-5 text-primary" />AI Assessment Path Context</h2>
            <div className="space-y-3">
              {matchedCareerPaths.map((path) => (
                <div key={path.id} className="rounded-xl border border-border bg-background/80 p-3">
                  <p className="text-sm font-semibold text-foreground">{path.title}</p>
                  <p className="text-xs text-muted-foreground mt-1">{path.timeline} • {path.difficulty}</p>
                  <p className="text-xs text-muted-foreground mt-2">Exams: {path.exams.slice(0, 2).join(", ")}</p>
                </div>
              ))}
            </div>
          </article>
        </section>

        <section className="soft-card rounded-2xl p-5">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <h2 className="text-xl font-serif font-bold text-foreground inline-flex items-center gap-2"><BookOpen className="w-5 h-5 text-primary" />Keep This Updated</h2>
            <div className="flex items-center gap-3 text-sm">
              <Link href="/resources" className="text-foreground underline underline-offset-4">View resources</Link>
              <Link href="/guidance/assessment" className="text-foreground underline underline-offset-4">Run assessment</Link>
            </div>
          </div>
          <p className="text-sm text-muted-foreground mt-3">
            Update your profile, path assessment, and goals regularly so deadline ranking stays aligned with what you are actively pursuing.
          </p>
        </section>
      </main>
    </div>
  )
}
