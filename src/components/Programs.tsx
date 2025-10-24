import { Brain, Sparkles, Laptop } from "lucide-react";

const programs = [
  {
    icon: Brain,
    title: "Digital Resilience Workshops",
    description: "Learn mindfulness techniques and stress management strategies designed for the digital age. Build emotional intelligence while navigating social media, online learning, and virtual communities.",
    color: "border-primary",
    iconColor: "text-primary",
    features: [
      "Stress management for digital life",
      "Mindful social media use",
      "Online boundary setting",
      "Digital detox strategies"
    ]
  },
  {
    icon: Sparkles,
    title: "Responsible AI Literacy",
    description: "Understand AI technologies, their ethical implications, and how to use them responsibly. Explore both opportunities and challenges of AI in Malaysian society and your future career.",
    color: "border-accent",
    iconColor: "text-accent",
    features: [
      "AI fundamentals & applications",
      "Ethics & bias awareness",
      "Critical thinking about AI",
      "Future-ready skills development"
    ]
  },
  {
    icon: Laptop,
    title: "Mindful Tech Creation",
    description: "Combine creativity with technology to build solutions that matter. Learn to develop apps, websites, and AI tools with a focus on positive social impact and mental wellness.",
    color: "border-coral",
    iconColor: "text-coral",
    features: [
      "Project-based learning",
      "Human-centered design",
      "Wellness tech development",
      "Portfolio building"
    ]
  }
];

export const Programs = () => {
  return (
    <section id="programs" className="py-20 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-charcoal">
            Our Programs
          </h2>
          <p className="text-center text-foreground/70 mb-12 max-w-2xl mx-auto">
            Comprehensive programs designed to equip Malaysian youth with the skills and mindset for thriving in the AI era
          </p>
          
          <div className="grid md:grid-cols-3 gap-8">
            {programs.map((program, index) => (
              <div
                key={index}
                className={`bg-card rounded-3xl p-8 border-2 ${program.color} shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2`}
              >
                <div className={`${program.iconColor} mb-6 inline-block p-4 bg-background rounded-2xl`}>
                  <program.icon size={32} />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-card-foreground">
                  {program.title}
                </h3>
                <p className="text-card-foreground/80 mb-6">
                  {program.description}
                </p>
                <ul className="space-y-2">
                  {program.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start text-sm text-card-foreground/70">
                      <span className={`${program.iconColor} mr-2 mt-1`}>✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
