import Link from "next/link";
import Image from "next/image";
import {
  Leaf,
  Heart,
  CheckCircle,
} from "lucide-react";
import ContactForm from "@/components/ContactForm";

const ABOUT_HERO_IMAGE = "Download premium image of Wet Monstera deliciosa plant leaves in a garden by Jira about backgrounds, green leaf, plant, tree, and nature background 2264409.jpeg";

// Custom Image icon component for Creativity
const ImageIcon = ({
  size = 24,
  className,
}: {
  size?: number;
  className?: string;
}) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect width="18" height="18" x="3" y="3" rx="2" ry="2"></rect>
    <circle cx="9" cy="9" r="2"></circle>
    <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"></path>
  </svg>
);

// Custom Tree Palm icon component for Authenticity
const TreePalmIcon = ({
  size = 24,
  className,
}: {
  size?: number;
  className?: string;
}) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M13 8c0-2.76-2.46-5-5.5-5S2 5.24 2 8h2l1-1 1 1h4"></path>
    <path d="M13 7.14A5.82 5.82 0 0 1 16.5 6c3.04 0 5.5 2.24 5.5 5h-3l-1-1-1 1h-3"></path>
    <path d="M5.89 9.71c-2.15 2.15-2.3 5.47-.35 7.43l4.24-4.25.7-.7.71-.71 2.12-2.12c-1.95-1.96-5.27-1.8-7.42.35"></path>
    <path d="M11 15.5c.5 2.5-.17 4.5-1 6.5h4c2-5.5-.5-12-1-14"></path>
  </svg>
);

const values = [
  {
    icon: Leaf,
    title: "Sustainability",
    description:
      "We're committed to environmentally conscious practices and helping eco-friendly businesses thrive.",
    iconBg: "bg-mint",
    iconColor: "text-forest",
  },
  {
    icon: Heart,
    title: "Community",
    description:
      "Supporting local businesses and fostering genuine connections within the community.",
    iconBg: "bg-mint",
    iconColor: "text-forest",
  },
  {
    icon: ImageIcon,
    title: "Creativity",
    description:
      "Bringing fresh and innovative ideas to every project, inspired by the beauty of the natural world.",
    iconBg: "bg-teal/20",
    iconColor: "text-dark-text",
  },
  {
    icon: TreePalmIcon,
    title: "Authenticity",
    description:
      "Staying true to what matters and helping brands find their authentic voice.",
    iconBg: "bg-teal/20",
    iconColor: "text-forest",
  },
];

const expertise = {
  socialMedia: [
    "Platform strategy & optimization",
    "Content calendar planning",
    "Community engagement",
    "Performance analytics",
    "Growth strategies",
  ],
  contentCreation: [
    "Professional photography",
    "Video production & reels",
    "Graphic design",
    "Copywriting & captions",
    "Brand storytelling",
  ],
  localExpertise: [
    "Cultural sensitivity",
    "Local brand partnerships",
    "Sustainable practices",
    "Lifestyle content",
  ],
};

