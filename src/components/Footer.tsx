import { Instagram, Youtube, Facebook, Heart } from "lucide-react";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-card py-16 border-t border-border">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="font-display text-2xl mb-4">
              <span className="text-gold-gradient">Eternal</span>
              <span className="text-foreground"> Love </span>
              <span className="text-gold-gradient">Clicks</span>
            </h3>
            <p className="font-body text-foreground/70 leading-relaxed mb-6">
              Capturing timeless moments with cinematic elegance. Your love
              story, our passion.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 border border-primary/30 flex items-center justify-center hover:bg-primary hover:border-primary transition-all duration-300 group"
              >
                <Instagram className="w-4 h-4 text-primary group-hover:text-primary-foreground" />
              </a>
              <a
                href="#"
                className="w-10 h-10 border border-primary/30 flex items-center justify-center hover:bg-primary hover:border-primary transition-all duration-300 group"
              >
                <Youtube className="w-4 h-4 text-primary group-hover:text-primary-foreground" />
              </a>
              <a
                href="#"
                className="w-10 h-10 border border-primary/30 flex items-center justify-center hover:bg-primary hover:border-primary transition-all duration-300 group"
              >
                <Facebook className="w-4 h-4 text-primary group-hover:text-primary-foreground" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-xl text-foreground mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {["Home", "Gallery", "About", "Services", "Contact"].map(
                (link) => (
                  <li key={link}>
                    <a
                      href={`#${link.toLowerCase()}`}
                      className="font-body text-foreground/70 hover:text-primary transition-colors duration-300"
                    >
                      {link}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display text-xl text-foreground mb-6">
              Our Services
            </h4>
            <ul className="space-y-3">
              {[
                "Wedding Photography",
                "Cinematic Films",
                "Pre-Wedding Shoots",
                "Traditional Ceremonies",
                "Couple Portraits",
              ].map((service) => (
                <li key={service}>
                  <span className="font-body text-foreground/70">
                    {service}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent mb-8" />

        {/* Copyright */}
        <div className="text-center">
          <p className="font-body text-foreground/50 flex items-center justify-center gap-2">
            © {currentYear} Eternal Love Clicks. Made with{" "}
            <Heart className="w-4 h-4 text-primary fill-primary" /> by Archin
          </p>
        </div>
      </div>
    </footer>
  );
};
