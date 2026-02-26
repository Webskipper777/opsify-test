import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const defaultFaqs = [
  { question: "How long does it take to implement an automation?", answer: "Most automation projects take between 2–6 weeks depending on complexity. Working systems are delivered in stages, so you start seeing value early — often within the first week." },
  { question: "Do I need technical knowledge to work with you?", answer: "Not at all. All technical work is handled for you, with tailored onboarding and live or recorded training so your team can confidently use every system built." },
  { question: "What tools and platforms do you work with?", answer: "Opsify DGTL works with a wide range of tools including n8n, HubSpot, Asana, Make, Zapier, Salesforce, Notion, OpenAI, Claude, and many more — adapting to your existing tech stack or recommending the best fit." },
  { question: "How do you measure the success of a project?", answer: "Before implementation, clear success metrics are defined together — time saved, leads generated, revenue impact, error reduction, etc. Every system is tracked against these KPIs." },
  { question: "What happens after go-live? Do you offer ongoing support?", answer: "Yes. After go-live, ongoing support is available for fine-tuning and troubleshooting. Retainer packages are also offered for teams that want continuous optimization." },
];

interface FAQProps { data?: Record<string, any>; }

const FAQ = ({ data }: FAQProps) => {
  const title = data?.title ?? "Frequently Asked Questions";
  const subtitle = data?.subtitle ?? "Everything you need to know before getting started.";
  const faqs = data?.items?.length ? data.items.filter((f: any) => f.visible !== false) : defaultFaqs;

  return (
    <section className="py-16 relative bg-background/50">
      <div className="section-container max-w-3xl">
        <div className="text-center mb-10">
          <h2 className="section-title mb-4">{title}</h2>
          <p className="section-subtitle mx-auto">{subtitle}</p>
        </div>
        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq: any, index: number) => (
            <AccordionItem key={index} value={`item-${index}`} className="card-glow px-6 border border-border rounded-2xl">
              <AccordionTrigger className="text-foreground text-left font-semibold hover:text-primary transition-colors py-5">{faq.question}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed pb-5">{faq.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default FAQ;
