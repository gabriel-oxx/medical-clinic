"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  AlertCircle,
  ChevronDown,
  Clock,
  Loader2,
  Lock,
  MessageCircle,
  Send,
} from "lucide-react";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { WHATSAPP_MESSAGES, type TreatmentFocus } from "@/lib/clinic-config";

const UTM_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "gclid",
  "fbclid",
] as const;

const TREATMENT_OPTIONS: Array<{ value: TreatmentFocus; label: string }> = [
  { value: "implantes", label: "Implantes Dentários" },
  { value: "clareamento", label: "Clareamento Dental" },
  { value: "avaliacao", label: "Ambos / Avaliação" },
];

const MODALITY_OPTIONS = [
  { value: "particular", label: "Particular" },
  { value: "convenio", label: "Convênio" },
  { value: "consultar_cobertura", label: "Consultar cobertura" },
] as const;

const SCHEDULE_OPTIONS = [
  { value: "qualquer_horario", label: "Qualquer horário disponível" },
  { value: "manha", label: "Manhã (08h às 12h)" },
  { value: "tarde", label: "Tarde (12h às 18h)" },
  { value: "noite_ate_21h", label: "Noite (18h às 21h)" },
  { value: "sabado_ate_16h", label: "Sábado (08h às 16h)" },
] as const;

