"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface SearchFiltersProps {
  priceRange: [number, number]
  setPriceRange: (range: [number, number]) => void
  selectedAmenities: string[]
  setSelectedAmenities: (amenities: string[]) => void
  bedrooms: number | null
  setBedrooms: (bedrooms: number | null) => void
}

const AMENITIES = ["Wifi", "AC", "Parking", "Kitchen", "Laundry", "Garden", "Gym", "Pool", "Quiet"]
const BEDROOM_OPTIONS = [1, 2, 3, 4]

export default function SearchFilters({
  priceRange,
  setPriceRange,
  selectedAmenities,
  setSelectedAmenities,
  bedrooms,
  setBedrooms,
}: SearchFiltersProps) {
  const toggleAmenity = (amenity: string) => {
    setSelectedAmenities(
      selectedAmenities.includes(amenity)
        ? selectedAmenities.filter((a) => a !== amenity)
        : [...selectedAmenities, amenity],
    )
  }

  return (
    <div className="lg:col-span-1 space-y-4">
      {/* Price Range */}
      <Card className="p-4">
        <h3 className="font-semibold mb-4">Price Range</h3>
        <div className="space-y-3">
          <div>
            <label className="text-sm text-muted-foreground mb-2 block">Min: ${priceRange[0]}</label>
            <input
              type="range"
              min="0"
              max="3000"
              step="100"
              value={priceRange[0]}
              onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
              className="w-full"
            />
          </div>
          <div>
            <label className="text-sm text-muted-foreground mb-2 block">Max: ${priceRange[1]}</label>
            <input
              type="range"
              min="0"
              max="3000"
              step="100"
              value={priceRange[1]}
              onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
              className="w-full"
            />
          </div>
        </div>
      </Card>

      {/* Bedrooms */}
      <Card className="p-4">
        <h3 className="font-semibold mb-4">Bedrooms</h3>
        <div className="flex flex-wrap gap-2">
          {BEDROOM_OPTIONS.map((bed) => (
            <Button
              key={bed}
              variant={bedrooms === bed ? "default" : "outline"}
              size="sm"
              onClick={() => setBedrooms(bedrooms === bed ? null : bed)}
            >
              {bed}
            </Button>
          ))}
        </div>
      </Card>

      {/* Amenities */}
      <Card className="p-4">
        <h3 className="font-semibold mb-4">Amenities</h3>
        <div className="space-y-3">
          {AMENITIES.map((amenity) => (
            <div key={amenity} className="flex items-center gap-2">
              <input
                type="checkbox"
                id={amenity}
                checked={selectedAmenities.includes(amenity)}
                onChange={() => toggleAmenity(amenity)}
                className="w-4 h-4 rounded border-border"
              />
              <label htmlFor={amenity} className="text-sm cursor-pointer">
                {amenity}
              </label>
            </div>
          ))}
        </div>
      </Card>

      {/* Save Search */}
      <Button className="w-full bg-primary hover:bg-primary/90">Save This Search</Button>
    </div>
  )
}
