import Navbar from "@/components/site/Navbar";
import Hero from "@/components/site/Hero";
import About from "@/components/site/About";
import Projects from "@/components/site/Projects";
import Benefits from "@/components/site/Benefits";
import Stats from "@/components/site/Stats";
import Lifestyle from "@/components/site/Lifestyle";
import CTABand from "@/components/site/CTABand";
import WhyInvest from "@/components/site/WhyInvest";
import Testimonials from "@/components/site/Testimonials";
import MapSection from "@/components/site/MapSection";
import FAQ from "@/components/site/FAQ";
import Contact from "@/components/site/Contact";
import Footer from "@/components/site/Footer";
import WhatsAppFloat from "@/components/site/WhatsAppFloat";

export default function App() {
  return (
    <main className="bg-cream text-ink">
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Stats />
      <Benefits />
      <CTABand />
      <Lifestyle />
      <WhyInvest />
      <Testimonials />
      <MapSection />
      <FAQ />
      <Contact />
      <Footer />
      <WhatsAppFloat />
    </main>
  );
}
