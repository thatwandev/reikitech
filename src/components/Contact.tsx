import { Button } from "@/components/ui/button";
import { buildWhatsAppUrl, SHOW_RECENT_TRAININGS } from "@/lib/site-config";

export const Contact = () => {
  return (
    <section id="contact" className="py-24 md:py-32 border-t border-border bg-secondary/20">
      <div className="container mx-auto px-6 md:px-10">
        <div className="max-w-3xl mx-auto text-center">
          <p className="eyebrow mb-3">{SHOW_RECENT_TRAININGS ? "05" : "04"} — Get In Touch</p>
          <h2 className="font-display text-5xl md:text-7xl mb-6">
            Train. Transform. <span className="text-primary">Lead.</span>
          </h2>
          <div className="hairline mx-auto mb-8" />
          <p className="font-serif-display italic text-lg md:text-xl text-muted-foreground mb-12">
            Ready to engage Reiki Consulting? Start the conversation directly on WhatsApp.
          </p>
          <a href={buildWhatsAppUrl()} target="_blank" rel="noopener noreferrer">
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-none px-12 py-7 tracking-[0.25em] uppercase text-xs font-semibold"
            >
              Contact Us On WhatsApp
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
};
