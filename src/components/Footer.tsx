import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Linkedin } from "lucide-react";
import { Button } from "./ui/button";
import { useSiteSettings } from "@/hooks/useSiteSettings";

const defaultFooterLinks = [
  { href: "#", label: "Home" },
  { href: "#solutions", label: "Solutions" },
  { href: "#technologies", label: "Technologies" },
  { href: "#process", label: "Process" },
  { href: "#reviews", label: "Projects" },
];

const Footer = () => {
  const { data: settings } = useSiteSettings();

  const { data: dbFooterItems } = useQuery({
    queryKey: ["footer-nav-items"],
    queryFn: async () => {
      const { data, error } = await supabase.from("footer_nav_items").select("*").eq("visible", true).order("sort_order");
      if (error) throw error;
      return data;
    },
    staleTime: 5 * 60 * 1000,
  });

  const footerLinks = dbFooterItems?.length
    ? dbFooterItems.map(i => ({ href: i.anchor, label: i.label }))
    : defaultFooterLinks;

  const footerText = settings?.footer_text ?? "Simplifying your business operations through strategy and automation.";
  const linkedinUrl = settings?.linkedin_url ?? "https://www.linkedin.com/in/denys-fakhriian/";
  const linkedinVisible = settings?.linkedin_visible ?? true;

  return (
    <footer className="py-16 border-t border-border/50">
      <div className="section-container">
        <div className="grid md:grid-cols-3 gap-8 md:gap-12 mb-8 md:mb-12">
          <div className="md:col-span-2">
            {settings?.footer_logo_url ? (
              <a href="#" className="mb-4 inline-block"><img src={settings.footer_logo_url} alt="Logo" className="h-10" /></a>
            ) : (
              <a href="#" className="text-2xl font-bold text-foreground mb-4 inline-block">Opsify<span className="text-primary"> DGTL</span></a>
            )}
            <p className="text-muted-foreground max-w-sm mb-6">{footerText}</p>
            {linkedinVisible && (
              <div className="flex flex-wrap gap-3">
                <Button variant="outline" size="sm" asChild>
                  <a href={linkedinUrl} target="_blank" rel="noopener noreferrer"><Linkedin className="w-4 h-4" />LinkedIn</a>
                </Button>
              </div>
            )}
          </div>
          <div>
            <h4 className="font-semibold text-foreground mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.label}><a href={link.href} className="text-muted-foreground hover:text-primary transition-colors">{link.label}</a></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-border/50 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-sm">© {new Date().getFullYear()} Opsify DGTL. All rights reserved.</p>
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
