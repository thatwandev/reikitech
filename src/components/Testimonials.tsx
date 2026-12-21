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

const testimonials = [
  {
    quote:
      "Reiki Consulting reframed how our leadership team thinks about AI. The training was sharp, tailored, and immediately actionable.",
    name: "ZULHAIDI A.",
    role: "Chief Information Security Officer",
    company: "EXIM Bank",
  },
  {
    quote:
      "Precise, considered, and refreshingly free of hype. Our technical teams left with real capability — not just slideware.",
    name: "Daniel L.",
    role: "Head of Engineering",
    company: "Logistics Group",
  },
  {
    quote:
      "Their IT advisory work helped us cut through years of legacy decisions. Strategy you can actually execute on.",
    name: "SYAKIRA YEOH",
    role: "Head, HR",
    company: "CIMA",
  },
  {
    quote:
      "The most thoughtful AI training programme we have run. Our executives still reference the frameworks months later.",
    name: "Rajiv S.",
    role: "Director of Transformation",
    company: "Energy Sector",
  },
];

export const Testimonials = () => {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!api) return;
    setCurrent(api.selectedScrollSnap());
    api.on("select", () => setCurrent(api.selectedScrollSnap()));
  }, [api]);

  return (
    <section id="testimonials" className="py-24 md:py-32 border-t border-border">
      <div className="container mx-auto px-6 md:px-10">
        <div className="max-w-4xl mx-auto text-center mb-14">
          <p className="eyebrow mb-3">{SHOW_RECENT_TRAININGS ? "04" : "03"} — Testimonials</p>
          <h2 className="font-display text-5xl md:text-6xl">In Their Words<span className="text-primary">.</span></h2>
        </div>

        <div className="max-w-4xl mx-auto">
          <Carousel setApi={setApi} opts={{ loop: true }} className="w-full">
            <CarouselContent>
              {testimonials.map((t, i) => (
                <CarouselItem key={i}>
                  <figure className="border border-border p-10 md:p-16 text-center bg-card">
                    <div className="font-serif-display text-6xl text-primary leading-none mb-6">“</div>
                    <blockquote className="font-serif-display italic text-xl md:text-2xl text-foreground/90 leading-relaxed mb-8">
                      {t.quote}
                    </blockquote>
                    <div className="hairline mx-auto mb-6" />
                    <figcaption>
                      <div className="text-sm tracking-[0.2em] uppercase text-primary">{t.name}</div>
                      <div className="text-xs tracking-[0.15em] uppercase text-muted-foreground mt-2">
                        {t.role} · {t.company}
                      </div>
                    </figcaption>
                  </figure>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden md:flex -left-6 bg-background border-border text-foreground hover:bg-primary hover:text-primary-foreground" />
            <CarouselNext className="hidden md:flex -right-6 bg-background border-border text-foreground hover:bg-primary hover:text-primary-foreground" />
          </Carousel>

          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, i) => (
              <button
                key={i}
                aria-label={`Go to testimonial ${i + 1}`}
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
