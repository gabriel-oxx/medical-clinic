"use client";

import type { ReactNode } from "react";
import { buildWhatsAppUrl } from "@/lib/clinic-config";

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
  }
}

interface WhatsAppLinkProps {
  message: string;
  location: string;
  className?: string;
  children: ReactNode;
  ariaLabel?: string;
}

export function WhatsAppLink({
  message,
  location,
  className,
  children,
  ariaLabel,
}: WhatsAppLinkProps) {
  const href = buildWhatsAppUrl(message);

  const handleClick = () => {
    if (typeof window !== "undefined") {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: "click_whatsapp",
        cta_location: location,
      });
    }
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      aria-label={ariaLabel}
      className={className}
    >
      {children}
    </a>
  );
}
