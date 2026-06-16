"use client";

import { useScrollAnimations } from "@/lib/useGSAP";

const steps = [
  {
    step: "01",
    title: "Browse & Apply",
    description: "View our available puppies and submit an application. We'll review it within 48 hours.",
  },
  {
    step: "02",
    title: "Meet & Greet",
    description: "Schedule a video call or in-person visit to meet your potential new family member.",
  },
  {
    step: "03",
    title: "Reserve Your Puppy",
    description: "Place a deposit to reserve your chosen puppy. We'll keep you updated with weekly photos and videos.",
  },
  {
    step: "04",
    title: "Welcome Home",
    description: "Pick up your puppy at 8 weeks with their health records, starter kit, and lifetime support from us.",
  },
];

export default function Process() {
  const containerRef = useScrollAnimations();

  return (
    <section ref={containerRef} className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="fade-up inline-block text-accent font-semibold text-sm tracking-widest uppercase mb-3">
            Simple Process
          </span>
          <h2 className="fade-up text-4xl md:text-5xl font-bold tracking-tight mb-4">
            How It <span className="text-gradient">Works</span>
          </h2>
          <p className="fade-up text-foreground/60 max-w-2xl mx-auto text-lg">
            From application to homecoming, we make the process smooth and transparent.
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-8 relative">
          {/* Connecting line */}
          <div className="hidden md:block absolute top-14 left-[12.5%] right-[12.5%] h-0.5 bg-warm-gray" />

          {steps.map((step, i) => (
            <div key={step.step} className="fade-up relative text-center" style={{ transitionDelay: `${i * 150}ms` }}>
              <div className="relative z-10 w-14 h-14 rounded-full bg-accent text-white flex items-center justify-center text-lg font-bold mx-auto mb-5 shadow-lg shadow-accent/20">
                {step.step}
              </div>
              <h3 className="text-lg font-bold mb-2">{step.title}</h3>
              <p className="text-foreground/60 text-sm leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
