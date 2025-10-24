export const About = () => {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-charcoal">
                Tech-Integrated Resilience
              </h2>
              <p className="text-lg mb-4 text-foreground/80">
                At Reiki Solutions, we bridge the gap between mental wellness and technological advancement. Our innovative approach combines traditional wellness practices with cutting-edge AI literacy to prepare Malaysian youth for tomorrow's challenges.
              </p>
              <p className="text-lg mb-4 text-foreground/80">
                We believe that true resilience in the digital age comes from understanding both yourself and the technology that shapes our world. Our programs are designed specifically for the unique needs and cultural context of Malaysian youth.
              </p>
              <p className="text-lg text-foreground/80">
                Through community-driven learning and hands-on experiences, we're building a generation that's not just prepared for the AI revolution—they're leading it with mindfulness and purpose.
              </p>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-3xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center overflow-hidden shadow-2xl">
                <div className="text-center p-8">
                  <div className="text-6xl mb-4">🧘‍♀️</div>
                  <h3 className="text-2xl font-bold text-charcoal mb-2">Wellness + Technology</h3>
                  <p className="text-foreground/70">Building resilient minds for tomorrow</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
