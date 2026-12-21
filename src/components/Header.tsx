import { useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "@/assets/reiki-tech-logo.png";
import { Button } from "@/components/ui/button";
import { buildWhatsAppUrl } from "@/lib/site-config";
import { ThemeToggle } from "@/components/ThemeToggle";
import { SHOW_RECENT_TRAININGS } from "@/lib/site-config";

const links = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  ...(SHOW_RECENT_TRAININGS ? [{ id: "recent-trainings", label: "Recent" }] : []),
  { id: "trainings", label: "Trainings" },
  { id: "testimonials", label: "Testimonials" },
];

export const Header = () => {
  const [open, setOpen] = useState(false);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/85 backdrop-blur-lg border-b border-border">
      <nav className="container mx-auto px-6 md:px-10 py-4">
        <div className="flex items-center justify-between gap-6">
          <button onClick={() => scrollTo("hero")} className="flex items-center gap-3">
            <img src={logo} alt="Reiki Tech logo" className="h-9 w-9 object-contain dark:invert" />
            <span className="font-display text-xl tracking-widest text-foreground">REIKI<span className="text-primary">.</span></span>
          </button>

          <ul className="hidden md:flex items-center gap-1">
            {links.map((l) => (
              <li key={l.id}>
                <button
                  onClick={() => scrollTo(l.id)}
                  className="px-4 py-2 text-xs tracking-[0.2em] uppercase text-foreground/70 hover:text-primary transition-colors"
                >
                  {l.label}
                </button>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <a href={buildWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="hidden md:inline-flex">
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-none px-6 tracking-[0.2em] uppercase text-xs">
                Contact Us
              </Button>
            </a>
            <ThemeToggle />
            <button
              className="md:hidden p-2 text-foreground"
              onClick={() => setOpen(!open)}
              aria-label="Toggle menu"
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {open && (
          <div className="md:hidden mt-4 pb-4 space-y-1 border-t border-border pt-4">
            {links.map((l) => (
              <button
                key={l.id}
                onClick={() => scrollTo(l.id)}
                className="block w-full text-left py-3 px-2 text-xs tracking-[0.2em] uppercase text-foreground/80 hover:text-primary"
              >
                {l.label}
              </button>
            ))}
            <a href={buildWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="block pt-2">
              <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground rounded-none tracking-[0.2em] uppercase text-xs">
                Contact Us
              </Button>
            </a>
          </div>
        )}
      </nav>
    </header>
  );
};
