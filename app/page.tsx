import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FactoryStrip from "@/components/FactoryStrip";
import Capabilities from "@/components/Capabilities";
import Products from "@/components/Products";
import Machines from "@/components/Machines";
import Industries from "@/components/Industries";
import WhyUs from "@/components/WhyUs";
import Process from "@/components/Process";
import Gallery from "@/components/Gallery";
import CTABanner from "@/components/CTABanner";
import Footer from "@/components/Footer";
import QuoteModal from "@/components/QuoteModal";
import IntroOverlay from "@/components/IntroOverlay";

export default function Home() {
  return (
    <>
      <IntroOverlay />
      <Navbar />
      <QuoteModal />
      <main>
        <Hero />
        <FactoryStrip />
        <Products />
        <Machines />
        <Capabilities />
        <Industries />
        <Gallery />
        <WhyUs />
        <Process />
<CTABanner />
      </main>
      <Footer />
    </>
  );
}
