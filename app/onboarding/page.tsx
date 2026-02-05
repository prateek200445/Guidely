"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useUser, type EducationLevel } from "@/lib/user-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, ArrowLeft, GraduationCap } from "lucide-react"

const educationLevels: { value: EducationLevel; label: string }[] = [
  { value: "class-8", label: "Class 8th" },
  { value: "class-9", label: "Class 9th" },
  { value: "class-10", label: "Class 10th" },
  { value: "class-11", label: "Class 11th" },
  { value: "class-12", label: "Class 12th" },
  { value: "college", label: "College Student" },
  { value: "graduate", label: "Graduate / Job Seeker" },
]

const interestOptions = [
  "Science", "Mathematics", "Coding", "Commerce", "Arts",
  "Sports", "Music", "Design", "Literature", "Business",
  "Medicine", "Engineering", "Law", "Psychology", "Finance",
]

const strengthOptions = [
  "Problem Solving", "Communication", "Creativity", "Leadership",
  "Analytical Thinking", "Memorization", "Writing", "Public Speaking",
]

export default function OnboardingPage() {
  const router = useRouter()
  const { updateProfile, completeOnboarding } = useUser()
  const [step, setStep] = useState(0)

  const [name, setName] = useState("")
  const [level, setLevel] = useState<EducationLevel>("class-10")
  const [city, setCity] = useState("")
  const [state, setState] = useState("")
  const [language, setLanguage] = useState<"hindi" | "english">("english")
  const [selectedInterests, setSelectedInterests] = useState<string[]>([])
  const [selectedStrengths, setSelectedStrengths] = useState<string[]>([])
  const [dreamGoals, setDreamGoals] = useState("")

  const toggleInterest = (interest: string) => {
    setSelectedInterests((prev) =>
      prev.includes(interest) ? prev.filter((i) => i !== interest) : [...prev, interest]
    )
  }

  const toggleStrength = (s: string) => {
    setSelectedStrengths((prev) =>
      prev.includes(s) ? prev.filter((i) => i !== s) : [...prev, s]
    )
  }

  const handleComplete = () => {
    updateProfile({
      name,
      educationLevel: level,
      city,
      state,
      language,
      interests: selectedInterests,
      strengths: selectedStrengths,
      dreamGoals: dreamGoals.split(",").map((g) => g.trim()).filter(Boolean),
    })
    completeOnboarding()
    router.push("/")
  }

  const steps = [
    // Step 0: Name & Level
    <div key="step0" className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <Label htmlFor="name" className="text-foreground font-medium">What is your name?</Label>
        <Input
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your name"
          className="bg-card border-border"
        />
      </div>
      <div className="flex flex-col gap-3">
        <Label className="text-foreground font-medium">What is your current education level?</Label>
        <RadioGroup value={level} onValueChange={(v) => setLevel(v as EducationLevel)} className="grid grid-cols-2 gap-2">
          {educationLevels.map((el) => (
            <label
              key={el.value}
              className={`flex items-center gap-2 p-3 rounded-xl cursor-pointer border transition-all ${
                level === el.value
                  ? "border-primary bg-primary/10"
                  : "border-border bg-card hover:border-primary/40"
              }`}
            >
              <RadioGroupItem value={el.value} className="sr-only" />
              <span className="text-sm text-foreground">{el.label}</span>
            </label>
          ))}
        </RadioGroup>
      </div>
    </div>,

    // Step 1: Location & Language
    <div key="step1" className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <Label htmlFor="city" className="text-foreground font-medium">City</Label>
        <Input id="city" value={city} onChange={(e) => setCity(e.target.value)} placeholder="e.g. Delhi" className="bg-card border-border" />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="state" className="text-foreground font-medium">State</Label>
        <Input id="state" value={state} onChange={(e) => setState(e.target.value)} placeholder="e.g. Delhi" className="bg-card border-border" />
      </div>
      <div className="flex flex-col gap-3">
        <Label className="text-foreground font-medium">Preferred Language</Label>
        <div className="flex gap-3">
          {(["english", "hindi"] as const).map((lang) => (
            <button
              key={lang}
              type="button"
              onClick={() => setLanguage(lang)}
              className={`flex-1 p-3 rounded-xl border text-sm font-medium capitalize transition-all ${
                language === lang
                  ? "border-primary bg-primary/10 text-foreground"
                  : "border-border bg-card text-muted-foreground hover:border-primary/40"
              }`}
            >
              {lang}
            </button>
          ))}
        </div>
      </div>
    </div>,

    // Step 2: Interests
    <div key="step2" className="flex flex-col gap-4">
      <Label className="text-foreground font-medium">Select your interests (pick at least 3)</Label>
      <div className="flex flex-wrap gap-2">
        {interestOptions.map((interest) => (
          <Badge
            key={interest}
            variant={selectedInterests.includes(interest) ? "default" : "outline"}
            className={`cursor-pointer px-4 py-2 text-sm transition-all ${
              selectedInterests.includes(interest)
                ? "bg-primary text-primary-foreground hover:bg-primary/90"
                : "border-border text-muted-foreground hover:border-primary/50 hover:text-foreground"
            }`}
            onClick={() => toggleInterest(interest)}
          >
            {interest}
          </Badge>
        ))}
      </div>
    </div>,

    // Step 3: Strengths & Goals
    <div key="step3" className="flex flex-col gap-6">
      <div className="flex flex-col gap-3">
        <Label className="text-foreground font-medium">What are your strengths?</Label>
        <div className="flex flex-wrap gap-2">
          {strengthOptions.map((s) => (
            <Badge
              key={s}
              variant={selectedStrengths.includes(s) ? "default" : "outline"}
              className={`cursor-pointer px-4 py-2 text-sm transition-all ${
                selectedStrengths.includes(s)
                  ? "bg-primary text-primary-foreground hover:bg-primary/90"
                  : "border-border text-muted-foreground hover:border-primary/50 hover:text-foreground"
              }`}
              onClick={() => toggleStrength(s)}
            >
              {s}
            </Badge>
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="goals" className="text-foreground font-medium">Dream goals (comma separated, optional)</Label>
        <Input
          id="goals"
          value={dreamGoals}
          onChange={(e) => setDreamGoals(e.target.value)}
          placeholder="e.g. IIT, Doctor, Startup, UPSC"
          className="bg-card border-border"
        />
      </div>
    </div>,
  ]

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-lg">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary/15 mb-4">
            <GraduationCap className="w-7 h-7 text-primary" />
          </div>
          <h1 className="text-3xl font-serif font-bold text-foreground mb-2">Welcome to Guidely</h1>
          <p className="text-muted-foreground">Let us personalize your experience</p>
        </div>

        {/* Progress dots */}
        <div className="flex items-center justify-center gap-2 mb-8">
          {steps.map((_, i) => (
            <div
              key={i}
              className={`h-2 rounded-full transition-all ${
                i === step ? "w-8 bg-primary" : i < step ? "w-2 bg-primary/60" : "w-2 bg-border"
              }`}
            />
          ))}
        </div>

        {/* Card */}
        <div className="soft-card rounded-2xl p-6 lg:p-8">
          {steps[step]}

          {/* Navigation */}
          <div className="flex items-center justify-between mt-8">
            <Button
              variant="ghost"
              onClick={() => setStep((s) => s - 1)}
              disabled={step === 0}
              className="text-muted-foreground"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>

            {step < steps.length - 1 ? (
              <Button
                onClick={() => setStep((s) => s + 1)}
                className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-6"
              >
                Next
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            ) : (
              <Button
                onClick={handleComplete}
                className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-6"
              >
                Get Started
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
