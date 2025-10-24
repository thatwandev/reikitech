import { Button } from "@/components/ui/button";

export const Hero = () => {
  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="hero" className="relative bg-secondary py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-charcoal">
            Empowering <span className="text-primary">Malaysian Youth</span> Through Wellness & AI
          </h1>
          <p className="text-lg md:text-xl mb-8 text-foreground/80 max-w-2xl mx-auto">
            Building resilient, tech-savvy young minds ready for the digital future through mental wellness and AI literacy programs.
          </p>
          <Button
            onClick={scrollToContact}
            size="lg"
            className="bg-accent hover:bg-accent/90 text-accent-foreground text-lg px-8 py-6 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
          >
            Join Our Programs
          </Button>
        </div>
      </div>
    </section>
  );
};
