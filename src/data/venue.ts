export const venue = {
  name: "Cantinho da Natureza",
  phone: "+5548991392192",
  phoneLabel: "(48) 99139-2192",
  street: "Rua Geral Braço São João, Vila Santana",
  city: "Santo Amaro da Imperatriz",
  state: "SC",
  postalCode: "88140-000",
  maps: "https://maps.google.com/?cid=1150404637257095175",
  instagram: "https://www.instagram.com/cantinhodanatureza/",
  facebook: "https://www.facebook.com/p/Cantinho-da-natureza-100027880017284/",
  agency: "https://jpcreative.com.br",
  logo: "/Logo/logo-cantinho-da-natureza.jpeg",
  agencyLogo: "/Logo/Logotipo JP Minimalista em Fundo Escuro.png",
} as const;
export const whatsapp = (message: string) =>
  "https://wa.me/" +
  venue.phone.slice(1) +
  "?text=" +
  encodeURIComponent(message);
export const navigation = [
  ["espaco", "O Espaço"],
  ["momentos", "Momentos"],
  ["galeria", "Galeria"],
  ["duvidas", "Dúvidas"],
  ["contato", "Como Chegar"],
] as const;
