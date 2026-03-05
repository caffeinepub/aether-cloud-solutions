import { Toaster } from "@/components/ui/sonner";
import { useEffect } from "react";
import { AboutSection } from "./components/AboutSection";
import { CTASection } from "./components/CTASection";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";
import { HeroSection } from "./components/HeroSection";
import { IndustriesSection } from "./components/IndustriesSection";
import { Navbar } from "./components/Navbar";
import { ServicesSection } from "./components/ServicesSection";
import { WhatsAppButton } from "./components/WhatsAppButton";
import { WhyUsSection } from "./components/WhyUsSection";

export default function App() {
  useEffect(() => {
    // SEO meta tags
    document.title =
      "Aether Cloud Solutions Pvt. Ltd. | IT Infrastructure, Cloud & AI Consulting";

    const setMeta = (name: string, content: string, property?: boolean) => {
      const attr = property ? "property" : "name";
      let el = document.querySelector(`meta[${attr}="${name}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, name);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };

    setMeta(
      "description",
      "Aether Cloud Solutions Pvt. Ltd. is a trusted enterprise technology partner delivering IT infrastructure, cloud services, cybersecurity, software development, and AI automation solutions.",
    );
    setMeta(
      "keywords",
      "IT infrastructure, cloud services, cybersecurity, software development, AI automation, enterprise consulting, India",
    );
    setMeta("author", "Aether Cloud Solutions Pvt. Ltd.");

    // Open Graph
    setMeta(
      "og:title",
      "Aether Cloud Solutions | Enterprise IT & Cloud Consulting",
      true,
    );
    setMeta(
      "og:description",
      "Scalable IT infrastructure, cloud & AI solutions for modern businesses. Technology. Talent. Transformation.",
      true,
    );
    setMeta("og:type", "website", true);
    setMeta("og:url", "https://www.aethercldsolutions.com/", true);
    setMeta(
      "og:image",
      "/assets/generated/hero-tech-bg.dim_1600x900.jpg",
      true,
    );

    // Twitter Card
    setMeta("twitter:card", "summary_large_image");
    setMeta(
      "twitter:title",
      "Aether Cloud Solutions | Enterprise IT & Cloud Consulting",
    );
    setMeta(
      "twitter:description",
      "Scalable IT infrastructure, cloud & AI solutions for modern businesses. Technology. Talent. Transformation.",
    );
    setMeta("twitter:image", "/assets/generated/hero-tech-bg.dim_1600x900.jpg");
  }, []);

  return (
    <div className="min-h-screen font-body antialiased">
      <Navbar />

      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <WhyUsSection />
        <IndustriesSection />
        <CTASection />
        <ContactSection />
      </main>

      <Footer />
      <WhatsAppButton />
      <Toaster position="top-right" richColors />
    </div>
  );
}
