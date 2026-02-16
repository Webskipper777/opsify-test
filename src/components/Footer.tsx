import { Linkedin, Mail } from "lucide-react";
import { Button } from "./ui/button";

const footerLinks = [
  { href: "#", label: "Home" },
  { href: "#solutions", label: "Solutions" },
  { href: "#technologies", label: "Technologies" },
  { href: "#process", label: "Process" },
  { href: "#reviews", label: "Projects" },
];

const Footer = () => {
  return (
    <footer className="py-16 border-t border-border/50">
      <div className="section-container">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <a href="#" className="text-2xl font-bold text-foreground mb-4 inline-block">
              Opsify<span className="text-primary"> DGTL</span>
            </a>
            <p className="text-muted-foreground max-w-sm mb-6">
              We are simplifying your business operations through strategy and automation.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button variant="outline" size="sm" asChild>
                <a
                  href="https://www.linkedin.com/in/denys-fakhriian/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Linkedin className="w-4 h-4" />
                  LinkedIn
                </a>
              </Button>
              <Button variant="outline" size="sm" asChild>
                <a href="mailto:mike@opsify.biz">
                  <Mail className="w-4 h-4" />
                  mike@opsify.biz
                </a>
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-muted-foreground hover:text-primary transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-border/50 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} Opsify DGTL. All rights reserved.
          </p>
          <div className="flex gap-4 text-sm">
            <a href="/impressum" className="text-muted-foreground hover:text-primary transition-colors">Impressum</a>
            <a href="/data-privacy" className="text-muted-foreground hover:text-primary transition-colors">Data Privacy</a>
            <a href="/datenschutz" className="text-muted-foreground hover:text-primary transition-colors">Datenschutz</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
