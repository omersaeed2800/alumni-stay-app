// Hardcoded data for the university housing app

export interface User {
  id: string
  name: string
  email: string
  university: string
  verified: boolean
  rating: number
  reviews: number
  avatar?: string
  bio?: string
}

export interface Listing {
  id: string
  title: string
  description: string
  host: User
  location: string
  city: string
  university: string
  pricePerNight: number
  bedrooms: number
  bathrooms: number
  maxGuests: number
  amenities: string[]
  images: string[]
  reviews: Review[]
  available: boolean
}

export interface Review {
  id: string
  author: User
  rating: number
  text: string
  date: string
}

export interface Booking {
  id: string
  listing: Listing
  guest: User
  checkIn: string
  checkOut: string
  totalPrice: number
  status: "pending" | "confirmed" | "completed" | "cancelled"
}

// Mock user data
export const CURRENT_USER: User = {
  id: "user1",
  name: "Sarah Johnson",
  email: "sarah@umass.edu",
  university: "University of Massachusetts",
  verified: true,
  rating: 4.8,
  reviews: 12,
  avatar: "/female-student-avatar.png",
  bio: "Recent grad, love hosting students!",
}

export const MOCK_HOSTS: User[] = [
  {
    id: "host1",
    name: "Alex Chen",
    email: "alex@harvard.edu",
    university: "Harvard University",
    verified: true,
    rating: 4.9,
    reviews: 24,
    avatar: "/asian-male-host-avatar.jpg",
    bio: "Harvard alumnus, spacious apartment near campus",
  },
  {
    id: "host2",
    name: "Jessica Martinez",
    email: "jess@mit.edu",
    university: "MIT",
    verified: true,
    rating: 4.7,
    reviews: 18,
    avatar: "/woman-host-avatar.jpg",
    bio: "MIT grad, cozy room with great vibes",
  },
  {
    id: "host3",
    name: "David Patel",
    email: "david@yale.edu",
    university: "Yale University",
    verified: true,
    rating: 4.6,
    reviews: 15,
    avatar: "/indian-male-avatar.jpg",
    bio: "Yale alum, welcome to my home",
  },
]

export const MOCK_LISTINGS: Listing[] = [
  {
    id: "listing1",
    title: "Spacious 2BR near Harvard Square",
    description:
      "Beautiful apartment just a 5-minute walk from Harvard Square. Perfect for students visiting the area.",
    host: MOCK_HOSTS[0],
    location: "45 Mount Auburn St",
    city: "Cambridge, MA",
    university: "Harvard University",
    pricePerNight: 45,
    bedrooms: 2,
    bathrooms: 1,
    maxGuests: 4,
    amenities: ["WiFi", "Kitchen", "Washer/Dryer", "Air Conditioning", "Street Parking"],
    images: ["/modern-apartment-living-room.png", "/spacious-bedroom-with-bed.jpg"],
    reviews: [
      {
        id: "rev1",
        author: {
          id: "u1",
          name: "Tom Brown",
          email: "t@umass.edu",
          university: "UMass",
          verified: true,
          rating: 0,
          reviews: 0,
        },
        rating: 5,
        text: "Amazing place! Alex was very welcoming and helpful.",
        date: "2024-10-15",
      },
    ],
    available: true,
  },
  {
    id: "listing2",
    title: "Cozy Room in MIT Campus Area",
    description: "Private room with shared kitchen. Great for a week-long visit or semester exchange.",
    host: MOCK_HOSTS[1],
    location: "123 Main Street",
    city: "Cambridge, MA",
    university: "MIT",
    pricePerNight: 50,
    bedrooms: 1,
    bathrooms: 1,
    maxGuests: 2,
    amenities: ["WiFi", "Kitchen Access", "Desk", "Private Room", "Near T Station"],
    images: ["/cozy-bedroom-desk.png", "/shared-kitchen-apartment.jpg"],
    reviews: [
      {
        id: "rev2",
        author: {
          id: "u2",
          name: "Emma Chen",
          email: "e@bu.edu",
          university: "BU",
          verified: true,
          rating: 0,
          reviews: 0,
        },
        rating: 5,
        text: "Perfect! Jessica made my stay incredible.",
        date: "2024-09-20",
      },
    ],
    available: true,
  },
  {
    id: "listing3",
    title: "Yale Graduate Apartment - 3BR",
    description: "Entire 3-bedroom apartment. Great for groups or families visiting Yale.",
    host: MOCK_HOSTS[2],
    location: "789 Chapel Street",
    city: "New Haven, CT",
    university: "Yale University",
    pricePerNight: 65,
    bedrooms: 3,
    bathrooms: 2,
    maxGuests: 6,
    amenities: ["WiFi", "Full Kitchen", "Washer/Dryer", "Backyard", "Parking"],
    images: ["/large-modern-apartment-living-room.jpg", "/kitchen-with-dining-table.jpg"],
    reviews: [],
    available: true,
  },
  {
    id: "listing4",
    title: "Boston Student Housing - 2BR",
    description: "Friendly student apartment in Allston. Close to BU and Harvard.",
    host: {
      id: "host4",
      name: "Lisa Wong",
      email: "lisa@bu.edu",
      university: "Boston University",
      verified: true,
      rating: 4.8,
      reviews: 20,
      avatar: "/asian-woman-avatar.png",
      bio: "BU graduate, love the student community",
    },
    location: "456 Harvard Ave",
    city: "Boston, MA",
    university: "Boston University",
    pricePerNight: 40,
    bedrooms: 2,
    bathrooms: 1,
    maxGuests: 4,
    amenities: ["WiFi", "Kitchen", "Terrace", "Air Conditioning"],
    images: ["/modern-apartment-bedroom.png"],
    reviews: [],
    available: true,
  },
]

export const MOCK_BOOKINGS: Booking[] = [
  {
    id: "booking1",
    listing: MOCK_LISTINGS[0],
    guest: CURRENT_USER,
    checkIn: "2024-12-20",
    checkOut: "2024-12-23",
    totalPrice: 135,
    status: "confirmed",
  },
]
