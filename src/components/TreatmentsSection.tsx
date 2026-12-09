"use client";

import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { ArrowRight, Check, MessageCircle, Sparkles } from "lucide-react";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { WHATSAPP_MESSAGES, type TreatmentFocus } from "@/lib/clinic-config";

interface TreatmentCardData {
  id: Exclude<TreatmentFocus, "avaliacao">;
  tag: string;
  title: string;
  description: string;
  benefits: string[];
  ctaText: string;
  whatsappMessage: string;
  image: string;
  imageAlt: string;
}

const TREATMENTS: TreatmentCardData[] = [
  {
    id: "implantes",
    tag: "Reabilitação & Função",
    title: "Implantes Dentários com Planejamento Digital 3D",
    description:
      "Recupere a firmeza ao mastigar e a segurança para sorrir. Utilizamos escaneamento digital e cirurgia guiada por computador para tornar o procedimento mais preciso, conservador e com recuperação tranquila.",
    benefits: [
      "Planejamento virtual 3D antes da intervenção — máxima previsibilidade",
      "Protocolos modernos voltados para conforto e controle da ansiedade",
      "Próteses com estética natural, harmonizadas ao seu rosto",
    ],
    ctaText: "Quero saber sobre Implantes",
    whatsappMessage: WHATSAPP_MESSAGES.implantes,
    image: "/images/tratamento-implantes.jpg",
    imageAlt:
      "Monitor exibindo modelo digital 3D de planejamento odontológico para implantes na Auris",
  },
  {
    id: "clareamento",
    tag: "Estética Natural",
    title: "Clareamento Dental Seguro e Personalizado",
    description:
      "Devolva luminosidade ao seu sorriso respeitando a saúde do esmalte e o tom natural dos seus dentes. Avaliamos seu grau de sensibilidade previamente para indicar o protocolo mais confortável para você.",
    benefits: [
      "Avaliação prévia de sensibilidade e protocolo dessensibilizante",
      "Resultado gradual, uniforme e com aspecto natural (sem artificialidade)",
      "Opções em consultório, supervisionado ou combinado conforme sua rotina",
    ],
    ctaText: "Quero saber sobre Clareamento",
    whatsappMessage: WHATSAPP_MESSAGES.clareamento,
    image: "/images/tratamento-clareamento.jpg",
    imageAlt:
      "Paciente sorrindo naturalmente com dentes saudáveis e luminosos em luz natural",
  },
];

export function TreatmentsSection() {
  const searchParams = useSearchParams();
  const rawFocus = searchParams.get("foco")?.toLowerCase();
  const activeFocus: TreatmentFocus | null =
    rawFocus === "implantes" || rawFocus === "clareamento" ? rawFocus : null;

  const selectTreatmentAndScroll = (treatment: TreatmentFocus) => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("auris:select-treatment", { detail: { treatment } })
      );
      const target = document.getElementById("agendamento");
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  return (
    <section
      id="tratamentos"
      className="scroll-mt-24 bg-[#F9F7F3] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold tracking-[0.16em] text-[#234E46] uppercase">
            Especialidades em Destaque
          </p>
          <h2 className="font-editorial mt-3 text-3xl leading-[1.15] font-medium tracking-[-0.02em] text-[#1F2927] sm:text-4xl lg:text-[2.65rem]">
            Dois caminhos para transformar seu sorriso com{" "}
            <em className="italic text-[#234E46]">
              previsibilidade e naturalidade
            </em>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#4A5552] sm:text-lg">
            Escolha o tratamento que mais combina com o seu objetivo atual —
            ambos planejados com diagnóstico digital e foco absoluto no seu
            conforto.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:mt-16 lg:grid-cols-2">
          {TREATMENTS.map((item) => {
            const isHighlighted = activeFocus === item.id;
            const orderClass =
              activeFocus === "clareamento" && item.id === "clareamento"
                ? "order-first lg:order-none"
                : "";

            return (
              <article
                key={item.id}
                className={`group flex flex-col overflow-hidden rounded-2xl border bg-[#EFECE6] transition-all duration-300 ${orderClass} ${
                  isHighlighted
                    ? "border-[#234E46] ring-2 ring-[#234E46]/20 shadow-[0_18px_42px_rgba(35,78,70,0.12)]"
                    : "border-[#234E46]/12 shadow-[0_10px_30px_rgba(31,41,39,0.04)] hover:border-[#234E46]/30 hover:shadow-[0_16px_38px_rgba(31,41,39,0.08)]"
                }`}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#234E46]/5">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4">
                    <span className="rounded-full bg-[#F9F7F3]/95 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.12em] text-[#234E46] uppercase shadow-sm backdrop-blur-sm">
                      {item.tag}
                    </span>
                    {isHighlighted && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#234E46] px-3 py-1.5 text-[11px] font-semibold text-[#F9F7F3] shadow-sm">
                        <Sparkles className="h-3 w-3" aria-hidden="true" />
                        Em destaque
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <h3 className="font-editorial text-2xl leading-snug font-medium tracking-[-0.015em] text-[#1F2927] sm:text-[1.65rem]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[15.5px] leading-relaxed text-[#4A5552]">
                    {item.description}
                  </p>

                  <ul className="mt-6 space-y-3">
                    {item.benefits.map((benefit) => (
                      <li
                        key={benefit}
                        className="flex items-start gap-2.5 text-[15px] leading-snug text-[#1F2927]"
                      >
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#234E46]/12 text-[#234E46]">
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 flex flex-col gap-3 pt-2">
                    <WhatsAppLink
                      message={item.whatsappMessage}
                      location={`treatment_card_${item.id}`}
                      className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-[#C86D44] px-6 py-3.5 text-[17px] font-bold text-white shadow-sm transition-colors hover:bg-[#A95632] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#234E46] focus-visible:ring-offset-2"
                    >
                      <MessageCircle className="h-5 w-5" aria-hidden="true" />
                      {item.ctaText}
                    </WhatsAppLink>

                    <button
                      type="button"
                      onClick={() => selectTreatmentAndScroll(item.id)}
                      className="inline-flex items-center justify-center gap-1.5 py-2 text-sm font-semibold text-[#A95632] transition-colors hover:text-[#234E46]"
                    >
                      Preferir solicitar retorno pelo formulário
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-10 text-center text-sm text-[#4A5552] sm:text-base">
          Não tem certeza de qual é o ideal para o seu caso?{" "}
          <button
            type="button"
            onClick={() => selectTreatmentAndScroll("avaliacao")}
            className="inline-flex items-center gap-1 font-semibold text-[#A95632] underline decoration-[#A95632]/40 underline-offset-4 transition-colors hover:text-[#234E46]"
          >
            Agende uma consulta de avaliação completa
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </p>
      </div>
    </section>
  );
}
