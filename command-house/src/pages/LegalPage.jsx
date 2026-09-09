import { useParams, Navigate } from "react-router-dom";
import { legalPages } from "../data/legal";
import { BRAND } from "../data/products";
import { useSEO } from "../hooks/useSEO";

export default function LegalPage() {
  const { slug } = useParams();
  const page = legalPages[slug];

  useSEO({
    title: page ? `${page.title} | ${BRAND.name}` : undefined,
    description: page?.description,
    path: page ? `/legal/${slug}` : undefined,
    image: "/CH.jpeg",
    noindex: true,
  });

  if (!page) return <Navigate to="/" replace />;

  return (
    <section className="page-hero legal-page">
      <h1>{page.title}</h1>
      <p>{page.body}</p>
    </section>
  );
}
