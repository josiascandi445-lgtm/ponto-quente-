# Ponto Quente

Site de demonstração de uma marca de hambúrgueres e pizzas: hero com hambúrguer 3D em camadas, menu interativo com personalização, carrinho animado, checkout e confirmação por WhatsApp.

**Stack:** React 18 + Vite 5 + Framer Motion + React Router + Lucide. Build 100% estático (`dist/`), sem servidor Node em produção.

## Começar

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # gera dist/
npm run preview    # serve dist/ localmente
cp .env.example .env   # opcional: número de WhatsApp, contactos
```

Node 18.18+ (recomendado 20).

## Publicar no Cloudflare Pages

1. Envia o projeto para um repositório Git (GitHub/GitLab) e em *Workers & Pages > Create > Pages > Connect to Git*.
2. **Build command:** `npm run build`  ·  **Build output directory:** `dist`  ·  variável `NODE_VERSION=20`.
3. Define as variáveis de `.env.example` em *Settings > Environment variables* (prefixo `VITE_`; ficam públicas).
4. Alternativa sem Git: `npm run build` e `npx wrangler pages deploy dist`.

**SPA routing:** `public/_redirects` (`/* /index.html 200`) é copiado para `dist/` e faz `/pedido` e links diretos funcionarem. `public/_headers` define cache longa para `/img` e `/assets`.

## WhatsApp

- **Modo padrão (`wa.me`)**: ao confirmar, o resumo final é mostrado e o WhatsApp abre **numa nova janela/aplicação** com a mensagem pronta; o site continua aberto. O site não consegue saber se o cliente carregou em enviar, por isso diz "falta só enviar" e nunca "pedido enviado".
- **Modo API**: define `VITE_ORDER_API_URL` com o URL do Worker em `integrations/cloudflare-worker/` (WhatsApp Cloud API). O site só mostra "Pedido enviado" quando o Worker responde `ok`. Ver o README dessa pasta.
- O número padrão `244900000000` é de **demonstração** e o site avisa disso até definires `VITE_WHATSAPP_NUMBER` e `VITE_WHATSAPP_CONFIGURED=true`.

## Estrutura

```
src/
  components/   Navbar, LayerBurger (3D em camadas), CustomizeModal, CartDrawer, ...
  sections/     Hero, Highlights, MenuSection, About, Contact
  pages/        Home, Checkout, NotFound
  context/      Theme (claro/escuro), Cart (localStorage)
  data/         menu.js (catálogo e preços), layers.js
  utils/        pricing.js, order.js (validação + mensagem WhatsApp), format.js
  styles/       CSS por área
public/         img/ (WebP com alfa), _redirects, _headers
assets-src/     PNG masters e ficheiros com marca de água (fora do build)
tools/          cutout.py, export-webp.py, check-assets.mjs
integrations/   Worker Cloudflare (WhatsApp Cloud API)
```

Personalizar preços/produtos: `src/data/menu.js`. Taxas de entrega por bairro: `deliveryZones` no mesmo ficheiro. Entrega grátis: `freeDeliveryFrom` em `src/config.js`.

## O que foi e não foi testado

**Ambiente de desenvolvimento sem acesso ao npm.** Não consegui instalar Vite, Framer Motion, React Router nem Lucide, logo:

- ❌ **`npm install` e `npm run build` NÃO foram executados.** `package.json` usa versões que devem existir, mas não foram verificadas.
- ❌ **Framer Motion real não foi testado.** As animações (entrada das camadas, spring, contadores, `AnimatePresence`, parallax, voo para o carrinho) só foram escritas, não vistas a correr.
- ✅ O código foi compilado com esbuild e corrido no Chromium com **substitutos de teste** das 3 bibliotecas (aplicam o estado final, sem animar). Com isso verifiquei, em desktop e mobile: layout, hambúrguer 3D em camadas, filtros do menu, cálculo de preços da personalização (incl. meio a meio), carrinho e persistência, validação do formulário, taxa de entrega, resumo final, URL `wa.me` e conteúdo da mensagem, abertura em nova janela, tema escuro e sua persistência, rota direta `/pedido`, 404, ausência de scroll horizontal e de erros de consola.
- ❌ Não testado: `prefers-reduced-motion` (código presente), Safari/Firefox, dispositivos reais, acessibilidade com leitor de ecrã, desempenho/Lighthouse, a integração do Worker e a WhatsApp Cloud API.

Ao correres `npm install && npm run dev` pela primeira vez, espera pequenos acertos (principalmente nas animações).

## Antes de apresentar a clientes

Lê `ASSETS.md`: há ilustrações provisórias, uma só foto de pizza e três hambúrgueres com marca de água que ficaram **fora** do site.
