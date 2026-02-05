"use client"

import { useState, useMemo } from "react"
import { type ExplorationItem, explorationItems, type Stream } from "@/lib/exploration-data"
import { ExplorationCard } from "./exploration-card"
import { DetailModal } from "./detail-modal"
import { FilterSidebar } from "./filter-sidebar"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, SortAsc } from "lucide-react"

export function ExplorationList() {
  const [selectedStream, setSelectedStream] = useState<Stream | null>(null)
  const [selectedTypes, setSelectedTypes] = useState<string[]>([])
  const [selectedLocation, setSelectedLocation] = useState("Pan India")
  const [selectedBudget, setSelectedBudget] = useState("all")
  const [selectedCareerGoals, setSelectedCareerGoals] = useState<string[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [sortBy, setSortBy] = useState("relevance")
  const [selectedItem, setSelectedItem] = useState<ExplorationItem | null>(null)
  const [modalOpen, setModalOpen] = useState(false)

  const filteredItems = useMemo(() => {
    let items = [...explorationItems]

    // Filter by stream
    if (selectedStream) {
      items = items.filter((item) => item.stream === selectedStream)
    }

    // Filter by types
    if (selectedTypes.length > 0) {
      items = items.filter((item) => selectedTypes.includes(item.type))
    }

    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      items = items.filter(
        (item) =>
          item.name.toLowerCase().includes(query) ||
          item.description.toLowerCase().includes(query) ||
          item.careerOpportunities.some((c) => c.toLowerCase().includes(query))
      )
    }

    // Sort items
    switch (sortBy) {
      case "name":
        items.sort((a, b) => a.name.localeCompare(b.name))
        break
      case "duration":
        items.sort((a, b) => a.duration.localeCompare(b.duration))
        break
      case "stream":
        items.sort((a, b) => a.stream.localeCompare(b.stream))
        break
      default:
        // Relevance - prioritize based on type
        items.sort((a, b) => {
          const typeOrder = { exam: 0, course: 1, certification: 2, training: 3 }
          return typeOrder[a.type] - typeOrder[b.type]
        })
    }

    return items
  }, [selectedStream, selectedTypes, searchQuery, sortBy])

  const handleViewDetails = (item: ExplorationItem) => {
    setSelectedItem(item)
    setModalOpen(true)
  }

  const handleCloseModal = () => {
    setModalOpen(false)
    setSelectedItem(null)
  }

  const resetFilters = () => {
    setSelectedStream(null)
    setSelectedTypes([])
    setSelectedLocation("Pan India")
    setSelectedBudget("all")
    setSelectedCareerGoals([])
    setSearchQuery("")
  }

  return (
    <section className="py-8">
      <div className="flex gap-8">
        <FilterSidebar
          selectedStream={selectedStream}
          onStreamChange={setSelectedStream}
          selectedTypes={selectedTypes}
          onTypesChange={setSelectedTypes}
          selectedLocation={selectedLocation}
          onLocationChange={setSelectedLocation}
          selectedBudget={selectedBudget}
          onBudgetChange={setSelectedBudget}
          selectedCareerGoals={selectedCareerGoals}
          onCareerGoalsChange={setSelectedCareerGoals}
          onResetFilters={resetFilters}
        />

        <div className="flex-1">
          {/* Search and Sort Controls */}
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search courses, exams, careers..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex items-center gap-2">
              <SortAsc className="h-4 w-4 text-muted-foreground" />
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="relevance">Relevance</SelectItem>
                  <SelectItem value="name">Name</SelectItem>
                  <SelectItem value="stream">Stream</SelectItem>
                  <SelectItem value="duration">Duration</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Results Count */}
          <div className="mb-4 text-sm text-muted-foreground">
            Showing <span className="font-semibold text-foreground">{filteredItems.length}</span> options
            {selectedStream && (
              <span>
                {" "}
                in <span className="font-semibold capitalize text-foreground">{selectedStream}</span>
              </span>
            )}
          </div>

          {/* Items Grid */}
          {filteredItems.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {filteredItems.map((item) => (
                <ExplorationCard key={item.id} item={item} onViewDetails={handleViewDetails} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border py-16 text-center">
              <Search className="mb-4 h-12 w-12 text-muted-foreground/50" />
              <h3 className="text-lg font-semibold text-foreground">No results found</h3>
              <p className="mt-1 text-muted-foreground">
                Try adjusting your filters or search query
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-4 text-sm font-medium text-primary hover:underline"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Detail Modal */}
      <DetailModal item={selectedItem} open={modalOpen} onClose={handleCloseModal} />
    </section>
  )
}
