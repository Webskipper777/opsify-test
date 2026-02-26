import { Check } from "lucide-react";

const defaultServiceDetails = [
  { title: "Agency Workflow Automation", accent: "primary", items: ["Lead capture, enrichment & qualification", "CRM automation (HubSpot, Salesforce & others)", "Client onboarding & internal handoffs", "Project & task automation (Asana & similar tools)", "IVR (voice recognition + replies)"] },
  { title: "AI & Advanced Systems", accent: "accent", items: ["AI agents for lead research, content, ads & ops", "Internal and client-facing chatbots", "Intelligent data processing", "Automated decision making systems"] },
  { title: "Custom Integrations & Products", accent: "primary", items: ["Custom API integrations", "Internal tools & dashboards", "Fast MVPs (e.g. internal tools or marketplaces)", "Legacy system connections"] },
];

interface ServicesDetailProps { data?: Record<string, any>; }

const ServicesDetail = ({ data }: ServicesDetailProps) => {
  const title = data?.title ?? "What Gets Automated for Agencies";
  const subtitle = data?.subtitle ?? "Deep dive into the core capabilities.";
  const serviceDetails = data?.groups?.length ? data.groups : defaultServiceDetails;

  return (
    <section id="technologies" className="py-16 relative bg-background/50">
      <div className="section-container">
        <div className="text-center mb-10">
          <h2 className="section-title mb-4">{title}</h2>
          <p className="section-subtitle mx-auto">{subtitle}</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8 mb-10">
          {serviceDetails.map((service: any, index: number) => (
            <div key={index} className={`card-glow p-5 md:p-8 border-t-4 ${service.accent === "accent" ? "border-t-accent" : "border-t-primary"}`}>
              <h3 className="text-xl font-semibold text-foreground mb-6">{service.title}</h3>
              <ul className="space-y-3">
                {(service.items || []).map((item: string, itemIndex: number) => (
                  <li key={itemIndex} className="flex items-start gap-3">
                    <Check className={`w-5 h-5 mt-0.5 flex-shrink-0 ${service.accent === "accent" ? "text-accent" : "text-primary"}`} />
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesDetail;
