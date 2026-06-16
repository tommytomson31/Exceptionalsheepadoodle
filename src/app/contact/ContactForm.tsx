"use client";

import { useState } from "react";
import { useScrollAnimations } from "@/lib/useGSAP";

export default function ContactForm() {
  const containerRef = useScrollAnimations();
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <div ref={containerRef}>
      {/* Hero */}
      <section className="pt-32 pb-16 hero-gradient">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="fade-up text-5xl md:text-6xl font-bold tracking-tight mb-4">
            Get In <span className="text-gradient">Touch</span>
          </h1>
          <p className="fade-up text-foreground/60 max-w-2xl mx-auto text-lg">
            Ready to welcome a Sheepadoodle into your family? Fill out our application below and we&apos;ll be in touch within 48 hours.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-2">
              <div className="fade-up space-y-8">
                <div>
                  <h3 className="font-bold text-lg mb-4">Contact Information</h3>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-xl bg-sage-light flex items-center justify-center flex-shrink-0">
                        <svg className="w-5 h-5 text-sage" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-sm font-medium">Email</p>
                        <p className="text-sm text-foreground/60">exceptionalsheepadoodle@gmail.com</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-xl bg-sage-light flex items-center justify-center flex-shrink-0">
                        <svg className="w-5 h-5 text-sage" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-sm font-medium">Phone</p>
                        <p className="text-sm text-foreground/60">+1 (650) 446-4975</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-xl bg-sage-light flex items-center justify-center flex-shrink-0">
                        <svg className="w-5 h-5 text-sage" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-sm font-medium">Hours</p>
                        <p className="text-sm text-foreground/60">Mon - Sat: 9am - 6pm</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-cream rounded-2xl p-6">
                  <h4 className="font-semibold text-sm mb-2">What to Expect</h4>
                  <ul className="space-y-2 text-sm text-foreground/60">
                    <li className="flex items-start gap-2">
                      <svg className="w-4 h-4 text-sage mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                      Response within 48 hours
                    </li>
                    <li className="flex items-start gap-2">
                      <svg className="w-4 h-4 text-sage mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                      Video call meet-and-greet available
                    </li>
                    <li className="flex items-start gap-2">
                      <svg className="w-4 h-4 text-sage mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                      No obligation to proceed
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-3">
              {submitted ? (
                <div className="fade-up bg-sage-light rounded-2xl p-12 text-center">
                  <div className="w-16 h-16 rounded-full bg-sage text-white flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Application Received!</h3>
                  <p className="text-foreground/60">
                    Thank you for your interest! We&apos;ll review your application and get back to you within 48 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="fade-up space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="firstName" className="block text-sm font-medium mb-2">First Name *</label>
                      <input
                        type="text"
                        id="firstName"
                        name="firstName"
                        required
                        className="w-full px-4 py-3 rounded-xl border border-warm-gray focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all text-sm bg-background"
                      />
                    </div>
                    <div>
                      <label htmlFor="lastName" className="block text-sm font-medium mb-2">Last Name *</label>
                      <input
                        type="text"
                        id="lastName"
                        name="lastName"
                        required
                        className="w-full px-4 py-3 rounded-xl border border-warm-gray focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all text-sm bg-background"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium mb-2">Email *</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        className="w-full px-4 py-3 rounded-xl border border-warm-gray focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all text-sm bg-background"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium mb-2">Phone</label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        className="w-full px-4 py-3 rounded-xl border border-warm-gray focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all text-sm bg-background"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="interest" className="block text-sm font-medium mb-2">Interested In</label>
                    <select
                      id="interest"
                      name="interest"
                      className="w-full px-4 py-3 rounded-xl border border-warm-gray focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all text-sm bg-background"
                    >
                      <option value="">Select a puppy or general inquiry</option>
                      <option value="jasper">Jasper - Cream & Apricot ($1,200)</option>
                      <option value="milo">Milo - Black & White Parti ($850)</option>
                      <option value="luna">Luna - Tri-color ($1,350)</option>
                      <option value="max">Max - Black & White ($950)</option>
                      <option value="mochi">Mochi - Chocolate & White ($1,400)</option>
                      <option value="molly">Molly - Cream & White ($1,300)</option>
                      <option value="rosie">Rosie - Black & White ($1,150)</option>
                      <option value="scout">Scout - White & Black ($950)</option>
                      <option value="simba">Simba - Golden & White ($1,200)</option>
                      <option value="willow">Willow - Black & White ($1,200)</option>
                      <option value="waitlist">Join Waitlist (Future Litter)</option>
                      <option value="general">General Question</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="experience" className="block text-sm font-medium mb-2">Dog Ownership Experience</label>
                    <select
                      id="experience"
                      name="experience"
                      className="w-full px-4 py-3 rounded-xl border border-warm-gray focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all text-sm bg-background"
                    >
                      <option value="">Select your experience level</option>
                      <option value="first-time">First-time dog owner</option>
                      <option value="some">Some experience</option>
                      <option value="experienced">Experienced dog owner</option>
                      <option value="breeder">Breeder / Professional</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium mb-2">Tell Us About Your Family *</label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={4}
                      placeholder="Tell us about your home, family members, other pets, and why you're interested in a Sheepadoodle..."
                      className="w-full px-4 py-3 rounded-xl border border-warm-gray focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all text-sm bg-background resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-accent text-white py-4 rounded-full font-semibold hover:bg-accent-dark transition-all hover:shadow-xl hover:shadow-accent/20 text-base"
                  >
                    Submit Application
                  </button>

                  <p className="text-xs text-foreground/40 text-center">
                    By submitting this form, you agree to our privacy policy. We&apos;ll never share your information.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
