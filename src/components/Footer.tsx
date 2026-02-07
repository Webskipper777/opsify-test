import { Linkedin } from "lucide-react";

const footerLinks = [
  { href: "#", label: "Home" },
  { href: "#solutions", label: "Solutions" },
  { href: "#process", label: "Process" },
  { href: "#technologies", label: "Technologies" },
  { href: "#reviews", label: "Reviews" },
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
              We help agencies and businesses optimize operations through automated workflows — 
              delivering measurable results that matter.
            </p>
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
          <a
            href="https://www.linkedin.com/in/denys-fakhriian/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
          >
            <Linkedin className="w-5 h-5 text-primary" />
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
