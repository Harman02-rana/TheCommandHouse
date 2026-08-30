import HeroCarousel from "../components/HeroCarousel";
import CategoryTiles from "../components/CategoryTiles";
import ProductsCarousel from "../components/ProductsCarousel";
import DealsCarousel from "../components/DealsCarousel";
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
      <DealsCarousel />
      <VisionSection />
      <CeoSection />
      <FinalCta />
    </>
  );
}
