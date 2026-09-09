import { useMemo } from "react";
import HeroCarousel from "../components/HeroCarousel";
import CategoryTiles from "../components/CategoryTiles";
import ProductsCarousel from "../components/ProductsCarousel";
import CustomizeKitSection from "../components/CustomizeKitSection";
import DealsCarousel from "../components/DealsCarousel";
import WhySection from "../components/WhySection";
import Testimonials from "../components/Testimonials";
import CeoSection from "../components/CeoSection";
import FinalCta from "../components/FinalCta";
import { useSEO, SITE_URL, SITE_NAME } from "../hooks/useSEO";
import { BRAND } from "../data/products";

export default function Home() {
  // Static per load — memoized so the object identity is stable and the
  // SEO effect's dependency array doesn't treat it as "changed" every render.
  const jsonLd = useMemo(
    () => [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: `${SITE_URL}/`,
        logo: `${SITE_URL}/CH.jpeg`,
        image: `${SITE_URL}/CH.jpeg`,
        alternateName: "The Command House India",
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "customer service",
            telephone: BRAND.phone,
            email: BRAND.email,
            areaServed: "IN",
          },
        ],
      },
      {
        "@type": "WebSite",
        name: SITE_NAME,
        url: `${SITE_URL}/`,
        potentialAction: {
          "@type": "SearchAction",
          target: `${SITE_URL}/search?q={search_term_string}`,
          "query-input": "required name=search_term_string",
        },
      },
    ],
    []
  );

  useSEO({
    title: "The Command House | NCC Uniforms, Tracksuits & Accessories",
    description:
      "Official site of The Command House (India) — NCC uniforms, tracksuits, accessories and customised apparel for cadets, schools and institutions. Bulk orders only.",
    path: "/",
    image: "/CH.jpeg",
    jsonLd,
  });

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
      <CeoSection />
      <FinalCta />
      <Testimonials />
      <WhySection />
    </>
  );
}
