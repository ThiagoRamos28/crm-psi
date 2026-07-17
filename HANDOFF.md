# Handoff — implementação do site (Corpo & Mente)

_Gerado em 2026-07-17 por uma sessão do Claude Code na nuvem, para continuar localmente._

## O que foi feito

`project/Site.dc.html` (protótipo do Claude Design) foi reimplementado como um app
**Next.js 16** de verdade, em `app/` + `components/` + `lib/`, na raiz deste
repositório. Commit: `Implementa Site.dc.html como app Next.js`.

Decisões tomadas com o usuário antes de implementar:
- **Stack**: Next.js (App Router, TypeScript) — não Vite/HTML puro, pensando em
  crescer depois (ex.: juntar o CRM no mesmo app).
- **Imagens**: os slots de foto (hero, equipe, depoimentos) ficaram como
  placeholders estilizados — sem fotos de stock. O cliente preenche depois.
- **Formulário de contato**: só mock de UI (mesmo comportamento do protótipo —
  finge "enviado" por 2.2s e limpa os campos). Sem backend/e-mail real ainda.

## Como rodar localmente

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # build de produção
npm run lint
```

## Estrutura

```
app/
  layout.tsx       fontes (Sora + Plus Jakarta Sans via next/font), metadata
  globals.css       tokens de design (cores oklch, reset) — ver :root
  page.tsx          monta as seções da página
components/
  Nav.tsx           header sticky + menu mobile (client component)
  Hero.tsx
  QuemSomos.tsx
  Servicos.tsx
  Planos.tsx
  Depoimentos.tsx
  Contato.tsx       formulário (client component, mock de envio)
  Footer.tsx
  ImagePlaceholder.tsx   substitui o <image-slot> do protótipo
lib/content.ts      dados (serviços, depoimentos, horários, planos)
```

Cada seção tem seu próprio `*.module.css` traduzindo fielmente os valores
inline (oklch, px) do `Site.dc.html` original.

## Pendências / próximos passos

- **CRM (`project/CRM.dc.html`)** ainda não foi implementado — é o próximo
  pedaço do handoff de design (login → fila do dia → tela de atendimento).
  O link "Entrar" no site já aponta para `/crm`, que hoje dá 404.
- **`project/Mockup Apresentacao.dc.html`** (deck pro cliente) também não foi
  tocado — é só material de apresentação, não faz parte do produto.
- Fotos reais precisam substituir os placeholders quando o cliente mandar.
- Formulário de contato precisa de um destino real (e-mail, Formspied, API
  própria etc.) quando for pra produção.

## Bundle de design original

`README.md`, `chats/` e `project/` continuam intactos — são o handoff original
do Claude Design (fonte da verdade do design). Não foram alterados, exceto
que `eslint.config.mjs` agora ignora `project/**` (é código do protótipo, não
do app).
