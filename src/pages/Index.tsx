import { ParticleCanvas } from "@/components/ParticleCanvas";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { RecentTrainings } from "@/components/RecentTrainings";
import { Trainings } from "@/components/Trainings";
import { Testimonials } from "@/components/Testimonials";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { EmailPopup } from "@/components/EmailPopup";
import { SHOW_RECENT_TRAININGS } from "@/lib/site-config";

const Index = () => {
  return (
    <div className="min-h-screen relative overflow-x-hidden bg-background text-foreground">
      <ParticleCanvas />
      <div className="relative z-10">
        <Header />
        <main>
          <Hero />
          <About />
          {SHOW_RECENT_TRAININGS ? <RecentTrainings /> : null}
          <Trainings />
          <Testimonials />
          <Contact />
        </main>
        <Footer />
      </div>
      <EmailPopup />
    </div>
  );
};

export default Index;
