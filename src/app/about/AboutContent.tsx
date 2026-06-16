"use client";

import Image from "next/image";
import Link from "next/link";
import { useScrollAnimations } from "@/lib/useGSAP";

export default function AboutContent() {
  const containerRef = useScrollAnimations();

  return (
    <div ref={containerRef}>
      {/* Hero */}
      <section className="pt-32 pb-20 hero-gradient">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="fade-up text-5xl md:text-6xl font-bold tracking-tight mb-4">
            About <span className="text-gradient">Exceptional Sheepadoodles</span>
          </h1>
          <p className="fade-up text-foreground/60 max-w-2xl mx-auto text-lg">
            We&apos;re a family of dog lovers dedicated to producing the highest quality Sheepadoodle puppies.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="slide-in-left">
              <div className="relative">
                <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-xl">
                  <Image
                    src="/puppies/Simba/photo_6154658680742285030_y.jpg"
                    alt="Our Sheepadoodle family"
                    fill
                    sizes="(max-width: 1024px) 90vw, 45vw"
                    className="object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 w-48 h-48 rounded-2xl overflow-hidden shadow-lg border-4 border-white">
                  <Image
                    src="/puppies/Rosie/photo_6154658680742285073_y.jpg"
                    alt="Sheepadoodle puppy playing"
                    fill
                    sizes="192px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
            <div className="slide-in-right">
              <span className="text-accent font-semibold text-sm tracking-widest uppercase mb-3 block">Our Story</span>
              <h2 className="text-4xl font-bold tracking-tight mb-6">
                Where Love Meets <span className="text-gradient">Expertise</span>
              </h2>
              <p className="text-foreground/70 mb-4 leading-relaxed">
                Exceptional Sheepadoodles began with a simple belief: every family deserves a healthy, well-tempered companion. As lifelong dog lovers and experienced breeders, we specialize exclusively in Sheepadoodles because we believe they&apos;re the perfect family dog.
              </p>
              <p className="text-foreground/70 mb-4 leading-relaxed">
                Every puppy born at Exceptional Sheepadoodles is raised in our home, not a kennel. They sleep in our living room, play with our children, and are exposed to everyday household activities from day one. This early socialization is what sets our puppies apart.
              </p>
              <p className="text-foreground/70 leading-relaxed">
                We conduct comprehensive health testing on all parent dogs, including OFA hip and elbow evaluations, cardiac exams, eye certifications, and genetic screening for over 200+ conditions. Your puppy&apos;s health is our top priority.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="fade-up text-4xl font-bold tracking-tight mb-4">
              Our <span className="text-gradient">Values</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Health First",
                desc: "Comprehensive genetic testing, OFA certifications, and veterinary partnerships ensure every puppy starts life healthy and strong.",
                icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
              },
              {
                title: "Family Environment",
                desc: "Our puppies are born and raised in our family home with children, other pets, and daily enrichment activities.",
                icon: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6",
              },
              {
                title: "Lifetime Commitment",
                desc: "Our relationship doesn't end at pickup. We provide lifelong support, training resources, and are always just a call away.",
                icon: "M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z",
              },
            ].map((value, i) => (
              <div key={value.title} className="fade-up bg-white rounded-2xl p-8 shadow-sm border border-warm-gray/30 text-center" style={{ transitionDelay: `${i * 100}ms` }}>
                <div className="w-16 h-16 rounded-full bg-sage-light flex items-center justify-center mx-auto mb-5">
                  <svg className="w-8 h-8 text-sage" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={value.icon} />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                <p className="text-foreground/60 text-sm leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery strip */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="fade-up text-4xl font-bold tracking-tight mb-12 text-center">
            Life at <span className="text-gradient">Exceptional Sheepadoodles</span>
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              "/puppies/Willow/photo_6154658680742285078_y.jpg",
              "/puppies/Max/photo_6154658680742285065_y.jpg",
              "/puppies/Lilo/photo_6154658680742285037_y.jpg",
              "/puppies/Mochi/photo_6154658680742285051_y.jpg",
            ].map((src, i) => (
              <div key={i} className="scale-in aspect-square rounded-2xl overflow-hidden relative" style={{ transitionDelay: `${i * 100}ms` }}>
                <Image src={src} alt="Life at Exceptional Sheepadoodles" fill sizes="(max-width: 768px) 45vw, 22vw" className="object-cover hover:scale-105 transition-transform duration-700" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-cream text-center">
        <div className="max-w-2xl mx-auto px-6">
          <h2 className="fade-up text-3xl font-bold mb-4">Ready to Start Your Journey?</h2>
          <p className="fade-up text-foreground/60 mb-8">
            We&apos;d love to help you find the perfect Sheepadoodle for your family.
          </p>
          <div className="fade-up flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/puppies" className="bg-accent text-white px-8 py-4 rounded-full font-semibold hover:bg-accent-dark transition-all">
              View Puppies
            </Link>
            <Link href="/contact" className="border-2 border-foreground/15 px-8 py-4 rounded-full font-semibold hover:border-accent hover:text-accent transition-all">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
