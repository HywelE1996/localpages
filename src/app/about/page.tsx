import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, Users, Shield, Heart, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "About LocalPages - Your Local Business Directory",
  description:
    "Learn about LocalPages - the community-focused business directory serving Malpas, Newport and surrounding areas.",
};

export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary to-primary-dark text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-bold mb-4">About LocalPages</h1>
            <p className="text-xl text-white/80">
              Connecting communities with the local businesses that serve them.
              Inspired by the local newsletters and newspapers of years gone by.
            </p>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-foreground mb-6">
            Our Story
          </h2>
          <div className="prose prose-lg text-foreground/70 space-y-4">
            <p>
              Remember those local newsletters that used to drop through your
              letterbox? The ones that listed every plumber, builder, and
              babysitter in the neighbourhood? LocalPages brings that same
              community spirit into the digital age.
            </p>
            <p>
              Starting right here in Malpas, Newport, we&apos;re building a directory
              that puts local businesses first. No big corporations drowning out
              the little guys. No confusing algorithms. Just honest, local
              businesses serving their community.
            </p>
            <p>
              We believe that the best way to find a trusted tradesperson or
              service provider is through your local community. That&apos;s why
              LocalPages focuses on businesses within 10 miles of your area -
              real local businesses that care about their reputation and their
              neighbours.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-foreground mb-10 text-center">
            What We Stand For
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">
                Truly Local
              </h3>
              <p className="text-sm text-foreground/60">
                We focus on businesses within 10 miles of your community. No
                national chains taking up space.
              </p>
            </div>
            <div className="text-center">
              <div className="w-14 h-14 bg-secondary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Users className="w-7 h-7 text-secondary" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">
                Community First
              </h3>
              <p className="text-sm text-foreground/60">
                Built for the community, by the community. Supporting local
                economies and the people behind them.
              </p>
            </div>
            <div className="text-center">
              <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Shield className="w-7 h-7 text-accent" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">
                Trust &amp; Quality
              </h3>
              <p className="text-sm text-foreground/60">
                Genuine reviews from real customers help you find businesses you
                can trust.
              </p>
            </div>
            <div className="text-center">
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Heart className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">
                Simple &amp; Honest
              </h3>
              <p className="text-sm text-foreground/60">
                No complicated algorithms or paid placements. Just straightforward
                listings of local businesses.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Coverage Area */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-foreground mb-4">
            Our Coverage Area
          </h2>
          <p className="text-foreground/60 mb-6">
            LocalPages currently covers businesses within 10 miles of Malpas,
            Newport (NP20), including:
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              "Malpas",
              "Newport City Centre",
              "Caerleon",
              "Cwmbran",
              "Bettws",
              "Langstone",
              "Rogerstone",
              "Risca",
              "Pontypool",
              "Usk",
            ].map((area) => (
              <span
                key={area}
                className="bg-muted text-foreground/70 px-4 py-2 rounded-full text-sm font-medium"
              >
                {area}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary-dark text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Want to be listed on LocalPages?
          </h2>
          <p className="text-white/80 max-w-lg mx-auto mb-8">
            If you&apos;re a local business serving the Newport area, we&apos;d love to
            have you on board.
          </p>
          <Link
            href="/list-your-business"
            className="inline-flex items-center gap-2 bg-accent text-white px-8 py-3 rounded-full hover:bg-accent-light transition-colors font-semibold"
          >
            List Your Business
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
