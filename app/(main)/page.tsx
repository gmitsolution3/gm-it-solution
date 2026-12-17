import FeaturedProjects from "@/components/home/FeaturedProjects/FeaturedProjects";
import Hero from "@/components/home/hero/Hero";
import OurServices from "@/components/home/OurServices/OurServices";
import ProcessSection from "@/components/home/ProcessSection";
import Testimonials from "@/components/home/Testimonials/Testimonials";
import TrustStrip from "@/components/home/TrustStrip";
import WhyChooseUs from "@/components/home/WhyChooseUs";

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
    </>
  );
}
