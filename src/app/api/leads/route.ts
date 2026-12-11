import { NextResponse } from "next/server";

interface LeadRequestBody {
  lead?: {
    nome?: string;
    email?: string;
    whatsapp?: string;
    tratamento_interesse?: string;
    modalidade_atendimento?: string;
    preferencia_horario?: string;
    lgpd_aceite?: boolean;
    lgpd_timestamp?: string;
  };
  origem?: Record<string, string | null | undefined>;
}

const HUBSPOT_CONTACTS_URL =
  process.env.HOBSPOT_URL?.trim() ||
  "https://api.hubapi.com/crm/v3/objects/contacts";

const TREATMENT_LABELS: Record<string, string> = {
  implantes_dentarios: "Implantes Dentários 3D",
  clareamento_dental: "Clareamento Dental",
  avaliacao_completa: "Ambos / Avaliação Completa",
};

const MODALITY_LABELS: Record<string, string> = {
  particular: "Particular",
  convenio: "Convênio",
  consultar_cobertura: "Consultar cobertura de convênio",
};

const SCHEDULE_LABELS: Record<string, string> = {
  qualquer_horario: "Qualquer horário disponível",
  manha: "Manhã (08h às 12h)",
  tarde: "Tarde (12h às 18h)",
  noite_ate_21h: "Noite (18h às 21h)",
  sabado_ate_16h: "Sábado (08h às 16h)",
};

function splitFullName(fullName: string) {
  const parts = fullName.trim().split(/\s+/);
  return {
    first_name: parts[0] || "",
    last_name: parts.slice(1).join(" "),
  };
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as LeadRequestBody;
    const lead = body.lead;

    if (!lead?.nome || lead.nome.trim().length < 2) {
      return NextResponse.json(
        { ok: false, error: "Informe seu nome completo." },
        { status: 400 }
      );
    }

    if (!lead?.email || lead.email.trim().length < 2) {
      return NextResponse.json(
        { ok: false, error: "Informe seu e-mail." },
        { status: 400 }
      );
    }

    const rawDigits = (lead.whatsapp || "").replace(/\D/g, "");
    if (rawDigits.length < 10 || rawDigits.length > 13) {
      return NextResponse.json(
        { ok: false, error: "Informe um número de WhatsApp válido com DDD." },
        { status: 400 }
      );
    }

    if (!lead.lgpd_aceite) {
      return NextResponse.json(
        {
          ok: false,
          error: "É necessário concordar com o aviso de privacidade (LGPD).",
        },
        { status: 400 }
      );
    }

    const whatsappDigits = rawDigits.startsWith("55")
      ? rawDigits
      : `55${rawDigits}`;
    const whatsappE164 = `+${whatsappDigits}`;
    const tratamento = lead.tratamento_interesse || "avaliacao_completa";
    const modalidade = lead.modalidade_atendimento || "particular";
    const horario = lead.preferencia_horario || "qualquer_horario";
    const tratamentoLabel = TREATMENT_LABELS[tratamento] || tratamento;
    const modalidadeLabel = MODALITY_LABELS[modalidade] || modalidade;
    const horarioLabel = SCHEDULE_LABELS[horario] || horario;
    const { first_name, last_name } = splitFullName(lead.nome);
    const leadId = `auris_${Date.now()}`;

    const hubspotToken = process.env.HUBSPOT_TOKEN?.trim();
    let hubspotContactId: string | null = null;

    if (hubspotToken) {
      const hubspotRes = await fetch(HUBSPOT_CONTACTS_URL, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${hubspotToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          properties: {
            firstname: first_name,
            ...(last_name ? { lastname: last_name } : {}),
            email: lead.email,
            phone: whatsappE164,
            tratamento_interesse: tratamentoLabel,
            modalidade_atendimento: modalidadeLabel,
            preferencia_horario: horarioLabel,
          },
        }),
        signal: AbortSignal.timeout(8000),
      });

      if (!hubspotRes.ok) {
        const erro = await hubspotRes.json().catch(() => ({}));
        console.error(
          `[Auris HubSpot] Error ${hubspotRes.status}:`,
          JSON.stringify(erro)
        );
        return NextResponse.json(
          {
            ok: false,
            error:
              "Não foi possível registrar seu agendamento no CRM no momento. Tente pelo WhatsApp.",
          },
          { status: 502 }
        );
      }

      const created = (await hubspotRes.json()) as { id?: string };
      hubspotContactId = created.id || null;
      console.info(
        `Contato criado em [HobSpot da Auris] : id=${hubspotContactId} (${first_name})`
      );
    }

    const webhookUrl = process.env.N8N_WEBHOOK_URL?.trim();
    let n8nForwarded = false;

    if (webhookUrl) {
      const webhookPayload = {
        event: "lead.created",
        lead_id: hubspotContactId || leadId,
        sent_at: new Date().toISOString(),
        lead: {
          nome: lead.nome.trim(),
          first_name,
          last_name,
          whatsapp_e164: whatsappE164,
          whatsapp_digits: whatsappDigits,
          whatsapp_link: `https://wa.me/${whatsappDigits}`,
          tratamento_interesse: tratamento,
          tratamento_label: tratamentoLabel,
          modalidade_atendimento: modalidade,
          modalidade_label: modalidadeLabel,
          preferencia_horario: horario,
          preferencia_horario_label: horarioLabel,
          lgpd_aceite: true,
          lgpd_timestamp: lead.lgpd_timestamp || new Date().toISOString(),
        },
        origem: {
          clinica: "Auris Odontologia Digital - Setor Bueno",
          ...(body.origem || {}),
        },
      };

      const headers: Record<string, string> = {
        "Content-Type": "application/json",
      };
      const webhookSecret = process.env.N8N_WEBHOOK_SECRET?.trim();
      if (webhookSecret) {
        headers["x-webhook-secret"] = webhookSecret;
      }

      try {
        const n8nRes = await fetch(webhookUrl, {
          method: "POST",
          headers,
          body: JSON.stringify(webhookPayload),
          signal: AbortSignal.timeout(5000),
        });
        n8nForwarded = n8nRes.ok;
      } catch (err) {
        console.warn("[Auris n8n] Optional webhook forward failed:", err);
      }
    }

    return NextResponse.json(
      {
        ok: true,
        leadId: hubspotContactId || leadId,
        hubspotSynced: Boolean(hubspotContactId),
        n8nForwarded,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("[Auris /api/leads] Error:", error);
    return NextResponse.json(
      {
        ok: false,
        error: "Não foi possível processar sua solicitação. Tente novamente.",
      },
      { status: 500 }
    );
  }
}
