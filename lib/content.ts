export type Service = {
  name: string;
  desc: string;
  soon: boolean;
  iconPath: string;
};

export const services: Service[] = [
  {
    name: "Psicologia",
    desc: "Atendimento individual para crianças, adolescentes, adultos e idosos.",
    soon: false,
    iconPath:
      "M12 21s-7.5-4.6-10-9.3C.4 8.2 2 4.5 5.6 4.1c2-.2 3.8.8 4.9 2.4C11.6 4.9 13.4 3.9 15.4 4.1c3.6.4 5.2 4.1 3.6 7.6C16.5 16.4 12 21 12 21z",
  },
  {
    name: "Neuropsicologia",
    desc: "Avaliação cognitiva completa, com laudos e orientações.",
    soon: false,
    iconPath:
      "M9 4a4 4 0 00-4 4c0 .7.15 1.36.42 1.95A4 4 0 004 13.5 4 4 0 007.5 17.4 4 4 0 0012 20a4 4 0 004.5-2.6A4 4 0 0020 13.5a4 4 0 00-1.42-3.55A4 4 0 0015 4a4 4 0 00-3 1.35A4 4 0 009 4z",
  },
  {
    name: "Psicopedagogia",
    desc: "Apoio ao processo de aprendizagem infantil e escolar.",
    soon: false,
    iconPath: "M4 19.5A2.5 2.5 0 016.5 17H20M4 4.5A2.5 2.5 0 016.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15z",
  },
  {
    name: "Fonoaudiologia",
    desc: "Terapia de fala, linguagem e comunicação.",
    soon: false,
    iconPath: "M12 1a3 3 0 00-3 3v8a3 3 0 006 0V4a3 3 0 00-3-3zM19 10v2a7 7 0 01-14 0v-2M12 19v3",
  },
  {
    name: "Nutrição",
    desc: "Acompanhamento nutricional integrado ao cuidado emocional.",
    soon: true,
    iconPath: "M12 3c-4 3-6 6-6 10a6 6 0 0012 0c0-4-2-7-6-10z",
  },
  {
    name: "Psiquiatria",
    desc: "Novidade em breve — acompanhamento médico especializado.",
    soon: true,
    iconPath: "M9 2v4M15 2v4M4 10h16M6 10v9a2 2 0 002 2h8a2 2 0 002-2v-9",
  },
];

export type Testimonial = {
  name: string;
  role: string;
  quote: string;
  stars: number;
  slotId: string;
};

export const testimonials: Testimonial[] = [
  {
    name: "Mariana A.",
    role: "Paciente adulto",
    quote: "Me senti acolhida desde a primeira sessão. A equipe é muito atenciosa e profissional.",
    stars: 5,
    slotId: "test-1",
  },
  {
    name: "Roberto S.",
    role: "Pai de paciente",
    quote: "A avaliação neuropsicológica da minha filha foi extremamente detalhada e cuidadosa.",
    stars: 5,
    slotId: "test-2",
  },
  {
    name: "Fernanda L.",
    role: "Paciente adulto",
    quote: "Ambiente tranquilo, fácil de agendar e profissionais muito competentes.",
    stars: 5,
    slotId: "test-3",
  },
];

export type OpeningHour = { day: string; time: string };

export const hours: OpeningHour[] = [
  { day: "Segunda-feira", time: "08:00 – 21:20" },
  { day: "Terça-feira", time: "08:00 – 21:20" },
  { day: "Quarta-feira", time: "08:00 – 18:00" },
  { day: "Quinta-feira", time: "08:00 – 23:10" },
  { day: "Sexta-feira", time: "08:00 – 18:00" },
  { day: "Sábado", time: "08:00 – 13:00" },
  { day: "Domingo e feriados", time: "Fechado" },
];

export type PlanCard = { name: string; detail: string; price: string };

export const planCards: PlanCard[] = [
  { name: "Atendimento Particular", detail: "Todas as especialidades", price: "a partir de R$120" },
  { name: "Convênios parceiros", detail: "Consulte a lista completa", price: "sob consulta" },
];

export const quemSomosPoints: string[] = [
  "Crianças e adolescentes",
  "Adultos e idosos",
  "Equipe multidisciplinar",
  "Ambiente acolhedor",
];
