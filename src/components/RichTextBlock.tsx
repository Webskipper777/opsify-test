const RichTextBlock = ({ data }: { data?: Record<string, any> }) => {
  const html = data?.html || "";
  if (!html) return null;

  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <div
        className="prose prose-lg max-w-none text-muted-foreground leading-relaxed [&_h1]:text-4xl [&_h1]:font-bold [&_h1]:text-foreground [&_h1]:mb-8 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-foreground [&_h2]:mb-2 [&_h3]:font-medium [&_h3]:text-foreground [&_a]:text-primary [&_a]:hover:underline [&_ul]:list-disc [&_ul]:list-inside [&_ol]:list-decimal [&_ol]:list-inside"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  );
};

export default RichTextBlock;
