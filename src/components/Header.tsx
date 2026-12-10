import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";
import logo from "@/assets/reiki-tech-logo.png";
import { Button } from "@/components/ui/button";
import { buildWhatsAppUrl } from "@/lib/site-config";
import { ThemeToggle } from "@/components/ThemeToggle";

type NavItem = { label: string; section: string } | { label: string; to: string };

const links: NavItem[] = [
  { label: "Home", section: "hero" },
  { label: "About", section: "about" },
  { label: "Trainings", section: "trainings" },
  { label: "Testimonials", section: "testimonials" },
  { label: "Blog", to: "/blog" },
];

export const Header = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const close = () => setOpen(false);

  const onSection = (id: string) => {
    close();
    if (location.pathname === "/") {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      return;
    }
    navigate(id === "hero" ? "/" : `/#${id}`);
  };

  const itemClass = (active: boolean, mobile: boolean) =>
    mobile
      ? `block w-full text-left py-3 px-2 text-xs tracking-[0.2em] uppercase transition-colors ${
          active ? "text-primary" : "text-foreground/80 hover:text-primary"
        }`
      : `inline-flex items-center px-3 lg:px-4 py-2 text-xs tracking-[0.2em] uppercase transition-colors ${
          active ? "text-primary" : "text-foreground/70 hover:text-primary"
        }`;

  const renderItem = (item: NavItem, mobile: boolean) => {
    if ("to" in item) {
      const active = location.pathname === item.to || location.pathname.startsWith(`${item.to}/`);
      return (
        <Link
          key={item.label}
          to={item.to}
          onClick={close}
          aria-current={active ? "page" : undefined}
          className={itemClass(active, mobile)}
        >
          {item.label}
        </Link>
      );
    }

    return (
      <button
        key={item.label}
        type="button"
        onClick={() => onSection(item.section)}
        className={itemClass(false, mobile)}
      >
        {item.label}
      </button>
    );
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 border-b border-border ${open ? "bg-background" : "bg-background/85 backdrop-blur-lg"}`}>
      <nav className="container mx-auto px-6 md:px-10 py-4">
        <div className="flex items-center justify-between gap-6">
          <button type="button" onClick={() => onSection("hero")} className="flex items-center gap-3">
            <img src={logo} alt="Reiki Tech logo" className="h-9 w-9 object-contain dark:invert" />
            <span className="font-display text-xl tracking-widest text-foreground">REIKI<span className="text-primary">.</span></span>
          </button>

          <ul className="hidden md:flex items-center gap-1">
            {links.map((item) => (
              <li key={item.label}>{renderItem(item, false)}</li>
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
              type="button"
              className="md:hidden p-2 text-foreground"
              onClick={() => setOpen(!open)}
              aria-label="Toggle menu"
              aria-expanded={open}
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {open && (
          <div className="md:hidden mt-4 pb-4 space-y-1 border-t border-border pt-4 bg-background">
            {links.map((item) => renderItem(item, true))}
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
