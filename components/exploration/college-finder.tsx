"use client"

import { useState } from "react"
import { budgetRanges, careerGoalOptions, explorationItems, locations, type Stream, streams } from "@/lib/exploration-data"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Award, Building2, GraduationCap, IndianRupee, MapPin, Sparkles, Star, TrendingUp } from "lucide-react"

interface UserProfile {
  class10Percentage: number
  preferredStream: Stream | null
  location: string
  budget: string
  interests: string[]
}

export function CollegeFinder() {
  const [profile, setProfile] = useState<UserProfile>({
    class10Percentage: 75,
    preferredStream: null,
    location: "Pan India",
    budget: "all",
    interests: [],
  })
  const [showResults, setShowResults] = useState(false)

  const toggleInterest = (interest: string) => {
    setProfile((prev) => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter((i) => i !== interest)
        : [...prev.interests, interest],
    }))
  }

  const getRecommendations = () => {
    // Filter items based on user profile
    let recommendations = explorationItems

    if (profile.preferredStream) {
      recommendations = recommendations.filter((item) => item.stream === profile.preferredStream)
    }

    // Sort by relevance (simplified scoring)
    recommendations = recommendations
      .map((item) => {
        let score = 0
        // Higher percentage gives access to more competitive options
        if (profile.class10Percentage >= 80) score += 3
        else if (profile.class10Percentage >= 60) score += 2
        else score += 1

        // Match interests
        const interestMatches = profile.interests.filter((interest) =>
          item.careerOpportunities.some((career) => career.toLowerCase().includes(interest.toLowerCase()))
        ).length
        score += interestMatches * 2

        return { ...item, score }
      })
      .sort((a, b) => b.score - a.score)
      .slice(0, 6)

    return recommendations
  }

  const recommendations = getRecommendations()

  return (
    <section id="colleges" className="py-12">
      <div className="mb-8 text-center">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
          <Sparkles className="h-4 w-4" />
          AI-Powered Recommendations
        </div>
        <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
          Find Your Perfect Path
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-lg text-muted-foreground">
          Tell us about yourself and we will recommend the best courses, colleges, and career paths tailored just for you
        </p>
      </div>

      <div className="mx-auto max-w-4xl">
        <Card className="border-2 border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <GraduationCap className="h-5 w-5 text-primary" />
              Your Academic Profile
            </CardTitle>
            <CardDescription>
              Fill in your details to get personalized recommendations
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Class 10 Percentage */}
            <div>
              <div className="mb-3 flex items-center justify-between">
                <Label className="text-sm font-medium">Class 10 Percentage</Label>
                <span className="text-lg font-bold text-primary">{profile.class10Percentage}%</span>
              </div>
              <Slider
                value={[profile.class10Percentage]}
                onValueChange={(value) => setProfile((prev) => ({ ...prev, class10Percentage: value[0] }))}
                min={35}
                max={100}
                step={1}
                className="w-full"
              />
              <div className="mt-1 flex justify-between text-xs text-muted-foreground">
                <span>35%</span>
                <span>100%</span>
              </div>
            </div>

            {/* Preferred Stream */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <Label className="mb-2 block text-sm font-medium">Preferred Stream</Label>
                <Select
                  value={profile.preferredStream ?? "none"}
                  onValueChange={(v) => setProfile((prev) => ({ ...prev, preferredStream: v === "none" ? null : (v as Stream) }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select Stream" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">Not Sure Yet</SelectItem>
                    {streams.map((stream) => (
                      <SelectItem key={stream.id} value={stream.id}>
                        {stream.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="mb-2 block text-sm font-medium">Preferred Location</Label>
                <Select
                  value={profile.location}
                  onValueChange={(v) => setProfile((prev) => ({ ...prev, location: v }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select Location" />
                  </SelectTrigger>
                  <SelectContent>
                    {locations.map((location) => (
                      <SelectItem key={location} value={location}>
                        {location}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Budget */}
            <div>
              <Label className="mb-2 block text-sm font-medium">Budget Range</Label>
              <Select
                value={profile.budget}
                onValueChange={(v) => setProfile((prev) => ({ ...prev, budget: v }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select Budget" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Flexible</SelectItem>
                  {budgetRanges.map((range) => (
                    <SelectItem key={range.id} value={range.id}>
                      {range.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Interests */}
            <div>
              <Label className="mb-3 block text-sm font-medium">What matters most to you? (Select multiple)</Label>
              <div className="flex flex-wrap gap-2">
                {careerGoalOptions.map((interest) => (
                  <button
                    key={interest}
                    type="button"
                    onClick={() => toggleInterest(interest)}
                    className={`rounded-full border px-3 py-1.5 text-sm transition-colors ${
                      profile.interests.includes(interest)
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-background text-muted-foreground hover:border-primary/50 hover:bg-muted"
                    }`}
                  >
                    {interest}
                  </button>
                ))}
              </div>
            </div>

            <Button
              className="w-full"
              size="lg"
              onClick={() => setShowResults(true)}
            >
              <Sparkles className="mr-2 h-4 w-4" />
              Get Personalized Recommendations
            </Button>
          </CardContent>
        </Card>

        {/* Recommendations */}
        {showResults && (
          <div className="mt-8">
            <h3 className="mb-6 text-xl font-semibold text-foreground">
              Recommended for You
            </h3>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {recommendations.map((item) => (
                <Card key={item.id} className="group transition-all hover:shadow-lg">
                  <CardHeader className="pb-2">
                    <div className="mb-2 flex items-center gap-2">
                      <Badge variant="secondary" className="capitalize text-xs">
                        {item.stream}
                      </Badge>
                      <Badge variant="outline" className="capitalize text-xs">
                        {item.type}
                      </Badge>
                    </div>
                    <CardTitle className="text-base group-hover:text-primary">
                      {item.name}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="line-clamp-2 text-sm text-muted-foreground">
                      {item.description}
                    </p>

                    {item.topInstitutes[0] && (
                      <div className="flex items-center gap-2 rounded-lg bg-muted/50 p-2">
                        <Building2 className="h-4 w-4 text-muted-foreground" />
                        <div className="flex-1 min-w-0">
                          <p className="truncate text-sm font-medium text-foreground">
                            {item.topInstitutes[0].name}
                          </p>
                          <p className="flex items-center gap-1 text-xs text-muted-foreground">
                            <MapPin className="h-3 w-3" />
                            {item.topInstitutes[0].location}
                          </p>
                        </div>
                        <div className="flex items-center gap-1 text-xs font-medium text-amber-600 dark:text-amber-400">
                          <Star className="h-3 w-3 fill-current" />
                          {item.topInstitutes[0].rating}
                        </div>
                      </div>
                    )}

                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <IndianRupee className="h-3 w-3" />
                        {item.feeRange}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
