const pillars = [
  {
    n: "01",
    title: "Mastery",
    text: "Deep expertise in AI systems, enterprise technology, and organisational change. We go beyond surface-level training to build lasting capability.",
  },
  {
    n: "02",
    title: "Precision",
    text: "Every consultation is tailored. No generic frameworks. No off-the-shelf solutions. Your challenges demand specific, intelligent responses.",
  },
  {
    n: "03",
    title: "Transformation",
    text: "We measure success in organisational shifts — in teams that think differently and systems that perform beyond expectation.",
  },
];

export const About = () => {
  return (
    <section id="about" className="py-24 md:py-32 border-t border-border">
      <div className="container mx-auto px-6 md:px-10">
        <div className="max-w-6xl mx-auto">
          <p className="eyebrow mb-3">01 — Brand Story</p>
          <h2 className="font-display text-5xl md:text-6xl lg:text-7xl mb-16">About Reiki<span className="text-primary">.</span></h2>

          <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-start">
            <div className="space-y-6">
              <h3 className="font-serif-display text-2xl md:text-3xl text-foreground leading-snug">
                The intelligence your organisation needs, delivered with precision.
              </h3>
              <p className="text-foreground/70 font-light leading-relaxed">
                Reiki Consulting bridges the gap between cutting-edge artificial intelligence and real-world corporate application. We don't just consult — we transform how organisations think, operate, and compete in an AI-first world.
              </p>
              <p className="text-foreground/70 font-light leading-relaxed">
                Our name carries intention. <span className="text-primary">Reiki</span> — a discipline of channelled energy and focused mastery — mirrors our approach: purposeful, considered, and deeply effective. We bring that same philosophy to every AI training programme, technical consultation, and IT strategy engagement.
              </p>
              <p className="text-foreground/70 font-light leading-relaxed">
                We serve corporate decision-makers, technical teams, and executives who understand that the future belongs to those who act with clarity — not those who chase hype.
              </p>
            </div>

            <div className="space-y-6">
              {pillars.map((p) => (
                <div key={p.n} className="relative border border-border p-6 md:p-8 overflow-hidden">
                  <span className="absolute left-0 top-0 bottom-0 w-[3px] bg-primary" />
                  <div className="font-display text-5xl text-primary/15 leading-none mb-2">{p.n}</div>
                  <div className="text-xs tracking-[0.2em] uppercase text-primary mb-2">{p.title}</div>
                  <p className="text-sm text-foreground/60 font-light leading-relaxed">{p.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
