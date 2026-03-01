import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";
import { toast } from "@/hooks/use-toast";
import type { CountryCode } from "libphonenumber-js";
import { sendWebhook } from "@/lib/sendWebhook";

interface LeadGenFormProps { data?: Record<string, any>; }

const LeadGenForm = ({ data }: LeadGenFormProps) => {
  const sectionTitle = data?.title ?? "Book a Free Consultation";
  const sectionSubtitle = data?.subtitle ?? "Book a free consultation and get a quick operational diagnostic for your agency.";

  const [formValues, setFormValues] = useState<Record<string, any>>({});
  const [defaultCountry, setDefaultCountry] = useState<CountryCode>("US");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { data: fields } = useQuery({
    queryKey: ["public-form-fields"],
    queryFn: async () => {
      const { data, error } = await supabase.from("form_fields").select("*").eq("visible", true).order("sort_order");
      if (error) throw error;
      return data;
    },
    staleTime: 5 * 60 * 1000,
  });

  useEffect(() => {
    fetch("https://ipapi.co/json/")
      .then((res) => res.json())
      .then((d) => { if (d.country_code) setDefaultCountry(d.country_code as CountryCode); })
      .catch(() => setDefaultCountry("US"));
  }, []);

  const setValue = (key: string, value: any) => setFormValues(prev => ({ ...prev, [key]: value }));

  const toggleMultiSelect = (key: string, option: string) => {
    setFormValues(prev => {
      const current = (prev[key] as string[]) || [];
      return { ...prev, [key]: current.includes(option) ? current.filter((o: string) => o !== option) : [...current, option] };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fields) return;

    // Validate required
    for (const f of fields) {
      if (f.required) {
        const v = formValues[f.label];
        if (!v || (typeof v === "string" && !v.trim()) || (Array.isArray(v) && v.length === 0)) {
          toast({ title: "Missing required field", description: `Please fill in "${f.label}"`, variant: "destructive" });
          return;
        }
      }
    }

    setIsSubmitting(true);
    const { error } = await supabase.from("form_submissions").insert({ data: formValues });
    setIsSubmitting(false);

    if (error) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    } else {
      toast({ title: "Request submitted!", description: "You'll be contacted within 24 hours to schedule your consultation." });
      sendWebhook(formValues);
      setFormValues({});
    }
  };

  // Fallback: if no fields in DB, render nothing special
  const hasFields = fields && fields.length > 0;

  return (
    <section id="booking" className="py-16 relative">
      <div className="section-container max-w-2xl">
        <div className="text-center mb-10">
          <h2 className="section-title mb-4">{sectionTitle}</h2>
          <p className="section-subtitle mx-auto">{sectionSubtitle}</p>
        </div>
        <div className="card-glow p-5 md:p-10">
          <form onSubmit={handleSubmit} className="space-y-5">
            {hasFields ? fields.map((field) => {
              const key = field.label;
              const val = formValues[key] ?? "";
              const options = (field.options && Array.isArray(field.options)) ? field.options as any[] : [];
              const getOptValue = (opt: any) => typeof opt === "object" ? (opt.id ?? opt.label) : String(opt);
              const getOptLabel = (opt: any) => typeof opt === "object" ? opt.label : String(opt);

              switch (field.field_type) {
                case "text":
                  return (
                    <div key={field.id} className="space-y-2">
                      <Label className="text-foreground">{field.label} {field.required && <span className="text-destructive">*</span>}</Label>
                      <Input placeholder={field.placeholder ?? ""} value={val} onChange={e => setValue(key, e.target.value)} className="bg-background border-border" />
                    </div>
                  );
                case "email":
                  return (
                    <div key={field.id} className="space-y-2">
                      <Label className="text-foreground">{field.label} {field.required && <span className="text-destructive">*</span>}</Label>
                      <Input type="email" placeholder={field.placeholder ?? ""} value={val} onChange={e => setValue(key, e.target.value)} className="bg-background border-border" />
                    </div>
                  );
                case "phone":
                  return (
                    <div key={field.id} className="space-y-2">
                      <Label className="text-foreground">{field.label} {field.required && <span className="text-destructive">*</span>}</Label>
                      <PhoneInput international defaultCountry={defaultCountry} value={val || undefined} onChange={(v) => setValue(key, v)} placeholder={field.placeholder ?? "Enter phone number"} className="phone-input-custom" />
                    </div>
                  );
                case "textarea":
                  return (
                    <div key={field.id} className="space-y-2">
                      <Label className="text-foreground">{field.label} {field.required && <span className="text-destructive">*</span>}</Label>
                      <Textarea placeholder={field.placeholder ?? ""} value={val} onChange={e => setValue(key, e.target.value)} rows={3} className="bg-background border-border resize-none" />
                    </div>
                  );
                case "checkbox":
                  return (
                    <div key={field.id} className="flex items-center space-x-2">
                      <Checkbox checked={!!val} onCheckedChange={v => setValue(key, v)} />
                      <Label className="text-sm font-normal text-muted-foreground cursor-pointer">{field.label} {field.required && <span className="text-destructive">*</span>}</Label>
                    </div>
                  );
                case "multi_select":
                  return (
                    <div key={field.id} className="space-y-3">
                      <Label className="text-foreground">{field.label} {field.required && <span className="text-destructive">*</span>}</Label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {options.map((opt: any) => (
                          <div key={getOptValue(opt)} className="flex items-center space-x-2">
                            <Checkbox checked={((formValues[key] as string[]) || []).includes(getOptValue(opt))} onCheckedChange={() => toggleMultiSelect(key, getOptValue(opt))} />
                            <Label className="text-sm font-normal text-muted-foreground cursor-pointer">{getOptLabel(opt)}</Label>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                case "single_select":
                  return (
                    <div key={field.id} className="space-y-3">
                      <Label className="text-foreground">{field.label} {field.required && <span className="text-destructive">*</span>}</Label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {options.map((opt: any) => (
                          <div key={getOptValue(opt)} className="flex items-center space-x-2">
                            <Checkbox checked={val === getOptValue(opt)} onCheckedChange={() => setValue(key, val === getOptValue(opt) ? "" : getOptValue(opt))} />
                            <Label className="text-sm font-normal text-muted-foreground cursor-pointer">{getOptLabel(opt)}</Label>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                default:
                  return null;
              }
            }) : (
              <p className="text-muted-foreground text-center">No form fields configured yet.</p>
            )}
            {hasFields && (
              <Button type="submit" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? "Submitting..." : "Submit Request"}
              </Button>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

export default LeadGenForm;
