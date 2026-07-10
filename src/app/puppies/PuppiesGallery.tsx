"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { puppies, type Puppy } from "@/lib/puppies";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

function PuppyModal({ puppy, onClose }: { puppy: Puppy; onClose: () => void }) {
  const [activePhoto, setActivePhoto] = useState(0);
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.fromTo(modalRef.current, { opacity: 0 }, { opacity: 1, duration: 0.3 });
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <div
      ref={modalRef}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="grid md:grid-cols-2 gap-0">
          {/* Photo gallery */}
          <div className="relative">
            <div className="aspect-square relative">
              <Image
                src={puppy.photos[activePhoto]}
                alt={`${puppy.name} - ${puppy.color} Sheepadoodle`}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover rounded-t-3xl md:rounded-l-3xl md:rounded-tr-none"
              />
            </div>
            {/* Thumbnails */}
            <div className="flex gap-2 p-3 overflow-x-auto">
              {puppy.photos.map((photo, i) => (
                <button
                  key={i}
                  onClick={() => setActivePhoto(i)}
                  className={`relative w-16 h-16 flex-shrink-0 rounded-lg overflow-hidden border-2 transition-all ${
                    activePhoto === i ? "border-accent" : "border-transparent opacity-60 hover:opacity-100"
                  }`}
                >
                  <Image src={photo} alt="" fill sizes="64px" className="object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Details */}
          <div className="p-8">
            <button
              onClick={onClose}
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/10 flex items-center justify-center hover:bg-black/20 transition-colors md:static md:mb-4 md:ml-auto md:block"
              aria-label="Close"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <div className="flex items-center gap-3 mb-2">
              <h2 className="text-3xl font-bold">{puppy.name}</h2>
              <span
                className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  puppy.status === "Available" ? "bg-sage text-white" : "bg-amber-500 text-white"
                }`}
              >
                {puppy.status}
              </span>
            </div>

            {puppy.status !== "Reserved" && (
              <p className="text-accent text-2xl font-bold mb-4">${puppy.price.toLocaleString()}</p>
            )}

            <div className="grid grid-cols-2 gap-3 mb-6">
              <div className="bg-cream rounded-xl p-3">
                <p className="text-xs text-foreground/50 mb-0.5">Gender</p>
                <p className="font-semibold text-sm">{puppy.gender}</p>
              </div>
              <div className="bg-cream rounded-xl p-3">
                <p className="text-xs text-foreground/50 mb-0.5">Color</p>
                <p className="font-semibold text-sm">{puppy.color}</p>
              </div>
              <div className="bg-cream rounded-xl p-3">
                <p className="text-xs text-foreground/50 mb-0.5">Weight</p>
                <p className="font-semibold text-sm">{puppy.weight}</p>
              </div>
              <div className="bg-cream rounded-xl p-3">
                <p className="text-xs text-foreground/50 mb-0.5">Age</p>
                <p className="font-semibold text-sm">{puppy.age}</p>
              </div>
            </div>

            <p className="text-foreground/70 text-sm leading-relaxed mb-4">{puppy.description}</p>

            {/* Health & Vaccines */}
            <div className="mb-4">
              <p className="text-xs font-semibold text-foreground/70 uppercase tracking-wider mb-2">Health & Documentation</p>
              <div className="flex flex-wrap gap-1.5">
                {puppy.health.map((item) => (
                  <span key={item} className="inline-flex items-center gap-1 text-xs px-2.5 py-1.5 rounded-full bg-sage-light text-sage font-medium">
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mb-8">
              {puppy.traits.map((trait) => (
                <span key={trait} className="text-xs px-3 py-1.5 rounded-full bg-cream text-accent-dark font-medium">
                  {trait}
                </span>
              ))}
            </div>

            {puppy.status === "Available" ? (
              <Link
                href="/contact"
                className="block w-full bg-accent text-white py-4 rounded-full text-center font-semibold hover:bg-accent-dark transition-all hover:shadow-lg"
              >
                Apply for {puppy.name}
              </Link>
            ) : (
              <div className="block w-full bg-warm-gray text-foreground/50 py-4 rounded-full text-center font-semibold cursor-not-allowed">
                Reserved
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function PuppiesGallery() {
  const [selectedPuppy, setSelectedPuppy] = useState<Puppy | null>(null);
  const [filter, setFilter] = useState<"all" | "Available" | "Reserved">("all");
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".puppy-item").forEach((el, i) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            delay: i * 0.08,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
          }
        );
      });
    }, containerRef);
    return () => ctx.revert();
  }, [filter]);

  const filtered = filter === "all" ? puppies : puppies.filter((p) => p.status === filter);

  return (
    <div ref={containerRef}>
      {/* Hero */}
      <section className="pt-32 pb-16 hero-gradient">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-4">
            Our <span className="text-gradient">Puppies</span>
          </h1>
          <p className="text-foreground/60 max-w-2xl mx-auto text-lg">
            Each of our Sheepadoodle puppies is raised with love and care. Click on any puppy to see more photos and details.
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 bg-white sticky top-[72px] z-30 border-b border-warm-gray/30">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-center gap-3">
          {(["all", "Available", "Reserved"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                filter === f
                  ? "bg-accent text-white shadow-md"
                  : "bg-cream text-foreground/60 hover:text-foreground"
              }`}
            >
              {f === "all" ? "All Puppies" : f} {f !== "all" && `(${puppies.filter((p) => p.status === f).length})`}
            </button>
          ))}
        </div>
      </section>

      {/* Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((puppy) => (
              <button
                key={puppy.slug}
                id={puppy.slug}
                onClick={() => setSelectedPuppy(puppy)}
                className="puppy-item puppy-card text-left rounded-2xl overflow-hidden bg-background border border-warm-gray/50 group"
              >
                <div className="relative aspect-square overflow-hidden">
                  <Image
                    src={puppy.photos[0]}
                    alt={`${puppy.name} - ${puppy.color} Sheepadoodle puppy for sale`}
                    fill
                    sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 30vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0">
                    <span className="text-white text-sm font-medium">Click to view all {puppy.photos.length} photos</span>
                  </div>
                  <div className="absolute top-3 right-3">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        puppy.status === "Available" ? "bg-sage text-white" : "bg-amber-500 text-white"
                      }`}
                    >
                      {puppy.status}
                    </span>
                  </div>
                  {puppy.photos.length > 1 && (
                    <div className="absolute bottom-3 left-3 bg-black/50 text-white text-xs px-2 py-1 rounded-full backdrop-blur-sm">
                      +{puppy.photos.length - 1} photos
                    </div>
                  )}
                </div>
                {/* Thumbnail strip */}
                <div className="flex gap-1 p-2">
                  {puppy.photos.slice(0, 4).map((photo, i) => (
                    <div key={i} className="relative flex-1 aspect-square rounded-lg overflow-hidden">
                      <Image
                        src={photo}
                        alt={`${puppy.name} photo ${i + 1}`}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </div>
                  ))}
                  {puppy.photos.length > 4 && (
                    <div className="relative flex-1 aspect-square rounded-lg overflow-hidden bg-accent/10 flex items-center justify-center">
                      <Image
                        src={puppy.photos[4]}
                        alt={`${puppy.name} photo 5`}
                        fill
                        sizes="80px"
                        className="object-cover opacity-40"
                      />
                      <span className="relative z-10 text-accent-dark text-xs font-bold">+{puppy.photos.length - 4}</span>
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h2 className="text-xl font-bold">{puppy.name}</h2>
                    {puppy.status !== "Reserved" && (
                      <span className="text-accent font-bold text-lg">${puppy.price.toLocaleString()}</span>
                    )}
                  </div>
                  <p className="text-sm text-foreground/50 mb-3">
                    {puppy.color} &middot; {puppy.gender} &middot; {puppy.weight.split("(")[0].trim()}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {puppy.traits.map((trait) => (
                      <span key={trait} className="text-xs px-2.5 py-1 rounded-full bg-cream text-accent-dark font-medium">
                        {trait}
                      </span>
                    ))}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-cream text-center">
        <div className="max-w-2xl mx-auto px-6">
          <h2 className="text-3xl font-bold mb-4">Don&apos;t See Your Perfect Match?</h2>
          <p className="text-foreground/60 mb-8">
            We have upcoming litters planned! Join our waitlist to be notified when new puppies become available.
          </p>
          <Link
            href="/contact"
            className="inline-flex bg-accent text-white px-8 py-4 rounded-full font-semibold hover:bg-accent-dark transition-all hover:shadow-xl hover:shadow-accent/20"
          >
            Join Our Waitlist
          </Link>
        </div>
      </section>

      {/* Modal */}
      {selectedPuppy && <PuppyModal puppy={selectedPuppy} onClose={() => setSelectedPuppy(null)} />}
    </div>
  );
}
