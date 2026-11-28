import Hero from "@/components/Home/Hero";
import SunControl from "@/components/Home/SunControl";
import Systems from "@/components/Home/Systems";
import Structures from "@/components/Home/Structures";
import FeaturedProjects from "@/components/Home/FeaturedProjects";
import WhyVista from "@/components/Home/WhyVista";
import Process from "@/components/Home/Process";
import Field from "@/components/Field";
import FAQ from "@/components/Home/FAQ";
import Consultation from "@/components/Home/Consultation";
import { FAQS } from "@/data/content";
import { JsonLd, buildFaqSchema, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Custom Patio Covers & Pergolas in Los Angeles",
  description:
    "Louvered, solid-roof and lattice patio covers and retractable awnings, designed, engineered and built in Los Angeles. Book a free consultation.",
  path: "",
});

export default function Home() {
  return (
    <>
      <Hero />
      <SunControl />
      <Systems />
      <Structures />
      <FeaturedProjects />
      <WhyVista />
      <Process />
      <Field />
      <FAQ />
      <Consultation />
      <JsonLd data={buildFaqSchema(FAQS)} />
    </>
  );
}
