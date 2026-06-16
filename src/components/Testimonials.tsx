"use client";

import Image from "next/image";
import { useScrollAnimations } from "@/lib/useGSAP";

const testimonials = [
  {
    text: "Our Sheepadoodle has brought so much joy to our family. The team was incredibly supportive throughout the entire process and continues to check in on how our puppy is doing.",
    author: "The Johnson Family",
    location: "California",
    image: "/puppies/Willow/photo_6154658680742285077_y.jpg",
    puppyName: "Willow",
  },
  {
    text: "From the moment we met our puppy, we knew she was special. The early socialization and training really shows. She's the gentlest dog we've ever owned.",
    author: "Sarah & Mike",
    location: "Texas",
    image: "/puppies/Molly/photo_6154658680742285023_y.jpg",
    puppyName: "Molly",
  },
  {
    text: "I was worried about allergies, but our Sheepadoodle's hypoallergenic coat has been a game-changer. Best decision we ever made for our family!",
    author: "The Garcia Family",
    location: "Florida",
    image: "/puppies/Jasper/photo_6154658680742285057_y.jpg",
    puppyName: "Jasper",
  },
];

export default function Testimonials() {
  const containerRef = useScrollAnimations();

  return (
    <section ref={containerRef} className="py-24 lg:py-32 bg-cream">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="fade-up inline-block text-sage font-semibold text-sm tracking-widest uppercase mb-3">
            Happy Families
          </span>
          <h2 className="fade-up text-4xl md:text-5xl font-bold tracking-tight mb-4">
            What Our <span className="text-gradient">Families</span> Say
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div
              key={t.author}
              className="fade-up bg-white rounded-2xl p-8 shadow-sm border border-warm-gray/30"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, j) => (
                  <svg key={j} className="w-5 h-5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-foreground/70 text-sm leading-relaxed mb-6 italic">
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full overflow-hidden relative">
                  <Image
                    src={t.image}
                    alt={`${t.puppyName} the Sheepadoodle`}
                    fill
                    sizes="48px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="font-semibold text-sm">{t.author}</p>
                  <p className="text-xs text-foreground/50">{t.location} &middot; Puppy: {t.puppyName}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
