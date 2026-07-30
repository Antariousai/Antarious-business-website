import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { WhyAntarious } from "@/components/WhyAntarious";
import { Pillars } from "@/components/Pillars";
import { DashboardPreview } from "@/components/DashboardPreview";
import { FeatureShowcase } from "@/components/FeatureShowcase";
import { FAQ } from "@/components/FAQ";
import { CTA } from "@/components/CTA";
import { Funding } from "@/components/Funding";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <WhyAntarious />
        <Pillars />
        <DashboardPreview />
        <FeatureShowcase />
        <Funding />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
