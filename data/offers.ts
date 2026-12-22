export type Offer = {
  slug: string;
  name: string;
  category: string;
  description: string;
  icon: string;
  price: number | null;
  requiresConfirmation: boolean;
};

/** Referências comerciais para consulta, não um estoque/agenda em tempo real. */
export const offers: Offer[] = [
  {
    slug: "banho",
    name: "Banho",
    category: "Estética",
    description:
      "Consulte as opções de banho e os cuidados indicados para o seu pet.",
    icon: "Bath",
    price: null,
    requiresConfirmation: true,
  },
  {
    slug: "tosa",
    name: "Tosa",
    category: "Estética",
    description:
      "Converse com a equipe para confirmar tipo de tosa e acabamento.",
    icon: "Scissors",
    price: null,
    requiresConfirmation: true,
  },
  {
    slug: "felinos",
    name: "Atendimento a felinos",
    category: "Estética",
    description:
      "Confirme disponibilidade e orientações para o banho de gatos.",
    icon: "Cat",
    price: null,
    requiresConfirmation: true,
  },
  {
    slug: "tele-busca",
    name: "Tele-busca",
    category: "Conveniência",
    description:
      "Consulte a disponibilidade de busca e retorno e as regiões atendidas.",
    icon: "CarFront",
    price: null,
    requiresConfirmation: true,
  },
];
export const categories = [...new Set(offers.map((offer) => offer.category))];
