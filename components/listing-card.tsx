import { Card } from "@/components/ui/card"
import { Star } from "lucide-react"

interface ListingCardProps {
  listing: {
    id: number
    title: string
    location: string
    price: number
    image: string
    rating: number
    reviews: number
    amenities: string[]
    bedrooms: number
    bathrooms: number
    host: { name: string; image: string }
  }
}

export default function ListingCard({ listing }: ListingCardProps) {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer h-full">
      {/* Image */}
      <div className="relative h-48 bg-muted overflow-hidden">
        <img
          src={listing.image || "/placeholder.svg"}
          alt={listing.title}
          className="w-full h-full object-cover hover:scale-105 transition-transform"
        />
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-semibold text-foreground line-clamp-2">{listing.title}</h3>
          <div className="flex items-center gap-1 flex-shrink-0">
            <Star className="w-4 h-4 fill-accent text-accent" />
            <span className="text-sm font-medium">{listing.rating}</span>
          </div>
        </div>

        <p className="text-sm text-muted-foreground mb-3">{listing.location}</p>

        {/* Price */}
        <div className="mb-3">
          <p className="text-xl font-bold text-primary">${listing.price}/month</p>
          <p className="text-xs text-muted-foreground">{listing.reviews} reviews</p>
        </div>

        {/* Room Details */}
        <div className="flex gap-4 mb-3 text-sm text-muted-foreground">
          <span>🛏️ {listing.bedrooms} bed</span>
          <span>🚿 {listing.bathrooms} bath</span>
        </div>

        {/* Amenities */}
        <div className="flex gap-2 flex-wrap mb-4">
          {listing.amenities.slice(0, 2).map((amenity) => (
            <span key={amenity} className="text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded">
              {amenity}
            </span>
          ))}
          {listing.amenities.length > 2 && (
            <span className="text-xs text-muted-foreground px-2 py-1">+{listing.amenities.length - 2} more</span>
          )}
        </div>

        {/* Host */}
        <div className="flex items-center gap-2 pt-3 border-t border-border">
          <img
            src={listing.host.image || "/placeholder.svg"}
            alt={listing.host.name}
            className="w-8 h-8 rounded-full object-cover"
          />
          <span className="text-sm text-muted-foreground">Hosted by {listing.host.name}</span>
        </div>
      </div>
    </Card>
  )
}
