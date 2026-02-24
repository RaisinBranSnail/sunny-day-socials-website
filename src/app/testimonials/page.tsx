import Link from "next/link";
import Image from "next/image";
import { Quote } from "lucide-react";
import ContactForm from "@/components/ContactForm";

const testimonials = [
  {
    quote:
      "Sunny has been instrumental in helping me grow my accounts and community! Her willingness to take on any project with a smile has been so wonderful to work with and her patience and understanding is like no other. I'm incredibly grateful for her and all that she has offered my business!",
    author: "Milkmade Mama",
  },
  {
    quote:
      "Sunny has been an absolute joy to work with! She is so creative and passionate about the work that she does. She never misses a deadline, and always has the best ideas. We are so sad to see her go! She is a great addition to our team.",
    author: "For Good Community team",
  },
  {
    quote:
      "Sunny has been an integral part of my social media presence and has helped tremendously to create awareness about my various cooking programs, as well as assisting me with marketing my pilot TV show, Go Local Lee. I'm inspired by her creativity and have found her to be a pleasure to work with.",
    author: "Lee Burton",
  },
];

export default function Testimonials() {
  return (
    <>
      {/* Hero - banner background */}
      <section className="relative h-[320px] md:h-[380px] flex flex-col justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/website%20photos/pexels-photo-1142948.jpeg"
            alt=""
            fill
            className="object-cover object-center"
            sizes="100vw"
            priority
            unoptimized
          />
        </div>
        <div className="absolute inset-0 bg-black/50" aria-hidden />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28 md:py-32 relative z-10 text-center">
          <h1
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-3"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Client Testimonials
          </h1>
          <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto">
            Discover what our clients have to say about working with Sunny Day
            Socials.
          </p>
        </div>
      </section>

      {/* Testimonials - What Our Clients Say */}
      <section
        className="py-24"
        style={{
          background: "linear-gradient(to bottom, #e8f0ed 0%, #dce8e4 50%, #e8f0ed 100%)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2
              className="text-3xl md:text-4xl font-bold text-[#343A40] mb-4"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              What Our Clients Say
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="rounded-xl p-8 relative overflow-hidden bg-white shadow-lg"
              >
                <Quote
                  size={56}
                  className="absolute top-5 right-5 text-sage/30 pointer-events-none"
                  aria-hidden
                />
                <p className="text-[#343A40] text-base leading-relaxed mb-6 relative z-10">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>
                <p className="text-[#343A40] text-sm font-normal relative z-10">
                  {testimonial.author}
                </p>
              </div>
            ))}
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
                Ready to join our success stories?
              </h2>
              <p className="text-lg leading-relaxed mb-8 text-white">
                Let&apos;s create amazing results for your business together.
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
