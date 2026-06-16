import type { Metadata } from "next";
import AboutContent from "./AboutContent";

export const metadata: Metadata = {
  title: "About Exceptional Sheepadoodles - Our Story & Breeding Philosophy",
  description:
    "Learn about Exceptional Sheepadoodles's commitment to raising healthy, well-socialized Sheepadoodle puppies. Our breeding philosophy, health testing protocols, and family-first approach.",
  openGraph: {
    title: "About Exceptional Sheepadoodles | Our Breeding Philosophy",
    description: "Learn about our commitment to raising healthy, well-socialized Sheepadoodle puppies.",
  },
  alternates: {
    canonical: "https://exceptionalsheepadoodles.com/about",
  },
};

export default function AboutPage() {
  return <AboutContent />;
}
