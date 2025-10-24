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
    <div className="min-h-screen relative overflow-x-hidden">
      <ParticleCanvas />
      <div className="relative z-10">
        <Header />
        <main>
          <Hero />
          <About />
          <Programs />
          <AITools />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default Index;
