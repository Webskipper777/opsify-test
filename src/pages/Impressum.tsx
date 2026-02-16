import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const Impressum = () => {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-6 py-16">
        <Button variant="ghost" size="sm" asChild className="mb-8">
          <Link to="/">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Zurück zur Startseite
          </Link>
        </Button>

        <h1 className="text-4xl font-bold text-foreground mb-8">Impressum</h1>

        <div className="space-y-6 text-muted-foreground leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-foreground mb-2">Angaben gemäß § 5 ECG und § 25 MedienG</h2>
            <p>
              Opsify DGTL<br />
              Inhaber: Mike (Mykhailo) Opsify<br />
              Einzelunternehmen
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-2">Kontakt</h2>
            <p>
              E-Mail: mike@opsify.biz<br />
              LinkedIn:{" "}
              <a
                href="https://www.linkedin.com/in/denys-fakhriian/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                linkedin.com/in/denys-fakhriian
              </a>
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-2">Unternehmensgegenstand</h2>
            <p>IT-Dienstleistungen, Beratung und Automatisierung von Geschäftsprozessen.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-2">Anwendbare Rechtsvorschriften</h2>
            <p>Gewerbeordnung (GewO), E-Commerce-Gesetz (ECG), Mediengesetz (MedienG).</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-2">Haftungsausschluss</h2>
            <h3 className="font-medium text-foreground mt-3 mb-1">Haftung für Inhalte</h3>
            <p>
              Die Inhalte unserer Seiten wurden mit größter Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und 
              Aktualität der Inhalte können wir jedoch keine Gewähr übernehmen. Als Diensteanbieter sind wir gemäß § 7 Abs. 1 
              ECG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Eine Verpflichtung zur 
              Überwachung übermittelter oder gespeicherter fremder Informationen besteht jedoch nicht.
            </p>
            <h3 className="font-medium text-foreground mt-3 mb-1">Haftung für Links</h3>
            <p>
              Unser Angebot enthält Links zu externen Webseiten Dritter, auf deren Inhalte wir keinen Einfluss haben. 
              Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte der verlinkten 
              Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-2">Urheberrecht</h2>
            <p>
              Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem österreichischen 
              Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen 
              des Urheberrechtes bedürfen der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-2">Streitschlichtung</h2>
            <p>
              Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit:{" "}
              <a
                href="https://ec.europa.eu/consumers/odr"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                https://ec.europa.eu/consumers/odr
              </a>
              . Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer 
              Verbraucherschlichtungsstelle teilzunehmen.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Impressum;
