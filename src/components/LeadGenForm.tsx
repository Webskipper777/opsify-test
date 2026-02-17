import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";
import { toast } from "@/hooks/use-toast";
import type { CountryCode } from "libphonenumber-js";

const serviceOptions = [
  { id: "sales-operations", label: "Sales Operations" },
  { id: "marketing-operations", label: "Marketing Operations" },
  { id: "service-operations", label: "Service Operations" },
  { id: "production-operations", label: "Production Operations" },
  { id: "ai-implementation", label: "AI Implementation" },
  { id: "integration", label: "Integration" },
  { id: "other", label: "Other" },
];

const LeadGenForm = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState<string | undefined>();
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [notes, setNotes] = useState("");
  const [defaultCountry, setDefaultCountry] = useState<CountryCode>("US");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetch("https://ipapi.co/json/")
      .then((res) => res.json())
      .then((data) => {
        if (data.country_code) {
          setDefaultCountry(data.country_code as CountryCode);
        }
      })
      .catch(() => setDefaultCountry("US"));
  }, []);

  const handleServiceToggle = (serviceId: string) => {
    setSelectedServices((prev) =>
      prev.includes(serviceId)
        ? prev.filter((id) => id !== serviceId)
        : [...prev, serviceId]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName.trim() || !lastName.trim() || !email.trim()) {
      toast({ title: "Missing required fields", description: "Please fill in all required fields.", variant: "destructive" });
      return;
    }
    setIsSubmitting(true);
    setTimeout(() => {
      toast({ title: "Request submitted!", description: "You'll be contacted within 24 hours to schedule your consultation." });
      setFirstName(""); setLastName(""); setEmail(""); setPhone(undefined); setSelectedServices([]); setNotes("");
      setIsSubmitting(false);
    }, 1000);
  };

  return (
    <section id="booking" className="py-16 relative">
      <div className="section-container max-w-2xl">
        <div className="text-center mb-10">
          <h2 className="section-title mb-4">Book a Free Consultation</h2>
          <p className="section-subtitle mx-auto">
            Book a free consultation and get a quick operational diagnostic for your agency.
          </p>
        </div>

        <div className="card-glow p-5 md:p-10">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="fn" className="text-foreground">First Name <span className="text-destructive">*</span></Label>
                <Input id="fn" placeholder="John" value={firstName} onChange={(e) => setFirstName(e.target.value)} required className="bg-background border-border" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="ln" className="text-foreground">Last Name <span className="text-destructive">*</span></Label>
                <Input id="ln" placeholder="Doe" value={lastName} onChange={(e) => setLastName(e.target.value)} required className="bg-background border-border" />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="em" className="text-foreground">Email Address <span className="text-destructive">*</span></Label>
              <Input id="em" type="email" placeholder="john@company.com" value={email} onChange={(e) => setEmail(e.target.value)} required className="bg-background border-border" />
            </div>

            <div className="space-y-2">
              <Label className="text-foreground">Phone Number</Label>
              <PhoneInput international defaultCountry={defaultCountry} value={phone} onChange={setPhone} placeholder="Enter phone number" className="phone-input-custom" />
            </div>

            <div className="space-y-3">
              <Label className="text-foreground">Services Interested In</Label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {serviceOptions.map((service) => (
                  <div key={service.id} className="flex items-center space-x-2">
                    <Checkbox id={`form-${service.id}`} checked={selectedServices.includes(service.id)} onCheckedChange={() => handleServiceToggle(service.id)} />
                    <Label htmlFor={`form-${service.id}`} className="text-sm font-normal text-muted-foreground cursor-pointer">{service.label}</Label>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="notes" className="text-foreground">Notes</Label>
              <Textarea id="notes" placeholder="Describe your current challenges..." value={notes} onChange={(e) => setNotes(e.target.value)} rows={3} className="bg-background border-border resize-none" />
            </div>

            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? "Submitting..." : "Submit Request"}
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default LeadGenForm;
