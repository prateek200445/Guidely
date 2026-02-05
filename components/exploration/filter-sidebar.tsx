"use client"

import { budgetRanges, careerGoalOptions, locations, type Stream, streams } from "@/lib/exploration-data"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Filter, RotateCcw, SlidersHorizontal } from "lucide-react"

interface FilterSidebarProps {
  selectedStream: Stream | null
  onStreamChange: (stream: Stream | null) => void
  selectedTypes: string[]
  onTypesChange: (types: string[]) => void
  selectedLocation: string
  onLocationChange: (location: string) => void
  selectedBudget: string
  onBudgetChange: (budget: string) => void
  selectedCareerGoals: string[]
  onCareerGoalsChange: (goals: string[]) => void
  onResetFilters: () => void
}

const programTypes = [
  { id: "exam", label: "Entrance Exams" },
  { id: "course", label: "Degree Courses" },
  { id: "certification", label: "Certifications" },
  { id: "training", label: "Training Programs" },
]

function FilterContent({
  selectedStream,
  onStreamChange,
  selectedTypes,
  onTypesChange,
  selectedLocation,
  onLocationChange,
  selectedBudget,
  onBudgetChange,
  selectedCareerGoals,
  onCareerGoalsChange,
  onResetFilters,
}: FilterSidebarProps) {
  const handleTypeToggle = (typeId: string) => {
    if (selectedTypes.includes(typeId)) {
      onTypesChange(selectedTypes.filter((t) => t !== typeId))
    } else {
      onTypesChange([...selectedTypes, typeId])
    }
  }

  const handleGoalToggle = (goal: string) => {
    if (selectedCareerGoals.includes(goal)) {
      onCareerGoalsChange(selectedCareerGoals.filter((g) => g !== goal))
    } else {
      onCareerGoalsChange([...selectedCareerGoals, goal])
    }
  }

  return (
    <div className="space-y-6">
      {/* Stream Filter */}
      <div>
        <Label className="mb-3 block text-sm font-semibold text-foreground">Stream</Label>
        <Select value={selectedStream ?? "all"} onValueChange={(v) => onStreamChange(v === "all" ? null : (v as Stream))}>
          <SelectTrigger>
            <SelectValue placeholder="All Streams" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Streams</SelectItem>
            {streams.map((stream) => (
              <SelectItem key={stream.id} value={stream.id}>
                {stream.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <Separator />

      {/* Program Type Filter */}
      <div>
        <Label className="mb-3 block text-sm font-semibold text-foreground">Program Type</Label>
        <div className="space-y-2">
          {programTypes.map((type) => (
            <div key={type.id} className="flex items-center gap-2">
              <Checkbox
                id={`type-${type.id}`}
                checked={selectedTypes.includes(type.id)}
                onCheckedChange={() => handleTypeToggle(type.id)}
              />
              <Label htmlFor={`type-${type.id}`} className="cursor-pointer text-sm text-muted-foreground">
                {type.label}
              </Label>
            </div>
          ))}
        </div>
      </div>

      <Separator />

      {/* Location Filter */}
      <div>
        <Label className="mb-3 block text-sm font-semibold text-foreground">Location</Label>
        <Select value={selectedLocation} onValueChange={onLocationChange}>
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

      <Separator />

      {/* Budget Filter */}
      <div>
        <Label className="mb-3 block text-sm font-semibold text-foreground">Budget Range</Label>
        <RadioGroup value={selectedBudget} onValueChange={onBudgetChange}>
          <div className="flex items-center gap-2">
            <RadioGroupItem value="all" id="budget-all" />
            <Label htmlFor="budget-all" className="cursor-pointer text-sm text-muted-foreground">
              Any Budget
            </Label>
          </div>
          {budgetRanges.map((range) => (
            <div key={range.id} className="flex items-center gap-2">
              <RadioGroupItem value={range.id} id={`budget-${range.id}`} />
              <Label htmlFor={`budget-${range.id}`} className="cursor-pointer text-sm text-muted-foreground">
                {range.label}
              </Label>
            </div>
          ))}
        </RadioGroup>
      </div>

      <Separator />

      {/* Career Goals Filter */}
      <div>
        <Label className="mb-3 block text-sm font-semibold text-foreground">Career Goals</Label>
        <ScrollArea className="h-48">
          <div className="space-y-2 pr-4">
            {careerGoalOptions.map((goal) => (
              <div key={goal} className="flex items-center gap-2">
                <Checkbox
                  id={`goal-${goal}`}
                  checked={selectedCareerGoals.includes(goal)}
                  onCheckedChange={() => handleGoalToggle(goal)}
                />
                <Label htmlFor={`goal-${goal}`} className="cursor-pointer text-sm text-muted-foreground">
                  {goal}
                </Label>
              </div>
            ))}
          </div>
        </ScrollArea>
      </div>

      <Separator />

      {/* Reset Button */}
      <Button variant="outline" className="w-full bg-transparent" onClick={onResetFilters}>
        <RotateCcw className="mr-2 h-4 w-4" />
        Reset All Filters
      </Button>
    </div>
  )
}

export function FilterSidebar(props: FilterSidebarProps) {
  const activeFilterCount = [
    props.selectedStream ? 1 : 0,
    props.selectedTypes.length,
    props.selectedLocation !== "Pan India" ? 1 : 0,
    props.selectedBudget !== "all" ? 1 : 0,
    props.selectedCareerGoals.length,
  ].reduce((a, b) => a + b, 0)

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden w-72 flex-shrink-0 lg:block">
        <div className="sticky top-20 rounded-xl border border-border bg-card p-5">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="flex items-center gap-2 text-lg font-semibold text-foreground">
              <Filter className="h-5 w-5" />
              Filters
            </h3>
            {activeFilterCount > 0 && (
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-xs font-medium text-primary-foreground">
                {activeFilterCount}
              </span>
            )}
          </div>
          <FilterContent {...props} />
        </div>
      </aside>

      {/* Mobile Filter Sheet */}
      <Sheet>
        <SheetTrigger asChild>
          <Button variant="outline" className="fixed bottom-4 right-4 z-40 shadow-lg lg:hidden bg-transparent">
            <SlidersHorizontal className="mr-2 h-4 w-4" />
            Filters
            {activeFilterCount > 0 && (
              <span className="ml-2 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs font-medium text-primary-foreground">
                {activeFilterCount}
              </span>
            )}
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="w-80">
          <SheetHeader>
            <SheetTitle className="flex items-center gap-2">
              <Filter className="h-5 w-5" />
              Filters
            </SheetTitle>
            <SheetDescription>Refine your search to find the perfect path</SheetDescription>
          </SheetHeader>
          <ScrollArea className="mt-6 h-[calc(100vh-140px)]">
            <FilterContent {...props} />
          </ScrollArea>
        </SheetContent>
      </Sheet>
    </>
  )
}
