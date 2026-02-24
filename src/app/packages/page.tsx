import Link from "next/link";
import Image from "next/image";
import { Check, Star, ArrowRight } from "lucide-react";
import ContactForm from "@/components/ContactForm";

const packages = [
  {
    name: "Starter Package",
    price: "$600",
    period: "per month",
    description: "For small, locally-owned Maui brands just starting out.",
    popular: false,
    features: [
      "On-site content creation",
      "1-hour strategy call/month",
      "Daily engagement",
      "Hashtag strategy and planning",
      "2 reels/week",
      "10 stories/week",
      "13 feed posts/month",
    ],
    query: "starter",
  },
  {
    name: "Growth Package",
    price: "$850",
    period: "per month",
    description:
      "Perfect for retail boutiques, wellness brands, or mid-size businesses wanting to scale.",
    popular: true,
    features: [
      "Includes on-site content creation on Maui",
      "Strategy call + monthly analytics report",
      "TikTok or Pinterest platform support",
      "Daily engagement",
      "4 reels/week (with trend research + scripting)",
      "20 stories/week",
      "16 feed posts/month",
    ],
    query: "growth",
  },
  {
    name: "Signature Package",
    price: "$1,000",
    period: "per month",
    description:
      "Ideal for hotels, resorts, or national brands that want full-service support.",
    popular: false,
    features: [
      "Custom travel package available for off-island brands",
      "VIP response time + priority scheduling",
      "Monthly reporting and KPI tracking",
      "Analytics deep dive + quarterly strategy",
      "Community management (DMs, tags, comments)",
      "TikTok or Pinterest platform support",
      "Full content creation (lifestyle, team, product)",
      "5 reels/week",
      "25+ stories/week",
      "20+ feed posts/month",
    ],
    query: "signature",
  },
];

const comparisonRows = [
  {
    label: "Price",
    starter: "$600/mo",
    growth: "$850/mo",
    signature: "$1,000/mo",
  },
  {
    label: "Feed Posts",
    starter: "13/month",
    growth: "16/month",
    signature: "20+/month",
  },
  {
    label: "Stories",
    starter: "10/week",
    growth: "20/week",
    signature: "25+/week",
  },
  {
    label: "Reels",
    starter: "2/week",
    growth: "4/week",
    signature: "5/week",
  },
  {
    label: "Strategy Calls",
    starter: "1-hour monthly",
    growth: "1-hour monthly",
    signature: "Quarterly deep dives",
  },
  {
    label: "Analytics",
    starter: "—",
    growth: "Monthly report",
    signature: "Monthly + KPI tracking",
  },
  {
    label: "Additional Platforms",
    starter: "—",
    growth: "TikTok or Pinterest",
    signature: "TikTok or Pinterest",
  },
  {
    label: "On-site Creation",
    starter: "—",
    growth: "Maui only",
    signature: "Custom travel available",
  },
  {
    label: "Community Management",
    starter: "Basic",
    growth: "Standard",
    signature: "Full-service",
  },
];

