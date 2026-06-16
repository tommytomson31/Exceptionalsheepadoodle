"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    tl.fromTo(
      titleRef.current,
      { opacity: 0, y: 60, clipPath: "inset(0 0 100% 0)" },
      { opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)", duration: 1.2 }
    )
      .fromTo(
        subtitleRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8 },
        "-=0.6"
      )
      .fromTo(
        ctaRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6 },
        "-=0.4"
      )
      .fromTo(
        imageRef.current,
        { opacity: 0, scale: 0.9, x: 40 },
        { opacity: 1, scale: 1, x: 0, duration: 1 },
        "-=1"
      );
  }, []);

  return (
    <section ref={heroRef} className="relative min-h-screen hero-gradient overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-sage/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent-light/3 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 pt-32 pb-20 lg:pt-40 lg:pb-28">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Copy */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-sage-light text-sage px-4 py-2 rounded-full text-sm font-medium mb-6">
              <span className="w-2 h-2 bg-sage rounded-full animate-pulse" />
              Now Accepting Applications
            </div>

            <h1
              ref={titleRef}
              className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight mb-6"
            >
              Meet Your New{" "}
              <span className="text-gradient">Best Friend</span>
            </h1>

            <p
              ref={subtitleRef}
              className="text-lg md:text-xl text-foreground/60 max-w-lg mx-auto lg:mx-0 mb-8 leading-relaxed"
            >
              Premium Sheepadoodle puppies raised with love in a family
              environment. Hypoallergenic, gentle, and irresistibly adorable.
            </p>

            <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link
                href="/puppies"
                className="bg-accent text-white px-8 py-4 rounded-full text-base font-semibold hover:bg-accent-dark transition-all hover:shadow-xl hover:shadow-accent/20 hover:-translate-y-0.5"
              >
                View Available Puppies
              </Link>
              <Link
                href="/about"
                className="border-2 border-foreground/15 text-foreground px-8 py-4 rounded-full text-base font-semibold hover:border-accent hover:text-accent transition-all"
              >
                Learn About Us
              </Link>
            </div>

            {/* Trust badges */}
            <div className="mt-10 flex items-center gap-6 justify-center lg:justify-start text-sm text-foreground/50">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-sage" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                Health Guaranteed
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-sage" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                Vet Checked
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-sage" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                Family Raised
              </div>
            </div>
          </div>

          {/* Right: Hero image collage */}
          <div ref={imageRef} className="relative">
            <div className="relative w-full aspect-square max-w-lg mx-auto">
              {/* Main image */}
              <div className="absolute inset-4 rounded-3xl overflow-hidden shadow-2xl shadow-accent/10 rotate-2">
                <Image
                  src="/puppies/Scout/photo_6154658680742285081_y.jpg"
                  alt="Adorable Sheepadoodle puppy - fluffy white and black coat"
                  fill
                  sizes="(max-width: 768px) 90vw, 45vw"
                  className="object-cover"
                  preload
                />
              </div>
              {/* Floating accent image */}
              <div className="absolute -bottom-4 -left-4 w-36 h-36 rounded-2xl overflow-hidden shadow-xl -rotate-6 animate-float">
                <Image
                  src="/puppies/Mochi/photo_6154658680742285049_y.jpg"
                  alt="Chocolate Sheepadoodle puppy"
                  fill
                  sizes="144px"
                  className="object-cover"
                  preload
                />
              </div>
              {/* Another floating image */}
              <div className="absolute -top-4 -right-4 w-28 h-28 rounded-2xl overflow-hidden shadow-xl rotate-6 animate-float" style={{ animationDelay: "1.5s" }}>
                <Image
                  src="/puppies/Luna/photo_6154658680742285041_y.jpg"
                  alt="Tri-color Sheepadoodle puppy"
                  fill
                  sizes="112px"
                  className="object-cover"
                  preload
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-foreground/30">
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-5 h-8 rounded-full border-2 border-current flex items-start justify-center p-1">
          <div className="w-1 h-2 bg-current rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
}
