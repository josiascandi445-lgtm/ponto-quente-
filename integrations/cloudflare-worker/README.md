# Integração futura: Cloudflare Worker + WhatsApp Cloud API

Estado: **preparada, não testada** (precisa de conta Meta Business e credenciais).

1. Cria um número WhatsApp Business na Cloud API e um **template** de utilidade com um parâmetro `{{1}}` no corpo (ex.: "Novo pedido: {{1}}"). Aguarda a aprovação.
2. Preenche as variáveis em `wrangler.toml` e define o token: `npx wrangler secret put WHATSAPP_TOKEN`.
3. `npx wrangler deploy` dentro desta pasta.
4. No Cloudflare Pages (Settings > Environment variables) define `VITE_ORDER_API_URL` com o URL do Worker e faz novo deploy.

Com `VITE_ORDER_API_URL` definido, o site envia o pedido ao Worker e mostra "Pedido enviado" **só** quando o Worker responde `{ ok: true }`. Se falhar, oferece o fallback `wa.me`.

Antes de produção: validar preços no servidor, limitar abusos (Turnstile/WAF) e guardar pedidos (D1/KV).
