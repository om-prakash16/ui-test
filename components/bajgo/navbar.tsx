"use client"

import { Search, ShoppingCart, MapPin, ChevronDown } from "lucide-react"
import Link from "next/link"

export function Navbar() {
  return (
    <header className="bg-card border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 md:px-8 py-3">
        {/* Logo */}
        <Link href="/" className="flex-shrink-0">
          <span className="text-2xl font-bold tracking-tight">
            <span className="text-primary">baj</span>
            <span className="text-accent">Go</span>
          </span>
        </Link>

        {/* Location Selector - hidden on mobile */}
        <button className="hidden md:flex items-center gap-1 text-sm text-foreground hover:text-primary transition-colors">
          <MapPin className="h-4 w-4 text-primary" />
          <span className="font-medium">New Delhi</span>
          <ChevronDown className="h-3 w-3 text-muted-foreground" />
        </button>

        {/* Search Bar - hidden on mobile */}
        <div className="hidden md:flex items-center flex-1 max-w-md mx-6">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search for products or stores"
              className="w-full pl-10 pr-4 py-2 text-sm rounded-full border border-border bg-muted/50 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all placeholder:text-muted-foreground"
            />
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-3 md:gap-5">
          <button className="hidden sm:inline-flex text-sm font-medium text-foreground hover:text-primary transition-colors">
            Login
          </button>
          <button className="hidden sm:inline-flex text-sm font-medium text-foreground hover:text-primary transition-colors">
            Sign Up
          </button>
          <button className="relative text-foreground hover:text-primary transition-colors" aria-label="Shopping cart">
            <ShoppingCart className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Mobile Search */}
      <div className="md:hidden px-4 pb-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search for products or stores"
            className="w-full pl-10 pr-4 py-2 text-sm rounded-full border border-border bg-muted/50 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all placeholder:text-muted-foreground"
          />
        </div>
      </div>
    </header>
  )
}