export default function Packages() {
  return (
    <>
      {/* Hero - pebble & palm shadow image background */}
      <section className="relative min-h-[320px] md:min-h-[380px] flex flex-col justify-center overflow-hidden">
        <div
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('/website%20photos/edc08155-9dd9-4032-a14e-e53f95f53500.jpeg')",
          }}
          role="img"
          aria-hidden="true"
        />
        <div className="absolute inset-0 z-[1] bg-[#1a3a30]/60" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28 md:py-32 text-center">
          <h1
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-3"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            Sunny Day Socials Packages
          </h1>
          <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto">
            Choose the perfect social media management package to elevate your
            brand and grow your online presence.
          </p>
        </div>
      </section>

      {/* Packages */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2
              className="text-4xl font-bold text-forest mb-4"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Our Packages
            </h2>
            <p className="text-gray-text text-lg">
              All packages include monthly strategy calls, content calendars,
              and daily engagement.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {packages.map((pkg, index) => (
              <div
                key={index}
                className={`relative rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 ${
                  pkg.popular
                    ? "bg-forest text-white shadow-2xl scale-[1.03]"
                    : "bg-white border-2 border-cream-dark hover:border-sage hover:shadow-lg"
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="inline-flex items-center space-x-1 bg-sand text-dark-text px-4 py-1.5 rounded-full text-xs font-bold shadow-lg">
                      <Star size={12} className="fill-current" />
                      <span>Popular</span>
                    </span>
                  </div>
                )}

                <div className="text-center mb-8">
                  <h3
                    className={`text-xl font-bold mb-4 ${
                      pkg.popular ? "text-white" : "text-dark-text"
                    }`}
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {pkg.name}
                  </h3>
                  <div className="mb-2">
                    <span
                      className={`text-5xl font-bold ${
                        pkg.popular ? "text-white" : "text-forest"
                      }`}
                    >
                      {pkg.price}
                    </span>
                  </div>
                  <span
                    className={`text-sm ${
                      pkg.popular ? "text-white/70" : "text-gray-text"
                    }`}
                  >
                    {pkg.period}
                  </span>
                  <p
                    className={`mt-4 text-sm leading-relaxed ${
                      pkg.popular ? "text-white/80" : "text-gray-text"
                    }`}
                  >
                    {pkg.description}
                  </p>
                </div>

                <ul className="space-y-3 mb-8">
                  {pkg.features.map((feature, i) => (
                    <li key={i} className="flex items-start space-x-3">
                      <Check
                        size={16}
                        className={`mt-0.5 flex-shrink-0 ${
                          pkg.popular ? "text-sage-light" : "text-teal"
                        }`}
                      />
                      <span
                        className={`text-sm ${
                          pkg.popular ? "text-white/90" : "text-gray-text"
                        }`}
                      >
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <Link
                  href={`/contact?package=${pkg.query}`}
                  className={`block w-full text-center py-3 rounded-full font-semibold transition-all duration-300 text-sm ${
                    pkg.popular
                      ? "bg-white text-forest hover:bg-cream"
                      : "bg-forest text-white hover:bg-forest-dark"
                  }`}
                >
                  Get Started
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-24 bg-cream">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2
              className="text-4xl font-bold text-forest mb-4"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Package Comparison
            </h2>
            <p className="text-gray-text text-lg">
              Find the perfect package that meets your business needs and
              budget.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-forest text-white">
                    <th className="text-left px-7 py-5 font-medium text-base">
                      Feature
                    </th>
                    <th className="text-center px-7 py-5 font-medium text-base">
                      Starter
                    </th>
                    <th className="text-center px-7 py-5 font-medium text-base bg-forest-dark">
                      Growth
                    </th>
                    <th className="text-center px-7 py-5 font-medium text-base">
                      Signature
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonRows.map((row, index) => (
                    <tr
                      key={index}
                      className={index % 2 === 0 ? "bg-white" : "bg-cream/50"}
                    >
                      <td className="px-7 py-4 font-medium text-dark-text text-base">
                        {row.label}
                      </td>
                      <td className="px-7 py-4 text-center text-gray-text text-base">
                        {row.starter}
                      </td>
                      <td className="px-7 py-4 text-center text-gray-text text-base bg-mint/30">
                        {row.growth}
                      </td>
                      <td className="px-7 py-4 text-center text-gray-text text-base">
                        {row.signature}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Custom Solution */}
      <section className="py-20 bg-[#f5f0e8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 items-stretch gap-8">
            <div className="relative h-[280px] md:h-[330px] rounded-xl overflow-hidden">
              <Image
                src="/website photos/pexels-photo-3975635.jpeg"
                alt="Parent and child in a bright bedroom setting"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority={false}
              />
            </div>

            <div className="flex flex-col justify-center py-2 md:pr-4">
              <h2
                className="text-4xl font-bold text-forest mb-5"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Need a Custom Solution?
              </h2>
              <p className="text-gray-text text-lg leading-relaxed mb-4 max-w-xl">
                We understand that every business is unique. If our standard
                packages don&apos;t fit your specific needs, we&apos;re happy to
                create a custom solution tailored to your business goals and
                budget.
              </p>
              <p className="text-gray-text text-lg leading-relaxed mb-8 max-w-xl">
                Whether you need additional services, more content, or
                specialized photography, we can design a package that&apos;s
                perfect for your brand.
              </p>
              <div>
                <Link
                  href="/contact?inquiry=custom"
                  className="inline-flex items-center justify-center px-7 py-3 bg-[#5a9c85] text-white rounded-lg font-semibold hover:bg-[#4c8a75] transition-colors"
                >
                  Request a Custom Quote
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ready to Work Together - matches About page */}
      <section
        className="py-24"
        style={{
          background: "linear-gradient(to right, #579078 0%, #96c5cd 100%)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div>
              <h2
                className="text-4xl font-bold mb-6 text-white"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                Ready to Work Together?
              </h2>
              <p className="text-lg leading-relaxed mb-8 text-white">
                Let&apos;s chat about your brand&apos;s social media needs and
                how we can help you grow with authentic, Hawaiian-inspired
                content and strategy.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/packages"
                  className="inline-flex justify-center px-7 py-3 rounded-lg font-semibold transition-colors duration-200 bg-[#e0d8b8] text-[#2c3e35] hover:bg-[#d0c8a0]"
                >
                  View Packages
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex justify-center px-7 py-3 rounded-lg font-semibold transition-colors duration-200 border-2 border-white bg-white hover:bg-white/25 hover:border-white/90"
                  style={{
                    color: "#7b5c37",
                  }}
                >
                  See Our Work
                </Link>
              </div>
            </div>
            <div
              className="rounded-2xl p-8 shadow-xl backdrop-blur-md"
              style={{ backgroundColor: "rgba(184, 212, 206, 0.45)" }}
            >
              <ContactForm variant="onGradient" title="Send Us a Message" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
