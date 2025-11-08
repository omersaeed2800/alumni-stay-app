"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calendar, Heart, MessageSquare, Settings, LogOut, MapPin, User } from "lucide-react"
import DashboardNav from "@/components/dashboard-nav"

// Mock user data
const MOCK_USER = {
  id: 1,
  name: "Sarah Johnson",
  email: "sarah@berkeley.edu",
  phone: "(555) 123-4567",
  university: "UC Berkeley",
  bio: "Looking for a cozy place near campus!",
  joinedDate: "2024-01-15",
  image: "/placeholder.svg?key=un0d8",
  rating: 4.9,
  reviews: 12,
}

// Mock bookings
const MOCK_USER_BOOKINGS = [
  {
    id: 1,
    title: "Cozy Studio Near Campus",
    host: "Sarah",
    checkIn: "2024-12-15",
    checkOut: "2024-12-30",
    status: "confirmed",
    totalPrice: 1800,
    image: "/placeholder.svg?key=8fc6p",
    location: "Berkeley, CA",
  },
  {
    id: 2,
    title: "Spacious 2BR with Parking",
    host: "Mike",
    checkIn: "2024-12-01",
    checkOut: "2024-12-14",
    status: "pending",
    totalPrice: 1680,
    image: "/placeholder.svg?key=bc3x9",
    location: "Berkeley, CA",
  },
  {
    id: 3,
    title: "Modern Loft Downtown",
    host: "Alex",
    checkIn: "2024-11-01",
    checkOut: "2024-11-30",
    status: "completed",
    totalPrice: 2100,
    image: "/placeholder.svg?key=cvjmu",
    location: "Berkeley, CA",
  },
]

