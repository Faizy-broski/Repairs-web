import { SiteAnimations } from "@/components/anim/SiteAnimations";
import { About } from "@/components/site/About";
import { Contact } from "@/components/site/Contact";
import { Faq } from "@/components/site/Faq";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { HowItWorks } from "@/components/site/HowItWorks";
import { Preloader } from "@/components/site/Preloader";
import { Process } from "@/components/site/Process";
import { Reviews } from "@/components/site/Reviews";
import { Services } from "@/components/site/Services";
import { VideoModal } from "@/components/site/VideoModal";
import { VideoSection } from "@/components/site/VideoSection";
import { SITE } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ElectronicsStore",
  name: SITE.name,
  image: SITE.shopImage,
  logo: SITE.logo,
  url: SITE.siteUrl,
  telephone: SITE.phone,
  email: SITE.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE.street,
    addressLocality: SITE.town,
    postalCode: SITE.postcode,
    addressCountry: "GB",
  },
  ...(SITE.geo ? { geo: { "@type": "GeoCoordinates", latitude: SITE.geo.lat, longitude: SITE.geo.lng } } : {}),
  ...(SITE.openingHoursLd ? { openingHours: SITE.openingHoursLd } : {}),
  makesOffer: SITE.services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s } })),
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Preloader />
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Process />
        <HowItWorks />
        <Reviews />
        <VideoSection />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <VideoModal />
      <SiteAnimations />
    </>
  );
}
