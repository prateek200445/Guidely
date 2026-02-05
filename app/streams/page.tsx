"use client"

import { Navigation } from "@/components/guidely/navigation"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { FlaskConical, Briefcase, Palette, Wrench, Trophy, ChevronRight } from "lucide-react"
import Link from "next/link"

const streamData = [
  {
    id: "pcm",
    title: "PCM (Science - Maths)",
    icon: FlaskConical,
    subjects: ["Physics", "Chemistry", "Mathematics", "English", "Optional"],
    whoShouldChoose: "Students who enjoy problem solving, mathematics, and want to pursue engineering, technology, or research careers.",
    careers: ["Software Engineer", "Civil Engineer", "Data Scientist", "Architect", "Pilot"],
    exams: ["JEE Main", "JEE Advanced", "BITSAT", "CUET"],
    salary: "6 - 30 LPA",
    difficulty: "Hard" as const,
  },
  {
    id: "pcb",
    title: "PCB (Science - Biology)",
    icon: FlaskConical,
    subjects: ["Physics", "Chemistry", "Biology", "English", "Optional"],
    whoShouldChoose: "Students passionate about biology, healthcare, and want to become doctors, researchers, or pharmacists.",
    careers: ["Doctor (MBBS)", "Dentist", "Pharmacist", "Biotechnologist", "Veterinarian"],
    exams: ["NEET-UG", "AIIMS", "JIPMER"],
    salary: "8 - 25 LPA",
    difficulty: "Hard" as const,
  },
  {
    id: "commerce",
    title: "Commerce",
    icon: Briefcase,
    subjects: ["Accountancy", "Business Studies", "Economics", "English", "Maths/IP"],
    whoShouldChoose: "Students interested in business, finance, accounting, and entrepreneurship.",
    careers: ["Chartered Accountant", "MBA Professional", "Financial Analyst", "Banker", "Entrepreneur"],
    exams: ["CA Foundation", "CUET", "CLAT", "CAT"],
    salary: "5 - 20 LPA",
    difficulty: "Medium" as const,
  },
  {
    id: "arts",
    title: "Arts / Humanities",
    icon: Palette,
    subjects: ["History", "Political Science", "Psychology", "English", "Geography/Sociology"],
    whoShouldChoose: "Students with strong analytical thinking, writing skills, and interest in law, civil services, or creative careers.",
    careers: ["Lawyer", "IAS/IPS Officer", "Journalist", "Psychologist", "Professor"],
    exams: ["CLAT", "UPSC", "CUET", "NDA"],
    salary: "4 - 25 LPA",
    difficulty: "Medium" as const,
  },
  {
    id: "diploma",
    title: "Diploma / ITI",
    icon: Wrench,
    subjects: ["Trade-specific subjects", "Workshop Practice", "Engineering Drawing", "Basic Science"],
    whoShouldChoose: "Students who prefer practical, hands-on learning and want to enter the workforce quickly.",
    careers: ["Junior Engineer", "Electrician", "Technician", "CAD Operator", "Self-employed Contractor"],
    exams: ["State Polytechnic CET", "ITI Entrance"],
    salary: "3 - 8 LPA",
    difficulty: "Easy" as const,
  },
  {
    id: "sports",
    title: "Sports Career",
    icon: Trophy,
    subjects: ["Physical Education", "Sports Science", "Nutrition", "Psychology"],
    whoShouldChoose: "Students with athletic talent who want to pursue professional sports or sports management.",
    careers: ["Professional Athlete", "Sports Coach", "Sports Journalist", "Physiotherapist", "Sports Manager"],
    exams: ["Sports Authority Trials", "University Sports Quota"],
    salary: "4 - 50+ LPA",
    difficulty: "Hard" as const,
  },
]

export default function StreamsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="container mx-auto px-6 lg:px-10 py-10">
        <div className="mb-8">
          <h1 className="text-3xl lg:text-4xl font-serif font-bold text-foreground mb-2">Stream Selection Guide</h1>
          <p className="text-muted-foreground">Understand each stream and find the best fit for your future</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {streamData.map((stream) => (
            <div key={stream.id} className="soft-card rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-primary/15 flex items-center justify-center">
                  <stream.icon className="w-5 h-5 text-primary" />
                </div>
                <h2 className="font-serif font-bold text-xl text-foreground">{stream.title}</h2>
                <Badge
                  variant="outline"
                  className={`ml-auto text-xs ${
                    stream.difficulty === "Hard"
                      ? "border-destructive/40 text-destructive"
                      : stream.difficulty === "Medium"
                        ? "border-yellow-500/40 text-yellow-700"
                        : "border-green-500/40 text-green-700"
                  }`}
                >
                  {stream.difficulty}
                </Badge>
              </div>

              <p className="text-sm text-muted-foreground mb-4">{stream.whoShouldChoose}</p>

              <div className="mb-3">
                <h4 className="text-xs font-semibold text-foreground uppercase tracking-wider mb-2">Subjects</h4>
                <div className="flex flex-wrap gap-1.5">
                  {stream.subjects.map((s) => (
                    <span key={s} className="text-xs px-2 py-1 rounded-md bg-secondary text-secondary-foreground">{s}</span>
                  ))}
                </div>
              </div>

              <div className="mb-3">
                <h4 className="text-xs font-semibold text-foreground uppercase tracking-wider mb-2">Career Options</h4>
                <div className="flex flex-wrap gap-1.5">
                  {stream.careers.map((c) => (
                    <span key={c} className="text-xs px-2 py-1 rounded-md bg-primary/10 text-foreground">{c}</span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between text-xs text-muted-foreground mb-4">
                <span>Exams: {stream.exams.join(", ")}</span>
                <span className="font-medium text-foreground">Salary: {stream.salary}</span>
              </div>

              <Link href="/career-paths">
                <Button variant="outline" className="w-full rounded-xl text-sm border-border text-foreground hover:bg-primary/10 hover:border-primary/30 bg-transparent">
                  Explore Career Paths
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </Link>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}
