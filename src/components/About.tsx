export const About = () => {
  return (
    <section id="about" className="py-24 md:py-32 bg-secondary/30">
      <div className="container mx-auto px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Tech-Integrated <span className="text-primary">Resilience</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Bridging the gap between mental wellness and technological advancement for Malaysian youth
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-background rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
              <div className="text-5xl mb-4">🎯</div>
              <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
              <p className="text-muted-foreground leading-relaxed">
                We combine traditional wellness practices with cutting-edge AI literacy to prepare Malaysian youth for tomorrow's challenges.
              </p>
            </div>

            <div className="bg-background rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
              <div className="text-5xl mb-4">💡</div>
              <h3 className="text-2xl font-bold mb-4">Our Approach</h3>
              <p className="text-muted-foreground leading-relaxed">
                True resilience in the digital age comes from understanding both yourself and the technology that shapes our world.
              </p>
            </div>

            <div className="bg-background rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
              <div className="text-5xl mb-4">🚀</div>
              <h3 className="text-2xl font-bold mb-4">Our Impact</h3>
              <p className="text-muted-foreground leading-relaxed">
                Building a generation that's not just prepared for the AI revolution—they're leading it with mindfulness and purpose.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
