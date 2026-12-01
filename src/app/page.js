import Hero from "@/components/Home/Hero";
import Systems from "@/components/Home/Systems";
import Structures from "@/components/Home/Structures";
import Testimonials from "@/components/Home/Testimonials";
import FeaturedProjects from "@/components/Home/FeaturedProjects";
import Process from "@/components/Home/Process";
import Consultation from "@/components/Home/Consultation";
import FAQ from "@/components/Home/FAQ";
import ServiceAreas from "@/components/Home/ServiceAreas";
import { FAQS } from "@/data/content";
import { JsonLd, buildFaqSchema, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  // 55 characters with the brand, so Google shows it whole; the H1 says
  // "Custom pergolas & patio covers in Los Angeles".
  title: "Pergolas & Patio Covers in Los Angeles",
  description:
    "Custom louvered pergolas, solid and lattice patio covers and retractable awnings, designed, engineered and built in Los Angeles. Free consultation.",
  path: "",
});

// The order (the user's, 11-28 rounds 3 and 4): the styles and how they
// stand, what clients say, the work, how we work, the consultation, the
// questions, where we build. (Why Vista, Home/WhyVista, is off the page since
// round 4 but kept, for the styles or service pages to come.)
export default function Home() {
  return (
    <>
      <Hero />
      <Systems />
      <Structures />
      <Testimonials />
      <FeaturedProjects />
      <Process />
      <Consultation />
      <FAQ />
      <ServiceAreas />
      <JsonLd data={buildFaqSchema(FAQS)} />
    </>
  );
}
