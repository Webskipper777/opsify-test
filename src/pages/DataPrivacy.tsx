import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const DataPrivacy = () => {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-6 py-16">
        <div className="flex items-center justify-between mb-8">
          <Button variant="ghost" size="sm" asChild>
            <Link to="/">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Link>
          </Button>
          <Button variant="outline" size="sm" asChild>
            <Link to="/datenschutz">Deutsch</Link>
          </Button>
        </div>

        <h1 className="text-4xl font-bold text-foreground mb-8">Data Privacy Policy</h1>

        <div className="space-y-6 text-muted-foreground leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-foreground mb-2">1. Data Controller</h2>
            <p>
              Opsify DGTL<br />
              Owner: Mike (Mykhailo) Opsify<br />
              Email: mike@opsify.biz
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-2">2. Overview</h2>
            <p>
              This privacy policy explains how we collect, use, and protect your personal data when you visit our website 
              and use our services. We are committed to protecting your privacy in accordance with the EU General Data 
              Protection Regulation (GDPR) and the Austrian Data Protection Act (DSG).
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-2">3. Data We Collect</h2>
            <p>We may collect the following types of personal data:</p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>Name, email address, and phone number (when you contact us or submit a form)</li>
              <li>Company name and job title</li>
              <li>Technical data such as IP address, browser type, and operating system</li>
              <li>Usage data including pages visited and time spent on our website</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-2">4. Purpose of Data Processing</h2>
            <p>Your personal data is processed for the following purposes:</p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>Responding to your inquiries and providing our services</li>
              <li>Improving our website and user experience</li>
              <li>Compliance with legal obligations</li>
              <li>Sending relevant information about our services (only with your consent)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-2">5. Legal Basis</h2>
            <p>
              We process your personal data based on: your consent (Art. 6(1)(a) GDPR), performance of a contract 
              (Art. 6(1)(b) GDPR), legal obligations (Art. 6(1)(c) GDPR), and legitimate interests (Art. 6(1)(f) GDPR).
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-2">6. Data Retention</h2>
            <p>
              We retain your personal data only for as long as necessary to fulfill the purposes for which it was 
              collected, or as required by applicable laws and regulations.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-2">7. Your Rights</h2>
            <p>Under the GDPR, you have the following rights:</p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>Right of access to your personal data</li>
              <li>Right to rectification of inaccurate data</li>
              <li>Right to erasure ("right to be forgotten")</li>
              <li>Right to restriction of processing</li>
              <li>Right to data portability</li>
              <li>Right to object to processing</li>
              <li>Right to withdraw consent at any time</li>
            </ul>
            <p className="mt-2">
              To exercise any of these rights, please contact us at mike@opsify.biz.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-2">8. Cookies</h2>
            <p>
              Our website may use cookies to enhance your browsing experience. You can configure your browser to reject 
              cookies or to alert you when cookies are being sent.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-2">9. Third-Party Services</h2>
            <p>
              We may use third-party services (e.g., analytics, hosting) that process data on our behalf. These 
              providers are contractually obligated to protect your data and process it only as instructed.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-2">10. Contact & Supervisory Authority</h2>
            <p>
              If you have questions about this privacy policy, contact us at mike@opsify.biz.
            </p>
            <p className="mt-2">
              You also have the right to lodge a complaint with the Austrian Data Protection Authority 
              (Österreichische Datenschutzbehörde):{" "}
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

export default DataPrivacy;
