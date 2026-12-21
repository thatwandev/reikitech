import { useEffect, useState } from "react";
import { SHOW_RECENT_TRAININGS } from "@/lib/site-config";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
  type CarouselApi,
} from "@/components/ui/carousel";

import bengkelAi from "@/assets/trainings/bengkel-ai-bersama-uni-awam-putrajaya.jpg";
import salesExecutive from "@/assets/trainings/sales-executive-ai-workshop-singapore.jpg";
import aiMasteryHr from "@/assets/trainings/ai-mastery-for-hr-kuala-lumpur.jpg";
import launchingCeremony from "@/assets/trainings/launching-ceremony-with-minister-of-education-kuala-lumpur.jpg";
import securityPublicTalk from "@/assets/trainings/security-public-talk-bangkok.jpg";

const photos = [
  { src: bengkelAi, caption: "BENGKEL AI BERSAMA UNI AWAM - PUTRAJAYA" },
  { src: salesExecutive, caption: "SALES EXECUTIVE AI WORKSHOP - SINGAPORE" },
  { src: aiMasteryHr, caption: "AI MASTERY FOR HR - KUALA LUMPUR" },
  { src: launchingCeremony, caption: "Launching Ceremony with Minister of Education - Kuala Lumpur" },
  { src: securityPublicTalk, caption: "SECURITY PUBLIC TALK - BANGKOK" },
];

export const Trainings = () => {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!api) return;
    setCurrent(api.selectedScrollSnap());
    api.on("select", () => setCurrent(api.selectedScrollSnap()));
  }, [api]);

  return (
    <section id="trainings" className="py-24 md:py-32 border-t border-border bg-secondary/20">
      <div className="container mx-auto px-6 md:px-10">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <div>
              <p className="eyebrow mb-3">{SHOW_RECENT_TRAININGS ? "03" : "02"} — Past Trainings</p>
              <h2 className="font-display text-5xl md:text-6xl">In The Room<span className="text-primary">.</span></h2>
            </div>
            <p className="font-serif-display italic text-muted-foreground max-w-md">
              Moments from past training programmes, advisory sessions, and corporate engagements.
            </p>
          </div>

          <Carousel setApi={setApi} opts={{ loop: true, align: "start" }} className="w-full">
            <CarouselContent>
              {photos.map((p, i) => (
                <CarouselItem key={i} className="md:basis-2/3 lg:basis-1/2">
                  <figure className="border border-border bg-background">
                    <div className="aspect-[4/3] overflow-hidden bg-secondary">
                      <img
                        src={p.src}
                        alt={p.caption}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <figcaption className="px-5 py-4 text-xs tracking-[0.18em] uppercase text-foreground/70 border-t border-border">
                      {p.caption}
                    </figcaption>
                  </figure>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden md:flex -left-6 bg-background border-border text-foreground hover:bg-primary hover:text-primary-foreground" />
            <CarouselNext className="hidden md:flex -right-6 bg-background border-border text-foreground hover:bg-primary hover:text-primary-foreground" />
          </Carousel>

          <div className="flex justify-center gap-2 mt-8">
            {photos.map((_, i) => (
              <button
                key={i}
                aria-label={`Go to slide ${i + 1}`}
                onClick={() => api?.scrollTo(i)}
                className={`h-[2px] transition-all ${i === current ? "w-10 bg-primary" : "w-5 bg-foreground/20"}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
