import type { Metadata } from "next";
import { CheckCircle, MapPin, Users, TrendingUp, Star } from "lucide-react";

export const metadata: Metadata = {
  title: "List Your Business - LocalPages",
  description:
    "Get your local business discovered by customers in Newport and surrounding areas. Join LocalPages today.",
};

export default function ListYourBusinessPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary to-primary-dark text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Get Your Business{" "}
              <span className="text-secondary">Discovered</span>
            </h1>
            <p className="text-xl text-white/80 mb-10">
              Join LocalPages and connect with customers right on your doorstep.
              Be found by people searching for exactly what you offer.
            </p>
            <a
              href="mailto:hello@localpages.co.uk?subject=List my business on LocalPages"
              className="inline-flex items-center gap-2 bg-accent text-white px-8 py-4 rounded-full hover:bg-accent-light transition-colors font-semibold text-lg"
            >
              Get Started - Contact Us
            </a>
            <p className="text-white/50 text-sm mt-4">
              Free basic listings available - get in touch to find out more
            </p>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-foreground mb-10 text-center">
          Why List on LocalPages?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-border">
            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
              <MapPin className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-semibold text-foreground mb-2">
              Local Visibility
            </h3>
            <p className="text-sm text-foreground/60">
              Be found by customers within 10 miles who are actively searching
              for your services.
            </p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm border border-border">
            <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center mb-4">
              <Users className="w-6 h-6 text-secondary" />
            </div>
            <h3 className="font-semibold text-foreground mb-2">
              Targeted Audience
            </h3>
            <p className="text-sm text-foreground/60">
              Reach people in your community who need your services, not random
              visitors from across the country.
            </p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm border border-border">
            <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mb-4">
              <Star className="w-6 h-6 text-accent" />
            </div>
            <h3 className="font-semibold text-foreground mb-2">
              Build Reputation
            </h3>
            <p className="text-sm text-foreground/60">
              Collect reviews from happy customers and build your local
              reputation over time.
            </p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm border border-border">
            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
              <TrendingUp className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-semibold text-foreground mb-2">
              Grow Your Business
            </h3>
            <p className="text-sm text-foreground/60">
              Increase enquiries with a professional listing that showcases your
              services and expertise.
            </p>
          </div>
        </div>
      </section>

      {/* What's Included */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-foreground mb-10 text-center">
            What&apos;s Included
          </h2>
          <div className="max-w-2xl mx-auto">
            <div className="space-y-4">
              {[
                "Full business profile page with description and services",
                "Contact details with click-to-call and click-to-email",
                "Interactive map showing your location",
                "Customer reviews and star ratings",
                "Opening hours display",
                "Category listing so customers can find you easily",
                "Mobile-friendly design for on-the-go searches",
                "Distance calculation from customer's location",
              ].map((feature) => (
                <div
                  key={feature}
                  className="flex items-start gap-3 p-3 rounded-lg"
                >
                  <CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span className="text-foreground/70">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-gradient-to-br from-primary to-primary-dark rounded-2xl p-8 md:p-12 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-white/80 max-w-lg mx-auto mb-8">
            Drop us an email and we&apos;ll get your business listed on LocalPages.
            It only takes a few minutes to set up.
          </p>
          <a
            href="mailto:hello@localpages.co.uk?subject=List my business on LocalPages"
            className="inline-flex items-center gap-2 bg-accent text-white px-8 py-4 rounded-full hover:bg-accent-light transition-colors font-semibold text-lg"
          >
            Contact Us Today
          </a>
          <p className="text-white/50 text-sm mt-6">
            Email: hello@localpages.co.uk | Phone: 01633 000 000
          </p>
        </div>
      </section>
    </div>
  );
}
