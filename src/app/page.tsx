import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Mail, Instagram } from "lucide-react";
import ContactForm from "@/components/ContactForm";

const testimonials = [
  {
    quote:
      "Sunny has been instrumental in helping me grow my accounts and community! Her willingness to take on any project with a smile has been so wonderful to work with.",
    author: "Milkmade Mama",
  },
  {
    quote:
      "She is so creative and passionate about the work that she does. She never misses a deadline, and always has the best ideas.",
    author: "For Good Community team",
  },
  {
    quote:
      "Working with Sunny transformed our social media presence. The photography is stunning and our engagement has skyrocketed!",
    author: "Lee Burton",
  },
];

export default function Home() {
  return (
    <>
      {/* ============ HERO SECTION ============ */}
      <section className="relative min-h-screen flex flex-col">
        {/* Background image - dark tropical palm trees & ocean */}
        <div className="absolute inset-0">
          <Image
            src="/website photos/heroimage.png"
            alt="Tropical beach with palm trees and ocean"
            fill
            className="object-cover object-center"
            sizes="100vw"
            priority
            quality={90}
          />
        </div>
        {/* Multi-layer overlay: dark top, slight clearing in middle, dark teal bottom (50% opacity) */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/25 to-[#1a3a30]/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2a4a3a]/40 via-transparent to-transparent" />

        {/* Hero content */}
        <div className="relative z-10 flex-1 flex flex-col justify-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left - Text */}
            <div className="space-y-6">
              <h1
                className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight text-white"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                <span className="block">Creative Strategy for</span>
                <span className="block text-[#7ec8d6]">Soulful Brands.</span>
              </h1>
              <p className="text-xl text-white max-w-lg">
                Social media management and photography services designed to help your brand grow and thrive.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/packages"
                  className="inline-flex items-center justify-center whitespace-nowrap text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d5d3b4] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 h-11 rounded-md px-8 bg-[#d5d3b4] hover:bg-[#d5d3b4]/90 text-[#7b5c37]"
                >
                  View Packages
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center whitespace-nowrap text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 h-11 rounded-md px-8 bg-white hover:bg-white/90 text-[#2c3e35]/60"
                >
                  Get in Touch
                </Link>
              </div>
            </div>

            {/* Right - Contact Form */}
            <div>
              <ContactForm variant="hero" />
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="relative z-10 flex flex-col items-center pb-8 text-white">
          <span className="text-xs mb-2 tracking-widest font-light">Scroll to explore</span>
          <div className="relative w-6 h-10 border-2 border-white rounded-full flex items-start justify-center pt-2">
            <div
              className="w-1.5 h-1.5 bg-white rounded-full"
              style={{
                animation: "scroll-dot-bounce 1.5s ease-in-out infinite",
              }}
            />
          </div>
        </div>
      </section>

      {/* Mobile contact form (visible on small screens only) */}
      <section className="md:hidden bg-cream py-12 px-4">
        <div className="max-w-md mx-auto">
          <ContactForm variant="light" title="Let's Connect" />
        </div>
      </section>

      {/* ============ OUR SERVICES (KEEP: Required home section — header + 2 cards. Do not remove.) ============ */}
      <section className="py-24" style={{ backgroundColor: "#e8efe8" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2
              className="text-4xl md:text-5xl font-bold text-forest mb-4"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              Our Services
            </h2>
            <p className="text-gray-text text-lg max-w-2xl mx-auto">
              We offer comprehensive social media management and professional
              photography services to elevate your brand.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="group relative rounded-2xl overflow-hidden min-h-[280px] cursor-pointer">
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                style={{
                  backgroundImage:
                    "url('/website%20photos/socialmediamanagementbg.jpeg')",
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />
              <div className="relative z-10 flex flex-col justify-end h-full p-8">
                <h3
                  className="text-2xl font-bold text-white mb-2"
                  style={{ fontFamily: "var(--font-sans)" }}
                >
                  Social Media Management
                </h3>
                <p className="text-white/70 mb-4 text-sm leading-relaxed">
                  From content creation to community management and growth
                  strategies.
                </p>
                <Link
                  href="/services#social-media"
                  className="inline-flex items-center w-fit px-5 py-2.5 rounded-lg text-sm font-semibold bg-[#f0f0dc] text-forest hover:bg-[#e8e8d0] transition-colors"
                >
                  Learn More
                  <ArrowRight size={14} className="ml-2" />
                </Link>
              </div>
            </div>

            <div className="group relative rounded-2xl overflow-hidden min-h-[280px] cursor-pointer">
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                style={{
                  backgroundImage:
                    "url('/website%20photos/photographyservicesbg.jpeg')",
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />
              <div className="relative z-10 flex flex-col justify-end h-full p-8">
                <h3
                  className="text-2xl font-bold text-white mb-2"
                  style={{ fontFamily: "var(--font-sans)" }}
                >
                  Photography Services
                </h3>
                <p className="text-white/70 mb-4 text-sm leading-relaxed">
                  Onsite photography and videography content creation for local
                  businesses.
                </p>
                <Link
                  href="/services#photography"
                  className="inline-flex items-center w-fit px-5 py-2.5 rounded-lg text-sm font-semibold bg-[#f0f0dc] text-forest hover:bg-[#e8e8d0] transition-colors"
                >
                  Learn More
                  <ArrowRight size={14} className="ml-2" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ CTA SECTION ============ */}
      <section className="py-16 bg-gradient-to-r from-[#68a699] to-[#aed4e2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
            {/* Left: heading + paragraph */}
            <div className="md:max-w-[65%]">
              <h2
                className="text-2xl md:text-3xl font-bold text-[#3D483F] mb-3"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Ready to grow your social presence?
              </h2>
              <p className="text-white text-base md:text-lg leading-relaxed">
                Let&apos;s work together to elevate your business with stunning
                visuals and effective social strategies.
              </p>
            </div>
            {/* Right: buttons side by side */}
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/contact"
                className="px-6 py-3 bg-[#E0DCCA] text-[#3D483F] rounded-lg font-semibold shadow-sm hover:bg-[#DDDDC0] transition-colors"
              >
                Get Started
              </Link>
              <a
                href="mailto:sunnysocialmanagement@gmail.com"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#F0F2E9] text-[#3D483F] rounded-lg font-semibold shadow-sm hover:bg-[#F7F7F7] transition-colors"
              >
                <Mail size={18} />
                Email Us
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ============ TESTIMONIALS SECTION ============ */}
      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2
              className="text-3xl md:text-4xl font-bold text-forest mb-3"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Trusted by Local Businesses
            </h2>
            <p className="text-gray-text text-base">
              See what our clients have to say about working with Sunny Day
              Socials.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:grid-rows-1">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="rounded-2xl p-7 flex flex-col min-h-[200px] h-full"
                style={{ backgroundColor: "#e1eae5" }}
              >
                <p className="text-dark-text text-sm leading-relaxed mb-5 flex-1">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>
                <p className="font-bold text-forest text-sm mt-auto">
                  - {testimonial.author}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/testimonials"
              className="inline-flex items-center px-6 py-2.5 border border-gray-text/30 text-dark-text text-sm font-medium rounded-lg hover:bg-white hover:border-forest transition-colors"
            >
              View All Testimonials
            </Link>
          </div>
        </div>
      </section>

      {/* Follow Our Journey */}
      <section
        className="py-16 text-center"
        style={{ backgroundColor: "#95bdb8" }}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2
            className="text-3xl md:text-4xl font-bold text-white mb-3"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            Follow Our Journey
          </h2>
          <p className="text-white/90 text-base mb-8">
            Check out our latest work and behind-the-scenes content on Instagram.
          </p>
          <a
            href="https://instagram.com/sunnydaysocials"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-colors bg-[#E8E8E8] text-[#2c2c2c] hover:bg-white"
          >
            <Instagram size={20} />
            <span>@sunnydaysocials</span>
          </a>
        </div>
      </section>

    </>
  );
}
