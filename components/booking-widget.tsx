"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Calendar } from "lucide-react"
import BookingModal from "@/components/booking-modal"

interface BookingWidgetProps {
  listing: {
    id: number
    title: string
    price: number
    host: { name: string }
  }
}

export default function BookingWidget({ listing }: BookingWidgetProps) {
  const [checkIn, setCheckIn] = useState("")
  const [checkOut, setCheckOut] = useState("")
  const [guests, setGuests] = useState(1)
  const [showBookingModal, setShowBookingModal] = useState(false)

  const calculateNights = () => {
    if (checkIn && checkOut) {
      const start = new Date(checkIn)
      const end = new Date(checkOut)
      return Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24))
    }
    return 0
  }

  const nights = calculateNights()
  const serviceFee = nights > 0 ? Math.round(listing.price * nights * 0.1) : 0
  const totalPrice = nights > 0 ? listing.price * nights + serviceFee : 0

  return (
    <>
      <Card className="p-6 sticky top-24 space-y-6">
        {/* Price */}
        <div>
          <div className="text-3xl font-bold mb-1">${listing.price}</div>
          <p className="text-muted-foreground">per month</p>
        </div>

        {/* Check-in */}
        <div>
          <label className="block text-sm font-semibold mb-2">Check-in</label>
          <div className="relative">
            <Calendar className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
            <Input type="date" value={checkIn} onChange={(e) => setCheckIn(e.target.value)} className="pl-10" />
          </div>
        </div>

        {/* Check-out */}
        <div>
          <label className="block text-sm font-semibold mb-2">Check-out</label>
          <div className="relative">
            <Calendar className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
            <Input type="date" value={checkOut} onChange={(e) => setCheckOut(e.target.value)} className="pl-10" />
          </div>
        </div>

        {/* Guests */}
        <div>
          <label className="block text-sm font-semibold mb-2">Guests</label>
          <div className="flex items-center gap-2">
            <button onClick={() => setGuests(Math.max(1, guests - 1))} className="p-2 hover:bg-secondary rounded">
              −
            </button>
            <span className="flex-1 text-center">{guests}</span>
            <button onClick={() => setGuests(guests + 1)} className="p-2 hover:bg-secondary rounded">
              +
            </button>
          </div>
        </div>

        {/* Price Breakdown */}
        {nights > 0 && (
          <div className="border-t border-border pt-4 space-y-2">
            <div className="flex justify-between text-sm">
              <span>
                ${listing.price} × {nights} nights
              </span>
              <span>${listing.price * nights}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Service fee</span>
              <span>${serviceFee}</span>
            </div>
            <div className="flex justify-between font-semibold text-lg border-t border-border pt-2">
              <span>Total</span>
              <span>${totalPrice}</span>
            </div>
          </div>
        )}

        {/* Book Button */}
        <Button
          className="w-full bg-primary hover:bg-primary/90 py-6 text-base"
          disabled={!checkIn || !checkOut}
          onClick={() => setShowBookingModal(true)}
        >
          {nights > 0 ? "Request to Book" : "Select Dates"}
        </Button>

        <p className="text-xs text-muted-foreground text-center">You won't be charged until the host confirms</p>

        {/* Contact Host */}
        <Button variant="outline" className="w-full bg-transparent">
          Message Host
        </Button>
      </Card>

      {/* Booking Modal */}
      <BookingModal
        open={showBookingModal}
        onClose={() => setShowBookingModal(false)}
        listing={listing}
        checkIn={checkIn}
        checkOut={checkOut}
        guests={guests}
        totalPrice={totalPrice}
      />
    </>
  )
}
