import Hero from "@/components/Hero";
import FeaturedPuppies from "@/components/FeaturedPuppies";
import WhySheepadoodle from "@/components/WhySheepadoodle";
import Process from "@/components/Process";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";
import FAQ from "@/components/FAQ";

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedPuppies />
      <WhySheepadoodle />
      <Process />
      <Testimonials />
      <FAQ />
      <CTA />
    </>
  );
}
