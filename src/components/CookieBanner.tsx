import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const CookieBanner = () => {
  const [visible, setVisible] = useState(() => !localStorage.getItem("cookie-consent"));

  if (!visible) return null;

  const handle = (choice: "accepted" | "declined") => {
    localStorage.setItem("cookie-consent", choice);
    setVisible(false);
  };

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-lg rounded-lg border bg-card text-card-foreground shadow-lg p-5">
      <h3 className="text-base font-semibold mb-2">Cookie Settings</h3>
      <p className="text-sm text-muted-foreground mb-3">
        We use cookies to provide you with the best possible experience on our website. Some cookies are required for the website to function, while others help us improve the website.{" "}
        <Link to="/data-privacy" className="underline text-primary">Learn more</Link>
      </p>
      <div className="flex gap-2 justify-end">
        <Button variant="outline" size="sm" onClick={() => handle("declined")}>Decline</Button>
        <Button size="sm" onClick={() => handle("accepted")}>Accept All</Button>
      </div>
    </div>
  );
};

export default CookieBanner;
