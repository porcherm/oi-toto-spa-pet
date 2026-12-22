/** Configuração comercial centralizada. Revise docs/PENDING_ITEMS.md antes de publicar. */
export const domain = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(
  /\/$/,
  "",
);
export const demo =
  process.env.NEXT_PUBLIC_DEMO !== "false" || !domain?.startsWith("https://");
export const business = {
  name: "Oi Totó SPA Pet",
  brand: "Oi Totó",
  label: "Spa e estética pet",
  theme: "spa",
  headline: "Um momento só para o seu pet.",
  subtitle:
    "Banho, tosa e cuidados estéticos em Cachoeirinha. Consulte a agenda e a opção de tele-busca.",
  cta: "Agendar cuidados",
  listing: "Cuidados",
  route: "servicos",
  phone: "(51) 99741-8147",
  number: "5551997418147",
  whatsapp: true,
  address: "Rua Lindolfo Wagner, 83, loja 2",
  district: "Parque da Matriz",
  social: "",
  socialLabel: "",
  intro:
    "A Oi Totó SPA Pet atua em estética animal e reinaugurou seu espaço em 2026, conforme reportagem local. A divulgação enfatiza bem-estar e possibilidade de acompanhar o banho.",
  photo:
    "Cachorro relaxado durante a escovação, fotografia ilustrativa gerada.",
  steps: [
    ["Converse sobre seu pet", "Escolha o cuidado que deseja consultar."],
    [
      "Combine a visita",
      "Informe o porte, particularidades e horário desejado no atendimento.",
    ],
    [
      "Confirme os detalhes",
      "Valide valores, serviços e logística diretamente com a equipe.",
    ],
  ],
  features: [
    ["Bem-estar", "A reportagem destaca o cuidado e a transparência."],
    ["Novo espaço", "A reinauguração de 2026 foi divulgada em matéria local."],
    ["Tele-busca", "Consulte a possibilidade de busca e retorno."],
  ],
  faqs: [
    [
      "Atendem gatos?",
      "Atendimento a felinos foi citado em divulgações; consulte disponibilidade.",
    ],
    [
      "Posso acompanhar o banho?",
      "A reportagem sobre a reinauguração menciona uma área de visualização. Confirme as condições atuais.",
    ],
    [
      "Como funciona a tele-busca?",
      "Consulte o atendimento para conhecer a cobertura, as condições e os valores.",
    ],
  ],
  mark: "OT",
  phoneNumber: "5551997418147",
  addressConfirmed: true,
};
export const mapUrl = business.addressConfirmed
  ? "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(
      business.name + ", " + business.address + ", Cachoeirinha, RS, Brasil",
    )
  : null;
export const links: [string, string][] = [
  ["/", "Início"],
  ["/" + business.route, business.listing],
  ["/sobre", "Sobre"],
  ["/contato", "Contato"],
];
