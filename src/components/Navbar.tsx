import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import BookingDialog from "./BookingDialog";

const navLinks = [
  { href: "#solutions", label: "Solutions" },
  { href: "#technologies", label: "Technologies" },
  { href: "#process", label: "Process" },
  { href: "#reviews", label: "Projects" },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-background/90 backdrop-blur-lg border-b border-border/50">
      <div className="section-container">
        <nav className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#" className="text-2xl font-bold text-foreground">
            Opsify<span className="text-primary"> DGTL</span>
          </a>

          {/* Navigation Links */}
          <ul className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-muted-foreground hover:text-primary transition-colors">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* CTA Button */}
          <div className="hidden md:block">
            <BookingDialog>
              <Button variant="default" size="default">
                Book Free Audit
              </Button>
            </BookingDialog>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden text-foreground"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden pb-6 space-y-4 animate-fade-in">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="block text-muted-foreground hover:text-primary transition-colors py-2"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <BookingDialog>
              <Button variant="default" size="default" className="w-full">
                Book Free Audit
              </Button>
            </BookingDialog>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
