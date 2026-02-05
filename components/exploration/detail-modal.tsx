"use client"

import type { ExplorationItem } from "@/lib/exploration-data"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Award,
  BookOpen,
  Briefcase,
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  FileText,
  GraduationCap,
  IndianRupee,
  MapPin,
  Star,
  Target,
  TrendingUp,
  X,
} from "lucide-react"

interface DetailModalProps {
  item: ExplorationItem | null
  open: boolean
  onClose: () => void
}

export function DetailModal({ item, open, onClose }: DetailModalProps) {
  if (!item) return null

  return (
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <DialogContent className="max-h-[90vh] max-w-3xl p-0">
        <DialogHeader className="border-b border-border px-6 py-4">
          <div className="flex items-start justify-between">
            <div>
              <div className="mb-2 flex flex-wrap items-center gap-2">
                <Badge variant="secondary" className="capitalize">
                  {item.type}
                </Badge>
                <Badge variant="outline" className="capitalize">
                  {item.stream}
                </Badge>
              </div>
              <DialogTitle className="text-2xl">{item.name}</DialogTitle>
              <DialogDescription className="mt-2">{item.description}</DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <ScrollArea className="max-h-[calc(90vh-180px)]">
          <Tabs defaultValue="overview" className="w-full">
            <div className="sticky top-0 z-10 border-b border-border bg-background px-6">
              <TabsList className="h-12 w-full justify-start rounded-none bg-transparent p-0">
                <TabsTrigger value="overview" className="data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none">
                  Overview
                </TabsTrigger>
                <TabsTrigger value="eligibility" className="data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none">
                  Eligibility
                </TabsTrigger>
                <TabsTrigger value="process" className="data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none">
                  Process
                </TabsTrigger>
                <TabsTrigger value="institutes" className="data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none">
                  Institutes
                </TabsTrigger>
                <TabsTrigger value="careers" className="data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none">
                  Careers
                </TabsTrigger>
              </TabsList>
            </div>

            <div className="px-6 py-6">
              <TabsContent value="overview" className="m-0 space-y-6">
                {/* Key Highlights */}
                <div>
                  <h4 className="mb-3 flex items-center gap-2 text-sm font-semibold text-foreground">
                    <Star className="h-4 w-4 text-amber-500" />
                    Key Highlights
                  </h4>
                  <div className="grid gap-2">
                    {item.highlights.map((highlight, index) => (
                      <div key={index} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <CheckCircle2 className="h-4 w-4 flex-shrink-0 text-primary" />
                        {highlight}
                      </div>
                    ))}
                  </div>
                </div>

                <Separator />

                {/* Quick Info Grid */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="flex items-start gap-3 rounded-lg border border-border bg-muted/30 p-4">
                    <Clock className="mt-0.5 h-5 w-5 text-primary" />
                    <div>
                      <p className="text-xs font-medium text-muted-foreground">Duration</p>
                      <p className="text-sm font-medium text-foreground">{item.duration}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 rounded-lg border border-border bg-muted/30 p-4">
                    <IndianRupee className="mt-0.5 h-5 w-5 text-primary" />
                    <div>
                      <p className="text-xs font-medium text-muted-foreground">Fee Range</p>
                      <p className="text-sm font-medium text-foreground">{item.feeRange}</p>
                    </div>
                  </div>
                </div>

                {/* Certification Value */}
                <div className="rounded-lg border border-border bg-primary/5 p-4">
                  <h4 className="mb-2 flex items-center gap-2 text-sm font-semibold text-foreground">
                    <Award className="h-4 w-4 text-primary" />
                    Certification Value
                  </h4>
                  <p className="text-sm text-muted-foreground">{item.certificationValue}</p>
                </div>
              </TabsContent>

              <TabsContent value="eligibility" className="m-0 space-y-6">
                {/* Eligibility Criteria */}
                <div>
                  <h4 className="mb-3 flex items-center gap-2 text-sm font-semibold text-foreground">
                    <GraduationCap className="h-4 w-4 text-primary" />
                    Eligibility Criteria
                  </h4>
                  <div className="space-y-2">
                    {item.eligibility.map((criteria, index) => (
                      <div key={index} className="flex items-start gap-2 rounded-lg border border-border bg-card p-3 text-sm">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-green-500" />
                        <span className="text-foreground">{criteria}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <Separator />

                {/* Entrance Exams */}
                <div>
                  <h4 className="mb-3 flex items-center gap-2 text-sm font-semibold text-foreground">
                    <FileText className="h-4 w-4 text-primary" />
                    Entrance Exams
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {item.entranceExams.map((exam, index) => (
                      <Badge key={index} variant="secondary" className="px-3 py-1">
                        {exam}
                      </Badge>
                    ))}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="process" className="m-0 space-y-6">
                {/* Application Process */}
                <div>
                  <h4 className="mb-4 flex items-center gap-2 text-sm font-semibold text-foreground">
                    <Target className="h-4 w-4 text-primary" />
                    Application Process
                  </h4>
                  <div className="relative space-y-4 pl-6">
                    <div className="absolute bottom-4 left-[11px] top-4 w-0.5 bg-border" />
                    {item.applicationProcess.map((step, index) => (
                      <div key={index} className="relative flex items-start gap-4">
                        <div className="absolute -left-6 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
                          {index + 1}
                        </div>
                        <p className="text-sm text-foreground">{step}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="institutes" className="m-0 space-y-4">
                <h4 className="flex items-center gap-2 text-sm font-semibold text-foreground">
                  <Building2 className="h-4 w-4 text-primary" />
                  Top Institutes
                </h4>
                {item.topInstitutes.map((institute) => (
                  <div key={institute.id} className="rounded-lg border border-border bg-card p-4">
                    <div className="mb-3 flex items-start justify-between">
                      <div>
                        <h5 className="font-semibold text-foreground">{institute.name}</h5>
                        <div className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
                          <MapPin className="h-3 w-3" />
                          {institute.location}
                        </div>
                      </div>
                      <div className="flex items-center gap-1 rounded bg-amber-100 px-2 py-1 text-sm font-medium text-amber-800 dark:bg-amber-900/30 dark:text-amber-300">
                        <Star className="h-3 w-3 fill-current" />
                        {institute.rating}
                      </div>
                    </div>

                    <div className="mb-3 grid gap-2 text-sm sm:grid-cols-2">
                      <div>
                        <span className="text-muted-foreground">Fees: </span>
                        <span className="font-medium text-foreground">{institute.fees}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Placements: </span>
                        <span className="font-medium text-foreground">{institute.placements}</span>
                      </div>
                    </div>

                    <div className="mb-3">
                      <p className="mb-1 text-xs font-medium text-muted-foreground">Courses Offered</p>
                      <div className="flex flex-wrap gap-1">
                        {institute.courses.map((course) => (
                          <Badge key={course} variant="outline" className="text-xs">
                            {course}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Award className="h-3 w-3" />
                      {institute.accreditation}
                    </div>
                  </div>
                ))}
              </TabsContent>

              <TabsContent value="careers" className="m-0 space-y-6">
                <div>
                  <h4 className="mb-4 flex items-center gap-2 text-sm font-semibold text-foreground">
                    <Briefcase className="h-4 w-4 text-primary" />
                    Career Opportunities
                  </h4>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {item.careerOpportunities.map((career, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-3 rounded-lg border border-border bg-card p-3 transition-colors hover:bg-muted/50"
                      >
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
                          <TrendingUp className="h-4 w-4 text-primary" />
                        </div>
                        <span className="text-sm font-medium text-foreground">{career}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </TabsContent>
            </div>
          </Tabs>
        </ScrollArea>

        <div className="flex items-center justify-between border-t border-border px-6 py-4">
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
          <div className="flex gap-2">
            <Button variant="outline">
              <BookOpen className="mr-2 h-4 w-4" />
              Save for Later
            </Button>
            <Button>
              Apply Now
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
