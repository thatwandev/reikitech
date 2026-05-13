import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import logo from "@/assets/reiki-tech-logo.png";

const STORAGE_KEY = "reiki_email_popup_v1";

const emailSchema = z
  .string()
  .trim()
  .email({ message: "Please enter a valid email address." })
  .max(254, { message: "Email is too long." });

export const EmailPopup = () => {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.localStorage.getItem(STORAGE_KEY)) return;
    const t = setTimeout(() => setOpen(true), 1500);
    return () => clearTimeout(t);
  }, []);

  const close = () => {
    setOpen(false);
    try {
      window.localStorage.setItem(STORAGE_KEY, "dismissed");
    } catch {
      /* ignore */
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = emailSchema.safeParse(email);
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Invalid email.");
      return;
    }
    setError(null);

    // Persist the captured email locally so you can wire it to your CRM/ESP later.
    try {
      const existing = JSON.parse(window.localStorage.getItem("reiki_email_subscribers") || "[]");
      window.localStorage.setItem(
        "reiki_email_subscribers",
        JSON.stringify([...existing, { email: parsed.data, ts: Date.now() }])
      );
      window.localStorage.setItem(STORAGE_KEY, "subscribed");
    } catch {
      /* ignore */
    }

    setSubmitted(true);
    setTimeout(() => setOpen(false), 2000);
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 animate-fade-in">
      <button
        aria-label="Close"
        onClick={close}
        className="absolute inset-0 bg-background/80 backdrop-blur-sm"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="email-popup-title"
        className="relative w-full max-w-md bg-card border border-border p-8 md:p-10 shadow-2xl"
      >
        <button
          aria-label="Close popup"
          onClick={close}
          className="absolute top-3 right-3 p-2 text-foreground/60 hover:text-primary transition-colors"
        >
          <X size={18} />
        </button>

        <img src={logo} alt="Reiki Tech" className="h-10 w-10 object-contain dark:invert mb-6" />
        <p className="eyebrow mb-3">Stay Informed</p>
        <h3 id="email-popup-title" className="font-display text-3xl md:text-4xl mb-3">
          Insights From <span className="text-primary">Reiki.</span>
        </h3>
        <p className="font-serif-display italic text-muted-foreground mb-6 text-sm">
          Receive occasional updates on AI strategy, training, and corporate technology.
        </p>

        {submitted ? (
          <div className="border border-primary/40 bg-primary/10 p-4 text-sm text-primary text-center">
            ✓ Thank you. You're on the list.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3" noValidate>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              required
              maxLength={254}
              className="w-full bg-background border border-border px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
            />
            {error && <p className="text-xs text-destructive">{error}</p>}
            <Button
              type="submit"
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground rounded-none py-6 tracking-[0.25em] uppercase text-xs font-semibold"
            >
              Subscribe
            </Button>
            <button
              type="button"
              onClick={close}
              className="w-full text-[11px] tracking-[0.2em] uppercase text-muted-foreground hover:text-foreground pt-1"
            >
              No thanks
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
