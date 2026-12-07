export interface SectionCopy {
  title: string;
  accent: string;
  description?: string;
  action: string;
  message: string;
}
export const sections = {
  inicio: {
    title: "Torne o seu Evento",
    accent: "Inesquecível",
    description:
      "A natureza como cenário para histórias que merecem ser lembradas.",
    action: "Planejar meu evento",
    message:
      "Olá! Conheci o Cantinho da Natureza pelo site e gostaria de planejar um evento.",
  },
  espaco: {
    title: "Descubra cada encanto",
    accent: "deste lugar",
    description:
      "Explore cada cantinho, descubra nossos ambientes e imagine como seria celebrar seu próximo momento especial aqui.",
    action: "Imaginar meu evento aqui",
    message:
      "Olá! Gostaria de conhecer melhor o Cantinho e conversar sobre um evento.",
  },
  momentos: {
    title: "Aqui, cada momento",
    accent: "vira uma história",
    description:
      "De encontros especiais a grandes comemorações, descubra alguns dos momentos que já fizeram parte da nossa história e imagine o próximo sendo o seu.",
    action: "Quero fazer meu evento aqui",
    message:
      "Olá! Vi as fotos e gostaria de saber mais sobre realizar minha celebração no Cantinho.",
  },
  galeria: {
    title: "Imagine-se",
    accent: "vivendo tudo isso",
    action: "Meu próximo evento começa aqui",
    message:
      "Olá! Gostei do espaço e gostaria de conversar sobre meu próximo evento.",
  },
  historias: {
    title: "Memórias contadas",
    accent: "por quem viveu",
    description:
      "Nada conta melhor a história de um lugar do que as palavras de quem já viveu momentos especiais nele.",
    action: "Quero criar minha própria história",
    message:
      "Olá! Gostaria de criar uma memória especial no Cantinho da Natureza. Podemos conversar?",
  },
  duvidas: {
    title: "Tudo o que você precisa saber",
    accent: "para celebrar",
    action: "Ainda tem dúvidas? Fale conosco",
    message: "Olá! Tenho algumas dúvidas sobre o Cantinho da Natureza.",
  },
  contato: {
    title: "Venha conhecer",
    accent: "o nosso Cantinho",
    action: "Quero conhecer o Cantinho",
    message: "Olá! Gostaria de conhecer o Cantinho da Natureza.",
  },
} satisfies Record<string, SectionCopy>;
export type SectionId = keyof typeof sections;
export interface Testimonial {
  author: string;
  quote: string;
  source: string;
}
export const testimonials: Testimonial[] = [
  {
    quote:
      "Lugar com bastante verde, um lago muito bonito e lugares bonitos para foto.",
    author: "Cristian Zimmermann",
    source: "Google",
  },
  {
    quote:
      "Realizamos nosso casamento no espaço no dia 01/06/2024 e tivemos uma experiência muito boa!",
    author: "Tássyla Crepaldi dos santos",
    source: "Google",
  },
  {
    quote:
      "Fizemos o ensaio gestante lá no cantinho da natureza e fomos super bem recebidos, sem contar que o lugar é lindo e super bem cuidado. Recomendamos.",
    author: "Cleiton Benkendorf",
    source: "Google",
  },
  {
    quote:
      "Propício para aniversários, casamentos e confraternizações de modo geral.",
    author: "Robson O. Osório",
    source: "Google",
  },
];
export interface Question {
  question: string;
  answer: string;
}
export const questions: Question[] = [
  {
    question: "Como posso consultar a disponibilidade de uma data?",
    answer:
      "Envie a data desejada e o tipo de evento para a equipe consultar a agenda.",
  },
  {
    question: "É possível conhecer o local pessoalmente antes do evento?",
    answer:
      "Fale com a equipe para combinar uma visita e confirmar os horários disponíveis.",
  },
  {
    question: "O espaço comporta eventos com muitos convidados?",
    answer:
      "Informe o número de convidados para que a equipe confirme a capacidade e a disposição dos ambientes.",
  },
  {
    question: "Posso realizar casamentos, aniversários e outras comemorações?",
    answer:
      "Conte à equipe o que você deseja celebrar para conversar sobre as possibilidades para o seu evento.",
  },
];
