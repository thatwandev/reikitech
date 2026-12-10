import { SiteLayout } from "@/components/SiteLayout";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Trainings } from "@/components/Trainings";
import { Testimonials } from "@/components/Testimonials";
import { Contact } from "@/components/Contact";

const Index = () => {
  return (
    <SiteLayout>
      <Hero />
      <About />
      <Trainings />
      <Testimonials />
      <Contact />
    </SiteLayout>
  );
};

export default Index;