// Mock saved listings
const MOCK_SAVED = [
  {
    id: 1,
    title: "Quiet Garden Apartment",
    location: "Berkeley, CA",
    price: 1350,
    image: "/placeholder.svg?key=lw4wy",
    rating: 4.6,
  },
  {
    id: 2,
    title: "Luxury Campus Apartment",
    location: "Berkeley, CA",
    price: 2500,
    image: "/placeholder.svg?key=0v47d",
    rating: 4.95,
  },
]

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState("bookings")
  const [user, setUser] = useState(MOCK_USER)
  const [showEditProfile, setShowEditProfile] = useState(false)

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <DashboardNav />

      {/* Header */}
      <div className="border-b border-border bg-card py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold">My Dashboard</h1>
          <p className="text-muted-foreground mt-2">Manage your bookings and profile</p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-4 gap-8 mb-8">
          {/* User Profile Card */}
          <Card className="p-6 lg:col-span-1">
            <div className="text-center">
              <img
                src={user.image || "/placeholder.svg"}
                alt={user.name}
                className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
              />
              <h2 className="text-xl font-semibold mb-1">{user.name}</h2>
              <p className="text-sm text-muted-foreground mb-4">{user.university}</p>

              {/* Stats */}
              <div className="space-y-2 mb-6 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Calendar className="w-4 h-4" />
                  Joined {new Date(user.joinedDate).toLocaleDateString()}
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Heart className="w-4 h-4" />
                  {user.reviews} reviews
                </div>
              </div>

              {/* Bio */}
              <p className="text-sm text-muted-foreground mb-6 bg-secondary p-3 rounded-lg">"{user.bio}"</p>

              {/* Actions */}
              <div className="space-y-2">
                <Button className="w-full bg-primary hover:bg-primary/90" onClick={() => setShowEditProfile(true)}>
                  <Settings className="w-4 h-4 mr-2" />
                  Edit Profile
                </Button>
                <Button variant="outline" className="w-full bg-transparent">
                  <LogOut className="w-4 h-4 mr-2" />
                  Logout
                </Button>
              </div>
            </div>
          </Card>

          {/* Quick Stats */}
          <div className="lg:col-span-3 grid md:grid-cols-3 gap-4">
            <Card className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Active Bookings</p>
                  <p className="text-3xl font-bold">1</p>
                </div>
                <Calendar className="w-8 h-8 text-accent opacity-50" />
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Saved Places</p>
                  <p className="text-3xl font-bold">{MOCK_SAVED.length}</p>
                </div>
                <Heart className="w-8 h-8 text-accent opacity-50" />
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Your Rating</p>
                  <p className="text-3xl font-bold">{user.rating}</p>
                </div>
                <User className="w-8 h-8 text-accent opacity-50" />
              </div>
            </Card>
          </div>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList>
            <TabsTrigger value="bookings">My Bookings</TabsTrigger>
            <TabsTrigger value="saved">Saved Places</TabsTrigger>
            <TabsTrigger value="reviews">Reviews</TabsTrigger>
            <TabsTrigger value="messages">Messages</TabsTrigger>
          </TabsList>

          {/* Bookings */}
          <TabsContent value="bookings" className="mt-6">
            <div className="space-y-4">
              {MOCK_USER_BOOKINGS.length > 0 ? (
                MOCK_USER_BOOKINGS.map((booking) => (
                  <Card key={booking.id} className="p-6 hover:shadow-lg transition-shadow">
                    <div className="flex gap-6">
                      {/* Image */}
                      <div className="w-32 h-32 rounded-lg overflow-hidden flex-shrink-0">
                        <img
                          src={booking.image || "/placeholder.svg"}
                          alt={booking.title}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      {/* Content */}
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h3 className="text-lg font-semibold">{booking.title}</h3>
                            <p className="text-sm text-muted-foreground flex items-center gap-1 mb-1">
                              <MapPin className="w-4 h-4" />
                              {booking.location}
                            </p>
                            <p className="text-sm text-muted-foreground">Hosted by {booking.host}</p>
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

                        {/* Dates */}
                        <div className="grid grid-cols-3 gap-4 py-3 border-y border-border mb-4">
                          <div>
                            <p className="text-xs text-muted-foreground mb-1">Check-in</p>
                            <p className="font-semibold">{booking.checkIn}</p>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground mb-1">Check-out</p>
                            <p className="font-semibold">{booking.checkOut}</p>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground mb-1">Total Paid</p>
                            <p className="font-semibold">${booking.totalPrice}</p>
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline">
                            <MessageSquare className="w-4 h-4 mr-2" />
                            Message Host
                          </Button>
                          {booking.status === "completed" && (
                            <Button size="sm" variant="outline">
                              Leave Review
                            </Button>
                          )}
                          {booking.status !== "pending" && (
                            <Button
                              size="sm"
                              variant="outline"
                              className="text-destructive hover:text-destructive bg-transparent"
                            >
                              Cancel Booking
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  </Card>
                ))
              ) : (
                <Card className="p-12 text-center">
                  <Calendar className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
                  <h3 className="text-xl font-semibold mb-2">No bookings yet</h3>
                  <p className="text-muted-foreground mb-6">Start exploring and booking your next home</p>
                  <Link href="/search">
                    <Button className="bg-primary hover:bg-primary/90">Browse Listings</Button>
                  </Link>
                </Card>
              )}
            </div>
          </TabsContent>

          {/* Saved Places */}
          <TabsContent value="saved" className="mt-6">
            {MOCK_SAVED.length > 0 ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {MOCK_SAVED.map((listing) => (
                  <Card key={listing.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="relative h-40 bg-muted overflow-hidden">
                      <img
                        src={listing.image || "/placeholder.svg"}
                        alt={listing.title}
                        className="w-full h-full object-cover"
                      />
                      <button className="absolute top-2 right-2 p-2 bg-card/80 hover:bg-card rounded-full">
                        <Heart className="w-5 h-5 fill-destructive text-destructive" />
                      </button>
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold line-clamp-2 mb-2">{listing.title}</h3>
                      <p className="text-sm text-muted-foreground flex items-center gap-1 mb-3">
                        <MapPin className="w-4 h-4" />
                        {listing.location}
                      </p>
                      <div className="flex justify-between items-center">
                        <p className="text-lg font-bold text-primary">${listing.price}/month</p>
                        <span className="text-sm font-medium flex items-center gap-1">★ {listing.rating}</span>
                      </div>
                      <Button className="w-full mt-4 bg-primary hover:bg-primary/90" size="sm">
                        View Details
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
              <Card className="p-12 text-center">
                <Heart className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
                <h3 className="text-xl font-semibold mb-2">No saved places yet</h3>
                <p className="text-muted-foreground mb-6">Save your favorite listings to view them later</p>
                <Link href="/search">
                  <Button className="bg-primary hover:bg-primary/90">Explore Listings</Button>
                </Link>
              </Card>
            )}
          </TabsContent>

          {/* Reviews */}
          <TabsContent value="reviews" className="mt-6">
            <Card className="p-12 text-center">
              <MessageSquare className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
              <h3 className="text-xl font-semibold mb-2">No reviews yet</h3>
              <p className="text-muted-foreground">Complete a booking and leave a review for the host</p>
            </Card>
          </TabsContent>

          {/* Messages */}
          <TabsContent value="messages" className="mt-6">
            <Card className="p-12 text-center">
              <MessageSquare className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
              <h3 className="text-xl font-semibold mb-2">No messages yet</h3>
              <p className="text-muted-foreground">Messages from hosts will appear here</p>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Edit Profile Modal */}
      {showEditProfile && <EditProfileModal user={user} onClose={() => setShowEditProfile(false)} />}
    </div>
  )
}

// Edit Profile Modal Component
function EditProfileModal({ user, onClose }: { user: typeof MOCK_USER; onClose: () => void }) {
  const [formData, setFormData] = useState(user)

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-2xl max-h-96 overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold">Edit Profile</h2>
            <button onClick={onClose} className="p-1 hover:bg-secondary rounded">
              <span className="text-2xl">×</span>
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold mb-2">Full Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full p-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">Email</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full p-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">Phone</label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full p-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">University</label>
              <input
                type="text"
                value={formData.university}
                onChange={(e) => setFormData({ ...formData, university: e.target.value })}
                className="w-full p-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">Bio</label>
              <textarea
                value={formData.bio}
                onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                className="w-full p-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                rows={3}
              />
            </div>
          </div>

          <div className="flex gap-3 pt-6 border-t border-border mt-6">
            <Button variant="outline" className="flex-1 bg-transparent" onClick={onClose}>
              Cancel
            </Button>
            <Button className="flex-1 bg-primary hover:bg-primary/90" onClick={onClose}>
              Save Changes
            </Button>
          </div>
        </div>
      </Card>
    </div>
  )
}
