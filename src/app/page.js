
import Navbar from "@/components/navigation/Navbar";
import Hero from "@/components/landing/Hero";
import About from "@/components/landing/About";
import Skills from "@/components/landing/Skills";
import FeaturedProject from "@/components/projects/FeaturedProject";
import Education from "@/components/landing/Education";
import Contact from "@/components/landing/Contact";
import Footer from "@/components/landing/Footer";

export default function Home() {
  return (
    <main className="atlas-shell">
      <Navbar />
      <Hero />
      <div className="container">
        <About />
        <Skills />
        <FeaturedProject />
        <Education />
        <Contact />
        <Footer />
      </div>
    </main>
  );
}
