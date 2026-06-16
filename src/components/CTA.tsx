"use client";

import Link from "next/link";
import Image from "next/image";
import { useScrollAnimations } from "@/lib/useGSAP";

export default function CTA() {
  const containerRef = useScrollAnimations();

  return (
    <section ref={containerRef} className="py-24 lg:py-32 bg-white relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-sage/5 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="bg-accent rounded-3xl overflow-hidden shadow-2xl shadow-accent/20">
          <div className="grid lg:grid-cols-2">
            <div className="p-10 lg:p-16 flex flex-col justify-center">
              <h2 className="fade-up text-3xl md:text-4xl font-bold text-white mb-4">
                Ready to Welcome a Sheepadoodle Into Your Family?
              </h2>
              <p className="fade-up text-white/80 text-lg mb-8 leading-relaxed">
                Our puppies go fast! Submit an application today and take the first
                step toward bringing home your new best friend.
              </p>
              <div className="fade-up flex flex-col sm:flex-row gap-4">
                <Link
                  href="/contact"
                  className="bg-white text-accent px-8 py-4 rounded-full text-base font-semibold hover:bg-cream transition-all hover:shadow-lg text-center"
                >
                  Apply Now
                </Link>
                <Link
                  href="/puppies"
                  className="border-2 border-white/30 text-white px-8 py-4 rounded-full text-base font-semibold hover:border-white/60 transition-all text-center"
                >
                  View Puppies
                </Link>
              </div>
            </div>
            <div className="relative hidden lg:block min-h-[400px]">
              <Image
                src="/puppies/Simba/photo_6154658680742285028_y.jpg"
                alt="Happy Sheepadoodle puppy waiting for a family"
                fill
                sizes="50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-accent/40 to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
