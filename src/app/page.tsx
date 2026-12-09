import { Suspense } from "react";
import Image from "next/image";
import {
  ArrowRight,
  Award,
  Car,
  CheckCircle2,
  Clock,
  CreditCard,
  MapPin,
  MessageCircle,
  ScanLine,
  ShieldCheck,
  Star,
} from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { FaqAccordion } from "@/components/FaqAccordion";
import { Header } from "@/components/Header";
import { LeadCaptureForm } from "@/components/LeadCaptureForm";
import { StickyWhatsAppBar } from "@/components/StickyWhatsAppBar";
import { TreatmentsSection } from "@/components/TreatmentsSection";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import {
  CLINIC,
  JOURNEY_STEPS,
  PILLARS,
  TEAM_MEMBERS,
  TESTIMONIALS,
  TRUST_ITEMS,
  WHATSAPP_MESSAGES,
} from "@/lib/clinic-config";

const TRUST_ICONS = [Award, Clock, ScanLine, Car] as const;

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#F9F7F3] text-[#1F2927]">
      <Header />

      <main>
        {/* SEÇÃO 1 — HERO (ABOVE THE FOLD) */}
        <section className="relative overflow-hidden bg-[#F9F7F3] pt-10 pb-16 sm:pt-14 sm:pb-24 lg:pt-20 lg:pb-28">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 right-0 h-[480px] w-[480px] translate-x-1/3 -translate-y-1/3 rounded-full bg-[#234E46]/[0.04] blur-3xl"
          />

          <div className="relative mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
              {/* Left column — Value proposition & CTAs */}
              <div className="lg:col-span-7">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#234E46]/12 bg-[#EFECE6] px-4 py-1.5 text-[11.5px] font-semibold tracking-[0.14em] text-[#234E46] uppercase">
                  <MapPin className="h-3.5 w-3.5 text-[#A95632]" aria-hidden="true" />
                  Setor Bueno, Goiânia • 15 anos de excelência
                </span>

                <h1 className="font-editorial mt-5 text-[2.35rem] leading-[1.09] font-medium tracking-[-0.025em] text-[#1F2927] sm:text-5xl lg:text-[3.55rem]">
                  {CLINIC.heroHeadlinePrefix}{" "}
                  <em className="italic text-[#234E46]">
                    {CLINIC.heroHeadlineHighlight}
                  </em>
                </h1>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-[#4A5552] sm:text-[18px]">
                  <strong className="font-semibold text-[#1F2927]">
                    {CLINIC.slogan}
                  </strong>{" "}
                  Especialistas em{" "}
                  <strong className="font-semibold text-[#1F2927]">
                    Implantes Dentários
                  </strong>{" "}
                  e{" "}
                  <strong className="font-semibold text-[#1F2927]">
                    Clareamento Dental
                  </strong>{" "}
                  com planejamento digital 3D, estacionamento próprio e
                  atendimento estendido até as{" "}
                  <strong className="font-semibold text-[#1F2927]">21h</strong>{" "}
                  (e sábados até 16h).
                </p>

                <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
                  <WhatsAppLink
                    message={WHATSAPP_MESSAGES.hero}
                    location="hero_primary"
                    className="inline-flex min-h-[54px] items-center justify-center gap-2.5 rounded-xl bg-[#C86D44] px-7 py-3.5 text-[17px] font-bold text-white shadow-[0_10px_26px_rgba(200,109,68,0.28)] transition-all hover:bg-[#A95632] hover:shadow-[0_14px_30px_rgba(169,86,50,0.34)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#234E46] focus-visible:ring-offset-2"
                  >
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                    Agendar pelo WhatsApp
                  </WhatsAppLink>

                  <a
                    href="#agendamento"
                    className="inline-flex min-h-[54px] items-center justify-center gap-2 rounded-xl border border-[#234E46]/30 bg-transparent px-6 py-3.5 text-[16px] font-semibold text-[#234E46] transition-colors hover:border-[#234E46] hover:bg-[#EFECE6]"
                  >
                    Solicitar retorno da equipe
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2.5 border-t border-[#234E46]/10 pt-5 text-[13.5px] font-medium text-[#4A5552]">
                  <span className="inline-flex items-center gap-1.5">
                    <Star
                      className="h-4 w-4 fill-[#C86D44] text-[#C86D44]"
                      aria-hidden="true"
                    />
                    <strong className="text-[#1F2927]">4,9 no Google</strong>{" "}
                    <span className="text-xs">(ilustrativo)</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Car className="h-4 w-4 text-[#234E46]" aria-hidden="true" />
                    Estacionamento próprio
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck
                      className="h-4 w-4 text-[#234E46]"
                      aria-hidden="true"
                    />
                    Particular e Convênios selecionados
                  </span>
                </div>
              </div>

              {/* Right column — Editorial Hero Photography */}
              <div className="relative lg:col-span-5">
                <div className="relative mx-auto max-w-md lg:max-w-none">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#234E46]/10 bg-[#EFECE6] shadow-[0_24px_60px_rgba(31,41,39,0.12)] sm:aspect-[4/4.6]">
                    <Image
                      src="/images/hero-clinic.jpg"
                      alt="Consulta odontológica humanizada na Auris Odontologia Digital no Setor Bueno"
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover object-center"
                    />
                  </div>

                  {/* Floating convenience badge */}
                  <div className="mt-4 rounded-2xl border border-[#234E46]/12 bg-[#F9F7F3]/95 p-4 shadow-[0_14px_34px_rgba(31,41,39,0.10)] backdrop-blur-md sm:absolute sm:right-4 sm:-bottom-5 sm:left-4 sm:mt-0">
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#234E46] text-[#F9F7F3]">
                        <Clock className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-sm font-bold text-[#1F2927]">
                          {CLINIC.hoursShort}
                        </p>
                        <p className="mt-0.5 text-xs leading-snug text-[#4A5552]">
                          Atendimento sem pressa, fora do horário comercial, no
                          Setor Bueno.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SEÇÃO 2 — FAIXA DE CREDIBILIDADE (TRUST STRIP) */}
        <section
          aria-label="Diferenciais da Auris Odontologia Digital"
          className="bg-[#234E46] py-12 text-[#F9F7F3] sm:py-14"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-[#F9F7F3]/15">
              {TRUST_ITEMS.map((item, idx) => {
                const Icon = TRUST_ICONS[idx];
                return (
                  <div
                    key={item.value}
                    className="flex flex-col lg:px-7 lg:first:pl-0 lg:last:pr-0"
                  >
                    <Icon
                      className="h-5 w-5 text-[#E39B76]"
                      aria-hidden="true"
                    />
                    <p className="font-editorial mt-3 text-2xl font-medium tracking-[-0.02em] text-[#F9F7F3] sm:text-3xl">
                      {item.value}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#EFECE6]/85 sm:text-sm">
                      {item.label}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* SEÇÃO 3 — BIFURCAÇÃO GUIADA: IMPLANTES & CLAREAMENTO */}
        <Suspense
          fallback={
            <section
              id="tratamentos"
              className="bg-[#F9F7F3] py-20 text-center text-[#4A5552]"
            >
              Carregando tratamentos em destaque...
            </section>
          }
        >
          <TreatmentsSection />
        </Suspense>

        {/* SEÇÃO 4 — O PADRÃO AURIS: TECNOLOGIA 3D + CUIDADO HUMANO */}
        <section
          id="diferenciais"
          className="scroll-mt-24 bg-[#EFECE6] py-20 sm:py-24 lg:py-28"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
              <div className="order-2 lg:order-1 lg:col-span-5">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#234E46]/10 bg-[#F9F7F3] shadow-[0_20px_50px_rgba(31,41,39,0.08)]">
                  <Image
                    src="/images/tecnologia-3d-humano.jpg"
                    alt="Dentista mostrando planejamento odontológico digital 3D em tablet para paciente sorridente"
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>
                <p className="mt-3 text-xs font-medium text-[#4A5552]">
                  Planejamento digital apresentado em tela para você entender
                  cada etapa antes de iniciar.
                </p>
              </div>

              <div className="order-1 lg:order-2 lg:col-span-7">
                <p className="text-xs font-semibold tracking-[0.16em] text-[#234E46] uppercase">
                  {CLINIC.slogan}
                </p>
                <h2 className="font-editorial mt-3 text-3xl leading-[1.15] font-medium tracking-[-0.02em] text-[#1F2927] sm:text-4xl lg:text-[2.55rem]">
                  Tecnologia de ponta só faz sentido quando torna sua
                  experiência{" "}
                  <em className="italic text-[#234E46]">mais leve</em>
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#4A5552] sm:text-lg">
                  Em 15 anos de prática clínica, aprendemos que o maior desejo
                  do paciente não é apenas um bom resultado técnico — é se
                  sentir ouvido, respeitado e seguro em cada minuto na cadeira.
                </p>

                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {PILLARS.map((pillar) => (
                    <div
                      key={pillar.title}
                      className="rounded-2xl border border-[#234E46]/10 bg-[#F9F7F3] p-5"
                    >
                      <div className="flex items-center gap-2 text-[#234E46]">
                        <CheckCircle2
                          className="h-4.5 w-4.5 shrink-0"
                          aria-hidden="true"
                        />
                        <h3 className="text-[15.5px] font-bold text-[#1F2927]">
                          {pillar.title}
                        </h3>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-[#4A5552]">
                        {pillar.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SEÇÃO 5 — COMO FUNCIONA SUA PRIMEIRA CONSULTA (3 PASSOS) */}
        <section className="bg-[#F9F7F3] py-20 sm:py-24 lg:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-semibold tracking-[0.16em] text-[#234E46] uppercase">
                Sua Jornada na Auris
              </p>
              <h2 className="font-editorial mt-3 text-3xl leading-[1.15] font-medium tracking-[-0.02em] text-[#1F2927] sm:text-4xl lg:text-[2.6rem]">
                Do primeiro contato ao plano ideal,{" "}
                <em className="italic text-[#234E46]">
                  sem pressa e sem surpresas
                </em>
              </h2>
            </div>

            <div className="relative mt-12 grid gap-6 md:grid-cols-3 lg:mt-16">
              {JOURNEY_STEPS.map((step) => (
                <div
                  key={step.number}
                  className="relative flex flex-col rounded-2xl border border-[#234E46]/10 bg-[#EFECE6] p-7"
                >
                  <span className="font-editorial text-4xl font-medium text-[#C86D44]">
                    {step.number}
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-[#1F2927]">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-[#4A5552]">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-col items-center text-center">
              <a
                href="#agendamento"
                className="inline-flex min-h-[54px] items-center justify-center gap-2 rounded-xl bg-[#C86D44] px-8 py-3.5 text-[17px] font-bold text-white shadow-sm transition-colors hover:bg-[#A95632]"
              >
                Agendar minha consulta de avaliação
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <p className="mt-3 text-xs font-medium text-[#4A5552] sm:text-sm">
                Atendimento particular e convênios selecionados • Suporte
                completo para reembolso
              </p>
            </div>
          </div>
        </section>

        {/* SEÇÃO 6 — CORPO CLÍNICO & ESTRUTURA NO SETOR BUENO */}
        <section className="bg-[#EFECE6] py-20 sm:py-24 lg:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-semibold tracking-[0.16em] text-[#234E46] uppercase">
                Corpo Clínico & Estrutura
              </p>
              <h2 className="font-editorial mt-3 text-3xl leading-[1.15] font-medium tracking-[-0.02em] text-[#1F2927] sm:text-4xl lg:text-[2.6rem]">
                15 anos construindo confiança com{" "}
                <em className="italic text-[#234E46]">
                  especialistas dedicados
                </em>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4A5552] sm:text-lg">
                Uma equipe multidisciplinar que une atualização constante em
                odontologia digital e atendimento próximo, em um espaço
                planejado para sua tranquilidade no Setor Bueno.
              </p>
            </div>

            {/* Team cards */}
            <div className="mt-12 grid gap-8 lg:grid-cols-2">
              {TEAM_MEMBERS.map((member) => (
                <article
                  key={member.cro}
                  className="grid overflow-hidden rounded-2xl border border-[#234E46]/10 bg-[#F9F7F3] shadow-[0_12px_30px_rgba(31,41,39,0.05)] sm:grid-cols-5"
                >
                  <div className="relative aspect-[4/4.6] sm:col-span-2 sm:aspect-auto sm:min-h-[290px]">
                    <Image
                      src={member.image}
                      alt={member.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, 240px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="flex flex-col justify-center p-6 sm:col-span-3 sm:p-7">
                    <span className="inline-block w-fit rounded-full bg-[#EFECE6] px-3 py-1 text-[11px] font-semibold tracking-wider text-[#234E46] uppercase">
                      {member.fictionalTag}
                    </span>
                    <h3 className="font-editorial mt-3 text-2xl font-medium text-[#1F2927]">
                      {member.name}
                    </h3>
                    <p className="mt-1 text-xs font-semibold tracking-wide text-[#234E46] uppercase">
                      {member.role} • {member.cro}
                    </p>
                    <p className="mt-2 text-sm font-semibold text-[#A95632]">
                      {member.specialty}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#4A5552]">
                      {member.bio}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            {/* Space gallery */}
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              <figure className="overflow-hidden rounded-2xl border border-[#234E46]/10 bg-[#F9F7F3]">
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src="/images/espaco-recepcao.jpg"
                    alt="Recepção acolhedora da Auris Odontologia Digital com iluminação natural e arquitetura boutique"
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="px-5 py-3.5 text-sm font-medium text-[#4A5552]">
                  Recepção reservada e acolhedora com estacionamento próprio no
                  Setor Bueno.
                </figcaption>
              </figure>

              <figure className="overflow-hidden rounded-2xl border border-[#234E46]/10 bg-[#F9F7F3]">
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src="/images/espaco-consultorio.jpg"
                    alt="Consultório odontológico moderno e iluminado equipado com tecnologia digital 3D"
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="px-5 py-3.5 text-sm font-medium text-[#4A5552]">
                  Consultórios silenciosos equipados com tecnologia 3D e
                  biossegurança rigorosa.
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* SEÇÃO 7 — PROVA SOCIAL LOCAL */}
        <section className="bg-[#F9F7F3] py-20 sm:py-24 lg:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-semibold tracking-[0.16em] text-[#234E46] uppercase">
                Quem Já Confia na Auris
              </p>
              <h2 className="font-editorial mt-3 text-3xl leading-[1.15] font-medium tracking-[-0.02em] text-[#1F2927] sm:text-4xl lg:text-[2.6rem]">
                Relatos de quem voltou a{" "}
                <em className="italic text-[#234E46]">
                  sorrir com tranquilidade
                </em>
              </h2>
              <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#234E46]/12 bg-[#EFECE6] px-4 py-1.5 text-xs font-semibold text-[#1F2927]">
                <Star
                  className="h-3.5 w-3.5 fill-[#C86D44] text-[#C86D44]"
                  aria-hidden="true"
                />
                4,9 / 5,0 no Google • Relatos ilustrativos para demonstração
              </div>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {TESTIMONIALS.map((item) => (
                <blockquote
                  key={item.author}
                  className="flex flex-col justify-between rounded-2xl border border-[#234E46]/10 bg-[#EFECE6] p-7"
                >
                  <div>
                    <div
                      className="flex items-center gap-1 text-[#C86D44]"
                      aria-label="Avaliação 5 de 5 estrelas"
                    >
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className="h-4 w-4 fill-current"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <p className="mt-4 text-[15.5px] leading-relaxed text-[#1F2927]">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>

                  <footer className="mt-6 border-t border-[#234E46]/10 pt-4">
                    <p className="text-sm font-bold text-[#1F2927]">
                      {item.author}
                    </p>
                    <p className="mt-0.5 text-xs text-[#4A5552]">{item.tag}</p>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        {/* SEÇÃO 8 — PERGUNTAS FREQUENTES (FAQ) */}
        <section
          id="duvidas"
          className="scroll-mt-24 bg-[#EFECE6] py-20 sm:py-24 lg:py-28"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold tracking-[0.16em] text-[#234E46] uppercase">
                Dúvidas Frequentes
              </p>
              <h2 className="font-editorial mt-3 text-3xl leading-[1.15] font-medium tracking-[-0.02em] text-[#1F2927] sm:text-4xl lg:text-[2.5rem]">
                Transparência em cada{" "}
                <em className="italic text-[#234E46]">detalhe</em>
              </h2>
              <p className="mt-3 text-base text-[#4A5552]">
                Respostas claras sobre convênios, conforto, horários e primeira
                consulta na Auris.
              </p>
            </div>

            <FaqAccordion />
          </div>
        </section>

        {/* SEÇÃO 9 — CAPTAÇÃO INTEGRADA (CRM + LOCALIZAÇÃO SETOR BUENO) */}
        <section
          id="agendamento"
          className="scroll-mt-24 bg-[#F9F7F3] py-20 sm:py-24 lg:py-28"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-semibold tracking-[0.16em] text-[#234E46] uppercase">
                Agende sua Consulta
              </p>
              <h2 className="font-editorial mt-3 text-3xl leading-[1.15] font-medium tracking-[-0.02em] text-[#1F2927] sm:text-4xl lg:text-[2.6rem]">
                Pronto para cuidar do seu sorriso no{" "}
                <em className="italic text-[#234E46]">
                  horário ideal para você
                </em>
                ?
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4A5552] sm:text-lg">
                Preencha os dados abaixo para nossa equipe retornar rapidamente
                pelo WhatsApp — ou inicie a conversa agora mesmo.
              </p>
            </div>

            <div className="mt-12 grid items-start gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <Suspense
                  fallback={
                    <div className="rounded-2xl border border-[#234E46]/12 bg-white p-8 text-center text-[#4A5552]">
                      Carregando formulário de agendamento...
                    </div>
                  }
                >
                  <LeadCaptureForm />
                </Suspense>
              </div>

              <aside className="lg:col-span-5">
                <div className="rounded-2xl border border-[#234E46]/12 bg-[#EFECE6] p-6 sm:p-8">
                  <p className="text-xs font-semibold tracking-[0.14em] text-[#234E46] uppercase">
                    Onde Estamos
                  </p>
                  <h3 className="font-editorial mt-2 text-2xl font-medium text-[#1F2927]">
                    {CLINIC.brandName} — {CLINIC.neighborhood}
                  </h3>

                  <ul className="mt-6 space-y-4 text-sm text-[#1F2927]">
                    <li className="flex items-start gap-3">
                      <MapPin
                        className="mt-0.5 h-5 w-5 shrink-0 text-[#234E46]"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="font-semibold">{CLINIC.address}</p>
                        <p className="mt-0.5 text-xs text-[#4A5552]">
                          {CLINIC.addressNote}
                        </p>
                      </div>
                    </li>

                    <li className="flex items-start gap-3">
                      <Car
                        className="mt-0.5 h-5 w-5 shrink-0 text-[#234E46]"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="font-semibold">
                          Estacionamento próprio no local
                        </p>
                        <p className="mt-0.5 text-xs text-[#4A5552]">
                          Acesso tranquilo e seguro desde a sua chegada.
                        </p>
                      </div>
                    </li>

                    <li className="flex items-start gap-3">
                      <Clock
                        className="mt-0.5 h-5 w-5 shrink-0 text-[#234E46]"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="font-semibold">{CLINIC.hoursWeek}</p>
                        <p className="mt-0.5 font-semibold">
                          {CLINIC.hoursSaturday}
                        </p>
                      </div>
                    </li>

                    <li className="flex items-start gap-3">
                      <CreditCard
                        className="mt-0.5 h-5 w-5 shrink-0 text-[#234E46]"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="font-semibold">
                          Particular e Convênios selecionados
                        </p>
                        <p className="mt-0.5 text-xs text-[#4A5552]">
                          Orientação completa de cobertura e documentação para
                          reembolso.
                        </p>
                      </div>
                    </li>
                  </ul>

                  <a
                    href={CLINIC.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-[#234E46] bg-[#F9F7F3] px-5 py-3 text-sm font-bold text-[#234E46] transition-colors hover:bg-[#234E46] hover:text-[#F9F7F3]"
                  >
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                    Abrir rota no Google Maps
                  </a>

                  <div className="mt-5 overflow-hidden rounded-xl border border-[#234E46]/12 bg-[#F9F7F3]">
                    <iframe
                      title="Mapa ilustrativo da localização no Setor Bueno, Goiânia"
                      src="https://www.openstreetmap.org/export/embed.html?bbox=-49.2810%2C-16.7155%2C-49.2610%2C-16.7010&layer=mapnik"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="h-44 w-full border-0 grayscale-[20%] contrast-[95%]"
                    />
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>
      </main>

      {/* RODAPÉ LEGAL (CFO / CRO-GO + LGPD) */}
      <footer className="bg-[#234E46] pt-14 pb-28 text-[#EFECE6] md:pb-14">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="grid gap-8 border-b border-[#F9F7F3]/15 pb-10 md:grid-cols-12 md:items-center">
            <div className="md:col-span-5">
              <BrandMark variant="dark" />
              <p className="mt-3 text-sm text-[#EFECE6]/80">
                {CLINIC.slogan} • 15 anos cuidando de sorrisos no Setor Bueno,
                Goiânia.
              </p>
            </div>

            <div className="space-y-1.5 text-xs leading-relaxed text-[#EFECE6]/85 md:col-span-7 md:text-right">
              <p className="font-semibold text-[#F9F7F3]">
                {CLINIC.legal.companyName} • CNPJ: {CLINIC.legal.cnpj}
              </p>
              <p>
                Responsável Técnico: {CLINIC.legal.rtName} — Cirurgião-Dentista
                — {CLINIC.legal.rtCro}
              </p>
              <p>{CLINIC.legal.epao}</p>
            </div>
          </div>

          <div className="mt-6 flex flex-col items-start justify-between gap-3 text-xs text-[#EFECE6]/70 sm:flex-row sm:items-center">
            <p>
              © {new Date().getFullYear()} {CLINIC.brandName}. Página fictícia
              demonstrativa em conformidade ética com o CFO/CRO-GO.
            </p>
            <div className="flex items-center gap-5">
              <a
                href="#agendamento"
                className="transition-colors hover:text-[#F9F7F3]"
              >
                Privacidade (LGPD)
              </a>
              <a
                href="#duvidas"
                className="transition-colors hover:text-[#F9F7F3]"
              >
                Dúvidas Frequentes
              </a>
            </div>
          </div>
        </div>
      </footer>

      <StickyWhatsAppBar />
    </div>
  );
}
