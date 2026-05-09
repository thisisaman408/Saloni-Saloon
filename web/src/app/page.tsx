import { Hero } from "@/components/sections/Hero";
import { TrustBar } from "@/components/sections/TrustBar";
import { ServicesPreview } from "@/components/sections/ServicesPreview";
import { Marquee } from "@/components/sections/Marquee";
import { BridalFeature } from "@/components/sections/BridalFeature";
import { Gallery } from "@/components/sections/Gallery";
import { Reviews } from "@/components/sections/Reviews";
import { VisitCTA } from "@/components/sections/VisitCTA";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustBar />
      <ServicesPreview />
      <Marquee />
      <BridalFeature />
      <Gallery />
      <Reviews />
      <VisitCTA />
    </>
  );
}
