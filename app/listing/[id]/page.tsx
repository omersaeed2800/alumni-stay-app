"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Star, MapPin, ArrowLeft, Heart, Share2, ChevronLeft, ChevronRight } from "lucide-react"
import BookingWidget from "@/components/booking-widget"
import ReviewsList from "@/components/reviews-list"

// Mock listing details
const LISTING_DETAILS = {
  1: {
    id: 1,
    title: "Cozy Studio Near Campus",
    location: "Berkeley, CA",
    price: 1200,
    rating: 4.8,
    reviews: 24,
    description:
      "Beautiful studio apartment just steps from campus. Fully furnished with modern amenities. Perfect for a single student or couple. Natural lighting and quiet neighborhood.",
    images: ["/cozy-studio-apartment.png", "/studio-bedroom.jpg", "/studio-kitchen.jpg"],
    amenities: ["Wifi", "AC", "Kitchen", "Washer/Dryer", "Parking"],
    bedrooms: 1,
    bathrooms: 1,
    squareFeet: 450,
    host: {
      name: "Sarah",
      image: "/profile-woman.png",
      joinedDate: "2022",
      responseRate: "98%",
      bio: "Friendly landlord, love helping students find great homes!",
    },
    highlights: [
      "Steps from UC Berkeley campus",
      "Recently renovated",
      "Utilities included",
      "No pet restrictions",
      "Flexible lease terms",
    ],
    rules: ["No smoking", "No parties after 10 PM", "Quiet hours 10 PM - 8 AM", "Pets allowed with deposit"],
    reviews: [
      {
        id: 1,
        author: "John D.",
        rating: 5,
        date: "Nov 2024",
        text: "Amazing place! Sarah is super responsive and the apartment is exactly as described. Highly recommend!",
      },
      {
        id: 2,
        author: "Emma S.",
        rating: 5,
        date: "Oct 2024",
        text: "Great location, clean, and Sarah was very accommodating with my move-in date. Would stay again!",
      },
      {
        id: 3,
        author: "Mike T.",
        rating: 4,
        date: "Sep 2024",
        text: "Good apartment, bit noisy on weekends but overall very happy. Sarah is great!",
      },
    ],
  },
}

export default function ListingPage({ params }: { params: { id: string } }) {
  const listing = LISTING_DETAILS[Number.parseInt(params.id) as keyof typeof LISTING_DETAILS]
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [isSaved, setIsSaved] = useState(false)

  if (!listing) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Listing not found</h1>
          <Link href="/search">
            <Button>Back to Search</Button>
          </Link>
        </div>
      </div>
    )
  }

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % listing.images.length)
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + listing.images.length) % listing.images.length)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
          <Link href="/">
            <div className="text-2xl font-bold text-primary cursor-pointer">UniStay</div>
          </Link>
          <div className="flex gap-4">
            <Link href="/search">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Image Gallery */}
      <div className="relative h-96 bg-muted overflow-hidden">
        <img
          src={listing.images[currentImageIndex] || "/placeholder.svg"}
          alt={`${listing.title} - image ${currentImageIndex + 1}`}
          className="w-full h-full object-cover"
        />
        {listing.images.length > 1 && (
          <>
            <button
              onClick={prevImage}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-card/80 hover:bg-card rounded-full p-2 transition-colors"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-card/80 hover:bg-card rounded-full p-2 transition-colors"
              aria-label="Next image"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-card/80 rounded-full px-3 py-1 text-sm">
              {currentImageIndex + 1} / {listing.images.length}
            </div>
          </>
        )}
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Header */}
            <div className="flex justify-between items-start gap-4">
              <div>
                <h1 className="text-3xl font-bold mb-2">{listing.title}</h1>
                <div className="flex items-center gap-2 text-muted-foreground mb-4">
                  <MapPin className="w-5 h-5" />
                  {listing.location}
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1">
                    <Star className="w-5 h-5 fill-accent text-accent" />
                    <span className="font-semibold">{listing.rating}</span>
                    <span className="text-muted-foreground">({listing.reviews} reviews)</span>
                  </div>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setIsSaved(!isSaved)}
                  className="p-2 hover:bg-secondary rounded-lg transition-colors"
                >
                  <Heart
                    className={`w-6 h-6 ${isSaved ? "fill-destructive text-destructive" : "text-muted-foreground"}`}
                  />
                </button>
                <button className="p-2 hover:bg-secondary rounded-lg transition-colors">
                  <Share2 className="w-6 h-6 text-muted-foreground" />
                </button>
              </div>
            </div>

            {/* Description */}
            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-4">About This Place</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">{listing.description}</p>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <p className="text-muted-foreground text-sm">Bedrooms</p>
                  <p className="text-lg font-semibold">{listing.bedrooms}</p>
                </div>
                <div>
                  <p className="text-muted-foreground text-sm">Bathrooms</p>
                  <p className="text-lg font-semibold">{listing.bathrooms}</p>
                </div>
                <div>
                  <p className="text-muted-foreground text-sm">Square Feet</p>
                  <p className="text-lg font-semibold">{listing.squareFeet}</p>
                </div>
                <div>
                  <p className="text-muted-foreground text-sm">Monthly Price</p>
                  <p className="text-lg font-semibold">${listing.price}</p>
                </div>
              </div>
            </Card>

            {/* Amenities */}
            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-4">Amenities</h2>
              <div className="grid grid-cols-2 gap-3">
                {listing.amenities.map((amenity) => (
                  <div key={amenity} className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-accent rounded-full" />
                    <span>{amenity}</span>
                  </div>
                ))}
              </div>
            </Card>

            {/* Highlights */}
            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-4">Why Guests Love It</h2>
              <ul className="space-y-2">
                {listing.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-center gap-2">
                    <span className="text-accent">✓</span>
                    {highlight}
                  </li>
                ))}
              </ul>
            </Card>

            {/* House Rules */}
            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-4">House Rules</h2>
              <ul className="space-y-2">
                {listing.rules.map((rule) => (
                  <li key={rule} className="flex items-center gap-2 text-muted-foreground">
                    <span>•</span>
                    {rule}
                  </li>
                ))}
              </ul>
            </Card>

            {/* Host Info */}
            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-4">Meet Your Host</h2>
              <div className="flex items-start gap-4">
                <img
                  src={listing.host.image || "/placeholder.svg"}
                  alt={listing.host.name}
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div className="flex-1">
                  <h3 className="font-semibold text-lg">{listing.host.name}</h3>
                  <p className="text-sm text-muted-foreground mb-2">Joined in {listing.host.joinedDate}</p>
                  <p className="text-muted-foreground mb-3">{listing.host.bio}</p>
                  <div className="text-sm text-muted-foreground">Response rate: {listing.host.responseRate}</div>
                </div>
              </div>
              <Button className="w-full mt-4 bg-transparent" variant="outline">
                Contact Host
              </Button>
            </Card>

            {/* Reviews */}
            <ReviewsList reviews={listing.reviews} />
          </div>

          {/* Booking Widget */}
          <div>
            <BookingWidget listing={listing} />
          </div>
        </div>
      </div>
    </div>
  )
}
