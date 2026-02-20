import Link from "next/link";
import { MapPin, Mail, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-primary-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-secondary rounded-lg flex items-center justify-center">
                <MapPin className="w-5 h-5 text-primary-dark" />
              </div>
              <span className="text-xl font-bold">
                Local<span className="text-secondary">Pages</span>
              </span>
            </div>
            <p className="text-white/70 text-sm leading-relaxed">
              Your local community hub. Find trusted businesses, local news,
              events, weather and traffic — all tailored to your area.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-secondary mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/"
                  className="text-white/70 hover:text-white transition-colors text-sm"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/categories"
                  className="text-white/70 hover:text-white transition-colors text-sm"
                >
                  Browse Categories
                </Link>
              </li>
              <li>
                <Link
                  href="/news"
                  className="text-white/70 hover:text-white transition-colors text-sm"
                >
                  Local News
                </Link>
              </li>
              <li>
                <Link
                  href="/events"
                  className="text-white/70 hover:text-white transition-colors text-sm"
                >
                  Events
                </Link>
              </li>
              <li>
                <Link
                  href="/search"
                  className="text-white/70 hover:text-white transition-colors text-sm"
                >
                  Search
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-white/70 hover:text-white transition-colors text-sm"
                >
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Popular Categories */}
          <div>
            <h3 className="font-semibold text-secondary mb-4">
              Popular Categories
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/category/builders"
                  className="text-white/70 hover:text-white transition-colors text-sm"
                >
                  Builders
                </Link>
              </li>
              <li>
                <Link
                  href="/category/plumbers"
                  className="text-white/70 hover:text-white transition-colors text-sm"
                >
                  Plumbers
                </Link>
              </li>
              <li>
                <Link
                  href="/category/electricians"
                  className="text-white/70 hover:text-white transition-colors text-sm"
                >
                  Electricians
                </Link>
              </li>
              <li>
                <Link
                  href="/category/solicitors"
                  className="text-white/70 hover:text-white transition-colors text-sm"
                >
                  Solicitors
                </Link>
              </li>
            </ul>
          </div>

          {/* For Businesses */}
          <div>
            <h3 className="font-semibold text-secondary mb-4">
              For Businesses
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/list-your-business"
                  className="text-white/70 hover:text-white transition-colors text-sm"
                >
                  List Your Business
                </Link>
              </li>
              <li>
                <span className="text-white/70 text-sm flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  hello@localpages.co.uk
                </span>
              </li>
              <li>
                <span className="text-white/70 text-sm flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  01633 000 000
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/20 mt-8 pt-8 text-center">
          <p className="text-white/50 text-sm">
            &copy; {new Date().getFullYear()} LocalPages. Your local community
            hub.
          </p>
        </div>
      </div>
    </footer>
  );
}
