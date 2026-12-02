import { config, isDemoNumber } from '../config';
import { formatKz } from './format';

// Telefones de Angola: 9 dígitos a começar por 9, com ou sem +244.
export function normalizePhone(raw) {
  const d = String(raw || '').replace(/[\s\-().]/g, '');
  const m = d.match(/^(?:\+?244)?(9\d{8})$/);
  return m ? m[1] : null;
}

export function validateOrder(form, mode, zone) {
  const e = {};
  if (!form.name.trim() || form.name.trim().split(/\s+/).length < 2) e.name = 'Escreve o nome completo (nome e apelido).';
  if (!normalizePhone(form.phone)) e.phone = 'Número inválido. Exemplo: 923 456 789.';
  if (mode === 'delivery') {
    if (!zone) e.zone = 'Escolhe o bairro de entrega.';
    if (form.address.trim().length < 6) e.address = 'Indica a rua, o número ou um ponto de referência.';
  }
  return e;
}

export function newOrderId() {
  const t = Date.now().toString(36).toUpperCase().slice(-5);
  return `PQ-${t}`;
}

export function buildOrder({ id, items, totals, form, mode, zone }) {
  return {
    id,
    createdAt: new Date().toISOString(),
    mode,
    customer: {
      name: form.name.trim(),
      phone: normalizePhone(form.phone),
      zone: mode === 'delivery' ? zone.label : null,
      address: mode === 'delivery' ? form.address.trim() : null,
      notes: form.notes.trim() || null,
    },
    items: items.map((i) => ({
      productId: i.productId, name: i.product.name, qty: i.qty, unit: i.unit,
      lineTotal: i.unit * i.qty, options: i.details,
    })),
    subtotal: totals.subtotal, delivery: totals.delivery, total: totals.total, currency: 'AOA',
  };
}

// Mensagem organizada para o WhatsApp da loja (formatação WhatsApp: *negrito*).
export function buildMessage(order) {
  const L = [];
  L.push(`*NOVO PEDIDO · PONTO QUENTE*`);
  L.push(`Pedido ${order.id}`);
  L.push('');
  L.push('*Itens*');
  order.items.forEach((i) => {
    L.push(`${i.qty}× ${i.name} — ${formatKz(i.lineTotal)}`);
    if (i.options.length) L.push(`   ${i.options.join(', ')}`);
  });
  L.push('');
  L.push(`Subtotal: ${formatKz(order.subtotal)}`);
  if (order.mode === 'delivery') L.push(`Entrega (${order.customer.zone}): ${order.delivery ? formatKz(order.delivery) : 'grátis'}`);
  L.push(`*Total: ${formatKz(order.total)}*`);
  L.push('');
  L.push('*Cliente*');
  L.push(`Nome: ${order.customer.name}`);
  L.push(`Telefone: ${order.customer.phone}`);
  if (order.mode === 'delivery') {
    L.push(`Bairro: ${order.customer.zone}`);
    L.push(`Endereço: ${order.customer.address}`);
  } else {
    L.push('Levantamento no restaurante');
  }
  if (order.customer.notes) L.push(`Observações: ${order.customer.notes}`);
  return L.join('\n');
}

export const waLink = (message) => `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(message)}`;

// Abre o WhatsApp numa nova janela/aplicação sem substituir a página atual.
export function openWhatsApp(message) {
  const w = window.open(waLink(message), '_blank', 'noopener,noreferrer');
  return !!w;
}

// Envio por API (Cloudflare Worker -> WhatsApp Cloud API). Só corre se VITE_ORDER_API_URL estiver definido.
export async function sendViaApi(order) {
  const res = await fetch(config.orderApiUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ order, message: buildMessage(order) }),
  });
  let data = null;
  try { data = await res.json(); } catch (e) { /* resposta sem JSON */ }
  if (!res.ok || !data || data.ok !== true) throw new Error((data && data.error) || `Falha ${res.status}`);
  return data;
}

export const integrationMode = () => (config.orderApiUrl ? 'api' : 'wa-me');
export { isDemoNumber };
