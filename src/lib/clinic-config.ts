export type TreatmentFocus = "implantes" | "clareamento" | "avaliacao";

export const CLINIC = {
  brandName: "Auris Odontologia Digital",
  shortName: "Auris",
  slogan: "Precisão digital, cuidado humano.",
  heroHeadlinePrefix: "Tecnologia 3D para você voltar a",
  heroHeadlineHighlight: "sorrir sem medo.",
  neighborhood: "Setor Bueno",
  city: "Goiânia",
  state: "GO",
  yearsOfExperience: 15,
  address: "Av. T-10, nº 0000 – Setor Bueno, Goiânia – GO",
  addressNote: "Próximo ao Parque Vaca Brava (endereço fictício)",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Setor+Bueno+Goiania+GO",
  hoursWeek: "Seg a Sex: 08h às 21h",
  hoursSaturday: "Sábados: 08h às 16h",
  hoursShort: "Seg a Sex até 21h • Sáb até 16h",
  whatsappNumber:
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "5562999990000",
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL || "https://aurisodontologia.com.br",
  legal: {
    companyName: "Auris Odontologia Digital Ltda. [Fictício]",
    cnpj: "00.000.000/0001-00",
    epao: "EPAO CRO-GO 0000 [Fictício]",
    rtName: "Dr. Henrique Alencar [Fictício]",
    rtCro: "CRO-GO 00000",
  },
} as const;

export const WHATSAPP_MESSAGES = {
  hero: "Olá! Vim pelo site da Auris Odontologia Digital e gostaria de informações para agendar uma consulta no Setor Bueno.",
  implantes:
    "Olá! Vi no site sobre Implantes Dentários com planejamento 3D na Auris e gostaria de saber como agendar uma avaliação.",
  clareamento:
    "Olá! Vi no site sobre o Clareamento Dental personalizado na Auris e gostaria de informações para agendar minha consulta.",
  sticky:
    "Olá! Estou no site da Auris Odontologia Digital e gostaria de tirar uma dúvida sobre horários e agendamento.",
  obrigado: (tratamentoLabel: string) =>
    `Olá! Acabei de enviar meus dados pelo site da Auris para ${tratamentoLabel} e gostaria de adiantar meu agendamento por aqui.`,
} as const;

