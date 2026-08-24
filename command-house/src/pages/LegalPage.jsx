import { useParams, Navigate } from "react-router-dom";
import { legalPages } from "../data/legal";

export default function LegalPage() {
  const { slug } = useParams();
  const page = legalPages[slug];

  if (!page) return <Navigate to="/" replace />;

  return (
    <section className="page-hero legal-page">
      <h1>{page.title}</h1>
      <p>{page.body}</p>
    </section>
  );
}
