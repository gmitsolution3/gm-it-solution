import dynamic from "next/dynamic";

import CTA from "@/components/home/CTA";
import FeaturedProjects from "@/components/home/FeaturedProjects/FeaturedProjects";
import Hero from "@/components/home/hero/Hero";
import OurServices from "@/components/home/OurServices/OurServices";
import ProcessSection from "@/components/home/ProcessSection";
import TrustStrip from "@/components/home/TrustStrip";
import WhyChooseUs from "@/components/home/WhyChooseUs";

const Testimonials = dynamic(
  () => import("@/components/home/Testimonials/Testimonials"),
);

export default function Home() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <WhyChooseUs />
      <OurServices />
      <ProcessSection />
      <FeaturedProjects />
      <Testimonials />
      <CTA />
    </>
  );
}
