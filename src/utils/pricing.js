import { getProduct } from '../data/menu';
import { buildLayers } from '../data/layers';
import { config } from '../config';

// selection = { [groupId]: choiceId | choiceId[] }
export function defaultSelection(product) {
  const sel = {};
  product.groups.forEach((g) => {
    if (g.type === 'multi') sel[g.id] = [];
    else sel[g.id] = g.optional ? null : g.choices[0].id;
  });
  return sel;
}

export function selectedChoices(product, sel) {
  const out = [];
  product.groups.forEach((g) => {
    const v = sel[g.id];
    const ids = Array.isArray(v) ? v : v ? [v] : [];
    ids.forEach((id) => {
      const c = g.choices.find((x) => x.id === id);
      if (c) out.push({ group: g, choice: c });
    });
  });
  return out;
}

export function unitPrice(product, sel) {
  return product.price + selectedChoices(product, sel).reduce((s, { choice }) => s + choice.price, 0);
}

// Camadas visíveis no hambúrguer conforme as opções escolhidas.
export function burgerLayers(product, sel) {
  const keys = [...product.visual.layers];
  selectedChoices(product, sel).forEach(({ choice }) => { if (choice.layer) keys.push(choice.layer); });
  return buildLayers(keys);
}

// Linha de resumo legível: "Grande · Queijo extra, Bacon extra"
export function describeSelection(product, sel) {
  const parts = selectedChoices(product, sel).map(({ group, choice }) => {
    if (group.id === 'flavor2') return `Meio a meio com ${choice.label}`;
    return choice.label;
  });
  return parts;
}

export function lineKey(productId, sel) {
  const norm = Object.keys(sel).sort().map((k) => `${k}=${Array.isArray(sel[k]) ? [...sel[k]].sort().join('+') : sel[k] || ''}`).join('|');
  return `${productId}::${norm}`;
}

export function cartTotals(items, zone, mode) {
  const subtotal = items.reduce((s, i) => s + i.unit * i.qty, 0);
  const qualifiesFree = subtotal >= config.freeDeliveryFrom;
  let delivery = 0;
  if (mode === 'delivery' && zone && !qualifiesFree) delivery = zone.fee;
  return { subtotal, delivery, total: subtotal + delivery, qualifiesFree };
}

export { getProduct };
