"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "glass shadow-lg py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <svg width="36" height="36" viewBox="0 0 36 36" fill="none" className="transition-transform group-hover:rotate-12 duration-300">
            <circle cx="18" cy="18" r="17" stroke="currentColor" strokeWidth="1.5" className="text-accent" />
            <path d="M10 14c0-2 1.5-4 3-4s2.5 1 2.5 3-1 3.5-2.5 3.5S10 16 10 14z" fill="currentColor" className="text-accent" />
            <path d="M20.5 14c0-2 1.5-4 3-4s2.5 1 2.5 3-1 3.5-2.5 3.5-3-.5-3-2.5z" fill="currentColor" className="text-accent" />
            <ellipse cx="18" cy="21" rx="5" ry="4" fill="currentColor" className="text-accent-dark" />
            <circle cx="16.5" cy="20" r="1" fill="white" />
            <circle cx="19.5" cy="20" r="1" fill="white" />
            <ellipse cx="18" cy="22.5" rx="1.5" ry="1" fill="currentColor" className="text-foreground" />
          </svg>
          <span className="text-xl font-bold tracking-tight">
            <span className="text-gradient">Exceptional</span>
            <span className="text-foreground">Sheepadoodles</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-sm font-medium hover:text-accent transition-colors">Home</Link>
          <Link href="/puppies" className="text-sm font-medium hover:text-accent transition-colors">Available Puppies</Link>
          <Link href="/parents" className="text-sm font-medium hover:text-accent transition-colors">Our Parents</Link>
          <Link href="/past-litters" className="text-sm font-medium hover:text-accent transition-colors">Past Litters</Link>
          <Link href="/about" className="text-sm font-medium hover:text-accent transition-colors">About Us</Link>
          <Link href="/contact" className="text-sm font-medium hover:text-accent transition-colors">Contact</Link>
          <Link
            href="/puppies"
            className="bg-accent text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-accent-dark transition-all hover:shadow-lg hover:shadow-accent/20"
          >
            Find Your Puppy
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden flex flex-col gap-1.5 p-2"
          aria-label="Toggle menu"
        >
          <span className={`w-6 h-0.5 bg-foreground transition-all duration-300 ${mobileOpen ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`w-6 h-0.5 bg-foreground transition-all duration-300 ${mobileOpen ? "opacity-0" : ""}`} />
          <span className={`w-6 h-0.5 bg-foreground transition-all duration-300 ${mobileOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden absolute top-full left-0 right-0 glass shadow-xl transition-all duration-500 overflow-hidden ${
          mobileOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="p-6 flex flex-col gap-4">
          <Link href="/" onClick={() => setMobileOpen(false)} className="text-base font-medium hover:text-accent transition-colors">Home</Link>
          <Link href="/puppies" onClick={() => setMobileOpen(false)} className="text-base font-medium hover:text-accent transition-colors">Available Puppies</Link>
          <Link href="/parents" onClick={() => setMobileOpen(false)} className="text-base font-medium hover:text-accent transition-colors">Our Parents</Link>
          <Link href="/past-litters" onClick={() => setMobileOpen(false)} className="text-base font-medium hover:text-accent transition-colors">Past Litters</Link>
          <Link href="/about" onClick={() => setMobileOpen(false)} className="text-base font-medium hover:text-accent transition-colors">About Us</Link>
          <Link href="/contact" onClick={() => setMobileOpen(false)} className="text-base font-medium hover:text-accent transition-colors">Contact</Link>
          <Link
            href="/puppies"
            onClick={() => setMobileOpen(false)}
            className="bg-accent text-white px-6 py-3 rounded-full text-center text-sm font-semibold hover:bg-accent-dark transition-all"
          >
            Find Your Puppy
          </Link>
        </div>
      </div>
    </nav>
  );
}
