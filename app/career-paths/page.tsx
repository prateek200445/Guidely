"use client"

import { useState } from "react"
import Link from "next/link"
import { Navigation } from "@/components/guidely/navigation"
import { careerPaths } from "@/lib/mock-data"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Clock, BarChart3, TrendingUp, ChevronRight, Target } from "lucide-react"

const levels = ["All", "Class 8-10", "Class 11-12", "College"]

export default function CareerPathsPage() {
  const [selectedLevel, setSelectedLevel] = useState("All")

  const filtered = careerPaths.filter(
    (p) => selectedLevel === "All" || p.level === selectedLevel
  )

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="container mx-auto px-6 lg:px-10 py-10">
        <div className="mb-8">
          <h1 className="text-3xl lg:text-4xl font-serif font-bold text-foreground mb-2">Career Paths</h1>
          <p className="text-muted-foreground">Personalized roadmaps to guide your career journey</p>
        </div>

        {/* Level filter */}
        <div className="flex flex-wrap gap-2 mb-8">
          {levels.map((level) => (
            <Badge
              key={level}
              variant={selectedLevel === level ? "default" : "outline"}
              className={`cursor-pointer px-4 py-2 text-sm transition-all ${
                selectedLevel === level
                  ? "bg-primary text-primary-foreground"
                  : "border-border text-muted-foreground hover:border-primary/40"
              }`}
              onClick={() => setSelectedLevel(level)}
            >
              {level}
            </Badge>
          ))}
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((path) => (
            <div key={path.id} className="soft-card rounded-2xl p-6 flex flex-col">
              <div className="flex items-start justify-between mb-3">
                <Badge variant="outline" className="text-xs border-primary/30 text-primary">{path.level}</Badge>
                <Badge
                  variant="outline"
                  className={`text-xs ${
                    path.difficulty === "Hard"
                      ? "border-destructive/40 text-destructive"
                      : path.difficulty === "Medium"
                        ? "border-yellow-500/40 text-yellow-700"
                        : "border-green-500/40 text-green-700"
                  }`}
                >
                  {path.difficulty}
                </Badge>
              </div>

              <h3 className="font-serif font-bold text-lg text-foreground mb-2">{path.title}</h3>
              <p className="text-sm text-muted-foreground mb-4 flex-1">{path.description}</p>

              <div className="flex flex-col gap-2 text-xs text-muted-foreground mb-4">
                <span className="flex items-center gap-2"><Clock className="w-3.5 h-3.5 text-primary" />Timeline: {path.timeline}</span>
                <span className="flex items-center gap-2"><TrendingUp className="w-3.5 h-3.5 text-primary" />Salary: {path.salaryRange}</span>
                <span className="flex items-center gap-2">
                  <Target className="w-3.5 h-3.5 text-primary" />
                  Probability:
                  <span className={`font-medium ${path.probability === "High" ? "text-green-600" : path.probability === "Medium" ? "text-yellow-600" : "text-red-500"}`}>
                    {path.probability}
                  </span>
                </span>
              </div>

              <div className="flex flex-wrap gap-1.5 mb-4">
                {path.skills.slice(0, 3).map((skill) => (
                  <span key={skill} className="text-xs px-2 py-1 rounded-md bg-primary/10 text-foreground">{skill}</span>
                ))}
              </div>

              {path.exams.length > 0 && (
                <p className="text-xs text-muted-foreground mb-4">
                  Exams: {path.exams.join(", ")}
                </p>
              )}

              <Button variant="outline" className="w-full rounded-xl text-sm border-border text-foreground hover:bg-primary/10 hover:border-primary/30 bg-transparent">
                View Full Roadmap
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}
