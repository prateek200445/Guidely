"use client"

import { useState } from "react"
import { Navigation } from "@/components/guidely/navigation"
import { courses } from "@/lib/mock-data"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"
import { Search, Clock, BookOpen, BarChart3, ChevronRight } from "lucide-react"

const levels = ["All", "Class 8-10", "Class 11-12", "College"]
const categories = ["All", "Technology", "Science", "Mathematics", "Career", "Soft Skills", "Engineering", "Medical", "Entrance Exam", "Commerce"]

export default function CoursesPage() {
  const [search, setSearch] = useState("")
  const [selectedLevel, setSelectedLevel] = useState("All")
  const [selectedCategory, setSelectedCategory] = useState("All")

  const filtered = courses.filter((c) => {
    const matchesSearch = c.title.toLowerCase().includes(search.toLowerCase())
    const matchesLevel = selectedLevel === "All" || c.level === selectedLevel
    const matchesCategory = selectedCategory === "All" || c.category === selectedCategory
    return matchesSearch && matchesLevel && matchesCategory
  })

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="container mx-auto px-6 lg:px-10 py-10">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl lg:text-4xl font-serif font-bold text-foreground mb-2">Courses</h1>
          <p className="text-muted-foreground">Structured learning paths for every stage of your journey</p>
        </div>

        {/* Search & Filters */}
        <div className="flex flex-col gap-4 mb-8">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search courses..."
              className="pl-10 bg-card border-border rounded-xl"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {levels.map((level) => (
              <Badge
                key={level}
                variant={selectedLevel === level ? "default" : "outline"}
                className={`cursor-pointer px-3 py-1.5 text-xs transition-all ${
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
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`text-xs px-3 py-1.5 rounded-full border transition-all ${
                  selectedCategory === cat
                    ? "border-primary bg-primary/10 text-foreground"
                    : "border-border text-muted-foreground hover:border-primary/40"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Course Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((course) => (
            <div key={course.id} className="soft-card rounded-2xl p-5 flex flex-col">
              <div className="flex items-start justify-between mb-3">
                <Badge variant="outline" className="text-xs border-primary/30 text-primary">
                  {course.level}
                </Badge>
                <Badge variant="outline" className="text-xs border-border text-muted-foreground">
                  {course.category}
                </Badge>
              </div>
              <h3 className="font-serif font-bold text-lg text-foreground mb-2">{course.title}</h3>
              <p className="text-sm text-muted-foreground mb-4 flex-1">{course.description}</p>
              <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
                <span className="flex items-center gap-1"><BookOpen className="w-3.5 h-3.5" />{course.modules} modules</span>
                <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{course.duration}</span>
              </div>
              {course.progress !== undefined && (
                <div className="mb-4">
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-muted-foreground">Progress</span>
                    <span className="font-medium text-foreground">{course.progress}%</span>
                  </div>
                  <Progress value={course.progress} className="h-2" />
                </div>
              )}
              <Button variant="outline" className="w-full rounded-xl text-sm border-border text-foreground hover:bg-primary/10 hover:border-primary/30 bg-transparent">
                {course.progress ? "Continue Learning" : "Start Course"}
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <BarChart3 className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">No courses match your filters</p>
          </div>
        )}
      </main>
    </div>
  )
}
