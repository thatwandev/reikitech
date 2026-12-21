import { useMemo, useState } from "react";
import { Briefcase, ChevronDown, GraduationCap, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import {
  recentTrainingFilters,
  recentTrainings,
  type RecentTraining,
  type RecentTrainingCategory,
} from "@/data/recentTrainings";
import { buildWhatsAppUrl } from "@/lib/site-config";

const categoryIcon = (category: RecentTrainingCategory) =>
  category === "corporate" ? Briefcase : GraduationCap;

const TrainingCard = ({ training, index }: { training: RecentTraining; index: number }) => {
  const [open, setOpen] = useState(false);
  const Icon = categoryIcon(training.category);
  const number = String(index + 1).padStart(2, "0");

  return (
    <article className="relative border border-border bg-background overflow-hidden flex flex-col lg:min-h-[25rem]">
      <span className="absolute left-0 top-0 bottom-0 w-[3px] bg-primary" />
      {training.photo ? (
        <div className="aspect-[4/3] overflow-hidden bg-secondary border-b border-border">
          <img src={training.photo} alt={training.title} loading="lazy" className="w-full h-full object-cover" />
        </div>
      ) : null}
      <div className="p-6 md:p-8 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-4 mb-5">
          <div className="font-display text-5xl text-primary/15 leading-none">{number}</div>
          <div className="h-10 w-10 border border-border flex items-center justify-center text-primary">
            <Icon size={18} aria-hidden="true" />
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          <Badge
            variant="outline"
            className="rounded-none border-primary/40 text-primary font-medium tracking-[0.16em] uppercase text-[10px] px-2.5 py-1"
          >
            {training.organization}
          </Badge>
          <Badge
            variant="outline"
            className="rounded-none border-border text-foreground/70 font-medium tracking-[0.16em] uppercase text-[10px] px-2.5 py-1"
          >
            {training.categoryLabel}
          </Badge>
          {training.tools?.map((tool) => (
            <Badge
              key={tool}
              variant="outline"
              className="rounded-none border-border text-foreground/70 font-medium tracking-[0.16em] uppercase text-[10px] px-2.5 py-1 gap-1"
            >
              <Sparkles size={10} aria-hidden="true" />
              {tool}
            </Badge>
          ))}
        </div>

        <h3 className="font-display text-3xl md:text-4xl leading-none mb-3">{training.title}</h3>
        <p className="text-sm text-foreground/60 font-light leading-relaxed mb-4">{training.summary}</p>
        {training.date ? (
          <p className="text-[11px] tracking-[0.18em] uppercase text-muted-foreground mb-4">{training.date}</p>
        ) : null}

        <Collapsible open={open} onOpenChange={setOpen} className="mt-auto">
          <CollapsibleTrigger className="inline-flex items-center gap-2 text-[11px] tracking-[0.2em] uppercase text-primary hover:text-primary/80 transition-colors">
            {open ? "Hide details" : "View details"}
            <ChevronDown size={14} className={`transition-transform ${open ? "rotate-180" : ""}`} aria-hidden="true" />
          </CollapsibleTrigger>
          <CollapsibleContent className="pt-4">
            <div className="border-t border-border pt-4 space-y-2">
              <p className="text-[11px] tracking-[0.18em] uppercase text-primary">Audience / Focus</p>
              <p className="text-sm text-foreground/70 font-light leading-relaxed">{training.audience}</p>
            </div>
          </CollapsibleContent>
        </Collapsible>
      </div>
    </article>
  );
};

export const RecentTrainings = () => {
  const [filter, setFilter] = useState<"all" | RecentTrainingCategory>("all");

  const visible = useMemo(
    () => (filter === "all" ? recentTrainings : recentTrainings.filter((item) => item.category === filter)),
    [filter],
  );

  return (
    <section id="recent-trainings" className="py-24 md:py-32 border-t border-border">
      <div className="container mx-auto px-6 md:px-10">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
            <div>
              <p className="eyebrow mb-3">02 — Recent Trainings</p>
              <h2 className="font-display text-5xl md:text-6xl">
                Recent Work<span className="text-primary">.</span>
              </h2>
            </div>
            <p className="font-serif-display italic text-muted-foreground max-w-md">
              Three recent AI training engagements delivered for corporate and education audiences.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 mb-10" role="tablist" aria-label="Filter recent trainings">
            {recentTrainingFilters.map((item) => {
              const active = filter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(item.id)}
                  className={`px-4 py-2 text-[11px] tracking-[0.2em] uppercase border transition-colors ${
                    active
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border text-foreground/70 hover:text-primary hover:border-primary/50"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
            {visible.map((training, index) => (
              <TrainingCard key={training.id} training={training} index={index} />
            ))}
          </div>

          <div className="mt-16 pt-12 border-t border-border text-center">
            <p className="font-serif-display italic text-lg md:text-xl text-muted-foreground mb-8">
              Planning a similar session for your organisation? Start the conversation on WhatsApp.
            </p>
            <a href={buildWhatsAppUrl()} target="_blank" rel="noopener noreferrer">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-none px-10 py-7 tracking-[0.25em] uppercase text-xs font-semibold"
              >
                Contact Us On WhatsApp
              </Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
