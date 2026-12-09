"use client";

import { useEffect, useState } from "react";
import { CalendarCheck, MessageCircle } from "lucide-react";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { WHATSAPP_MESSAGES } from "@/lib/clinic-config";

export function StickyWhatsAppBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 360);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Desktop subtle floating pill */}
      <div
        className={`fixed right-6 bottom-6 z-40 hidden transition-all duration-300 md:block ${
          visible
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        <WhatsAppLink
          message={WHATSAPP_MESSAGES.sticky}
          location="sticky_desktop_pill"
          className="inline-flex items-center gap-2.5 rounded-full bg-[#234E46] px-5 py-3.5 text-[15px] font-bold text-[#F9F7F3] shadow-[0_14px_34px_rgba(35,78,70,0.28)] ring-1 ring-[#F9F7F3]/15 transition-all hover:bg-[#1a3b35] hover:shadow-[0_18px_40px_rgba(35,78,70,0.36)]"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#C86D44] opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#C86D44]" />
          </span>
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          Falar no WhatsApp
        </WhatsAppLink>
      </div>

      {/* Mobile thumb-zone sticky conversion bar */}
      <div
        className={`fixed inset-x-0 bottom-0 z-40 border-t border-[#234E46]/12 bg-[#F9F7F3]/95 px-4 py-3 shadow-[0_-8px_28px_rgba(31,41,39,0.08)] backdrop-blur-md transition-transform duration-300 md:hidden ${
          visible ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
          <WhatsAppLink
            message={WHATSAPP_MESSAGES.sticky}
            location="sticky_mobile_bar"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#C86D44] px-4 py-2.5 text-[15px] font-bold text-white shadow-sm active:bg-[#A95632]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            WhatsApp
          </WhatsAppLink>
          <a
            href="#agendamento"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#234E46] bg-[#F9F7F3] px-4 py-2.5 text-[15px] font-bold text-[#234E46] active:bg-[#EFECE6]"
          >
            <CalendarCheck className="h-4 w-4" aria-hidden="true" />
            Agendar
          </a>
        </div>
      </div>
    </>
  );
}
