# Gladys Postachian, Personal Organizer

Site de uma página. React + Vite + TypeScript, Tailwind, Framer Motion, Lenis e Lucide.

## Comandos
- `npm run dev`: desenvolvimento
- `npm run build`: gera `dist/` (é a pasta que vai para a hospedagem)
- `npm test`: testes sobre o build; abre um navegador por vez, de propósito (vários juntos derrubam o ambiente no celular)
- `npm run shoot -- 1440 390`: capturas em `tests/shots/`
- `npm run imagens [nome]`: refaz as fotos a partir de `assets/fotos-originais/`
- `npm run og`: refaz a imagem de compartilhamento e o ícone

## Onde mexer
- Textos, depoimentos, telefone e mensagens: `src/lib/conteudo.ts`
- Título, descrição e dados do negócio: `index.html`
- Cores e fontes: `tailwind.config.ts`
- Armário do antes/depois: `src/lib/armario.ts` (posições) e `src/components/Armario.tsx` (desenho)

## Antes de publicar
- Trocar as fotos provisórias (lista em `assets/creditos-fotos.md`) e tirar "Imagens ilustrativas" do rodapé
- Com o domínio definido: pôr `canonical`, `og:url` e o endereço completo em `og:image` no `index.html`

## Pedir à cliente
Fotos reais (dela, da equipe e de antes/depois), logo, link do perfil no Google, e se os depoimentos podem levar nome.
