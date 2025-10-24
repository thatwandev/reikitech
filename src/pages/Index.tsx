import { ParticleCanvas } from "@/components/ParticleCanvas";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Programs } from "@/components/Programs";
import { AITools } from "@/components/AITools";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="relative min-h-screen">
      <ParticleCanvas />
      <div className="relative z-10">
        <Header />
        <Hero />
        <About />
        <Programs />
        <AITools />
        <Contact />
        <Footer />
      </div>
    </div>
  );
};

export default Index;
