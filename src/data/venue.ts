export const venue = {
  url: "https://www.cantinhodanatureza.com.br",
  name: "Cantinho da Natureza",
  phone: "+5548999524082",
  phoneLabel: "(48) 99952-4082",
  street: "Rua Geral Braço São João, Vila Santana",
  city: "Santo Amaro da Imperatriz",
  state: "SC",
  postalCode: "88140-000",
  maps: "https://maps.google.com/?cid=1150404637257095175",
  instagram: "https://www.instagram.com/cantinhodanatureza/",
  facebook: "https://www.facebook.com/p/Cantinho-da-natureza-100027880017284/",
  agency: "https://jpcreative.com.br",
  logo: "/images/identidade/logo-cantinho-da-natureza.jpeg",
  agencyLogo: "/images/identidade/logotipo-jp-creative-fundo-escuro.png",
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
