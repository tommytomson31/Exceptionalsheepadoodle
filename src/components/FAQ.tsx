"use client";

import { useState } from "react";
import { useScrollAnimations } from "@/lib/useGSAP";

const faqs = [
  {
    q: "What is a Sheepadoodle?",
    a: "A Sheepadoodle is a cross between an Old English Sheepdog and a Standard Poodle. They combine the gentle, loyal nature of the OES with the intelligence and hypoallergenic coat of the Poodle, resulting in an incredible family companion.",
  },
  {
    q: "Are Sheepadoodles hypoallergenic?",
    a: "Yes! Sheepadoodles typically inherit the Poodle's low-shedding coat, making them an excellent choice for families with allergies. While no dog is 100% hypoallergenic, most allergy sufferers do very well with Sheepadoodles.",
  },
  {
    q: "How big do Sheepadoodles get?",
    a: "Our Standard Sheepadoodles typically reach 45-65 pounds and 18-24 inches tall at the shoulder. Size can vary based on the parents, and we can give you a more specific estimate based on the puppy's lineage.",
  },
  {
    q: "What is included with each puppy?",
    a: "Each puppy comes with a 2-year health guarantee, up-to-date vaccinations, deworming, microchip, vet health certificate, starter food supply, a blanket with their littermates' scent, and lifetime breeder support.",
  },
  {
    q: "How does the application process work?",
    a: "Simply fill out our application form and we'll review it within 48 hours. Once approved, you'll schedule a meet-and-greet, place a deposit to reserve your puppy, and pick them up at 8 weeks of age.",
  },
  {
    q: "Do you offer shipping or delivery?",
    a: "We offer both local pickup and nationwide delivery via our trusted pet transport service. We can also arrange a flight nanny for your puppy. Delivery costs vary by location.",
  },
  {
    q: "What kind of training do the puppies receive?",
    a: "Our puppies undergo early neurological stimulation (ENS), daily socialization with people and other animals, introduction to household sounds, basic crate training, and early potty training foundations.",
  },
  {
    q: "What is the average lifespan of a Sheepadoodle?",
    a: "Sheepadoodles typically live 12-15 years. Their hybrid vigor often means they're healthier than either parent breed. With proper care, nutrition, and regular vet visits, they can live long, happy lives.",
  },
];

export default function FAQ() {
  const containerRef = useScrollAnimations();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section ref={containerRef} className="py-24 lg:py-32 bg-background" id="faq">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="fade-up inline-block text-accent font-semibold text-sm tracking-widest uppercase mb-3">
            Common Questions
          </span>
          <h2 className="fade-up text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Frequently Asked <span className="text-gradient">Questions</span>
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="fade-up bg-white rounded-xl border border-warm-gray/30 overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-5 text-left hover:bg-cream/50 transition-colors"
              >
                <span className="font-semibold text-sm pr-4">{faq.q}</span>
                <svg
                  className={`w-5 h-5 text-accent flex-shrink-0 transition-transform duration-300 ${
                    openIndex === i ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div
                className={`transition-all duration-300 ${
                  openIndex === i ? "max-h-60 opacity-100" : "max-h-0 opacity-0"
                } overflow-hidden`}
              >
                <p className="px-5 pb-5 text-foreground/60 text-sm leading-relaxed">{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
