"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Clock, MessageCircle } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { WHATSAPP_MESSAGES } from "@/lib/clinic-config";

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-all duration-300 ${
        scrolled
          ? "border-[#234E46]/12 bg-[#F9F7F3]/95 shadow-[0_6px_24px_rgba(31,41,39,0.05)] backdrop-blur-md"
          : "border-[#234E46]/8 bg-[#F9F7F3]/90 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 sm:px-6 lg:px-8">
        <Link
          href="/"
          aria-label="Auris Odontologia Digital — Início"
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#234E46] focus-visible:ring-offset-2 rounded-lg"
        >
          <BrandMark variant="light" />
        </Link>

        <nav
          aria-label="Navegação da página"
          className="hidden items-center gap-7 lg:flex"
        >
          <a
            href="#tratamentos"
            className="text-sm font-medium text-[#1F2927]/85 transition-colors hover:text-[#234E46]"
          >
            Tratamentos
          </a>
          <a
            href="#diferenciais"
            className="text-sm font-medium text-[#1F2927]/85 transition-colors hover:text-[#234E46]"
          >
            Diferenciais
          </a>
          <a
            href="#duvidas"
            className="text-sm font-medium text-[#1F2927]/85 transition-colors hover:text-[#234E46]"
          >
            Dúvidas
          </a>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EFECE6] px-3 py-1.5 text-xs font-semibold text-[#234E46]">
            <Clock className="h-3.5 w-3.5 text-[#A95632]" aria-hidden="true" />
            Setor Bueno • Até 21h
          </span>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#agendamento"
            className={`hidden items-center justify-center rounded-xl px-5 py-2.5 text-[15px] font-bold transition-all sm:inline-flex ${
              scrolled
                ? "bg-[#C86D44] text-white shadow-sm hover:bg-[#A95632]"
                : "bg-[#234E46] text-[#F9F7F3] hover:bg-[#1a3b35]"
            }`}
          >
            Agendar Consulta
          </a>

          <WhatsAppLink
            message={WHATSAPP_MESSAGES.hero}
            location="header_mobile"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#C86D44] px-4 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#A95632] sm:hidden"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            WhatsApp
          </WhatsAppLink>
        </div>
      </div>
    </header>
  );
}
