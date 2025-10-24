import { useState } from "react";
import { Button } from "@/components/ui/button";

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: "", email: "", message: "" });
    
    setTimeout(() => {
      setSubmitted(false);
    }, 5000);
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-6 md:px-12">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Get In <span className="text-primary">Touch</span>
            </h2>
            <p className="text-xl text-muted-foreground">
              Ready to empower your youth journey? Contact us to learn more about our programs.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="bg-card rounded-3xl p-8 md:p-12 shadow-2xl border border-border">
            <div className="mb-6">
              <label htmlFor="name" className="block text-sm font-semibold mb-3">
                Name
              </label>
              <input
                type="text"
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full p-4 rounded-2xl border-2 border-border focus:border-primary focus:outline-none bg-background text-foreground transition-all"
                required
                placeholder="Your name"
              />
            </div>

            <div className="mb-6">
              <label htmlFor="email" className="block text-sm font-semibold mb-3">
                Email
              </label>
              <input
                type="email"
                id="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full p-4 rounded-2xl border-2 border-border focus:border-primary focus:outline-none bg-background text-foreground transition-all"
                required
                placeholder="your.email@example.com"
              />
            </div>

            <div className="mb-8">
              <label htmlFor="message" className="block text-sm font-semibold mb-3">
                Message
              </label>
              <textarea
                id="message"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full h-40 p-4 rounded-2xl border-2 border-border focus:border-primary focus:outline-none resize-none bg-background text-foreground transition-all"
                required
                placeholder="Tell us about your interest in our programs..."
              />
            </div>

            <Button
              type="submit"
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-7 rounded-2xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
            >
              Send Message
            </Button>

            {submitted && (
              <div className="mt-6 p-6 bg-primary/10 border-2 border-primary rounded-2xl text-center animate-fade-in">
                <p className="text-primary font-semibold text-lg">
                  ✓ Terima kasih! We will get back to you shortly.
                </p>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};
