/**
 * Ponto Quente - Worker de pedidos -> WhatsApp Cloud API.
 *
 * ESTADO: preparado, NÃO TESTADO contra a API real da Meta (precisa de credenciais).
 *
 * O site envia POST { order, message } para este Worker. O Worker valida o pedido,
 * recalcula nada (os preços vêm do site: ver aviso abaixo) e envia uma mensagem
 * de TEMPLATE aprovado para o número da loja.
 *
 * Secrets / variáveis (wrangler secret put ... ou painel Cloudflare):
 *   WHATSAPP_TOKEN            (secret)  token permanente do utilizador de sistema
 *   WHATSAPP_PHONE_NUMBER_ID  (var)     ID do número remetente (WhatsApp Business)
 *   STORE_WHATSAPP_NUMBER     (var)     número da loja que recebe o pedido, só dígitos (ex.: 2449XXXXXXXX)
 *   WHATSAPP_TEMPLATE_NAME    (var)     nome do template aprovado, com 1 parâmetro de corpo {{1}}
 *   WHATSAPP_TEMPLATE_LANG    (var)     ex.: pt_PT
 *   ALLOWED_ORIGIN            (var)     ex.: https://pontoquente.pages.dev
 *   GRAPH_VERSION             (var, opcional) ex.: v21.0
 *
 * IMPORTANTE:
 * - Mensagens iniciadas pela empresa fora da janela de 24 h exigem template aprovado pela Meta.
 * - Parâmetros de template não aceitam quebras de linha: o Worker achata o texto.
 * - Antes de produção: validar preços no servidor (os do cliente não são de confiança),
 *   adicionar rate limiting (Cloudflare WAF / Turnstile) e guardar os pedidos (D1/KV).
 */

const json = (data, status, origin) =>
  new Response(JSON.stringify(data), {
    status,
    headers: {
      'content-type': 'application/json',
      'access-control-allow-origin': origin || '*',
      'access-control-allow-methods': 'POST, OPTIONS',
      'access-control-allow-headers': 'content-type',
      vary: 'origin',
    },
  });

const flat = (s) => String(s).replace(/[\r\n\t]+/g, ' | ').replace(/ {2,}/g, ' ').slice(0, 1000);

function validate(order) {
  if (!order || typeof order !== 'object') return 'Pedido inválido.';
  if (!Array.isArray(order.items) || order.items.length === 0 || order.items.length > 40) return 'Itens inválidos.';
  if (!order.customer || !/^9\d{8}$/.test(String(order.customer.phone || ''))) return 'Telefone inválido.';
  if (!order.customer.name || String(order.customer.name).length > 80) return 'Nome inválido.';
  if (!Number.isFinite(order.total) || order.total <= 0 || order.total > 2000000) return 'Total inválido.';
  return null;
}

export default {
  async fetch(request, env) {
    const origin = env.ALLOWED_ORIGIN || '';
    if (request.method === 'OPTIONS') return json({}, 204, origin);
    if (request.method !== 'POST') return json({ ok: false, error: 'Método não permitido.' }, 405, origin);
    if (origin && request.headers.get('origin') !== origin) return json({ ok: false, error: 'Origem não autorizada.' }, 403, origin);

    const missing = ['WHATSAPP_TOKEN', 'WHATSAPP_PHONE_NUMBER_ID', 'STORE_WHATSAPP_NUMBER', 'WHATSAPP_TEMPLATE_NAME'].filter((k) => !env[k]);
    if (missing.length) return json({ ok: false, error: 'Integração não configurada no servidor.' }, 501, origin);

    let body;
    try { body = await request.json(); } catch (e) { return json({ ok: false, error: 'JSON inválido.' }, 400, origin); }
    const bad = validate(body.order);
    if (bad) return json({ ok: false, error: bad }, 400, origin);

    const o = body.order;
    const summary = flat(
      `Pedido ${o.id}: ` +
      o.items.map((i) => `${i.qty}x ${i.name}${i.options && i.options.length ? ` (${i.options.join(', ')})` : ''}`).join('; ') +
      ` | Total ${o.total} Kz | ${o.customer.name} ${o.customer.phone}` +
      (o.customer.zone ? ` | ${o.customer.zone}, ${o.customer.address}` : ' | Levantamento') +
      (o.customer.notes ? ` | Obs: ${o.customer.notes}` : '')
    );

    const url = `https://graph.facebook.com/${env.GRAPH_VERSION || 'v21.0'}/${env.WHATSAPP_PHONE_NUMBER_ID}/messages`;
    const res = await fetch(url, {
      method: 'POST',
      headers: { authorization: `Bearer ${env.WHATSAPP_TOKEN}`, 'content-type': 'application/json' },
      body: JSON.stringify({
        messaging_product: 'whatsapp',
        to: env.STORE_WHATSAPP_NUMBER,
        type: 'template',
        template: {
          name: env.WHATSAPP_TEMPLATE_NAME,
          language: { code: env.WHATSAPP_TEMPLATE_LANG || 'pt_PT' },
          components: [{ type: 'body', parameters: [{ type: 'text', text: summary }] }],
        },
      }),
    });
    if (!res.ok) return json({ ok: false, error: 'O WhatsApp recusou o pedido.' }, 502, origin);
    return json({ ok: true, orderId: o.id }, 200, origin);
  },
};
