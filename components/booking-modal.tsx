"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { X, AlertCircle, CheckCircle } from "lucide-react"

interface BookingModalProps {
  open: boolean
  onClose: () => void
  listing: {
    id: number
    title: string
    price: number
    host: { name: string }
  }
  checkIn: string
  checkOut: string
  guests: number
  totalPrice: number
}

export default function BookingModal({
  open,
  onClose,
  listing,
  checkIn,
  checkOut,
  guests,
  totalPrice,
}: BookingModalProps) {
  const [step, setStep] = useState<"details" | "confirmation" | "success">("details")
  const [fullName, setFullName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [specialRequests, setSpecialRequests] = useState("")

  const handleSubmit = () => {
    if (fullName && email && phone) {
      setStep("confirmation")
    }
  }

  const handleConfirm = () => {
    setStep("success")
  }

  if (!open) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-2xl max-h-96 overflow-y-auto">
        <div className="p-6">
          {/* Header */}
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold">
              {step === "details" && "Complete Your Booking"}
              {step === "confirmation" && "Confirm Your Booking"}
              {step === "success" && "Booking Requested!"}
            </h2>
            <button onClick={onClose} className="p-1 hover:bg-secondary rounded">
              <X className="w-6 h-6" />
            </button>
          </div>

          {step === "details" && (
            <div className="space-y-4">
              {/* Booking Summary */}
              <div className="bg-secondary p-4 rounded-lg mb-6">
                <p className="font-semibold">{listing.title}</p>
                <p className="text-sm text-muted-foreground mb-3">
                  {checkIn} to {checkOut} • {guests} guest{guests > 1 ? "s" : ""}
                </p>
                <div className="font-semibold text-lg">Total: ${totalPrice}</div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Full Name</label>
                <Input value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Your full name" />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Email</label>
                <Input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Phone Number</label>
                <Input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="(555) 123-4567" />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Special Requests (Optional)</label>
                <textarea
                  value={specialRequests}
                  onChange={(e) => setSpecialRequests(e.target.value)}
                  placeholder="Let the host know if you have any special requests..."
                  className="w-full p-3 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  rows={3}
                />
              </div>

              <div className="flex gap-3 pt-4">
                <Button variant="outline" className="flex-1 bg-transparent" onClick={onClose}>
                  Cancel
                </Button>
                <Button className="flex-1 bg-primary hover:bg-primary/90" onClick={handleSubmit}>
                  Continue
                </Button>
              </div>
            </div>
          )}

          {step === "confirmation" && (
            <div className="space-y-6">
              {/* Booking Details */}
              <div className="bg-secondary p-4 rounded-lg">
                <h3 className="font-semibold mb-3">Booking Details</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Guest Name</span>
                    <span className="font-medium">{fullName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Check-in</span>
                    <span className="font-medium">{checkIn}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Check-out</span>
                    <span className="font-medium">{checkOut}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Guests</span>
                    <span className="font-medium">{guests}</span>
                  </div>
                </div>
              </div>

              {/* Price Summary */}
              <div className="bg-secondary p-4 rounded-lg">
                <div className="flex justify-between mb-2">
                  <span className="text-muted-foreground">Total Price</span>
                  <span className="font-semibold">${totalPrice}</span>
                </div>
                <p className="text-xs text-muted-foreground">You won't be charged until {listing.host.name} confirms</p>
              </div>

              {/* Warning */}
              <div className="bg-accent/10 border border-accent/20 rounded-lg p-4 flex gap-3">
                <AlertCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                <div className="text-sm">
                  <p className="font-semibold mb-1">Before you continue</p>
                  <p className="text-muted-foreground">
                    Make sure you've read the house rules and understand the cancellation policy.
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <Button variant="outline" className="flex-1 bg-transparent" onClick={() => setStep("details")}>
                  Back
                </Button>
                <Button className="flex-1 bg-primary hover:bg-primary/90" onClick={handleConfirm}>
                  Request to Book
                </Button>
              </div>
            </div>
          )}

          {step === "success" && (
            <div className="text-center space-y-4 py-6">
              <CheckCircle className="w-16 h-16 text-green-500 mx-auto" />
              <h3 className="text-xl font-semibold">Booking Request Sent!</h3>
              <p className="text-muted-foreground">
                We've sent your booking request to {listing.host.name}. They'll respond within 24 hours.
              </p>
              <p className="text-sm text-muted-foreground">Confirmation details have been sent to {email}</p>
              <Button className="w-full bg-primary hover:bg-primary/90" onClick={onClose}>
                Back to Listing
              </Button>
            </div>
          )}
        </div>
      </Card>
    </div>
  )
}
