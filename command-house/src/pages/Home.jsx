import HeroCarousel from "../components/HeroCarousel";
import CategoryTiles from "../components/CategoryTiles";
import ProductsCarousel from "../components/ProductsCarousel";
import CustomizeKitSection from "../components/CustomizeKitSection";
import DealsCarousel from "../components/DealsCarousel";
import WhySection from "../components/WhySection";
import Testimonials from "../components/Testimonials";
import VisionSection from "../components/VisionSection";
import CeoSection from "../components/CeoSection";
import FinalCta from "../components/FinalCta";

export default function Home() {
  const scrollToProducts = () => {
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <HeroCarousel onExplore={scrollToProducts} />
      <CategoryTiles />
      <ProductsCarousel />
      <CustomizeKitSection />
      <DealsCarousel />
      <VisionSection />
      <CeoSection />
      <FinalCta />
      <Testimonials />
      <WhySection />
    </>
  );
}