export default function About() {
  return (
    <>
      {/* Hero - Monstera banner */}
      <section className="relative min-h-[320px] md:min-h-[380px] flex flex-col justify-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('/website photos/${encodeURIComponent(ABOUT_HERO_IMAGE)}')`,
          }}
        />
        <div className="absolute inset-0 bg-[#1a3a30]/60" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28 md:py-32 text-center">
          <h1
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-3"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            About Me
          </h1>
          <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto">
            Get to know the passion and spirit behind Sunny Day Socials.
          </p>
        </div>
      </section>

      {/* My Story - cream background, profile image left */}
      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-lg">
                <Image
                  src="/website photos/Sunny-10 2.jpg"
                  alt="Sunny - Founder of Sunny Day Socials"
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                />
              </div>
            </div>

            <div>
              <div className="inline-block px-4 py-1 bg-secondary/20 text-primary rounded-full text-sm font-medium mb-2">
                My Story
              </div>
              <h2
                className="text-4xl font-bold text-primary mb-6"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                Creative Strategy for Soulful Brands
              </h2>
              <div className="space-y-4 text-gray-text leading-relaxed">
                <p>
                  I believe brands grow best when they lead with intention. I
                  work with small businesses and eco-conscious companies that
                  want to grow their presence without losing their voice.
                </p>
                <p>
                  This business began as a creative outlet and evolved into a
                  way to support people doing meaningful, purpose-driven work.
                  My role is to help you show up with clarity, consistency, and
                  impact.
                </p>
                <p>
                  Rooted in a love for nature and genuine connection, I blend
                  strategy and storytelling to bring your vision to life.
                  Whether I&apos;m working with sustainable brands, local
                  businesses, or creative entrepreneurs, my mission is to help
                  you grow with authenticity, heart, and purpose.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section
        className="py-24"
        style={{
          background: "linear-gradient(to bottom, #f5f0e8 0%, #d8e5e2 100%)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2
              className="text-4xl font-bold text-forest mb-4"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              Our Values
            </h2>
            <p className="text-gray-text text-lg max-w-2xl mx-auto">
              These are the principles that guide our work and relationships with clients.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-[#faf9f6] rounded-2xl p-8 text-left shadow-sm"
              >
                <div
                  className={`w-14 h-14 ${value.iconBg} rounded-xl flex items-center justify-center mb-5`}
                >
                  <value.icon size={26} className={value.iconColor} />
                </div>
                <h3 className="text-lg font-bold text-forest mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-text text-sm leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Passion - text left, side-by-side images right */}
      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <div className="inline-block px-4 py-1 bg-secondary/20 text-primary rounded-full text-sm font-medium mb-4">
                Our Passion
              </div>
              <h2
                className="text-4xl font-bold mb-6 max-w-md"
                style={{
                  fontFamily: "var(--font-sans)",
                  color: "#424D3A",
                }}
              >
                Finding Inspiration in Nature
              </h2>
              <div className="space-y-4 text-gray-text leading-relaxed">
                <p>
                  I&apos;m all about helping brands find their unique voice and
                  tell their stories in a way that feels authentic. Creativity,
                  strategy, and genuine connection are at the heart of
                  everything I do. I&apos;m passionate about collaborating with
                  businesses that value purpose, beauty, and real impact.
                </p>
                <p>
                  When I&apos;m not working, you&apos;ll find me outside,
                  soaking up the sun, exploring new places, and finding
                  inspiration in the natural world. It&apos;s that connection to
                  nature and community that fuels my creativity and drives me to
                  create work that uplifts brands while giving back to the
                  planet we all share.
                </p>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center mt-8 px-5 py-2.5 bg-forest text-white rounded-md font-semibold hover:bg-forest-dark transition-colors"
              >
                Get in Touch
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-4 items-start">
              <div className="relative aspect-[3/4] rounded-xl overflow-hidden shadow-md lg:-translate-y-3 transition-transform">
                <Image
                  src="/website photos/MOOD.jpg"
                  alt="Nature and organic inspiration"
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="relative aspect-[3/4] rounded-xl overflow-hidden shadow-md lg:translate-y-3 transition-transform">
                <Image
                  src="/website photos/right_image.jpg"
                  alt="Tropical palm and island inspiration"
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Expertise */}
      <section
        className="py-24"
        style={{
          background: "linear-gradient(to bottom, #d8e5e2 0%, #f4f4eb 100%)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2
              className="text-4xl font-bold text-dark mb-4"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              Our Expertise
            </h2>
            <p className="text-dark-text/80 text-lg max-w-2xl mx-auto">
              Combining professional skills with a deep understanding of your brand and audience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Social Media Management", items: expertise.socialMedia },
              { title: "Content Creation", items: expertise.contentCreation },
              { title: "Local Expertise", items: expertise.localExpertise },
            ].map((section, idx) => (
              <div
                key={idx}
                className="bg-cream rounded-2xl p-8 shadow-md hover:shadow-lg transition-shadow"
              >
                <h3
                  className="text-xl font-bold text-dark mb-6"
                  style={{ fontFamily: "var(--font-sans)" }}
                >
                  {section.title}
                </h3>
                <ul className="space-y-3">
                  {section.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span
                        className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-sage-light"
                        aria-hidden
                      >
                        <CheckCircle
                          size={18}
                          className="text-forest"
                          strokeWidth={2.5}
                        />
                      </span>
                      <span className="text-dark-text text-sm leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ready to Work Together - own section with gradient */}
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
                how we can help you grow with authentic, purposeful content
                and strategy.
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