export function buildWhatsAppUrl(message: string): string {
  const digits = CLINIC.whatsappNumber.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export const TREATMENT_LABELS: Record<TreatmentFocus, string> = {
  implantes: "Implantes Dentários 3D",
  clareamento: "Clareamento Dental",
  avaliacao: "Avaliação Completa / Ambos",
};

export const TRUST_ITEMS = [
  {
    value: "15 anos",
    label: "De história e tradição clínica cuidando de sorrisos em Goiânia.",
  },
  {
    value: "Até 21h",
    label: "Atendimento noturno (seg a sex) e sábados até 16h para caber na sua rotina.",
  },
  {
    value: "3D Digital",
    label: "Escaneamento intraoral e planejamento computadorizado sem moldagens desconfortáveis.",
  },
  {
    value: "Estacionamento",
    label: "Acesso facilitado e estacionamento próprio no coração do Setor Bueno.",
  },
] as const;

export const PILLARS = [
  {
    title: "Escaneamento 3D sem desconforto",
    description:
      "Substituímos grande parte das moldagens tradicionais em massa por leitura óptica rápida, limpa e precisa em tela.",
  },
  {
    title: "Você entende tudo antes de decidir",
    description:
      "Mostramos imagens digitais do seu sorriso e explicamos cada alternativa em linguagem clara, sem jargões técnicos.",
  },
  {
    title: "Protocolo de acolhimento para quem tem receio",
    description:
      "Atendimento calmo, pausas combinadas e técnicas modernas de conforto para transformar sua relação com o dentista.",
  },
  {
    title: "Respeito absoluto ao seu tempo",
    description:
      "Pontualidade rigorosa, estacionamento próprio e horários estendidos até 21h durante a semana e sábados até 16h.",
  },
] as const;

export const JOURNEY_STEPS = [
  {
    number: "01",
    title: "Agendamento na sua rotina",
    description:
      "Escolha o melhor horário — inclusive no período noturno (até 21h) ou no sábado até 16h — pelo WhatsApp ou formulário.",
  },
  {
    number: "02",
    title: "Diagnóstico digital e escuta",
    description:
      "Avaliamos sua saúde bucal com calma, realizamos os exames indicados e ouvimos seus objetivos, receios e expectativas.",
  },
  {
    number: "03",
    title: "Planejamento transparente",
    description:
      "Você recebe um plano claro, com etapas, prazos e condições (particular ou orientação de convênio/reembolso) para decidir com tranquilidade.",
  },
] as const;

export const TEAM_MEMBERS = [
  {
    name: "Dr. Henrique Alencar",
    fictionalTag: "Perfil Ilustrativo",
    role: "Cirurgião-Dentista • Responsável Técnico",
    cro: "CRO-GO 00000",
    specialty: "Implantodontia e Reabilitação Oral Digital",
    bio: "Mais de 15 anos dedicados a planejamentos cirúrgicos guiados em 3D e reabilitações estéticas naturais, unindo precisão técnica e condução serena.",
    image: "/images/equipe-dr-henrique.jpg",
    alt: "Retrato editorial de Dr. Henrique Alencar, cirurgião-dentista especialista em implantodontia",
  },
  {
    name: "Dra. Marina Vasconcelos",
    fictionalTag: "Perfil Ilustrativo",
    role: "Cirurgiã-Dentista",
    cro: "CRO-GO 00001",
    specialty: "Dentística e Estética Dental",
    bio: "Foco em protocolos personalizados de clareamento dental com controle prévio de sensibilidade e harmonização natural que respeita a identidade de cada rosto.",
    image: "/images/equipe-dra-marina.jpg",
    alt: "Retrato editorial de Dra. Marina Vasconcelos, cirurgiã-dentista especialista em estética dental",
  },
] as const;

export const TESTIMONIALS = [
  {
    quote:
      "Adiei meu implante por anos por puro medo. Na Auris me mostraram todo o planejamento 3D antes e o atendimento foi extremamente calmo e cuidadoso. Hoje sorrio e mastigo sem nem lembrar que fiz.",
    author: "Carlos M.",
    tag: "Relato ilustrativo • Implante Dentário",
  },
  {
    quote:
      "Queria clarear os dentes sem ficar artificial e sem sofrer com sensibilidade. Fizeram uma avaliação super cuidadosa e o resultado ficou muito natural.",
    author: "Fernanda R.",
    tag: "Relato ilustrativo • Clareamento Dental",
  },
  {
    quote:
      "Trabalho o dia inteiro e conseguir consultar às 19h30 com estacionamento no próprio local no Bueno fez toda a diferença. Pontualidade e atendimento impecáveis.",
    author: "Roberto S.",
    tag: "Relato ilustrativo • Atendimento Noturno",
  },
] as const;

export const FAQ_ITEMS = [
  {
    question: "Vocês atendem particular e convênios? Como funciona?",
    answer:
      "Sim. Realizamos atendimentos particulares com planejamento individualizado e também trabalhamos com convênios odontológicos selecionados, além de fornecer toda a documentação clínica necessária para pacientes que optam por reembolso junto ao seu plano. Basta informar seu convênio no WhatsApp ou formulário para nossa recepção verificar a cobertura do procedimento desejado.",
  },
  {
    question: "O procedimento de implante dentário costuma doer?",
    answer:
      "Todo implante na Auris é planejado digitalmente em 3D para ser o mais preciso e conservador possível, aliado a protocolos modernos de anestesia e acolhimento. Cada paciente tem uma sensibilidade individual, mas nossa prioridade absoluta é o seu conforto em todas as etapas, inclusive no acompanhamento pós-procedimento.",
  },
  {
    question: "O clareamento dental causa sensibilidade nos dentes?",
    answer:
      "Antes de iniciar qualquer protocolo de clareamento, avaliamos cuidadosamente o esmalte dentário e o seu histórico de sensibilidade. Assim, personalizamos a concentração e utilizamos protocolos dessensibilizantes para oferecer segurança e conforto durante todo o processo.",
  },
  {
    question: "Como funcionam os valores e formas de pagamento?",
    answer:
      "Seguindo as normas do Conselho Federal de Odontologia (CFO), não divulgamos tabelas de valores sem avaliação prévia, pois cada caso possui necessidades clínicas únicas. Na sua consulta de avaliação, apresentamos o plano completo com total transparência e as opções de pagamento disponíveis.",
  },
  {
    question: "Quais são os horários de atendimento? Vocês abrem à noite e aos sábados?",
    answer:
      "Sim! Pensando na rotina de quem trabalha em horário comercial, atendemos de segunda a sexta-feira das 08h às 21h e aos sábados das 08h às 16h, mediante agendamento prévio.",
  },
  {
    question: "Onde fica a Auris no Setor Bueno e há estacionamento?",
    answer:
      "Estamos em localização de fácil acesso no Setor Bueno, em Goiânia, e oferecemos estacionamento próprio no local para sua comodidade e segurança desde a chegada.",
  },
] as const;
