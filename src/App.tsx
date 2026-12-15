import { Navigation } from "@/components/Navigation";
import { Hero } from "@/sections/Hero";
import { DocumentsBanner, PilgrimBanner, UaeBanner } from "@/sections/Banners";
import { About } from "@/sections/About";
import { Services } from "@/sections/Services";
import { TourPackages } from "@/sections/TourPackages";
import { Faq } from "@/sections/Faq";
import { Cta } from "@/sections/Cta";
import { Footer } from "@/sections/Footer";
import { ServicesPage } from "@/pages/ServicesPage";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import type { Page } from "@/data/navigation";

/**
 * Two static pages, each prerendered at build time:
 * - "/"          Home: Hero · About · Services preview · Tour Packages · FAQ · CTA · Contact/Footer
 * - "/services/" Services: full catalogue by category · CTA · Contact/Footer
 */
export default function App({ page }: { page: Page }) {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Navigation page={page} />
      <main id="main">
        {page === "services" ? (
          <ServicesPage />
        ) : (
          <>
            <Hero />
            <UaeBanner />
            <About />
            <Services />
            <PilgrimBanner />
            <DocumentsBanner />
            <TourPackages />
            <Faq />
          </>
        )}
        <Cta />
      </main>
      <Footer page={page} />
      <WhatsAppFloat />
    </>
  );
}
