"use client"

import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"

interface MentorFiltersProps {
  specializations: string[]
  selectedSpec: string
  onSpecChange: (spec: string) => void
  fees: string[]
  selectedFee: string
  onFeeChange: (fee: string) => void
  selectedAvailability: "all" | "available"
  onAvailabilityChange: (availability: "all" | "available") => void
}

export function MentorFilters({
  specializations,
  selectedSpec,
  onSpecChange,
  fees,
  selectedFee,
  onFeeChange,
  selectedAvailability,
  onAvailabilityChange
}: MentorFiltersProps) {
  return (
    <div className="soft-card rounded-2xl p-5 h-fit sticky top-20">
      {/* Specialization */}
      <div className="mb-6">
        <h3 className="font-serif font-bold text-foreground mb-3 text-sm">Specialization</h3>
        <div className="flex flex-col gap-2.5">
          {specializations.map((spec) => (
            <button
              key={spec}
              onClick={() => onSpecChange(spec)}
              className={`text-left text-sm px-3 py-2 rounded-lg border transition-all ${
                selectedSpec === spec
                  ? "bg-primary/10 border-primary text-foreground font-medium"
                  : "border-border text-muted-foreground hover:border-primary/40"
              }`}
            >
              {spec}
            </button>
          ))}
        </div>
      </div>

      {/* Fee */}
      <div className="mb-6 pb-6 border-b border-border">
        <h3 className="font-serif font-bold text-foreground mb-3 text-sm">Consultation Fee</h3>
        <div className="flex flex-col gap-2.5">
          {fees.map((fee) => (
            <button
              key={fee}
              onClick={() => onFeeChange(fee)}
              className={`text-left text-sm px-3 py-2 rounded-lg border transition-all ${
                selectedFee === fee
                  ? "bg-primary/10 border-primary text-foreground font-medium"
                  : "border-border text-muted-foreground hover:border-primary/40"
              }`}
            >
              {fee}
            </button>
          ))}
        </div>
      </div>

      {/* Availability */}
      <div>
        <h3 className="font-serif font-bold text-foreground mb-3 text-sm">Availability</h3>
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => onAvailabilityChange("all")}>
            <Checkbox 
              id="all-mentors"
              checked={selectedAvailability === "all"}
              onCheckedChange={() => onAvailabilityChange("all")}
            />
            <Label htmlFor="all-mentors" className="text-sm cursor-pointer text-muted-foreground">
              All Mentors
            </Label>
          </div>
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => onAvailabilityChange("available")}>
            <Checkbox 
              id="available"
              checked={selectedAvailability === "available"}
              onCheckedChange={() => onAvailabilityChange("available")}
            />
            <Label htmlFor="available" className="text-sm cursor-pointer text-muted-foreground">
              Available Now
            </Label>
          </div>
        </div>
      </div>
    </div>
  )
}
