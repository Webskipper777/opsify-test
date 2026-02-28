import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { usePageContent } from "@/hooks/usePageContent";
import BlockRenderer from "@/components/BlockRenderer";
import { Loader2 } from "lucide-react";

const FALLBACK_HTML = `<h1>Datenschutzerklärung</h1>
<h2>1. Verantwortlicher</h2>
<p>Opsify DGTL<br>Inhaber: Mike (Mykhailo) Opsify<br>E-Mail: mike@opsify.biz</p>
<h2>2. Überblick</h2>
<p>Diese Datenschutzerklärung informiert Sie darüber, wie wir Ihre personenbezogenen Daten erheben, verwenden und schützen, wenn Sie unsere Website besuchen und unsere Dienstleistungen nutzen. Wir verpflichten uns zum Schutz Ihrer Privatsphäre gemäß der EU-Datenschutz-Grundverordnung (DSGVO) und dem österreichischen Datenschutzgesetz (DSG).</p>
<h2>3. Erhobene Daten</h2>
<p>Wir können folgende Arten personenbezogener Daten erheben:</p>
<ul><li>Name, E-Mail-Adresse und Telefonnummer (wenn Sie uns kontaktieren oder ein Formular ausfüllen)</li><li>Firmenname und Berufsbezeichnung</li><li>Technische Daten wie IP-Adresse, Browsertyp und Betriebssystem</li><li>Nutzungsdaten einschließlich besuchter Seiten und Verweildauer auf unserer Website</li></ul>
<h2>4. Zweck der Datenverarbeitung</h2>
<p>Ihre personenbezogenen Daten werden zu folgenden Zwecken verarbeitet:</p>
<ul><li>Beantwortung Ihrer Anfragen und Erbringung unserer Dienstleistungen</li><li>Verbesserung unserer Website und Benutzererfahrung</li><li>Erfüllung gesetzlicher Verpflichtungen</li><li>Versand relevanter Informationen über unsere Dienstleistungen (nur mit Ihrer Einwilligung)</li></ul>
<h2>5. Rechtsgrundlage</h2>
<p>Wir verarbeiten Ihre personenbezogenen Daten auf Grundlage von: Ihrer Einwilligung (Art. 6 Abs. 1 lit. a DSGVO), Vertragserfüllung (Art. 6 Abs. 1 lit. b DSGVO), gesetzlichen Verpflichtungen (Art. 6 Abs. 1 lit. c DSGVO) und berechtigten Interessen (Art. 6 Abs. 1 lit. f DSGVO).</p>
<h2>6. Speicherdauer</h2>
<p>Wir speichern Ihre personenbezogenen Daten nur so lange, wie es für die Erfüllung der Zwecke, für die sie erhoben wurden, erforderlich ist, oder wie es die geltenden Gesetze und Vorschriften verlangen.</p>
<h2>7. Ihre Rechte</h2>
<p>Gemäß der DSGVO haben Sie folgende Rechte:</p>
<ul><li>Recht auf Auskunft über Ihre personenbezogenen Daten</li><li>Recht auf Berichtigung unrichtiger Daten</li><li>Recht auf Löschung („Recht auf Vergessenwerden")</li><li>Recht auf Einschränkung der Verarbeitung</li><li>Recht auf Datenübertragbarkeit</li><li>Recht auf Widerspruch gegen die Verarbeitung</li><li>Recht auf Widerruf der Einwilligung jederzeit</li></ul>
<p>Um eines dieser Rechte auszuüben, kontaktieren Sie uns bitte unter mike@opsify.biz.</p>
<h2>8. Cookies</h2>
<p>Unsere Website kann Cookies verwenden, um Ihr Surferlebnis zu verbessern. Sie können Ihren Browser so konfigurieren, dass er Cookies ablehnt oder Sie benachrichtigt, wenn Cookies gesendet werden.</p>
<h2>9. Drittanbieterdienste</h2>
<p>Wir können Drittanbieterdienste (z. B. Analyse, Hosting) nutzen, die Daten in unserem Auftrag verarbeiten. Diese Anbieter sind vertraglich verpflichtet, Ihre Daten zu schützen und nur nach unseren Anweisungen zu verarbeiten.</p>
<h2>10. Kontakt & Aufsichtsbehörde</h2>
<p>Bei Fragen zu dieser Datenschutzerklärung kontaktieren Sie uns unter mike@opsify.biz.</p>
<p>Sie haben außerdem das Recht, eine Beschwerde bei der Österreichischen Datenschutzbehörde einzureichen: <a href="https://www.dsb.gv.at" target="_blank" rel="noopener noreferrer">www.dsb.gv.at</a></p>`;

const Datenschutz = () => {
  const { data: page, isLoading } = usePageContent("datenschutz");

  const hasBlocks = page?.blocks && page.blocks.length > 0;

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-6 py-16">
        <div className="flex items-center justify-between mb-8">
          <Button variant="ghost" size="sm" asChild>
            <Link to="/">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Zurück zur Startseite
            </Link>
          </Button>
          <Button variant="outline" size="sm" asChild>
            <Link to="/data-privacy">English</Link>
          </Button>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-12"><Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /></div>
        ) : hasBlocks ? (
          <BlockRenderer blocks={page!.blocks} />
        ) : (
          <>
            <h1 className="text-4xl font-bold text-foreground mb-8">Datenschutzerklärung</h1>
            <div
              className="space-y-6 text-muted-foreground leading-relaxed [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-foreground [&_h2]:mb-2 [&_a]:text-primary [&_a]:hover:underline [&_ul]:list-disc [&_ul]:list-inside [&_ul]:mt-2 [&_ul]:space-y-1"
              dangerouslySetInnerHTML={{ __html: FALLBACK_HTML }}
            />
          </>
        )}
      </div>
    </div>
  );
};

export default Datenschutz;
