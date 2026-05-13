import logo from "@/assets/reiki-tech-logo.png";

export const Footer = () => {
  return (
    <footer className="border-t border-border py-14 bg-background">
      <div className="container mx-auto px-6 md:px-10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="flex items-center gap-3">
            <img src={logo} alt="Reiki Tech" className="h-8 w-8 object-contain dark:invert" />
            <span className="font-display text-lg tracking-widest">REIKI<span className="text-primary">.</span></span>
          </div>
          <p className="text-xs tracking-[0.2em] uppercase text-muted-foreground">
            Where Intelligence Meets Strategy
          </p>
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Reiki Consulting. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
