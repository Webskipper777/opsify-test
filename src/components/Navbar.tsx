import { Button } from "@/components/ui/button";
import BookingDialog from "./BookingDialog";

const Navbar = () => {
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
            <li>
              <a href="#services" className="text-muted-foreground hover:text-primary transition-colors">
                Services
              </a>
            </li>
            <li>
              <a href="#process" className="text-muted-foreground hover:text-primary transition-colors">
                Process
              </a>
            </li>
            <li>
              <a href="#results" className="text-muted-foreground hover:text-primary transition-colors">
                Results
              </a>
            </li>
            <li>
              <a href="#testimonials" className="text-muted-foreground hover:text-primary transition-colors">
                Testimonials
              </a>
            </li>
          </ul>

          {/* CTA Button */}
          <BookingDialog>
            <Button variant="default" size="default">
              Book a Call
            </Button>
          </BookingDialog>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
