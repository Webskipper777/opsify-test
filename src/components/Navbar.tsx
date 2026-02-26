import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import BookingDialog from "./BookingDialog";
import { useSiteSettings } from "@/hooks/useSiteSettings";

const defaultNavLinks = [
  { href: "#solutions", label: "Solutions" },
  { href: "#technologies", label: "Technologies" },
  { href: "#process", label: "Process" },
  { href: "#reviews", label: "Projects" },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { data: settings } = useSiteSettings();

  const { data: dbNavItems } = useQuery({
    queryKey: ["nav-items"],
    queryFn: async () => {
      const { data, error } = await supabase.from("nav_items").select("*").eq("visible", true).order("sort_order");
      if (error) throw error;
      return data;
    },
    staleTime: 5 * 60 * 1000,
  });

  const regularLinks = dbNavItems?.length
    ? dbNavItems.filter(i => !i.is_cta).map(i => ({ href: i.anchor, label: i.label }))
    : defaultNavLinks;

  const ctaItem = dbNavItems?.find(i => i.is_cta);
  const ctaLabel = ctaItem?.label ?? "Book Free Audit";

  return (
    <header className="sticky top-0 z-50 bg-background/90 backdrop-blur-lg border-b border-border/50">
      <div className="section-container">
        <nav className="flex items-center justify-between h-20">
          {settings?.logo_url ? (
            <a href="#"><img src={settings.logo_url} alt="Logo" className="h-10" /></a>
          ) : (
            <a href="#" className="text-2xl font-bold text-foreground">Opsify<span className="text-primary"> DGTL</span></a>
          )}

          <ul className="hidden md:flex items-center gap-10">
            {regularLinks.map((link) => (
              <li key={link.href}><a href={link.href} className="text-muted-foreground hover:text-primary transition-colors">{link.label}</a></li>
            ))}
          </ul>

          <div className="hidden md:block">
            <BookingDialog><Button variant="default" size="default">{ctaLabel}</Button></BookingDialog>
          </div>

          <button className="md:hidden text-foreground" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>

        {mobileOpen && (
          <div className="md:hidden pb-6 space-y-4 animate-fade-in">
            {regularLinks.map((link) => (
              <a key={link.href} href={link.href} className="block text-muted-foreground hover:text-primary transition-colors py-2" onClick={() => setMobileOpen(false)}>{link.label}</a>
            ))}
            <BookingDialog><Button variant="default" size="default" className="w-full">{ctaLabel}</Button></BookingDialog>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
