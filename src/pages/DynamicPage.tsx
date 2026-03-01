import { useParams } from "react-router-dom";
import { usePageContent } from "@/hooks/usePageContent";
import BlockRenderer from "@/components/BlockRenderer";
import { Loader2, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import NotFound from "./NotFound";

// Fallback HTML for known slugs when CMS has no blocks
import ImpressumPage from "./Impressum";
import DataPrivacyPage from "./DataPrivacy";
import DatenschutzPage from "./Datenschutz";

const KNOWN_PAGES: Record<string, React.ComponentType> = {
  impressum: ImpressumPage,
  "data-privacy": DataPrivacyPage,
  datenschutz: DatenschutzPage,
};

const DynamicPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const { data: page, isLoading } = usePageContent(slug ?? "");

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex justify-center items-center">
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  // Page not found or not published
  if (!page) {
    // Check if it's a known page with a fallback component — but since usePageContent
    // already filters by is_published, if page is null it means unpublished or missing
    return <NotFound />;
  }

  // If CMS page has blocks, render them
  if (page.blocks && page.blocks.length > 0) {
    return (
      <div className="min-h-screen bg-background">
        <div className="max-w-3xl mx-auto px-6 py-16">
          <Button variant="ghost" size="sm" asChild className="mb-8">
            <Link to="/">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Link>
          </Button>
          <BlockRenderer blocks={page.blocks} />
        </div>
      </div>
    );
  }

  // Published page but no blocks — use known fallback component
  const FallbackComponent = KNOWN_PAGES[slug ?? ""];
  if (FallbackComponent) {
    return <FallbackComponent />;
  }

  // Published but empty and no fallback
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-6 py-16">
        <Button variant="ghost" size="sm" asChild className="mb-8">
          <Link to="/">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Link>
        </Button>
        <p className="text-muted-foreground">This page has no content yet.</p>
      </div>
    </div>
  );
};

export default DynamicPage;
