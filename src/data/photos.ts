import variants from "./photo-variants.json" with { type: "json" };
export type Category = "space" | "event";
export interface Photo {
  caption: string;
  category: Category;
  tags?: string;
}
export const photos = {
  "altar-decorado-flores": {
    caption: "Altar com flores entre as palmeiras",
    category: "space",
    tags: "Flores · Palmeiras",
  },
  "caminho-jardim": {
    caption: "Caminho pelo jardim",
    category: "space",
    tags: "Jardim · Árvores",
  },
  "casamento-saida-noivos": {
    caption: "Saída dos noivos entre os convidados",
    category: "event",
  },
  "cerimonia-beira-lago": {
    caption: "Cerimônia à beira do lago",
    category: "event",
  },
  "cerimonia-gramado": {
    caption: "Cerimônia no gramado",
    category: "event",
  },
  "decoracao-mesa-flores": {
    caption: "Mesa de doces e arranjos florais",
    category: "event",
  },
  "ensaio-casal-varanda": {
    caption: "Retrato do casal na varanda",
    category: "event",
  },
  "ensaio-gestante-casal-01": {
    caption: "Ensaio de gestante no jardim",
    category: "event",
  },
  "ensaio-gestante-casal-02": {
    caption: "Casal junto às árvores",
    category: "event",
  },
  "espaco-lounge-lago": {
    caption: "Lounge à beira do lago",
    category: "space",
    tags: "Flores · Lago",
  },
  "gazebo-jardim": {
    caption: "Gazebo no jardim",
    category: "space",
    tags: "Gramado · Árvores",
  },
  "noiva-carro-classico": {
    caption: "Noiva ao lado do carro clássico",
    category: "event",
  },
  "noiva-padrinhos-ponte": {
    caption: "Entrada da noiva pela ponte",
    category: "event",
  },
  "noiva-ponte-por-do-sol": {
    caption: "Retrato da noiva na ponte",
    category: "event",
  },
  "noiva-veu-jardim": {
    caption: "Véu da noiva no jardim",
    category: "event",
  },
  "noivo-entrada-musicos": {
    caption: "Entrada do noivo com músicos",
    category: "event",
  },
  "noivos-abraco": {
    caption: "Abraço dos noivos",
    category: "event",
  },
  "noivos-beijo-cerimonia": {
    caption: "Beijo durante a cerimônia",
    category: "event",
  },
  "noivos-beijo-jardim": {
    caption: "Beijo dos noivos no jardim",
    category: "event",
  },
  "noivos-celebracao-convidados": {
    caption: "Noivos celebrando com os convidados",
    category: "event",
  },
  "noivos-gazebo": {
    caption: "Casal junto ao gazebo",
    category: "event",
  },
  "noivos-jardim": {
    caption: "Passeio dos noivos pelo jardim",
    category: "event",
  },
  "noivos-ponte": {
    caption: "Retrato dos noivos na ponte",
    category: "event",
  },
  "noivos-troca-aliancas": {
    caption: "Troca de alianças",
    category: "event",
  },
  "ponte-madeira-jardim": {
    caption: "Ponte de madeira no jardim",
    category: "space",
    tags: "Madeira · Jardim",
  },
  "ponte-madeira-quiosque": {
    caption: "Passarela até o quiosque",
    category: "space",
    tags: "Madeira · Lago",
  },
  "ponte-preto-e-branco": {
    caption: "Ponte em preto e branco",
    category: "space",
    tags: "Madeira · Lago",
  },
  "troca-votos-casamento": {
    caption: "Leitura dos votos",
    category: "event",
  },
  "noivos-abraco-decoracao-noturna": {
    caption: "Abraço dos noivos sob as luzes da recepção",
    category: "event",
  },
  "noivos-beijo-na-ponte": {
    caption: "Beijo dos noivos na ponte de madeira",
    category: "event",
  },
  "noivos-retrato-buque-colorido": {
    caption: "Retrato dos noivos com buquê colorido",
    category: "event",
  },
  "noivo-retrato-gazebo": {
    caption: "Noivo encostado na estrutura do gazebo",
    category: "event",
  },
  "noiva-retrato-veu-flores": {
    caption: "Retrato da noiva de véu ao lado de flores",
    category: "event",
  },
  "noivos-danca-decoracao-noturna": {
    caption: "Dança dos noivos sob a decoração iluminada",
    category: "event",
  },
  "noiva-ponte-iluminada-noite": {
    caption: "Noiva de costas na ponte iluminada à noite",
    category: "event",
  },
  "noivos-saida-cerimonia-palmeiras": {
    caption: "Noivos entre convidados e palmeiras",
    category: "event",
  },
  "noivos-arco-flores-vermelhas": {
    caption: "Noivos sob um arco de flores vermelhas",
    category: "event",
  },
  "noivos-gazebo-noite": {
    caption: "Noivos no gazebo à noite",
    category: "event",
  },
  "fotografo-registra-cerimonia": {
    caption: "Fotógrafo registra os noivos durante a cerimônia",
    category: "event",
  },
  "noivos-abraco-ponte-iluminada": {
    caption: "Abraço dos noivos na ponte iluminada",
    category: "event",
  },
  "noivos-ponte-preto-e-branco": {
    caption: "Noivos de mãos dadas na ponte em preto e branco",
    category: "event",
  },
} satisfies Record<string, Photo>;
export type PhotoId = keyof typeof photos;
export const photoUrl = (id: PhotoId) => "/images/galeria/" + id + ".jpeg";
export const fanPhotos = [
  "espaco-lounge-lago",
  "gazebo-jardim",
  "ponte-madeira-quiosque",
  "altar-decorado-flores",
  "caminho-jardim",
  "ponte-madeira-jardim",
  "ponte-preto-e-branco",
] as const satisfies readonly PhotoId[];
export const heroPhotos = [
  "noiva-carro-classico",
  "altar-decorado-flores",
  "espaco-lounge-lago",
  "ponte-madeira-quiosque",
  "noivos-ponte",
  "gazebo-jardim",
  "noivos-beijo-cerimonia",
  "ensaio-gestante-casal-01",
  "decoracao-mesa-flores",
  "noivos-celebracao-convidados",
  "caminho-jardim",
  "noiva-veu-jardim",
  "cerimonia-beira-lago",
  "noivos-gazebo",
  "noivos-jardim",
  "troca-votos-casamento",
  "ensaio-casal-varanda",
  "ponte-preto-e-branco",
  "noivos-abraco",
  "casamento-saida-noivos",
] as const satisfies readonly PhotoId[];
export interface Celebration {
  photo: PhotoId;
}
export const celebrations: Celebration[] = [
  {
    photo: "noivos-beijo-cerimonia",
  },
  {
    photo: "ensaio-gestante-casal-01",
  },
  {
    photo: "decoracao-mesa-flores",
  },
  {
    photo: "noivos-celebracao-convidados",
  },
];
export const galleryOrder: PhotoId[] = [
  "noiva-carro-classico",
  ...(Object.keys(photos) as PhotoId[]).filter(
    (id) => id !== "noiva-carro-classico",
  ),
];

const responsiveWidths: Partial<Record<PhotoId, number[]>> = variants;
export function photoSrcSet(id: PhotoId) {
  return responsiveWidths[id]
    ?.map((width) => `/images/galeria/webp/${id}-${width}.webp ${width}w`)
    .join(", ");
}

export function photoPreviewUrl(id: PhotoId) {
  const width = responsiveWidths[id]?.[0];
  return width ? `/images/galeria/webp/${id}-${width}.webp` : photoUrl(id);
}
