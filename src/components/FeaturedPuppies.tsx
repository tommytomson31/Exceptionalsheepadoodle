"use client";

import Image from "next/image";
import Link from "next/link";
import { useScrollAnimations } from "@/lib/useGSAP";
import { puppies } from "@/lib/puppies";

export default function FeaturedPuppies() {
  const containerRef = useScrollAnimations();
  const featured = puppies.filter((p) => p.status === "Available").slice(0, 4);

  return (
    <section ref={containerRef} className="py-24 lg:py-32 bg-white" id="puppies">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="fade-up inline-block text-accent font-semibold text-sm tracking-widest uppercase mb-3">
            Available Now
          </span>
          <h2 className="fade-up text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Our <span className="text-gradient">Adorable</span> Puppies
          </h2>
          <p className="fade-up text-foreground/60 max-w-2xl mx-auto text-lg">
            Each of our Sheepadoodle puppies is raised in our home with daily
            socialization, early neurological stimulation, and lots of love.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {featured.map((puppy, i) => (
            <Link
              key={puppy.slug}
              href={`/puppies#${puppy.slug}`}
              className="fade-up puppy-card group rounded-2xl overflow-hidden bg-background border border-warm-gray/50"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="relative aspect-square overflow-hidden">
                <Image
                  src={puppy.photos[0]}
                  alt={`${puppy.name} - ${puppy.color} Sheepadoodle puppy`}
                  fill
                  sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 22vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-3 right-3">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      puppy.status === "Available"
                        ? "bg-sage text-white"
                        : "bg-accent text-white"
                    }`}
                  >
                    {puppy.status}
                  </span>
                </div>
                {puppy.photos.length > 1 && (
                  <div className="absolute bottom-3 left-3 bg-black/50 text-white text-xs px-2 py-1 rounded-full backdrop-blur-sm">
                    {puppy.photos.length} photos
                  </div>
                )}
              </div>
              {/* Thumbnail preview */}
              <div className="flex gap-1 px-2 pt-2">
                {puppy.photos.slice(0, 3).map((photo, j) => (
                  <div key={j} className="relative flex-1 aspect-square rounded-md overflow-hidden">
                    <Image
                      src={photo}
                      alt={`${puppy.name} photo ${j + 1}`}
                      fill
                      sizes="60px"
                      className="object-cover"
                    />
                  </div>
                ))}
                {puppy.photos.length > 3 && (
                  <div className="relative flex-1 aspect-square rounded-md overflow-hidden">
                    <Image
                      src={puppy.photos[3]}
                      alt={`${puppy.name} photo 4`}
                      fill
                      sizes="60px"
                      className="object-cover opacity-40"
                    />
                    <span className="absolute inset-0 flex items-center justify-center text-accent-dark text-xs font-bold">+{puppy.photos.length - 3}</span>
                  </div>
                )}
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-bold">{puppy.name}</h3>
                  <span className="text-accent font-bold">${puppy.price.toLocaleString()}</span>
                </div>
                <p className="text-sm text-foreground/50 mb-3">{puppy.color} &middot; {puppy.gender}</p>
                <div className="flex flex-wrap gap-1.5">
                  {puppy.traits.slice(0, 3).map((trait) => (
                    <span
                      key={trait}
                      className="text-xs px-2.5 py-1 rounded-full bg-cream text-accent-dark font-medium"
                    >
                      {trait}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="fade-up text-center mt-12">
          <Link
            href="/puppies"
            className="inline-flex items-center gap-2 bg-accent text-white px-8 py-4 rounded-full text-base font-semibold hover:bg-accent-dark transition-all hover:shadow-xl hover:shadow-accent/20"
          >
            View All Puppies
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
