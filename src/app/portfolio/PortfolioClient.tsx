"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, useCallback } from "react";
import { Instagram, ChevronLeft, ChevronRight, X } from "lucide-react";
import type { PortfolioItem } from "./getPortfolioImages";

const categories = ["Food", "Retail"];

type Props = { portfolioItems: PortfolioItem[] };

export default function PortfolioClient({ portfolioItems }: Props) {
  const [activeCategory, setActiveCategory] = useState(categories[0]);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const filteredItems = portfolioItems.filter(
    (item) => item.category === activeCategory
  );

  const goPrev = useCallback(() => {
    setLightboxIndex((i) => (i === 0 ? filteredItems.length - 1 : i - 1));
  }, [filteredItems.length]);

  const goNext = useCallback(() => {
    setLightboxIndex((i) => (i === filteredItems.length - 1 ? 0 : i + 1));
  }, [filteredItems.length]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxOpen, goPrev, goNext]);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  return (
    <>
      {/* Hero - fixed height to match About page banner exactly */}
      <section
        className="relative h-[320px] md:h-[380px] flex flex-col justify-center overflow-hidden"
        style={{ ["--hero-bg-y" as string]: "40%" }}
      >
        <div className="absolute inset-0">
          <Image
            src="/ocean%20photos/IMG_6138.JPG"
            alt=""
            fill
            className="object-cover [filter:blur(0.4px)]"
            style={{ objectPosition: "center var(--hero-bg-y, 40%)" }}
            sizes="100vw"
            priority
            quality={95}
            unoptimized
          />
        </div>
        <div className="absolute inset-0 bg-black/50" aria-hidden />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28 md:py-32 relative z-10 text-center">
          <h1
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-3"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Our Portfolio
          </h1>
          <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto">
            Explore our diverse collection of photography, showcasing the
            beauty of Hawaii and the essence of the brands we work with.
          </p>
        </div>
      </section>

      {/* Filter & Gallery */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-16">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeCategory === cat
                    ? "bg-forest text-white"
                    : "bg-cream text-gray-text hover:bg-mint hover:text-forest"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {filteredItems.map((item, index) => (
              <button
                type="button"
                key={`${item.category}-${item.img}-${index}`}
                onClick={() => openLightbox(index)}
                className="group relative aspect-square rounded-xl overflow-hidden cursor-pointer focus:outline-none focus:ring-2 focus:ring-forest focus:ring-offset-2"
              >
                <Image
                  src={item.img}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
              </button>
            ))}
          </div>

          {/* Lightbox */}
          {lightboxOpen && filteredItems[lightboxIndex] && (
            <div
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/90"
              onClick={() => setLightboxOpen(false)}
              role="dialog"
              aria-modal="true"
              aria-label="Image lightbox"
            >
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors focus:outline-none focus:ring-2 focus:ring-white"
                aria-label="Close"
              >
                <X size={28} />
              </button>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  goPrev();
                }}
                className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors focus:outline-none focus:ring-2 focus:ring-white"
                aria-label="Previous image"
              >
                <ChevronLeft size={32} />
              </button>

              <div
                className="relative w-full max-w-5xl h-[85vh] mx-4"
                onClick={(e) => e.stopPropagation()}
              >
                <Image
                  src={filteredItems[lightboxIndex].img}
                  alt={filteredItems[lightboxIndex].title}
                  fill
                  className="object-contain"
                  sizes="90vw"
                  priority
                />
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  goNext();
                }}
                className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors focus:outline-none focus:ring-2 focus:ring-white"
                aria-label="Next image"
              >
                <ChevronRight size={32} />
              </button>

              <p className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/70 text-sm">
                {lightboxIndex + 1} / {filteredItems.length}
              </p>
            </div>
          )}

          {/* Instagram CTA */}
          <div className="text-center mt-12">
            <p className="text-gray-text mb-4 text-sm">More examples at</p>
            <a
              href="https://instagram.com/sunnydaysocials"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 text-forest font-bold hover:text-forest-dark transition-colors"
            >
              <Instagram size={18} />
              <span>@sunnydaysocials</span>
            </a>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-16 md:py-20"
        style={{
          background: "linear-gradient(to right, #59927d, #94c3cb)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <div className="text-left">
            <h2
              className="text-3xl md:text-4xl font-bold text-white mb-3"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Like what you see?
            </h2>
            <p className="text-white/80 text-lg">
              Let us create stunning visual content for your brand.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 md:flex-shrink-0">
            <Link
              href="/packages"
              className="px-8 py-3 bg-[#DDCBA3] text-[#333] rounded-lg font-semibold hover:bg-[#c4b088] transition-colors text-center"
            >
              View Packages
            </Link>
            <Link
              href="/contact"
              className="px-8 py-3 bg-[#F5F5DC] text-[#333] rounded-lg font-semibold hover:bg-white/20 hover:text-white transition-colors text-center"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
