import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Phone,
  Mail,
  Globe,
  MapPin,
  Clock,
  Share2,
  ExternalLink,
} from "lucide-react";
import StarRating from "@/components/StarRating";
import BusinessCard from "@/components/BusinessCard";
import CategoryIcon from "@/components/CategoryIcon";
import MapView from "@/components/MapView";
import {
  getBusinessBySlug,
  getReviewsByBusiness,
  getBusinessHours,
  getAverageRating,
  getRelatedBusinesses,
  getBusinesses,
} from "@/lib/data";

interface BusinessPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: BusinessPageProps): Promise<Metadata> {
  const { slug } = await params;
  const business = getBusinessBySlug(slug);
  if (!business) return { title: "Business Not Found - LocalPages" };
  return {
    title: `${business.name} - LocalPages`,
    description: business.description,
  };
}

export function generateStaticParams() {
  return getBusinesses().map((b) => ({ slug: b.slug }));
}

const dayNames = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

function formatTime(time: string): string {
  const [hours, minutes] = time.split(":");
  const h = parseInt(hours);
  const ampm = h >= 12 ? "PM" : "AM";
  const h12 = h > 12 ? h - 12 : h === 0 ? 12 : h;
  return `${h12}:${minutes} ${ampm}`;
}

export default async function BusinessPage({ params }: BusinessPageProps) {
  const { slug } = await params;
  const business = getBusinessBySlug(slug);

  if (!business) {
    notFound();
  }

  const reviews = getReviewsByBusiness(business.id);
  const hours = getBusinessHours(business.id);
  const avgRating = getAverageRating(business.id);
  const relatedBusinesses = getRelatedBusinesses(
    business.id,
    business.category_id
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumb */}
      {business.categories && (
        <Link
          href={`/category/${business.categories.slug}`}
          className="inline-flex items-center gap-1 text-sm text-foreground/60 hover:text-primary transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to {business.categories.name}
        </Link>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Business Header */}
          <div className="bg-white rounded-xl shadow-sm border border-border overflow-hidden">
            {/* Cover */}
            <div className="h-48 md:h-64 bg-gradient-to-br from-primary/10 to-secondary/10 relative">
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-6xl font-bold text-primary/15">
                  {business.name.charAt(0)}
                </span>
              </div>
              {business.featured && (
                <div className="absolute top-4 right-4 bg-secondary text-primary-dark text-sm font-semibold px-3 py-1 rounded-full">
                  Featured Business
                </div>
              )}
            </div>

            <div className="p-6 md:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h1 className="text-3xl font-bold text-foreground mb-2">
                    {business.name}
                  </h1>
                  {business.categories && (
                    <div className="flex items-center gap-2 mb-3">
                      <CategoryIcon
                        name={business.categories.icon}
                        className="w-4 h-4 text-primary"
                      />
                      <span className="text-sm font-medium text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                        {business.categories.name}
                      </span>
                    </div>
                  )}
                  {avgRating > 0 && (
                    <StarRating
                      rating={avgRating}
                      size="lg"
                      showCount
                      count={reviews.length}
                    />
                  )}
                </div>
                <button className="flex items-center gap-2 text-foreground/60 hover:text-primary transition-colors text-sm border border-border rounded-lg px-3 py-2">
                  <Share2 className="w-4 h-4" />
                  Share
                </button>
              </div>
            </div>
          </div>

          {/* About */}
          <div className="bg-white rounded-xl p-6 md:p-8 shadow-sm border border-border">
            <h2 className="text-xl font-semibold text-foreground mb-4">
              About
            </h2>
            <p className="text-foreground/70 leading-relaxed">
              {business.description}
            </p>
          </div>

          {/* Services */}
          {business.services && business.services.length > 0 && (
            <div className="bg-white rounded-xl p-6 md:p-8 shadow-sm border border-border">
              <h2 className="text-xl font-semibold text-foreground mb-4">
                Services
              </h2>
              <div className="flex flex-wrap gap-2">
                {business.services.map((service) => (
                  <span
                    key={service}
                    className="bg-muted text-foreground/70 px-3 py-1.5 rounded-full text-sm font-medium"
                  >
                    {service}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Opening Hours */}
          {hours.length > 0 && (
            <div className="bg-white rounded-xl p-6 md:p-8 shadow-sm border border-border">
              <h2 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
                <Clock className="w-5 h-5 text-primary" />
                Opening Hours
              </h2>
              <div className="space-y-2">
                {dayNames.map((day, index) => {
                  const dayHours = hours.find((h) => h.day_of_week === index);
                  const today = new Date().getDay() === index;
                  return (
                    <div
                      key={day}
                      className={`flex justify-between py-2 px-3 rounded-lg ${
                        today ? "bg-primary/5 font-medium" : ""
                      }`}
                    >
                      <span
                        className={
                          today ? "text-primary" : "text-foreground/70"
                        }
                      >
                        {day}
                        {today && (
                          <span className="text-xs ml-2 text-primary">(Today)</span>
                        )}
                      </span>
                      <span
                        className={
                          today ? "text-primary" : "text-foreground/70"
                        }
                      >
                        {dayHours
                          ? `${formatTime(dayHours.open_time)} - ${formatTime(
                              dayHours.close_time
                            )}`
                          : "Closed"}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Map */}
          <div className="bg-white rounded-xl p-6 md:p-8 shadow-sm border border-border">
            <h2 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-primary" />
              Location
            </h2>
            <p className="text-foreground/60 text-sm mb-4">
              {business.address}, {business.city}, {business.postcode}
            </p>
            <MapView
              lat={business.lat}
              lng={business.lng}
              businessName={business.name}
            />
          </div>

          {/* Reviews */}
          <div className="bg-white rounded-xl p-6 md:p-8 shadow-sm border border-border">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-foreground">
                Reviews ({reviews.length})
              </h2>
              <button className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary-light transition-colors text-sm font-medium">
                Write a Review
              </button>
            </div>

            {reviews.length > 0 ? (
              <div className="space-y-6">
                {reviews.map((review) => (
                  <div
                    key={review.id}
                    className="border-b border-border last:border-0 pb-6 last:pb-0"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-primary/10 rounded-full flex items-center justify-center">
                          <span className="text-sm font-semibold text-primary">
                            {review.reviewer_name.charAt(0)}
                          </span>
                        </div>
                        <div>
                          <p className="font-medium text-foreground text-sm">
                            {review.reviewer_name}
                          </p>
                          <p className="text-xs text-foreground/40">
                            {new Date(review.created_at).toLocaleDateString(
                              "en-GB",
                              {
                                year: "numeric",
                                month: "long",
                                day: "numeric",
                              }
                            )}
                          </p>
                        </div>
                      </div>
                      <StarRating rating={review.rating} size="sm" />
                    </div>
                    <p className="text-foreground/70 text-sm leading-relaxed ml-12">
                      {review.comment}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-foreground/50 text-center py-8">
                No reviews yet. Be the first to leave a review!
              </p>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Contact Card */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-border sticky top-24">
            <h3 className="text-lg font-semibold text-foreground mb-4">
              Contact
            </h3>
            <div className="space-y-3">
              {business.phone && (
                <a
                  href={`tel:${business.phone}`}
                  className="flex items-center gap-3 p-3 bg-primary text-white rounded-lg hover:bg-primary-light transition-colors"
                >
                  <Phone className="w-5 h-5" />
                  <span className="font-medium">{business.phone}</span>
                </a>
              )}
              {business.email && (
                <a
                  href={`mailto:${business.email}`}
                  className="flex items-center gap-3 p-3 border border-border rounded-lg hover:bg-muted transition-colors text-foreground/70"
                >
                  <Mail className="w-5 h-5 text-primary" />
                  <span className="text-sm truncate">{business.email}</span>
                </a>
              )}
              {business.website && (
                <a
                  href={business.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 border border-border rounded-lg hover:bg-muted transition-colors text-foreground/70"
                >
                  <Globe className="w-5 h-5 text-primary" />
                  <span className="text-sm truncate">Visit Website</span>
                  <ExternalLink className="w-3.5 h-3.5 ml-auto text-foreground/40" />
                </a>
              )}
              <div className="flex items-start gap-3 p-3 border border-border rounded-lg text-foreground/70">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <div className="text-sm">
                  <p>{business.address}</p>
                  <p>
                    {business.city}, {business.postcode}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Related Businesses */}
          {relatedBusinesses.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">
                Similar Businesses
              </h3>
              <div className="space-y-4">
                {relatedBusinesses.map((related) => (
                  <Link
                    key={related.id}
                    href={`/business/${related.slug}`}
                    className="block bg-white rounded-xl p-4 shadow-sm border border-border hover:shadow-md hover:border-primary/20 transition-all"
                  >
                    <h4 className="font-medium text-foreground hover:text-primary transition-colors">
                      {related.name}
                    </h4>
                    <p className="text-sm text-foreground/60 mt-1 line-clamp-2">
                      {related.description}
                    </p>
                    <p className="text-xs text-foreground/40 mt-2">
                      {related.city}, {related.postcode}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
