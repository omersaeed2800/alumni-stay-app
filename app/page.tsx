"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Heart, MapPin, Users } from "lucide-react"

export default function LandingPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary">
      {/* Navigation */}
      <nav className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
          <div className="text-2xl font-bold text-primary">UniStay</div>
          <div className="flex gap-4">
            {isLoggedIn ? (
              <>
                <Link href="/dashboard">
                  <Button variant="ghost">Dashboard</Button>
                </Link>
                <Button variant="outline" onClick={() => setIsLoggedIn(false)}>
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Button variant="ghost" onClick={() => setIsLoggedIn(true)}>
                  Login
                </Button>
                <Button className="bg-primary hover:bg-primary/90">Sign Up</Button>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl font-bold text-foreground mb-6 text-balance">
              Help a Fellow Student. Get Help Back.
            </h1>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Connect with verified students and alumni. Find affordable places to stay at universities across the
              nation. All you need is a valid .edu email and student ID.
            </p>
            <div className="flex gap-4">
              <Link href="/search">
                <Button size="lg" className="bg-primary hover:bg-primary/90">
                  Browse Listings
                </Button>
              </Link>
              <Link href="/host">
                <Button size="lg" variant="outline">
                  Become a Host
                </Button>
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Card className="p-6 bg-card hover:shadow-lg transition-shadow">
              <MapPin className="w-8 h-8 text-accent mb-3" />
              <h3 className="font-semibold mb-2">100+ Universities</h3>
              <p className="text-sm text-muted-foreground">Access housing across the US</p>
            </Card>
            <Card className="p-6 bg-card hover:shadow-lg transition-shadow">
              <Users className="w-8 h-8 text-accent mb-3" />
              <h3 className="font-semibold mb-2">Verified Community</h3>
              <p className="text-sm text-muted-foreground">All users verified via .edu email</p>
            </Card>
            <Card className="p-6 bg-card hover:shadow-lg transition-shadow">
              <Heart className="w-8 h-8 text-accent mb-3" />
              <h3 className="font-semibold mb-2">Pay It Forward</h3>
              <p className="text-sm text-muted-foreground">Help others, get helped back</p>
            </Card>
            <Card className="p-6 bg-card hover:shadow-lg transition-shadow">
              <div className="w-8 h-8 text-accent mb-3 text-xl">💰</div>
              <h3 className="font-semibold mb-2">Affordable</h3>
              <p className="text-sm text-muted-foreground">Flat fees, no hidden charges</p>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-card border-y border-border py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary text-primary-foreground font-bold text-lg mb-4">
                1
              </div>
              <h3 className="font-semibold mb-2">Verify Your Identity</h3>
              <p className="text-muted-foreground">Sign up with your official .edu email and upload your student ID</p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary text-primary-foreground font-bold text-lg mb-4">
                2
              </div>
              <h3 className="font-semibold mb-2">Find or List a Space</h3>
              <p className="text-muted-foreground">Browse available rooms or list your own space for other students</p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary text-primary-foreground font-bold text-lg mb-4">
                3
              </div>
              <h3 className="font-semibold mb-2">Book & Connect</h3>
              <p className="text-muted-foreground">Book instantly and connect with your host. Simple platform fee.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h2 className="text-3xl font-bold mb-6">Ready to Find Your Next Home Away?</h2>
        <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
          Join thousands of students and alumni building a community of trust and support.
        </p>
        <div className="flex gap-4 justify-center">
          <Link href={isLoggedIn ? "/search" : "/login"}>
            <Button size="lg" className="bg-primary hover:bg-primary/90">
              {isLoggedIn ? "Browse Now" : "Get Started"}
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-bold mb-4">UniStay</h3>
              <p className="text-sm text-muted-foreground">Connecting students and alumni across America.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Platform</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="/search" className="hover:text-foreground">
                    Browse Listings
                  </a>
                </li>
                <li>
                  <a href="/host" className="hover:text-foreground">
                    Become a Host
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground">
                    About
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground">
                    Privacy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground">
                    Terms
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2025 UniStay. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
