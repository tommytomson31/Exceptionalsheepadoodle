import type { Metadata } from "next";
import PuppiesGallery from "./PuppiesGallery";

export const metadata: Metadata = {
  title: "Available Sheepadoodle Puppies for Sale",
  description:
    "Browse our current litter of Sheepadoodle puppies. Each puppy is health-tested, family-raised, and comes with a 2-year health guarantee. View photos, temperament details, and pricing.",
  openGraph: {
    title: "Available Sheepadoodle Puppies | Exceptional Sheepadoodles",
    description: "Browse our current litter of adorable Sheepadoodle puppies. Health-tested and family-raised.",
    images: [
      {
        url: "/puppies/Luna/photo_6154658680742285041_y.jpg",
        width: 1200,
        height: 630,
        alt: "Available Sheepadoodle puppies at Exceptional Sheepadoodles",
      },
    ],
  },
  alternates: {
    canonical: "https://exceptionalsheepadoodles.com/puppies",
  },
};

export default function PuppiesPage() {
  return <PuppiesGallery />;
}
