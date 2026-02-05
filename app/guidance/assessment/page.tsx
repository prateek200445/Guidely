"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Navigation } from "@/components/guidely/navigation"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, ArrowLeft, Sparkles } from "lucide-react"

const questions = [
  {
    question: "Which subjects do you enjoy the most?",
    options: ["Mathematics", "Physics", "Chemistry", "Biology", "English", "History", "Economics", "Computer Science", "Art & Design"],
    multi: true,
  },
  {
    question: "What kind of activities excite you?",
    options: ["Solving problems", "Experiments & labs", "Creative writing", "Business ideas", "Sports & fitness", "Drawing & design", "Debating", "Coding & technology"],
    multi: true,
  },
  {
    question: "Which career fields interest you?",
    options: ["Doctor", "Engineer", "Business/Entrepreneur", "CA/Finance", "Lawyer", "Army/Defence", "Designer", "Pilot", "Teacher", "Government Officer", "Scientist", "Software Developer"],
    multi: true,
  },
  {
    question: "How do you prefer to study?",
    options: ["Visual (videos, diagrams)", "Reading (books, notes)", "Practical (hands-on)", "Discussion (groups, mentors)"],
    multi: false,
  },
  {
    question: "What is your study intensity level?",
    options: ["1-2 hours/day", "3-4 hours/day", "5-6 hours/day", "7+ hours/day"],
    multi: false,
  },
]

export default function AssessmentPage() {
  const router = useRouter()
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<string[][]>(questions.map(() => []))
  const [showResult, setShowResult] = useState(false)

  const currentQ = questions[step]

  const toggleAnswer = (option: string) => {
    setAnswers((prev) => {
      const newAnswers = [...prev]
      if (currentQ.multi) {
        newAnswers[step] = newAnswers[step].includes(option)
          ? newAnswers[step].filter((a) => a !== option)
          : [...newAnswers[step], option]
      } else {
        newAnswers[step] = [option]
      }
      return newAnswers
    })
  }

  const handleFinish = () => {
    setShowResult(true)
  }

  if (showResult) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <main className="container mx-auto px-6 lg:px-10 py-12">
          <div className="max-w-2xl mx-auto text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/15 mb-6">
              <Sparkles className="w-8 h-8 text-primary" />
            </div>
            <h1 className="text-3xl lg:text-4xl font-serif font-bold text-foreground mb-4">Assessment Complete!</h1>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              Based on your answers, our AI has generated personalized recommendations for your journey. Explore your career roadmap or chat with our AI counselor for more guidance.
            </p>

            <div className="soft-card rounded-2xl p-6 text-left mb-6">
              <h3 className="font-serif font-bold text-lg text-foreground mb-3">AI Recommendations</h3>
              <ul className="flex flex-col gap-2 text-sm text-foreground">
                <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />Consider Science stream (PCM) based on your interest in problem solving and technology</li>
                <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />JEE Main preparation recommended for engineering path</li>
                <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />Build early skills in coding and data analysis</li>
                <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />Join extracurriculars like robotics club and science olympiads</li>
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button onClick={() => router.push("/career-paths")} className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-6">
                View Career Roadmap
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <Button onClick={() => router.push("/guidance/chat")} variant="outline" className="rounded-full px-6 border-primary text-foreground hover:bg-primary/10 bg-transparent">
                Chat with AI Counselor
              </Button>
            </div>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="container mx-auto px-6 lg:px-10 py-12">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-serif font-bold text-foreground mb-2">AI Guidance Assessment</h1>
            <p className="text-muted-foreground">Answer a few questions to get personalized recommendations</p>
          </div>

          {/* Progress */}
          <div className="flex items-center gap-2 mb-8 justify-center">
            {questions.map((_, i) => (
              <div
                key={i}
                className={`h-2 rounded-full transition-all ${
                  i === step ? "w-10 bg-primary" : i < step ? "w-4 bg-primary/60" : "w-4 bg-border"
                }`}
              />
            ))}
          </div>

          <div className="soft-card rounded-2xl p-6 lg:p-8">
            <p className="text-xs text-muted-foreground mb-1">Question {step + 1} of {questions.length}</p>
            <h2 className="text-xl font-serif font-bold text-foreground mb-6">{currentQ.question}</h2>

            <div className="flex flex-wrap gap-2 mb-8">
              {currentQ.options.map((opt) => (
                <Badge
                  key={opt}
                  variant={answers[step].includes(opt) ? "default" : "outline"}
                  className={`cursor-pointer px-4 py-2.5 text-sm transition-all ${
                    answers[step].includes(opt)
                      ? "bg-primary text-primary-foreground hover:bg-primary/90"
                      : "border-border text-muted-foreground hover:border-primary/50 hover:text-foreground"
                  }`}
                  onClick={() => toggleAnswer(opt)}
                >
                  {opt}
                </Badge>
              ))}
            </div>

            <div className="flex items-center justify-between">
              <Button variant="ghost" onClick={() => setStep((s) => s - 1)} disabled={step === 0} className="text-muted-foreground">
                <ArrowLeft className="w-4 h-4 mr-2" />Back
              </Button>
              {step < questions.length - 1 ? (
                <Button onClick={() => setStep((s) => s + 1)} className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-6" disabled={answers[step].length === 0}>
                  Next<ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              ) : (
                <Button onClick={handleFinish} className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-6" disabled={answers[step].length === 0}>
                  See Results<Sparkles className="w-4 h-4 ml-2" />
                </Button>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
