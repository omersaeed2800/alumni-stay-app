"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Plus, Home, Calendar, DollarSign, Users, Edit2, Eye, Trash2 } from "lucide-react"
import HostNav from "@/components/host-nav"
import ListingForm from "@/components/listing-form"

// Mock host listings
const MOCK_HOST_LISTINGS = [
  {
    id: 1,
    title: "Cozy Studio Near Campus",
    location: "Berkeley, CA",
    price: 1200,
    status: "active",
    image: "/placeholder.svg?key=8fc6p",
    bookings: 12,
    revenue: 14400,
    rating: 4.8,
  },
  {
    id: 2,
    title: "Spacious 2BR with Parking",
    location: "Berkeley, CA",
    price: 1800,
    status: "active",
    image: "/placeholder.svg?key=bc3x9",
    bookings: 8,
    revenue: 14400,
    rating: 4.9,
  },
  {
    id: 3,
    title: "Modern Loft Downtown",
    location: "Berkeley, CA",
    price: 2100,
    status: "inactive",
    image: "/placeholder.svg?key=cvjmu",
    bookings: 0,
    revenue: 0,
    rating: 0,
  },
]

// Mock bookings
const MOCK_BOOKINGS = [
  {
    id: 1,
    listingTitle: "Cozy Studio Near Campus",
    guestName: "John D.",
    checkIn: "2024-12-15",
    checkOut: "2024-12-30",
    status: "confirmed",
    totalPrice: 1800,
  },
  {
    id: 2,
    listingTitle: "Cozy Studio Near Campus",
    guestName: "Emma S.",
    checkIn: "2024-12-01",
    checkOut: "2024-12-14",
    status: "confirmed",
    totalPrice: 1680,
  },
  {
    id: 3,
    listingTitle: "Spacious 2BR with Parking",
    guestName: "Mike T.",
    checkIn: "2024-11-20",
    checkOut: "2024-12-04",
    status: "pending",
    totalPrice: 2400,
  },
  {
    id: 4,
    listingTitle: "Spacious 2BR with Parking",
    guestName: "Alex R.",
    checkIn: "2024-12-10",
    checkOut: "2024-12-17",
    status: "completed",
    totalPrice: 1800,
  },
]

