import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function DashboardNav() {
  return (
    <nav className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        <Link href="/">
          <div className="text-2xl font-bold text-primary cursor-pointer">UniStay</div>
        </Link>
        <div className="flex gap-4">
          <Link href="/search">
            <Button variant="ghost">Browse Listings</Button>
          </Link>
          <Button variant="outline">Logout</Button>
        </div>
      </div>
    </nav>
  )
}
