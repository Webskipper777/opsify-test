import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "How long does it take to implement an automation?",
    answer: "Most automation projects take between 2–6 weeks depending on complexity. We deliver working systems in stages, so you start seeing value early — often within the first week.",
  },
  {
    question: "Do I need technical knowledge to work with you?",
    answer: "Not at all. We handle all the technical work and provide tailored onboarding with live or recorded training so your team can confidently use every system we build.",
  },
  {
    question: "What tools and platforms do you work with?",
    answer: "We work with a wide range of tools including n8n, HubSpot, Asana, Make, Zapier, Salesforce, Notion, OpenAI, Claude, and many more. We adapt to your existing tech stack or recommend the best fit.",
  },
  {
    question: "How do you measure the success of a project?",
    answer: "Before implementation, we define clear success metrics together — time saved, leads generated, revenue impact, error reduction, etc. Every system is tracked against these KPIs.",
  },
  {
    question: "What happens after go-live? Do you offer ongoing support?",
    answer: "Yes. After go-live we stay available for fine-tuning, troubleshooting, and support. We also offer ongoing retainer packages for teams that want continuous optimization.",
  },
];

const FAQ = () => {
  return (
    <section className="py-24 relative bg-background/50">
      <div className="section-container max-w-3xl">
        <div className="text-center mb-16">
          <h2 className="section-title mb-4">Frequently Asked Questions</h2>
          <p className="section-subtitle mx-auto">
            Everything you need to know before getting started.
          </p>
        </div>

        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="card-glow px-6 border border-border rounded-2xl"
            >
              <AccordionTrigger className="text-foreground text-left font-semibold hover:text-primary transition-colors py-5">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed pb-5">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default FAQ;
