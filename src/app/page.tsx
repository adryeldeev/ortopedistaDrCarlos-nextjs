import Autoridade from "@/components/Autoridade";
import Cases from "@/components/Cases";
import Cta from "@/components/Cta";
import Depoimentos from "@/components/Depoimentos";
import Faq from "@/components/Faq";
import Hero from "@/components/Hero";
import PlanoEmPassos from "@/components/PlanoEmPassos";
import Servicos from "@/components/Serviços";
import Sobre from "@/components/Sobre";
import { siteConfig } from "@/lib/site-config";

export const revalidate = 3600;

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    areaServed: "Brasil",
    medicalSpecialty: "Orthopedic",
  };

  return (
    <>
      <Hero />
      <Autoridade />
      <Servicos />
      <Sobre />
      <PlanoEmPassos />
      <Depoimentos />
      <Cases />
      <Cta />
      <Faq />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
