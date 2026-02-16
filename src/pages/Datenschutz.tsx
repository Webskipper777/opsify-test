import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const Datenschutz = () => {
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

        <h1 className="text-4xl font-bold text-foreground mb-8">Datenschutzerklärung</h1>

        <div className="space-y-6 text-muted-foreground leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-foreground mb-2">1. Verantwortlicher</h2>
            <p>
              Opsify DGTL<br />
              Inhaber: Mike (Mykhailo) Opsify<br />
              E-Mail: mike@opsify.biz
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-2">2. Überblick</h2>
            <p>
              Diese Datenschutzerklärung informiert Sie darüber, wie wir Ihre personenbezogenen Daten erheben, verwenden 
              und schützen, wenn Sie unsere Website besuchen und unsere Dienstleistungen nutzen. Wir verpflichten uns 
              zum Schutz Ihrer Privatsphäre gemäß der EU-Datenschutz-Grundverordnung (DSGVO) und dem österreichischen 
              Datenschutzgesetz (DSG).
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-2">3. Erhobene Daten</h2>
            <p>Wir können folgende Arten personenbezogener Daten erheben:</p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>Name, E-Mail-Adresse und Telefonnummer (wenn Sie uns kontaktieren oder ein Formular ausfüllen)</li>
              <li>Firmenname und Berufsbezeichnung</li>
              <li>Technische Daten wie IP-Adresse, Browsertyp und Betriebssystem</li>
              <li>Nutzungsdaten einschließlich besuchter Seiten und Verweildauer auf unserer Website</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-2">4. Zweck der Datenverarbeitung</h2>
            <p>Ihre personenbezogenen Daten werden zu folgenden Zwecken verarbeitet:</p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>Beantwortung Ihrer Anfragen und Erbringung unserer Dienstleistungen</li>
              <li>Verbesserung unserer Website und Benutzererfahrung</li>
              <li>Erfüllung gesetzlicher Verpflichtungen</li>
              <li>Versand relevanter Informationen über unsere Dienstleistungen (nur mit Ihrer Einwilligung)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-2">5. Rechtsgrundlage</h2>
            <p>
              Wir verarbeiten Ihre personenbezogenen Daten auf Grundlage von: Ihrer Einwilligung (Art. 6 Abs. 1 lit. a DSGVO), 
              Vertragserfüllung (Art. 6 Abs. 1 lit. b DSGVO), gesetzlichen Verpflichtungen (Art. 6 Abs. 1 lit. c DSGVO) 
              und berechtigten Interessen (Art. 6 Abs. 1 lit. f DSGVO).
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-2">6. Speicherdauer</h2>
            <p>
              Wir speichern Ihre personenbezogenen Daten nur so lange, wie es für die Erfüllung der Zwecke, für die sie 
              erhoben wurden, erforderlich ist, oder wie es die geltenden Gesetze und Vorschriften verlangen.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-2">7. Ihre Rechte</h2>
            <p>Gemäß der DSGVO haben Sie folgende Rechte:</p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>Recht auf Auskunft über Ihre personenbezogenen Daten</li>
              <li>Recht auf Berichtigung unrichtiger Daten</li>
              <li>Recht auf Löschung („Recht auf Vergessenwerden")</li>
              <li>Recht auf Einschränkung der Verarbeitung</li>
              <li>Recht auf Datenübertragbarkeit</li>
              <li>Recht auf Widerspruch gegen die Verarbeitung</li>
              <li>Recht auf Widerruf der Einwilligung jederzeit</li>
            </ul>
            <p className="mt-2">
              Um eines dieser Rechte auszuüben, kontaktieren Sie uns bitte unter mike@opsify.biz.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-2">8. Cookies</h2>
            <p>
              Unsere Website kann Cookies verwenden, um Ihr Surferlebnis zu verbessern. Sie können Ihren Browser so 
              konfigurieren, dass er Cookies ablehnt oder Sie benachrichtigt, wenn Cookies gesendet werden.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-2">9. Drittanbieterdienste</h2>
            <p>
              Wir können Drittanbieterdienste (z. B. Analyse, Hosting) nutzen, die Daten in unserem Auftrag verarbeiten. 
              Diese Anbieter sind vertraglich verpflichtet, Ihre Daten zu schützen und nur nach unseren Anweisungen zu verarbeiten.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-2">10. Kontakt & Aufsichtsbehörde</h2>
            <p>
              Bei Fragen zu dieser Datenschutzerklärung kontaktieren Sie uns unter mike@opsify.biz.
            </p>
            <p className="mt-2">
              Sie haben außerdem das Recht, eine Beschwerde bei der Österreichischen Datenschutzbehörde einzureichen:{" "}
              <a
                href="https://www.dsb.gv.at"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                www.dsb.gv.at
              </a>
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Datenschutz;
