import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Lightbulb, Sparkles } from "lucide-react";

export const AITools = () => {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  const generateIdea = (type: "wellness" | "tech") => {
    setIsGenerating(true);
    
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
      setIsGenerating(false);
    }, 1000);
  };

  return (
    <section id="ai-tools" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-charcoal">
            AI Idea Incubator
          </h2>
          <p className="text-center text-foreground/70 mb-12">
            Explore how AI can address real challenges in mental wellness and education for Malaysian youth
          </p>

          <div className="bg-card rounded-3xl p-8 shadow-xl">
            <div className="mb-6">
              <label className="block text-sm font-medium mb-2 text-card-foreground">
                Tell us about a challenge you want to solve
              </label>
              <Textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="e.g., I struggle with managing stress during exams, or I want to help my community learn about AI..."
                className="min-h-[120px] rounded-2xl resize-none"
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <Button
                onClick={() => generateIdea("wellness")}
                disabled={isGenerating}
                className="flex-1 bg-primary hover:bg-primary/90 rounded-2xl py-6"
              >
                <Lightbulb className="mr-2" size={20} />
                Generate Wellness Solution
              </Button>
              <Button
                onClick={() => generateIdea("tech")}
                disabled={isGenerating}
                className="flex-1 bg-accent hover:bg-accent/90 rounded-2xl py-6"
              >
                <Sparkles className="mr-2" size={20} />
                Generate Tech Innovation
              </Button>
            </div>

            {output && (
              <div className="border-2 border-primary rounded-2xl p-6 bg-primary/5">
                <h3 className="text-sm font-semibold mb-2 text-primary flex items-center">
                  <Sparkles className="mr-2" size={16} />
                  AI-Generated Idea
                </h3>
                <p className="text-card-foreground/90">{output}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
