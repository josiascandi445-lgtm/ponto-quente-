import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { getProduct } from '../data/menu';
import { describeSelection, lineKey, unitPrice } from '../utils/pricing';

const CartContext = createContext(null);
const KEY = 'pq-cart-v1';

// Reconstrói o carrinho a partir do localStorage recalculando preços pelo catálogo atual.
function load() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || '[]');
    if (!Array.isArray(raw)) return [];
    return raw.map((r) => {
      const product = getProduct(r.productId);
      if (!product || !r.sel || !(r.qty > 0)) return null;
      return {
        key: lineKey(product.id, r.sel), productId: product.id, sel: r.sel,
        qty: Math.min(99, Math.floor(r.qty)), unit: unitPrice(product, r.sel),
      };
    }).filter(Boolean);
  } catch (e) { return []; }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(load);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [customizeId, setCustomizeId] = useState(null);
  const [bump, setBump] = useState(0);
  const [toasts, setToasts] = useState([]);
  const [flights, setFlights] = useState([]);
  const cartIconRef = useRef(null);
  const toastId = useRef(0);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(items.map(({ productId, sel, qty }) => ({ productId, sel, qty }))));
    } catch (e) { /* ignora */ }
  }, [items]);

  const toast = useCallback((text, action) => {
    const id = ++toastId.current;
    setToasts((t) => [...t.slice(-2), { id, text, action }]);
    window.setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), action ? 5000 : 2600);
  }, []);
  const dismissToast = useCallback((id) => setToasts((t) => t.filter((x) => x.id !== id)), []);

  const addItem = useCallback(({ productId, sel, qty, fromRect, thumb }) => {
    const product = getProduct(productId);
    if (!product) return;
    const key = lineKey(productId, sel);
    const unit = unitPrice(product, sel);
    setItems((prev) => {
      const found = prev.find((i) => i.key === key);
      if (found) return prev.map((i) => (i.key === key ? { ...i, qty: Math.min(99, i.qty + qty) } : i));
      return [...prev, { key, productId, sel, qty, unit }];
    });
    setBump((b) => b + 1);
    toast(`${qty}× ${product.name} adicionado ao pedido`);
    if (fromRect && cartIconRef.current && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const to = cartIconRef.current.getBoundingClientRect();
      const id = Date.now() + Math.random();
      setFlights((f) => [...f, {
        id, thumb,
        from: { x: fromRect.left + fromRect.width / 2, y: fromRect.top + fromRect.height / 2 },
        to: { x: to.left + to.width / 2, y: to.top + to.height / 2 },
      }]);
    }
  }, [toast]);

  const endFlight = useCallback((id) => setFlights((f) => f.filter((x) => x.id !== id)), []);

  const setQty = useCallback((key, qty) => {
    setItems((prev) => prev.map((i) => (i.key === key ? { ...i, qty: Math.max(1, Math.min(99, qty)) } : i)));
  }, []);

  const removeItem = useCallback((key) => {
    setItems((prev) => {
      const idx = prev.findIndex((i) => i.key === key);
      if (idx < 0) return prev;
      const removed = prev[idx];
      const product = getProduct(removed.productId);
      toast(`${product.name} removido`, {
        label: 'Desfazer',
        run: () => setItems((cur) => (cur.some((i) => i.key === removed.key) ? cur : [...cur.slice(0, idx), removed, ...cur.slice(idx)])),
      });
      return prev.filter((i) => i.key !== key);
    });
  }, [toast]);

  const clear = useCallback(() => setItems([]), []);

  const detailed = useMemo(() => items.map((i) => {
    const product = getProduct(i.productId);
    return { ...i, product, details: describeSelection(product, i.sel) };
  }), [items]);

  const count = items.reduce((s, i) => s + i.qty, 0);

  const value = {
    items: detailed, count, addItem, setQty, removeItem, clear,
    drawerOpen, openDrawer: () => setDrawerOpen(true), closeDrawer: () => setDrawerOpen(false),
    customizeId, openCustomize: setCustomizeId, closeCustomize: () => setCustomizeId(null),
    bump, toasts, dismissToast, toast, flights, endFlight, cartIconRef,
  };
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export const useCart = () => useContext(CartContext);
