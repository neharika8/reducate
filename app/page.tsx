import Navbar from "../src/components/Navbar";
import Hero from "../src/components/Hero";
import About from "../src/components/About";
import Programs from "../src/components/Programs";
import Testimonials from "../src/components/Testimonials";
import CTA from "../src/components/CTA";
import Footer from "../src/components/Footer";
import FloatingContact from "../src/components/FloatingContact";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <Programs />
      <Testimonials />
      <CTA />
      <Footer />
      <FloatingContact />
    </main>
  );
}