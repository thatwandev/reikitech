import { Button } from "@/components/ui/button";

export const Hero = () => {
  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="hero" className="relative bg-background pt-32 pb-24 md:pt-40 md:pb-32">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
          <div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Empowering{" "}
              <span className="text-primary">Malaysian Youth</span>{" "}
              Through{" "}
              <span className="text-accent">Wellness & AI</span>
            </h1>
            <p className="text-lg md:text-xl mb-10 text-muted-foreground leading-relaxed max-w-xl">
              Building resilient, tech-savvy young minds ready for the digital future through mental wellness and AI literacy programs.
            </p>
            <div className="flex gap-4">
              <Button
                onClick={scrollToContact}
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground text-lg px-8 py-6 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                Join Our Programs
              </Button>
              <Button
                onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
                variant="outline"
                size="lg"
                className="text-lg px-8 py-6 rounded-full border-2 hover:bg-secondary transition-all duration-300"
              >
                Learn More
              </Button>
            </div>
          </div>
          <div className="hidden lg:flex justify-center items-center">
            <div className="relative w-full aspect-square max-w-lg">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-accent/20 to-coral/20 rounded-[3rem] animate-float"></div>
              <div className="absolute inset-8 bg-background rounded-[2.5rem] flex items-center justify-center shadow-2xl">
                <div className="text-center p-8">
                  <div className="text-7xl mb-6">🧘‍♀️</div>
                  <h3 className="text-3xl font-bold mb-3">Wellness</h3>
                  <div className="text-6xl mb-3">+</div>
                  <div className="text-7xl mb-6">🤖</div>
                  <h3 className="text-3xl font-bold">Technology</h3>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
