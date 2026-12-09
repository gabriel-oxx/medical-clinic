import { NextResponse } from "next/server";

interface LeadRequestBody {
  lead?: {
    nome?: string;
    whatsapp?: string;
    tratamento_interesse?: string;
    modalidade_atendimento?: string;
    preferencia_horario?: string;
    lgpd_aceite?: boolean;
    lgpd_timestamp?: string;
  };
  origem?: Record<string, string | null | undefined>;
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

    const digits = (lead.whatsapp || "").replace(/\D/g, "");
    if (digits.length < 10 || digits.length > 13) {
      return NextResponse.json(
        { ok: false, error: "Informe um número de WhatsApp válido com DDD." },
        { status: 400 }
      );
    }

    if (!lead.lgpd_aceite) {
      return NextResponse.json(
        { ok: false, error: "É necessário concordar com o aviso de privacidade (LGPD)." },
        { status: 400 }
      );
    }

    const payload = {
      lead: {
        nome: lead.nome.trim(),
        whatsapp: digits.startsWith("55") ? `+${digits}` : `+55${digits}`,
        tratamento_interesse: lead.tratamento_interesse || "avaliacao",
        modalidade_atendimento: lead.modalidade_atendimento || "particular",
        preferencia_horario: lead.preferencia_horario || "qualquer_horario",
        lgpd_aceite: true,
        lgpd_timestamp: lead.lgpd_timestamp || new Date().toISOString(),
      },
      origem: {
        clinica: "Auris Odontologia Digital - Setor Bueno",
        ...(body.origem || {}),
      },
    };

    const webhookUrl = process.env.CRM_WEBHOOK_URL;
    if (webhookUrl) {
      const headers: Record<string, string> = {
        "Content-Type": "application/json",
      };
      if (process.env.CRM_WEBHOOK_TOKEN) {
        headers.Authorization = `Bearer ${process.env.CRM_WEBHOOK_TOKEN}`;
      }

      const crmRes = await fetch(webhookUrl, {
        method: "POST",
        headers,
        body: JSON.stringify(payload),
      });

      if (!crmRes.ok) {
        console.error("CRM webhook responded with non-2xx:", crmRes.status);
      }
    } else {
      console.info("[Auris CRM Lead Captured]", JSON.stringify(payload));
    }

    return NextResponse.json(
      {
        ok: true,
        leadId: `auris_${Date.now()}`,
        crmForwarded: Boolean(webhookUrl),
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error processing lead submission:", error);
    return NextResponse.json(
      { ok: false, error: "Não foi possível processar sua solicitação. Tente novamente." },
      { status: 500 }
    );
  }
}
