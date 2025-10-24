import { useState } from "react";
import { Button } from "@/components/ui/button";

export const AITools = () => {
  const [userInput, setUserInput] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [activeType, setActiveType] = useState<"wellness" | "tech">("wellness");

  const handleGenerate = (type: "wellness" | "tech") => {
    setLoading(true);
    setActiveType(type);
    
    setTimeout(() => {
      if (type === "wellness") {
        const ideas = [
          "Create a mindfulness app that sends personalized meditation reminders based on your daily schedule and stress patterns.",
          "Design a digital wellness tracker that monitors screen time and suggests outdoor activities when usage is high.",
          "Develop a peer support platform connecting Malaysian youth facing similar mental health challenges.",
          "Build a gratitude journal app with AI-powered insights about your emotional patterns over time.",
          "Create a virtual mental wellness coach chatbot trained on culturally relevant Malaysian context."
        ];
        setOutput(ideas[Math.floor(Math.random() * ideas.length)]);
      } else {
        const ideas = [
          "Develop an AI tutor that adapts to Malaysian education curriculum and provides personalized learning paths.",
          "Create a language learning app that uses AI to help preserve and teach Malaysian indigenous languages.",
          "Build an AI-powered career guidance platform tailored to Malaysian job market trends and opportunities.",
          "Design a smart agriculture assistant for young farmers using AI to optimize crop yields sustainably.",
          "Create an AI art generator that produces artwork inspired by Malaysian culture and heritage."
        ];
        setOutput(ideas[Math.floor(Math.random() * ideas.length)]);
      }
      setLoading(false);
    }, 1000);
  };

  return (
    <section id="ai-tools" className="py-24 md:py-32 bg-gradient-to-br from-secondary/30 via-background to-secondary/30">
      <div className="container mx-auto px-6 md:px-12">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              AI Idea <span className="text-coral">Incubator</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Explore how AI can help solve wellness challenges and create tech innovations for your community
            </p>
          </div>

          <div className="bg-card rounded-3xl p-8 md:p-12 shadow-2xl border border-border">
            <label htmlFor="challenge" className="block text-lg font-semibold mb-4">
              Describe your challenge or idea:
            </label>
            <textarea
              id="challenge"
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              className="w-full h-40 p-6 rounded-2xl border-2 border-border focus:border-primary focus:outline-none resize-none bg-background text-foreground transition-all"
              placeholder="Example: How can we help students manage exam stress better?"
            />

            <div className="grid sm:grid-cols-2 gap-4 mt-8">
              <Button
                onClick={() => handleGenerate("wellness")}
                disabled={loading || !userInput.trim()}
                className="bg-primary hover:bg-primary/90 text-primary-foreground py-7 rounded-2xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              >
                {loading && activeType === "wellness" ? (
                  <span className="flex items-center gap-2">
                    <span className="animate-spin">⚡</span> Generating...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    💡 Wellness Solution
                  </span>
                )}
              </Button>
              
              <Button
                onClick={() => handleGenerate("tech")}
                disabled={loading || !userInput.trim()}
                className="bg-accent hover:bg-accent/90 text-accent-foreground py-7 rounded-2xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              >
                {loading && activeType === "tech" ? (
                  <span className="flex items-center gap-2">
                    <span className="animate-spin">⚡</span> Generating...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    🚀 Tech Innovation
                  </span>
                )}
              </Button>
            </div>

            {output && (
              <div className="mt-8 p-8 rounded-2xl bg-secondary/50 border-2 border-primary/30 animate-fade-in">
                <h3 className="font-bold text-2xl mb-4 flex items-center gap-2">
                  {activeType === "wellness" ? "💡 Wellness Solution" : "🚀 Tech Innovation"}
                </h3>
                <div className="text-muted-foreground whitespace-pre-wrap leading-relaxed text-lg">
                  {output}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
