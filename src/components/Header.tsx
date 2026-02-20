"use client";

import Link from "next/link";
import { useState } from "react";
import { Search, Menu, X, MapPin, Newspaper, CalendarDays } from "lucide-react";
import { useLocation } from "@/lib/location-context";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { locationName, loading } = useLocation();

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <MapPin className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-foreground">
              Local<span className="text-primary">Pages</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <Link
              href="/"
              className="text-foreground/70 hover:text-primary transition-colors font-medium"
            >
              Home
            </Link>
            <Link
              href="/categories"
              className="text-foreground/70 hover:text-primary transition-colors font-medium"
            >
              Categories
            </Link>
            <Link
              href="/news"
              className="text-foreground/70 hover:text-primary transition-colors font-medium inline-flex items-center gap-1.5"
            >
              <Newspaper className="w-4 h-4" />
              News
            </Link>
            <Link
              href="/events"
              className="text-foreground/70 hover:text-primary transition-colors font-medium inline-flex items-center gap-1.5"
            >
              <CalendarDays className="w-4 h-4" />
              Events
            </Link>
            <Link
              href="/about"
              className="text-foreground/70 hover:text-primary transition-colors font-medium"
            >
              About
            </Link>
            <Link
              href="/list-your-business"
              className="bg-accent text-white px-4 py-2 rounded-lg hover:bg-accent-light transition-colors font-medium text-sm"
            >
              List Your Business
            </Link>
          </nav>

          {/* Location indicator + Search + Mobile Menu */}
          <div className="flex items-center gap-3">
            {/* Location indicator (desktop only) */}
            <div className="hidden lg:flex items-center gap-1.5 text-xs text-foreground/50 border border-border rounded-full px-2.5 py-1">
              <MapPin className="w-3 h-3 text-primary" />
              {loading ? (
                <span className="animate-pulse bg-muted rounded w-14 h-3 inline-block" />
              ) : (
                <span>{locationName}</span>
              )}
            </div>
            <Link
              href="/search"
              className="p-2 text-foreground/60 hover:text-primary transition-colors"
              aria-label="Search"
            >
              <Search className="w-5 h-5" />
            </Link>
            <button
              className="md:hidden p-2 text-foreground/60 hover:text-primary transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden pb-4 border-t border-border">
            <div className="flex flex-col gap-2 pt-4">
              {/* Mobile location indicator */}
              <div className="flex items-center gap-2 px-3 py-1.5 text-xs text-foreground/50">
                <MapPin className="w-3.5 h-3.5 text-primary" />
                {loading ? "Detecting location..." : `Showing: ${locationName}`}
              </div>
              <Link
                href="/"
                className="px-3 py-2 text-foreground/70 hover:text-primary hover:bg-muted rounded-lg transition-colors font-medium"
                onClick={() => setMobileMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                href="/categories"
                className="px-3 py-2 text-foreground/70 hover:text-primary hover:bg-muted rounded-lg transition-colors font-medium"
                onClick={() => setMobileMenuOpen(false)}
              >
                Categories
              </Link>
              <Link
                href="/news"
                className="px-3 py-2 text-foreground/70 hover:text-primary hover:bg-muted rounded-lg transition-colors font-medium flex items-center gap-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                <Newspaper className="w-4 h-4" /> News
              </Link>
              <Link
                href="/events"
                className="px-3 py-2 text-foreground/70 hover:text-primary hover:bg-muted rounded-lg transition-colors font-medium flex items-center gap-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                <CalendarDays className="w-4 h-4" /> Events
              </Link>
              <Link
                href="/about"
                className="px-3 py-2 text-foreground/70 hover:text-primary hover:bg-muted rounded-lg transition-colors font-medium"
                onClick={() => setMobileMenuOpen(false)}
              >
                About
              </Link>
              <Link
                href="/list-your-business"
                className="mx-3 mt-2 bg-accent text-white px-4 py-2 rounded-lg hover:bg-accent-light transition-colors font-medium text-sm text-center"
                onClick={() => setMobileMenuOpen(false)}
              >
                List Your Business
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
