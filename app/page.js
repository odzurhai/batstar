import { LangProvider } from "@/lib/translations";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import CaseStudy from "@/components/CaseStudy";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <LangProvider>
      <main>
        <Navbar />
        <Hero />
        <Services />
        <CaseStudy />
        <About />
        <Contact />
        <Footer />
      </main>
    </LangProvider>
  );
}