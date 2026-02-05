"use client"

import { type Stream, streams } from "@/lib/exploration-data"
import { cn } from "@/lib/utils"
import { Beaker, Briefcase, Code, Dumbbell, Palette, Wrench } from "lucide-react"

const iconMap = {
  flask: Beaker,
  briefcase: Briefcase,
  palette: Palette,
  wrench: Wrench,
  code: Code,
  trophy: Dumbbell,
}

interface StreamSelectorProps {
  selectedStream: Stream | null
  onSelectStream: (stream: Stream | null) => void
}

export function StreamSelector({ selectedStream, onSelectStream }: StreamSelectorProps) {
  return (
    <section id="explore" className="py-12">
      <div className="mb-8 text-center">
        <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
          Choose Your Path After Class 10
        </h2>
        <p className="mt-3 text-lg text-muted-foreground">
          Explore streams that align with your interests and career aspirations
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {streams.map((stream) => {
          const Icon = iconMap[stream.icon as keyof typeof iconMap]
          const isSelected = selectedStream === stream.id

          return (
            <button
              key={stream.id}
              type="button"
              onClick={() => onSelectStream(isSelected ? null : stream.id)}
              className={cn(
                "group relative flex flex-col items-start gap-3 rounded-xl border border-border bg-card p-6 text-left transition-all hover:border-primary/50 hover:shadow-lg",
                isSelected && "border-primary bg-primary/5 ring-2 ring-primary/20"
              )}
            >
              <div
                className={cn(
                  "flex h-12 w-12 items-center justify-center rounded-lg transition-colors",
                  stream.color,
                  "text-white"
                )}
              >
                <Icon className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground">{stream.name}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {stream.description}
                </p>
              </div>
              {isSelected && (
                <div className="absolute right-3 top-3 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              )}
            </button>
          )
        })}
      </div>

      {selectedStream && (
        <div className="mt-6 flex justify-center">
          <button
            type="button"
            onClick={() => onSelectStream(null)}
            className="text-sm font-medium text-primary hover:underline"
          >
            Clear selection and show all streams
          </button>
        </div>
      )}
    </section>
  )
}
