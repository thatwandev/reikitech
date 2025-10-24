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
    <section id="programs" className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Our <span className="text-accent">Programs</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Comprehensive programs designed to equip Malaysian youth with the skills and mindset for thriving in the AI era
            </p>
          </div>
          
          <div className="grid lg:grid-cols-3 gap-8">
            {programs.map((program, index) => (
              <div
                key={index}
                className="group bg-card rounded-3xl p-8 border border-border shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className={`${program.iconColor} mb-6 inline-flex p-5 bg-secondary/50 rounded-2xl group-hover:scale-110 transition-transform duration-300`}>
                  <program.icon size={36} strokeWidth={1.5} />
                </div>
                <h3 className="text-2xl font-bold mb-4">
                  {program.title}
                </h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {program.description}
                </p>
                <div className="space-y-3 pt-4 border-t border-border">
                  {program.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start">
                      <span className={`${program.iconColor} mr-3 mt-0.5 font-bold`}>✓</span>
                      <span className="text-sm text-muted-foreground">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
