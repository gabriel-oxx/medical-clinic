import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { ThankYouContent } from "@/components/ThankYouContent";

export const metadata: Metadata = {
  title: "Solicitação Recebida",
  description:
    "Sua solicitação de agendamento na Auris Odontologia Digital foi recebida.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function ObrigadoPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F9F7F3] text-[#1F2927]">
      <header className="border-b border-[#234E46]/10 bg-[#F9F7F3]">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-5 py-4 sm:px-6">
          <Link href="/" aria-label="Voltar para a página inicial da Auris">
            <BrandMark variant="light" />
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#234E46] hover:text-[#A95632]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Voltar ao site
          </Link>
        </div>
      </header>

      <main className="flex flex-1 items-center py-14 sm:py-20">
        <div className="mx-auto max-w-2xl px-5 sm:px-6">
          <ThankYouContent />
        </div>
      </main>
    </div>
  );
}
