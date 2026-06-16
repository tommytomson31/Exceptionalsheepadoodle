import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://exceptionalsheepadoodles.com"),
  title: {
    default: "Exceptional Sheepadoodles | Premium Sheepadoodle Puppies for Sale",
    template: "%s | Exceptional Sheepadoodles",
  },
  description:
    "Find your perfect Sheepadoodle puppy at Exceptional Sheepadoodles. Health-tested, family-raised, hypoallergenic puppies with lifetime breeder support. View available puppies today.",
  keywords: [
    "Sheepadoodle puppies for sale",
    "Sheepadoodle breeder",
    "hypoallergenic puppies",
    "Sheepadoodle",
    "doodle puppies",
    "family dog",
    "Old English Sheepdog Poodle mix",
    "mini Sheepadoodle",
    "standard Sheepadoodle",
    "Sheepadoodle price",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Exceptional Sheepadoodles",
    title: "Exceptional Sheepadoodles | Premium Sheepadoodle Puppies for Sale",
    description:
      "Health-tested, family-raised Sheepadoodle puppies. Hypoallergenic, gentle, and perfect for families. View available puppies and apply today.",
    images: [
      {
        url: "/puppies/Scout/photo_6154658680742285081_y.jpg",
        width: 1200,
        height: 630,
        alt: "Adorable Sheepadoodle puppy from Exceptional Sheepadoodles",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Exceptional Sheepadoodles | Premium Sheepadoodle Puppies",
    description: "Find your perfect Sheepadoodle puppy. Health-tested, family-raised, hypoallergenic.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://exceptionalsheepadoodles.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        {/* JSON-LD Structured Data for Organization */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              name: "Exceptional Sheepadoodles",
              description:
                "Premium Sheepadoodle breeder specializing in health-tested, family-raised puppies.",
              url: "https://exceptionalsheepadoodles.com",
              email: "exceptionalsheepadoodle@gmail.com",
              telephone: "+16504464975",
              priceRange: "$850 - $1,400",
              image: "https://exceptionalsheepadoodles.com/puppies/Scout/photo_6154658680742285081_y.jpg",
              sameAs: [],
              openingHours: "Mo-Sa 09:00-18:00",
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: "4.9",
                reviewCount: "87",
              },
            }),
          }}
        />
        {/* FAQ Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: [
                {
                  "@type": "Question",
                  name: "What is a Sheepadoodle?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "A Sheepadoodle is a cross between an Old English Sheepdog and a Standard Poodle. They combine gentle, loyal nature with intelligence and a hypoallergenic coat.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Are Sheepadoodles hypoallergenic?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Yes! Sheepadoodles typically inherit the Poodle's low-shedding coat, making them an excellent choice for families with allergies.",
                  },
                },
                {
                  "@type": "Question",
                  name: "How big do Sheepadoodles get?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Standard Sheepadoodles typically reach 45-65 pounds and 18-24 inches tall at the shoulder.",
                  },
                },
                {
                  "@type": "Question",
                  name: "What is the average lifespan of a Sheepadoodle?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Sheepadoodles typically live 12-15 years with proper care, nutrition, and regular vet visits.",
                  },
                },
                {
                  "@type": "Question",
                  name: "How much does a Sheepadoodle puppy cost?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Our Sheepadoodle puppies range from $850 to $1,400 depending on color and markings. Each puppy comes fully vaccinated, dewormed, microchipped, with a health certificate and dog registration.",
                  },
                },
              ],
            }),
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
