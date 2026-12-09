# Imagens

As fotografias originais ficam em `public/images/galeria`. As versões reduzidas da animação ficam em `public/images/transicao`, e as marcas em `public/images/identidade`.

Nomeie novos arquivos em minúsculas, sem acentos ou espaços, com palavras separadas por hífens e uma descrição fiel à imagem.

Atualize `src/data/photos.ts` ao incluir imagens no site. Confira também o Hero, a transição, `src/data/venue.ts` e os metadados de `index.html` quando necessário. Caminhos públicos começam por `/images/`.

Antes de concluir, verifique a existência dos arquivos e execute `npm run build` e uma revisão visual.

As versões WebP responsivas ficam em public/images/galeria/webp. Ao gerar versões para uma nova foto, registre as larguras em src/data/photo-variants.json. A ampliação continua usando o JPEG original.
