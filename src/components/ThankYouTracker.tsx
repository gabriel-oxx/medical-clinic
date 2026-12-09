"use client";

import { useEffect } from "react";

interface ThankYouTrackerProps {
  treatment: string;
}

export function ThankYouTracker({ treatment }: ThankYouTrackerProps) {
  useEffect(() => {
    if (typeof window !== "undefined") {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: "generate_lead",
        treatment_interest: treatment,
        clinic_location: "setor_bueno_goiania",
      });
    }
  }, [treatment]);

  return null;
}
