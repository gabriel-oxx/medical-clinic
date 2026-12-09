import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  Car,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
} from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { ThankYouTracker } from "@/components/ThankYouTracker";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import {
  CLINIC,
  TREATMENT_LABELS,
  WHATSAPP_MESSAGES,
  type TreatmentFocus,
} from "@/lib/clinic-config";

export const metadata: Metadata = {
  title: "Solicitação Recebida",
  description:
    "Sua solicitação de agendamento na Auris Odontologia Digital foi recebida.",
  robots: {
    index: false,
    follow: false,
  },
};

interface ObrigadoPageProps {
  searchParams: Promise<{
    nome?: string;
    tratamento?: string;
  }>;
}

export default async function ObrigadoPage({
  searchParams,
}: ObrigadoPageProps) {
  const resolved = await searchParams;
  const firstName = (resolved.nome || "").trim();
  const rawTreatment = (resolved.tratamento || "avaliacao").toLowerCase();
  const treatmentKey: TreatmentFocus =
    rawTreatment === "implantes" || rawTreatment === "clareamento"
      ? rawTreatment
      : "avaliacao";
  const treatmentLabel = TREATMENT_LABELS[treatmentKey];

  return (
    <div className="flex min-h-screen flex-col bg-[#F9F7F3] text-[#1F2927]">
      <ThankYouTracker treatment={treatmentKey} />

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
          <div className="rounded-3xl border border-[#234E46]/14 bg-white p-8 shadow-[0_20px_50px_rgba(31,41,39,0.06)] sm:p-10">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#234E46]/10 text-[#234E46]">
              <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
            </div>

            <p className="mt-6 text-xs font-semibold tracking-[0.14em] text-[#234E46] uppercase">
              Solicitação confirmada • {treatmentLabel}
            </p>

            <h1 className="font-editorial mt-2 text-3xl leading-tight font-medium text-[#1F2927] sm:text-4xl">
              Tudo certo{firstName ? `, ${firstName}` : ""}! Sua solicitação já
              está com{" "}
              <em className="italic text-[#234E46]">nossa equipe.</em>
            </h1>

            <p className="mt-4 text-base leading-relaxed text-[#4A5552]">
              Nossa recepção entrará em contato pelo WhatsApp informado em{" "}
              <strong className="font-semibold text-[#1F2927]">
                até 10 minutos
              </strong>{" "}
              durante nosso horário de atendimento ({CLINIC.hoursShort}).
            </p>

            <div className="mt-8">
              <WhatsAppLink
                message={WHATSAPP_MESSAGES.obrigado(treatmentLabel)}
                location="obrigado_accelerator"
                className="inline-flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-xl bg-[#C86D44] px-6 py-3.5 text-[17px] font-bold text-white shadow-sm transition-colors hover:bg-[#A95632]"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                Quero agilizar agora pelo WhatsApp
              </WhatsAppLink>
            </div>

            <div className="mt-8 rounded-2xl border border-[#234E46]/10 bg-[#EFECE6] p-5 text-sm text-[#1F2927]">
              <p className="font-bold text-[#234E46]">
                Auris Odontologia Digital — {CLINIC.neighborhood}
              </p>
              <div className="mt-3 space-y-2 text-[#4A5552]">
                <p className="flex items-center gap-2">
                  <MapPin
                    className="h-4 w-4 shrink-0 text-[#234E46]"
                    aria-hidden="true"
                  />
                  <span>{CLINIC.address}</span>
                </p>
                <p className="flex items-center gap-2">
                  <Car
                    className="h-4 w-4 shrink-0 text-[#234E46]"
                    aria-hidden="true"
                  />
                  <span>Estacionamento próprio no local</span>
                </p>
                <p className="flex items-center gap-2">
                  <Clock
                    className="h-4 w-4 shrink-0 text-[#234E46]"
                    aria-hidden="true"
                  />
                  <span>
                    {CLINIC.hoursWeek} • {CLINIC.hoursSaturday}
                  </span>
                </p>
              </div>
              <a
                href={CLINIC.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#A95632] hover:text-[#234E46]"
              >
                Abrir rota no Google Maps →
              </a>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
