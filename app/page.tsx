import CustomCursor from "@/components/CustomCursor";
import Header from "@/components/Header";
import ExplodedHero from "@/components/ExplodedHero";
import Marquee from "@/components/Marquee";
import ProductSpotlights from "@/components/ProductSpotlights";
import ComparisonSlider from "@/components/ComparisonSlider";
import ApplicationsHoverList from "@/components/ApplicationsHoverList";
import ManufacturingPath from "@/components/ManufacturingPath";
import SampleStrip from "@/components/SampleStrip";
import ResourceCards from "@/components/ResourceCards";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { marqueeItems } from "@/data/content";

export default function Home() {
  return (
    <>
      <CustomCursor />
      <Header />
      <main id="main-content">
        <ExplodedHero />
        <Marquee items={marqueeItems} variant="light" />
        <ProductSpotlights />
        <ComparisonSlider />
        <ApplicationsHoverList />
        <ManufacturingPath />
        <SampleStrip />
        <ResourceCards />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
