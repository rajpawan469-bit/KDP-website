"use client";

import { useEffect, useState } from "react";

export default function CookieConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("kdp-cookie-consent");
    if (!consent) {
      setTimeout(() => setVisible(true), 2000);
    }
  }, []);

  const accept = () => {
    localStorage.setItem("kdp-cookie-consent", "accepted");
    setVisible(false);
  };

  const decline = () => {
    localStorage.setItem("kdp-cookie-consent", "declined");
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-[100] bg-bg-dark border-t border-white/10">
      <div className="container-wide py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <p className="font-body text-sm text-white/70 max-w-2xl leading-relaxed">
          We use cookies to enhance your experience, analyse site traffic, and personalise content.
          By clicking &ldquo;Accept&rdquo;, you consent to our use of cookies.{" "}
          <a href="/privacy-policy" className="text-accent underline hover:text-accent-light">
            Learn more
          </a>
        </p>
        <div className="flex gap-3 flex-shrink-0">
          <button
            onClick={decline}
            className="font-body text-xs font-medium text-white/50 hover:text-white border border-white/20 px-5 py-2.5 transition-colors duration-200"
          >
            Decline
          </button>
          <button
            onClick={accept}
            className="font-body text-xs font-semibold bg-accent text-primary px-5 py-2.5 hover:bg-accent-light transition-colors duration-200"
          >
            Accept All
          </button>
        </div>
      </div>
    </div>
  );
}
