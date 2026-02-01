import { Mail } from "lucide-react";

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
              <li><a href="#services" className="text-muted-foreground hover:text-primary transition-colors">Services</a></li>
              <li><a href="#process" className="text-muted-foreground hover:text-primary transition-colors">Process</a></li>
              <li><a href="#results" className="text-muted-foreground hover:text-primary transition-colors">Results</a></li>
              <li><a href="#testimonials" className="text-muted-foreground hover:text-primary transition-colors">Testimonials</a></li>
            </ul>
          </div>
        </div>

        {/* Contact */}
        <div className="pt-8 border-t border-border/50 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} Opsify DGTL. All rights reserved.
          </p>
          <a 
            href="mailto:mike@opsify.biz" 
            className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
          >
            <Mail className="w-4 h-4 text-primary" />
            mike@opsify.biz
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
