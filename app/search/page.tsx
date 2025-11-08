"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"
import ListingCard from "@/components/listing-card"
import SearchFilters from "@/components/search-filters"

// Mock listing data
const MOCK_LISTINGS = [
  {
    id: 1,
    title: "Cozy Studio Near Campus",
    location: "Berkeley, CA",
    price: 1200,
    image: "/cozy-studio-apartment.png",
    rating: 4.8,
    reviews: 24,
    amenities: ["Wifi", "AC", "Kitchen"],
    bedrooms: 1,
    bathrooms: 1,
    host: { name: "Sarah", image: "/abstract-profile.png" },
  },
  {
    id: 2,
    title: "Spacious 2BR with Parking",
    location: "Berkeley, CA",
    price: 1800,
    image: "/spacious-bedroom-apartment-with-parking.jpg",
    rating: 4.9,
    reviews: 18,
    amenities: ["Wifi", "Parking", "Laundry"],
    bedrooms: 2,
    bathrooms: 1,
    host: { name: "Mike", image: "/abstract-profile.png" },
  },
  {
    id: 3,
    title: "Modern Loft Downtown",
    location: "Berkeley, CA",
    price: 2100,
    image: "/modern-loft-apartment-downtown.jpg",
    rating: 5.0,
    reviews: 32,
    amenities: ["Wifi", "AC", "Gym"],
    bedrooms: 1,
    bathrooms: 1,
    host: { name: "Alex", image: "/abstract-profile.png" },
  },
  {
    id: 4,
    title: "Shared House - Private Room",
    location: "Berkeley, CA",
    price: 950,
    image: "/shared-house-private-bedroom.jpg",
    rating: 4.7,
    reviews: 15,
    amenities: ["Wifi", "Kitchen", "Garden"],
    bedrooms: 1,
    bathrooms: 2,
    host: { name: "Emma", image: "/abstract-profile.png" },
  },
  {
    id: 5,
    title: "Luxury Campus Apartment",
    location: "Berkeley, CA",
    price: 2500,
    image: "/luxury-apartment-near-campus.jpg",
    rating: 4.95,
    reviews: 41,
    amenities: ["Wifi", "AC", "Pool", "Gym"],
    bedrooms: 2,
    bathrooms: 2,
    host: { name: "David", image: "/abstract-profile.png" },
  },
  {
    id: 6,
    title: "Quiet Garden Apartment",
    location: "Berkeley, CA",
    price: 1350,
    image: "/quiet-garden-apartment.jpg",
    rating: 4.6,
    reviews: 12,
    amenities: ["Wifi", "Garden", "Quiet"],
    bedrooms: 1,
    bathrooms: 1,
    host: { name: "Lisa", image: "/abstract-profile.png" },
  },
]

export default function SearchPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [priceRange, setPriceRange] = useState([0, 3000])
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([])
  const [bedrooms, setBedrooms] = useState<number | null>(null)

  // Filter listings based on search and filters
  const filteredListings = MOCK_LISTINGS.filter((listing) => {
    const matchesSearch =
      listing.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      listing.location.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesPrice = listing.price >= priceRange[0] && listing.price <= priceRange[1]

    const matchesAmenities =
      selectedAmenities.length === 0 || selectedAmenities.some((amenity) => listing.amenities.includes(amenity))

    const matchesBedrooms = bedrooms === null || listing.bedrooms === bedrooms

    return matchesSearch && matchesPrice && matchesAmenities && matchesBedrooms
  })

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
          <Link href="/">
            <div className="text-2xl font-bold text-primary cursor-pointer">UniStay</div>
          </Link>
          <div className="flex gap-4">
            <Link href="/dashboard">
              <Button variant="ghost">Dashboard</Button>
            </Link>
            <Button variant="outline">Logout</Button>
          </div>
        </div>
      </nav>

      {/* Search Header */}
      <section className="bg-card border-b border-border py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold mb-6">Find Your Student Housing</h1>
          <div className="relative">
            <Search className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Search by location or title..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 py-6 text-base"
            />
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <SearchFilters
            priceRange={priceRange}
            setPriceRange={setPriceRange}
            selectedAmenities={selectedAmenities}
            setSelectedAmenities={setSelectedAmenities}
            bedrooms={bedrooms}
            setBedrooms={setBedrooms}
          />

          {/* Listings Grid */}
          <div className="lg:col-span-3">
            <div className="mb-6">
              <p className="text-muted-foreground">
                Showing {filteredListings.length} of {MOCK_LISTINGS.length} listings
              </p>
            </div>

            {filteredListings.length > 0 ? (
              <div className="grid md:grid-cols-2 gap-6">
                {filteredListings.map((listing) => (
                  <Link key={listing.id} href={`/listing/${listing.id}`}>
                    <ListingCard listing={listing} />
                  </Link>
                ))}
              </div>
            ) : (
              <Card className="p-12 text-center">
                <p className="text-lg text-muted-foreground mb-4">No listings found matching your criteria</p>
                <Button
                  onClick={() => {
                    setSearchQuery("")
                    setPriceRange([0, 3000])
                    setSelectedAmenities([])
                    setBedrooms(null)
                  }}
                >
                  Clear Filters
                </Button>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