function formatBrazilPhone(raw: string): string {
  const digits = raw.replace(/\D/g, "").slice(0, 11);
  if (digits.length <= 2) return digits.length ? `(${digits}` : "";
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export function LeadCaptureForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const startedRef = useRef(false);

  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [tratamento, setTratamento] = useState<TreatmentFocus>("implantes");
  const [modalidade, setModalidade] = useState<string>("particular");
  const [melhorHorario, setMelhorHorario] = useState<string>("qualquer_horario");
  const [lgpdAceite, setLgpdAceite] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Persist UTMs and Click IDs in sessionStorage and read initial ?foco=
  useEffect(() => {
    const rawFocus = searchParams.get("foco")?.toLowerCase();
    if (
      rawFocus === "implantes" ||
      rawFocus === "clareamento" ||
      rawFocus === "avaliacao"
    ) {
      setTratamento(rawFocus);
    }

    if (typeof window !== "undefined") {
      try {
        const stored: Record<string, string> = JSON.parse(
          window.sessionStorage.getItem("auris_attribution") || "{}"
        );
        UTM_KEYS.forEach((key) => {
          const val = searchParams.get(key);
          if (val) stored[key] = val;
        });
        if (!stored.referrer && document.referrer) {
          stored.referrer = document.referrer;
        }
        stored.page_url = window.location.href;
        window.sessionStorage.setItem(
          "auris_attribution",
          JSON.stringify(stored)
        );
      } catch {
        // Ignore storage errors in restricted environments
      }
    }
  }, [searchParams]);

  // Listen to treatment selection triggered from Section 3 cards
  useEffect(() => {
    const onSelect = (event: Event) => {
      const customEvent = event as CustomEvent<{ treatment?: TreatmentFocus }>;
      const chosen = customEvent.detail?.treatment;
      if (chosen) setTratamento(chosen);
    };
    window.addEventListener("auris:select-treatment", onSelect);
    return () => window.removeEventListener("auris:select-treatment", onSelect);
  }, []);

  const trackFormStart = () => {
    if (!startedRef.current && typeof window !== "undefined") {
      startedRef.current = true;
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: "form_start",
        form_name: "crm_agendamento_auris",
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg(null);

    if (nome.trim().length < 2) {
      setErrorMsg("Por favor, informe seu nome completo.");
      return;
    }

    const digits = whatsapp.replace(/\D/g, "");
    if (digits.length < 10) {
      setErrorMsg("Informe um WhatsApp válido com DDD (ex.: 62 99999-9999).");
      return;
    }

    if (!lgpdAceite) {
      setErrorMsg("Confirme a autorização de contato (LGPD) para continuar.");
      return;
    }

    setSubmitting(true);

    let attribution: Record<string, string | null> = {
      page_url: typeof window !== "undefined" ? window.location.href : "",
      referrer: typeof document !== "undefined" ? document.referrer || null : null,
      utm_source: null,
      utm_medium: null,
      utm_campaign: null,
      utm_term: null,
      utm_content: null,
      gclid: null,
      fbclid: null,
    };

    try {
      const saved = JSON.parse(
        window.sessionStorage.getItem("auris_attribution") || "{}"
      );
      attribution = { ...attribution, ...saved };
    } catch {
      // Ignore storage errors
    }

    const payload = {
      lead: {
        nome: nome.trim(),
        email: email.trim(),
        whatsapp: `+55${digits}`,
        tratamento_interesse:
          tratamento === "implantes"
            ? "implantes_dentarios"
            : tratamento === "clareamento"
              ? "clareamento_dental"
              : "avaliacao_completa",
        modalidade_atendimento: modalidade,
        preferencia_horario: melhorHorario,
        lgpd_aceite: lgpdAceite,
        lgpd_timestamp: new Date().toISOString(),
      },
      origem: {
        ...attribution,
        cta_origem: "formulario_rodape",
      },
    };

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = (await response.json()) as { ok?: boolean; error?: string };

      if (!response.ok || !data.ok) {
        setErrorMsg(
          data.error || "Não foi possível enviar seus dados. Tente novamente."
        );
        setSubmitting(false);
        return;
      }

      const firstName = nome.trim().split(/\s+/)[0] || "";
      try {
        window.sessionStorage.setItem(
          "auris_last_lead",
          JSON.stringify({ nome: firstName, tratamento })
        );
      } catch {
        // Ignore storage errors
      }
      router.push("/obrigado");
    } catch {
      setErrorMsg(
        "Erro de conexão ao enviar sua solicitação. Você também pode falar direto no WhatsApp abaixo."
      );
      setSubmitting(false);
    }
  };

  return (
    <form
      method="post"
      onSubmit={handleSubmit}
      onFocus={trackFormStart}
      noValidate
      className="rounded-2xl border border-[#234E46]/14 bg-white p-6 shadow-[0_18px_46px_rgba(31,41,39,0.06)] sm:p-8"
    >
      <div className="space-y-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="lead-nome"
              className="mb-1.5 block text-sm font-semibold text-[#1F2927]"
            >
              Seu nome <span className="text-[#A95632]">*</span>
            </label>
            <input
              id="lead-nome"
              name="nome"
              type="text"
              autoComplete="name"
              required
              placeholder="Como podemos chamar você?"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              className="w-full rounded-xl border border-[#234E46]/18 bg-[#F9F7F3] px-4 py-3 text-base text-[#1F2927] placeholder:text-[#4A5552]/65 transition-colors focus:border-[#234E46] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#234E46]/15"
            />
          </div>

          <div>
htmlFor="lead-email"
            <label
              htmlFor="lead-email"
              className="mb-1.5 block text-sm font-semibold text-[#1F2927]"
            >
              Seu e-mail <span className="text-[#A95632]">*</span>
            </label>
            <input
              id="lead-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              placeholder="Qual é seu e-mail?"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-[#234E46]/18 bg-[#F9F7F3] px-4 py-3 text-base text-[#1F2927] placeholder:text-[#4A5552]/65 transition-colors focus:border-[#234E46] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#234E46]/15"
            />
          </div>

          <div>
            <label
              htmlFor="lead-whatsapp"
              className="mb-1.5 block text-sm font-semibold text-[#1F2927]"
            >
              WhatsApp com DDD <span className="text-[#A95632]">*</span>
            </label>
            <input
              id="lead-whatsapp"
              name="whatsapp"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              required
              placeholder="(62) 99999-9999"
              value={whatsapp}
              onChange={(e) => setWhatsapp(formatBrazilPhone(e.target.value))}
              className="w-full rounded-xl border border-[#234E46]/18 bg-[#F9F7F3] px-4 py-3 text-base text-[#1F2927] placeholder:text-[#4A5552]/65 transition-colors focus:border-[#234E46] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#234E46]/15"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="lead-tratamento"
              className="mb-1.5 block text-sm font-semibold text-[#1F2927]"
            >
              Principal interesse <span className="text-[#A95632]">*</span>
            </label>
            <div className="relative">
              <select
                id="lead-tratamento"
                name="tratamento"
                required
                value={tratamento}
                onChange={(e) => {
                  trackFormStart();
                  setTratamento(e.target.value as TreatmentFocus);
                }}
                className="w-full appearance-none rounded-xl border border-[#234E46]/18 bg-[#F9F7F3] py-3 pr-10 pl-4 text-base text-[#1F2927] transition-colors focus:border-[#234E46] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#234E46]/15"
              >
                {TREATMENT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-[#234E46]"
                aria-hidden="true"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="lead-modalidade"
              className="mb-1.5 block text-sm font-semibold text-[#1F2927]"
            >
              Modalidade de atendimento{" "}
              <span className="text-[#A95632]">*</span>
            </label>
            <div className="relative">
              <select
                id="lead-modalidade"
                name="modalidade"
                required
                value={modalidade}
                onChange={(e) => {
                  trackFormStart();
                  setModalidade(e.target.value);
                }}
                className="w-full appearance-none rounded-xl border border-[#234E46]/18 bg-[#F9F7F3] py-3 pr-10 pl-4 text-base text-[#1F2927] transition-colors focus:border-[#234E46] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#234E46]/15"
              >
                {MODALITY_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-[#234E46]"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>

        <div>
          <label
            htmlFor="lead-horario"
            className="mb-1.5 block text-sm font-semibold text-[#1F2927]"
          >
            Melhor período para sua consulta{" "}
            <span className="font-normal text-[#4A5552]">(opcional)</span>
          </label>
          <div className="relative">
            <select
              id="lead-horario"
              name="melhor_horario"
              value={melhorHorario}
              onChange={(e) => {
                trackFormStart();
                setMelhorHorario(e.target.value);
              }}
              className="w-full appearance-none rounded-xl border border-[#234E46]/18 bg-[#F9F7F3] py-3 pr-10 pl-4 text-base text-[#1F2927] transition-colors focus:border-[#234E46] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#234E46]/15"
            >
              {SCHEDULE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-[#234E46]"
              aria-hidden="true"
            />
          </div>
        </div>

        <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-[#4A5552]">
          <input
            type="checkbox"
            checked={lgpdAceite}
            onChange={(e) => setLgpdAceite(e.target.checked)}
            className="mt-0.5 h-4 w-4 shrink-0 rounded border-[#234E46]/30 accent-[#234E46]"
          />
          <span>
            Concordo que a Auris Odontologia Digital entre em contato pelo
            WhatsApp informado para orientações sobre meu agendamento, conforme
            a LGPD.
          </span>
        </label>

        {errorMsg && (
          <div
            role="alert"
            className="flex items-start gap-2 rounded-xl border border-[#A95632]/30 bg-[#C86D44]/10 px-4 py-3 text-sm font-medium text-[#A95632]"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{errorMsg}</span>
          </div>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex min-h-[54px] w-full items-center justify-center gap-2 rounded-xl bg-[#C86D44] px-6 py-3.5 text-[17px] font-bold text-white shadow-sm transition-colors hover:bg-[#A95632] disabled:cursor-not-allowed disabled:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#234E46] focus-visible:ring-offset-2"
        >
          {submitting ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
              Enviando solicitação...
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              Solicitar meu agendamento
            </>
          )}
        </button>

        <div className="space-y-2 border-t border-[#234E46]/10 pt-4 text-xs leading-relaxed text-[#4A5552]">
          <p className="flex items-center gap-2">
            <Lock className="h-3.5 w-3.5 shrink-0 text-[#234E46]" aria-hidden="true" />
            <span>
              Seus dados estão protegidos (LGPD) e usados apenas para seu
              atendimento.
            </span>
          </p>
          <p className="flex items-center gap-2">
            <Clock className="h-3.5 w-3.5 shrink-0 text-[#234E46]" aria-hidden="true" />
            <span>
              Retorno humano pelo WhatsApp em até 10 min no horário de
              atendimento (seg–sex até 21h | sáb até 16h).
            </span>
          </p>
        </div>

        <div className="pt-1 text-center">
          <WhatsAppLink
            message={
              tratamento === "implantes"
                ? WHATSAPP_MESSAGES.implantes
                : tratamento === "clareamento"
                  ? WHATSAPP_MESSAGES.clareamento
                  : WHATSAPP_MESSAGES.hero
            }
            location="form_direct_whatsapp"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#A95632] transition-colors hover:text-[#234E46]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Prefere falar agora? Abrir WhatsApp direto
          </WhatsAppLink>
        </div>
      </div>
    </form>
  );
}
