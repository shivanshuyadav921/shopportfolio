import HeroStatic from "@/components/sections/HeroStatic";
import TrustedFor from "@/components/sections/TrustedFor";
import Capabilities from "@/components/sections/Capabilities";
import FeaturedComponents from "@/components/sections/FeaturedComponents";
import IndustriesWeServe from "@/components/sections/IndustriesWeServe";
import ManufacturingJourney from "@/components/sections/ManufacturingJourney";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <HeroStatic />
      <TrustedFor />
      <FeaturedComponents />
      <Capabilities />
      <IndustriesWeServe />
      <ManufacturingJourney />
      <Contact />
    </>
  );
}
