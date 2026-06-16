import type { Metadata } from "next";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact Us - Apply for a Sheepadoodle Puppy",
  description:
    "Ready to bring home a Sheepadoodle puppy? Fill out our application form or contact us with questions. We respond within 48 hours.",
  openGraph: {
    title: "Contact Exceptional Sheepadoodles | Apply for a Puppy",
    description: "Fill out our application to reserve your Sheepadoodle puppy. We respond within 48 hours.",
  },
  alternates: {
    canonical: "https://exceptionalsheepadoodles.com/contact",
  },
};

export default function ContactPage() {
  return <ContactForm />;
}
