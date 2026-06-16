import type { Metadata } from "next";
import AboutContent from "./AboutContent";

export const metadata: Metadata = {
  title: "About DoodleHaven - Our Story & Breeding Philosophy",
  description:
    "Learn about DoodleHaven's commitment to raising healthy, well-socialized Sheepadoodle puppies. Our breeding philosophy, health testing protocols, and family-first approach.",
  openGraph: {
    title: "About DoodleHaven | Our Breeding Philosophy",
    description: "Learn about our commitment to raising healthy, well-socialized Sheepadoodle puppies.",
  },
  alternates: {
    canonical: "https://doodlehaven.com/about",
  },
};

export default function AboutPage() {
  return <AboutContent />;
}
