export const Footer = () => {
  return (
    <footer className="bg-card border-t border-border py-16">
      <div className="container mx-auto px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            <div>
              <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Reiki Solutions
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Empowering Malaysian youth through mental wellness and AI readiness.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4 text-lg">Quick Links</h4>
              <ul className="space-y-3">
                <li>
                  <a href="#about" className="text-muted-foreground hover:text-primary transition-colors">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#programs" className="text-muted-foreground hover:text-primary transition-colors">
                    Programs
                  </a>
                </li>
                <li>
                  <a href="#ai-tools" className="text-muted-foreground hover:text-primary transition-colors">
                    AI Tools
                  </a>
                </li>
                <li>
                  <a href="#contact" className="text-muted-foreground hover:text-primary transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-lg">Connect With Us</h4>
              <div className="space-y-3">
                <p className="text-muted-foreground">
                  <span className="font-medium">Email:</span> hello@reikisolutions.my
                </p>
                <p className="text-muted-foreground">
                  <span className="font-medium">Phone:</span> +60 3-1234 5678
                </p>
              </div>
            </div>
          </div>

          <div className="border-t border-border pt-8 text-center text-muted-foreground text-sm">
            <p>&copy; {new Date().getFullYear()} Reiki Solutions. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};
