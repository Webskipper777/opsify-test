import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { usePageContent } from "@/hooks/usePageContent";
import BlockRenderer from "@/components/BlockRenderer";
import { Loader2 } from "lucide-react";

const FALLBACK_HTML = `<h1>Impressum</h1>
<h2>Angaben gemäß § 5 ECG und § 25 MedienG</h2>
<p>Opsify DGTL<br>Inhaber: Mike (Mykhailo) Opsify<br>Einzelunternehmen</p>
<h2>Kontakt</h2>
<p>E-Mail: mike@opsify.biz<br>LinkedIn: <a href="https://www.linkedin.com/in/denys-fakhriian/" target="_blank" rel="noopener noreferrer">linkedin.com/in/denys-fakhriian</a></p>
<h2>Unternehmensgegenstand</h2>
<p>IT-Dienstleistungen, Beratung und Automatisierung von Geschäftsprozessen.</p>
<h2>Anwendbare Rechtsvorschriften</h2>
<p>Gewerbeordnung (GewO), E-Commerce-Gesetz (ECG), Mediengesetz (MedienG).</p>
<h2>Haftungsausschluss</h2>
<h3>Haftung für Inhalte</h3>
<p>Die Inhalte unserer Seiten wurden mit größter Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität der Inhalte können wir jedoch keine Gewähr übernehmen. Als Diensteanbieter sind wir gemäß § 7 Abs. 1 ECG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Eine Verpflichtung zur Überwachung übermittelter oder gespeicherter fremder Informationen besteht jedoch nicht.</p>
<h3>Haftung für Links</h3>
<p>Unser Angebot enthält Links zu externen Webseiten Dritter, auf deren Inhalte wir keinen Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich.</p>
<h2>Urheberrecht</h2>
<p>Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem österreichischen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers.</p>
<h2>Streitschlichtung</h2>
<p>Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit: <a href="https://ec.europa.eu/consumers/odr" target="_blank" rel="noopener noreferrer">https://ec.europa.eu/consumers/odr</a>. Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.</p>`;

const Impressum = () => {
  const { data: page, isLoading } = usePageContent("impressum");

  const hasBlocks = page?.blocks && page.blocks.length > 0;

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-6 py-16">
        <Button variant="ghost" size="sm" asChild className="mb-8">
          <Link to="/">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Zurück zur Startseite
          </Link>
        </Button>

        {isLoading ? (
          <div className="flex justify-center py-12"><Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /></div>
        ) : hasBlocks ? (
          <BlockRenderer blocks={page!.blocks} />
        ) : (
          <>
            <h1 className="text-4xl font-bold text-foreground mb-8">Impressum</h1>
            <div
              className="space-y-6 text-muted-foreground leading-relaxed [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-foreground [&_h2]:mb-2 [&_h3]:font-medium [&_h3]:text-foreground [&_h3]:mt-3 [&_h3]:mb-1 [&_a]:text-primary [&_a]:hover:underline"
              dangerouslySetInnerHTML={{ __html: FALLBACK_HTML }}
            />
          </>
        )}
      </div>
    </div>
  );
};

export default Impressum;
