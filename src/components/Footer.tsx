export const Footer = () => {
  return (
    <footer className="bg-charcoal text-misty py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold text-primary mb-4">Reiki Solutions</h3>
              <p className="text-misty/80">
                Empowering Malaysian youth through mental wellness and AI readiness.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4 text-white">Quick Links</h4>
              <ul className="space-y-2">
                <li>
                  <a href="#about" className="text-misty/80 hover:text-primary transition-colors">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#programs" className="text-misty/80 hover:text-primary transition-colors">
                    Programs
                  </a>
                </li>
                <li>
                  <a href="#ai-tools" className="text-misty/80 hover:text-primary transition-colors">
                    AI Tools
                  </a>
                </li>
                <li>
                  <a href="#contact" className="text-misty/80 hover:text-primary transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-white">Connect With Us</h4>
              <p className="text-misty/80 mb-2">
                Email: hello@reikisolutions.my
              </p>
              <p className="text-misty/80">
                Phone: +60 3-1234 5678
              </p>
            </div>
          </div>

          <div className="border-t border-misty/20 pt-8 text-center text-misty/60 text-sm">
            <p>&copy; {new Date().getFullYear()} Reiki Solutions. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};