export default function HostPage() {
  const [activeTab, setActiveTab] = useState("overview")
  const [showListingForm, setShowListingForm] = useState(false)
  const [listings, setListings] = useState(MOCK_HOST_LISTINGS)

  const totalRevenue = listings.reduce((sum, l) => sum + l.revenue, 0)
  const totalBookings = listings.reduce((sum, l) => sum + l.bookings, 0)
  const activeListings = listings.filter((l) => l.status === "active").length

  const handleDeleteListing = (id: number) => {
    setListings(listings.filter((l) => l.id !== id))
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <HostNav />

      {/* Header */}
      <div className="border-b border-border bg-card py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-4xl font-bold">Host Dashboard</h1>
            <Button className="bg-primary hover:bg-primary/90" onClick={() => setShowListingForm(true)}>
              <Plus className="w-4 h-4 mr-2" />
              List a New Space
            </Button>
          </div>
          <p className="text-muted-foreground">Manage your listings and track your earnings</p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Overview */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <Card className="p-6">
            <div className="flex items-center gap-3 mb-3">
              <Home className="w-5 h-5 text-accent" />
              <h3 className="text-sm font-semibold text-muted-foreground">Active Listings</h3>
            </div>
            <p className="text-3xl font-bold">{activeListings}</p>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-3 mb-3">
              <Calendar className="w-5 h-5 text-accent" />
              <h3 className="text-sm font-semibold text-muted-foreground">Total Bookings</h3>
            </div>
            <p className="text-3xl font-bold">{totalBookings}</p>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-3 mb-3">
              <DollarSign className="w-5 h-5 text-accent" />
              <h3 className="text-sm font-semibold text-muted-foreground">Total Revenue</h3>
            </div>
            <p className="text-3xl font-bold">${totalRevenue.toLocaleString()}</p>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-3 mb-3">
              <Users className="w-5 h-5 text-accent" />
              <h3 className="text-sm font-semibold text-muted-foreground">Avg. Rating</h3>
            </div>
            <p className="text-3xl font-bold">4.9</p>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList>
            <TabsTrigger value="overview">My Listings</TabsTrigger>
            <TabsTrigger value="bookings">Bookings</TabsTrigger>
            <TabsTrigger value="messages">Messages</TabsTrigger>
          </TabsList>

          {/* My Listings */}
          <TabsContent value="overview" className="mt-6">
            <div className="space-y-4">
              {listings.length > 0 ? (
                listings.map((listing) => (
                  <Card key={listing.id} className="p-6 hover:shadow-lg transition-shadow">
                    <div className="flex gap-6">
                      {/* Image */}
                      <div className="w-32 h-32 rounded-lg overflow-hidden flex-shrink-0">
                        <img
                          src={listing.image || "/placeholder.svg"}
                          alt={listing.title}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      {/* Content */}
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h3 className="text-lg font-semibold">{listing.title}</h3>
                            <p className="text-sm text-muted-foreground">{listing.location}</p>
                          </div>
                          <span
                            className={`px-3 py-1 rounded-full text-sm font-medium ${
                              listing.status === "active"
                                ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100"
                                : "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-100"
                            }`}
                          >
                            {listing.status === "active" ? "Active" : "Inactive"}
                          </span>
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-3 gap-6 mb-4 py-3 border-y border-border">
                          <div>
                            <p className="text-xs text-muted-foreground mb-1">Price</p>
                            <p className="font-semibold">${listing.price}/month</p>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground mb-1">Bookings</p>
                            <p className="font-semibold">{listing.bookings}</p>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground mb-1">Revenue</p>
                            <p className="font-semibold">${listing.revenue.toLocaleString()}</p>
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline">
                            <Eye className="w-4 h-4 mr-2" />
                            View
                          </Button>
                          <Button size="sm" variant="outline">
                            <Edit2 className="w-4 h-4 mr-2" />
                            Edit
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="text-destructive hover:text-destructive bg-transparent"
                            onClick={() => handleDeleteListing(listing.id)}
                          >
                            <Trash2 className="w-4 h-4 mr-2" />
                            Delete
                          </Button>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))
              ) : (
                <Card className="p-12 text-center">
                  <Home className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
                  <h3 className="text-xl font-semibold mb-2">No listings yet</h3>
                  <p className="text-muted-foreground mb-6">Start by creating your first listing</p>
                  <Button className="bg-primary hover:bg-primary/90" onClick={() => setShowListingForm(true)}>
                    <Plus className="w-4 h-4 mr-2" />
                    Create First Listing
                  </Button>
                </Card>
              )}
            </div>
          </TabsContent>

          {/* Bookings */}
          <TabsContent value="bookings" className="mt-6">
            <div className="space-y-4">
              {MOCK_BOOKINGS.map((booking) => (
                <Card key={booking.id} className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="font-semibold">{booking.listingTitle}</h3>
                      <p className="text-sm text-muted-foreground">Guest: {booking.guestName}</p>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
                        booking.status === "confirmed"
                          ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100"
                          : booking.status === "pending"
                            ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-100"
                            : "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-100"
                      }`}
                    >
                      {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-4 py-4 border-y border-border mb-4">
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Check-in</p>
                      <p className="font-semibold">{booking.checkIn}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Check-out</p>
                      <p className="font-semibold">{booking.checkOut}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Total</p>
                      <p className="font-semibold">${booking.totalPrice}</p>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    {booking.status === "pending" && (
                      <>
                        <Button size="sm" className="bg-green-600 hover:bg-green-700">
                          Approve
                        </Button>
                        <Button size="sm" variant="outline">
                          Decline
                        </Button>
                      </>
                    )}
                    {booking.status === "confirmed" && (
                      <Button size="sm" variant="outline">
                        Message Guest
                      </Button>
                    )}
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Messages */}
          <TabsContent value="messages" className="mt-6">
            <Card className="p-12 text-center">
              <Users className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
              <h3 className="text-xl font-semibold mb-2">No messages yet</h3>
              <p className="text-muted-foreground">Messages from guests will appear here</p>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Listing Form Modal */}
      {showListingForm && <ListingForm onClose={() => setShowListingForm(false)} />}
    </div>
  )
}
