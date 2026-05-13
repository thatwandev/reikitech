import { Button } from "@/components/ui/button";
import logo from "@/assets/reiki-tech-logo.png";
import { buildWhatsAppUrl } from "@/lib/site-config";

export const Hero = () => {
  return (
    <section id="hero" className="relative pt-40 pb-28 md:pt-48 md:pb-40">
      <div className="container mx-auto px-6 md:px-10">
        <div className="max-w-5xl mx-auto text-center">
          <img src={logo} alt="Reiki Tech logo" className="h-20 w-20 md:h-24 md:w-24 object-contain dark:invert mx-auto mb-10" />
          <p className="eyebrow mb-6">Corporate AI · Technical Consulting · IT Advisory</p>
          <h1 className="font-display text-6xl md:text-8xl lg:text-9xl leading-[0.95] mb-8">
            Where <span className="font-serif-display italic font-normal text-primary normal-case tracking-normal">Intelligence</span><br />
            Meets Strategy.
          </h1>
          <div className="hairline mx-auto mb-8" />
          <p className="font-serif-display italic text-lg md:text-2xl text-muted-foreground max-w-2xl mx-auto mb-12">
            The intelligence your organisation needs, delivered with precision.
          </p>
          <a href={buildWhatsAppUrl()} target="_blank" rel="noopener noreferrer">
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-none px-10 py-7 tracking-[0.25em] uppercase text-xs font-semibold"
            >
              Contact Us
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
};
