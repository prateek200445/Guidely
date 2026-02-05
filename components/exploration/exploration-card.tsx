"use client"

import type { ExplorationItem } from "@/lib/exploration-data"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BookOpen, Clock, GraduationCap, IndianRupee, MapPin, Trophy } from "lucide-react"

interface ExplorationCardProps {
  item: ExplorationItem
  onViewDetails: (item: ExplorationItem) => void
}

const typeColors = {
  exam: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300",
  course: "bg-teal-100 text-teal-800 dark:bg-teal-900/30 dark:text-teal-300",
  certification: "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300",
  training: "bg-pink-100 text-pink-800 dark:bg-pink-900/30 dark:text-pink-300",
}

const streamColors = {
  science: "border-l-blue-500",
  commerce: "border-l-teal-500",
  arts: "border-l-purple-500",
  vocational: "border-l-amber-500",
  skill: "border-l-pink-500",
  sports: "border-l-red-500",
}

export function ExplorationCard({ item, onViewDetails }: ExplorationCardProps) {
  return (
    <Card className={cn("group border-l-4 transition-all hover:shadow-lg", streamColors[item.stream])}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1">
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <Badge variant="secondary" className={cn("capitalize", typeColors[item.type])}>
                {item.type}
              </Badge>
              <Badge variant="outline" className="capitalize">
                {item.stream}
              </Badge>
            </div>
            <CardTitle className="text-lg leading-tight group-hover:text-primary">
              {item.name}
            </CardTitle>
          </div>
        </div>
        <CardDescription className="mt-2 line-clamp-2 text-sm">
          {item.description}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Clock className="h-4 w-4 flex-shrink-0" />
            <span className="truncate">{item.duration}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <IndianRupee className="h-4 w-4 flex-shrink-0" />
            <span className="truncate">{item.feeRange}</span>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-start gap-2 text-sm">
            <GraduationCap className="mt-0.5 h-4 w-4 flex-shrink-0 text-muted-foreground" />
            <span className="line-clamp-1 text-muted-foreground">{item.eligibility[0]}</span>
          </div>
          {item.topInstitutes[0] && (
            <div className="flex items-start gap-2 text-sm">
              <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-muted-foreground" />
              <span className="text-muted-foreground">{item.topInstitutes[0].name}</span>
            </div>
          )}
        </div>

        <div className="flex flex-wrap gap-1.5">
          {item.careerOpportunities.slice(0, 3).map((career) => (
            <Badge key={career} variant="secondary" className="text-xs">
              {career}
            </Badge>
          ))}
          {item.careerOpportunities.length > 3 && (
            <Badge variant="secondary" className="text-xs">
              +{item.careerOpportunities.length - 3} more
            </Badge>
          )}
        </div>

        <Button
          onClick={() => onViewDetails(item)}
          className="w-full"
          variant="outline"
        >
          <BookOpen className="mr-2 h-4 w-4" />
          View Complete Details
        </Button>
      </CardContent>
    </Card>
  )
}
