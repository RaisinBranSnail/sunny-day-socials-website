import Link from "next/link";
import {
  Palette,
  BarChart3,
  Users,
  TrendingUp,
  Camera,
  MessageCircle,
  ArrowRight,
  Instagram,
  Facebook,
  CheckCircle,
} from "lucide-react";
import ContactForm from "@/components/ContactForm";

// Brand icons not in Lucide — SVG components
const PinterestIcon = ({ size = 20, className }: { size?: number; className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
    <path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.214 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z" />
  </svg>
);
const TikTokIcon = ({ size = 20, className }: { size?: number; className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
  </svg>
);

const PLATFORMS = [
  { name: "Instagram", Icon: Instagram },
  { name: "Facebook", Icon: Facebook },
  { name: "Pinterest", Icon: PinterestIcon },
  { name: "TikTok", Icon: TikTokIcon },
] as const;

const socialServices = [
  {
    icon: Camera,
    title: "Content Creation",
    description:
      "Professional photos, engaging reels, and eye-catching graphics tailored to your brand's unique style.",
    features: [
      "Professional photography",
      "Engaging social media videos & reels",
      "Custom graphic design",
    ],
  },
  {
    icon: TrendingUp,
    title: "Strategy & Planning",
    description:
      "Data-driven social media strategies and content calendars designed to meet your business goals.",
    features: [
      "Customized content calendars",
      "Competitor analysis",
      "Platform-specific strategies",
    ],
  },
  {
    icon: MessageCircle,
    title: "Engagement & Community",
    description:
      "Daily engagement and community management to build meaningful connections with your audience.",
    features: [
      "Comment & DM management",
      "Community building tactics",
      "Audience growth strategies",
    ],
  },
  {
    icon: BarChart3,
    title: "Growth & Analytics",
    description:
      "Data-driven insights and growth tactics to expand your reach and measure your success.",
    features: [
      "Performance tracking & reporting",
      "Content optimization",
      "ROI measurement",
    ],
  },
  {
    icon: Palette,
    title: "Brand Aesthetic",
    description:
      "Develop a consistent and eye-catching visual identity that sets your brand apart.",
    features: [
      "Visual identity development",
      "Content style guidelines",
      "Grid planning & optimization",
    ],
  },
  {
    icon: Users,
    title: "Social Advertising",
    description:
      "Strategic paid campaigns to boost your reach, engagement, and conversions.",
    features: [
      "Targeted ad campaigns",
      "Budget optimization",
      "Conversion tracking",
    ],
  },
];

const photographyServices = [
  "Product photography for e-commerce and social media",
  "Lifestyle and brand photography",
  "Food and retail photography",
  "Ocean and underwater photography",
  "Location and event coverage",
];

const photographyGridImages = [
  { src: "/Retail%20photos/727A35B2-DDAF-46E0-9371-AEB4357B3359.jpg", alt: "Retail and product photography" },
  { src: "/food%20photos/3E8E6851-208C-4323-91F4-ACA6AD806936.JPG", alt: "Food photography" },
  { src: "/Retail%20photos/68C5F0AF-AF63-4372-ABD0-216B4C52A8E3.jpg", alt: "Lifestyle and retail photography" },
  { src: "/food%20photos/99F969D1-5D74-45BF-9F0F-FF99168E2558.jpg", alt: "Food photography" },
];

export default function Services() {
  return (
    <>
      {/* Hero - MOOD.jpg background (same as About page) */}
      <section className="relative min-h-[320px] md:min-h-[380px] flex flex-col justify-center overflow-hidden">
        <div
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('/website%20photos/MOOD.jpg')",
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
            Our Services
          </h1>
          <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto">
            Comprehensive social media and photography services designed to
            elevate your brand presence and drive meaningful engagement with
            your audience.
          </p>
        </div>
      </section>

      {/* Social Media Services */}
      <section id="social-media" className="py-24 scroll-mt-24" style={{ backgroundColor: "#f1f2ea" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2
              className="text-4xl font-bold text-forest mb-4"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Social Media Services
            </h2>
            <p className="text-gray-text text-lg max-w-2xl mx-auto">
              Manage your online presence and grow your audience with our
              comprehensive social media management services.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {socialServices.map((service, index) => (
              <div
                key={index}
                className="bg-white border border-cream-dark rounded-2xl p-8 hover:shadow-lg transition-all duration-300 group"
              >
                <div className="w-12 h-12 bg-mint rounded-xl flex items-center justify-center mb-5 group-hover:bg-sage/30 transition-colors">
                  <service.icon size={24} className="text-forest" />
                </div>
                <h3 className="text-lg font-bold text-dark-text mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-text text-sm leading-relaxed mb-5">
                  {service.description}
                </p>
                <ul className="space-y-2">
                  {service.features.map((feature, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-sm text-gray-text"
                    >
                      <CheckCircle
                        size={16}
                        className="text-forest mt-0.5 flex-shrink-0"
                        strokeWidth={2.5}
                      />
                      <span className="leading-relaxed">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Platforms */}
          <div className="mt-20 text-center">
            <h3
              className="text-2xl font-bold text-forest mb-8"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Platforms We Specialize In
            </h3>
            <div className="flex flex-wrap justify-center gap-4">
              {PLATFORMS.map(({ name, Icon }) => (
                <span
                  key={name}
                  className="inline-flex items-center gap-2 px-6 py-2.5 bg-cream rounded-full text-dark-text font-medium text-sm"
                >
                  <Icon size={20} className="shrink-0 text-current" />
                  {name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Photography Services */}
      <section
        id="photography"
        className="py-24 scroll-mt-24"
        style={{
          background: "linear-gradient(to bottom, #f1f2ea 0%, #d8e6e2 100%)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2
              className="text-4xl font-bold text-forest mb-4"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              Photography Services
            </h2>
            <p className="text-gray-text text-lg max-w-2xl mx-auto">
              We offer onsite photography and videography content creation for
              local inter-island businesses.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left: text, list, button */}
            <div>
              <h3
                className="text-2xl font-bold text-forest mb-4"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                Professional Photography
              </h3>
              <p className="text-dark-text leading-relaxed mb-6">
                Our photography services are designed to capture the essence of
                your brand, products, and the unique Hawaiian environment. We
                specialize in creating stunning visuals that tell your
                brand&apos;s story and resonate with your audience.
              </p>
              <p className="text-dark-text font-semibold text-sm mb-3">Our photography includes:</p>
              <ul className="space-y-3 mb-8">
                {photographyServices.map((service, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span
                      className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-sage-light"
                      aria-hidden
                    >
                      <CheckCircle
                        size={14}
                        className="text-forest"
                        strokeWidth={2.5}
                      />
                    </span>
                    <span className="text-dark-text text-sm leading-relaxed">{service}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/portfolio"
                className="inline-flex items-center justify-center px-6 py-3 bg-forest text-white font-semibold rounded-lg hover:bg-forest-dark transition-colors"
              >
                View Our Portfolio
                <ArrowRight size={18} className="ml-2" />
              </Link>
            </div>

            {/* Right: 2x2 image grid with staggered vertical shift */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4 overflow-visible py-5">
              {photographyGridImages.map((img, i) => (
                <div
                  key={i}
                  className={`aspect-[4/3] rounded-xl overflow-hidden bg-cream-dark ${
                    i % 2 === 0 ? "-translate-y-5" : "translate-y-5"
                  }`}
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="h-full w-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Ready to Work Together? (same as About page) */}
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
