import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { getProduct } from '../data/menu';
import { defaultSelection, unitPrice } from '../utils/pricing';
import { formatKz } from '../utils/format';
import AnimatedNumber from './AnimatedNumber';
import ProductVisual from './ProductVisual';
import Stepper from './Stepper';
import useOverlay from '../hooks/useOverlay';
import useViewportWidth from '../hooks/useViewport';

function Group({ group, value, onChange }) {
  const multi = group.type === 'multi';
  const isOn = (id) => (multi ? value.includes(id) : value === id);
  const toggle = (id) => {
    if (multi) onChange(value.includes(id) ? value.filter((x) => x !== id) : [...value, id]);
    else onChange(group.optional && value === id ? null : id);
  };
  return (
    <fieldset className="opt-group">
      <legend>{group.label}{!multi && !group.optional && <span className="opt-req">obrigatório</span>}</legend>
      {group.hint && <p className="opt-hint">{group.hint}</p>}
      <div className="opt-list">
        {group.optional && (
          <button type="button" className={`opt ${value === null ? 'is-on' : ''}`} onClick={() => onChange(null)} role="radio" aria-checked={value === null}>
            <span className="opt-check"><Check size={13} strokeWidth={3} /></span>
            <span className="opt-label">Sem meio a meio</span>
          </button>
        )}
        {group.choices.map((c) => (
          <button key={c.id} type="button" className={`opt ${isOn(c.id) ? 'is-on' : ''}`} onClick={() => toggle(c.id)}
            role={multi ? 'checkbox' : 'radio'} aria-checked={isOn(c.id)}>
            <span className={`opt-check ${multi ? 'is-box' : ''}`}><Check size={13} strokeWidth={3} /></span>
            <span className="opt-label">{c.label}{c.hint && <small>{c.hint}</small>}</span>
            <span className="opt-price">{c.price === 0 ? 'incluído' : `${c.price > 0 ? '+' : '−'}${formatKz(Math.abs(c.price))}`}</span>
          </button>
        ))}
      </div>
    </fieldset>
  );
}

export default function CustomizeModal() {
  const { customizeId, closeCustomize, addItem } = useCart();
  const product = customizeId ? getProduct(customizeId) : null;
  const [sel, setSel] = useState(null);
  const [qty, setQty] = useState(1);
  const addRef = useRef(null);
  const closeRef = useRef(null);
  const vw = useViewportWidth();
  const small = vw < 640;

  useEffect(() => {
    if (product) { setSel(defaultSelection(product)); setQty(1); }
  }, [customizeId]); // eslint-disable-line react-hooks/exhaustive-deps

  useOverlay(!!product, closeCustomize);
  useEffect(() => { if (product) closeRef.current?.focus(); }, [product]);

  const ready = product && sel;
  const unit = ready ? unitPrice(product, sel) : 0;
  const thumb = product && (product.visual.type === 'burger' ? '/img/ing-bun-top.webp' : product.visual.type === 'photo' ? `/img/${product.visual.src}.webp` : null);

  const add = () => {
    addItem({ productId: product.id, sel, qty, fromRect: addRef.current?.getBoundingClientRect(), thumb });
    closeCustomize();
  };

  return (
    <AnimatePresence>
      {product && (
        <motion.div className="overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(e) => e.target === e.currentTarget && closeCustomize()}>
          <motion.div className="modal" role="dialog" aria-modal="true" aria-labelledby="cz-title"
            initial={{ y: 60, opacity: 0, scale: 0.98 }} animate={{ y: 0, opacity: 1, scale: 1 }} exit={{ y: 40, opacity: 0 }} transition={{ type: 'spring', stiffness: 260, damping: 28 }}>
            <button type="button" ref={closeRef} className="icon-btn modal-x" onClick={closeCustomize} aria-label="Fechar personalização"><X size={20} /></button>
            <div className="modal-body">
              <div className="modal-preview">
                <div className="modal-stage">
                  {ready && <ProductVisual product={product} sel={sel} size={product.visual.type === 'burger' ? (small ? 190 : 250) : small ? 170 : 220} spread={small ? 26 : 36} />}
                </div>
              </div>
              <div className="modal-form">
                <h2 id="cz-title">{product.name}</h2>
                <p className="modal-desc">{product.desc}</p>
                {ready && product.groups.map((g) => (
                  <Group key={g.id} group={g} value={sel[g.id]} onChange={(v) => setSel((s) => ({ ...s, [g.id]: v }))} />
                ))}
                {product.groups.length === 0 && <p className="opt-hint">Este produto não tem opções. Escolhe só a quantidade.</p>}
              </div>
            </div>
            <div className="modal-foot">
              <Stepper value={qty} onChange={setQty} />
              <button type="button" ref={addRef} className="btn btn-primary btn-add" onClick={add} disabled={!ready}>
                <span>Adicionar</span>
                <strong><AnimatedNumber value={unit * qty} /></strong>
              </button>
            </div>
            <p className="sr-only" aria-live="polite">Total {formatKz(unit * qty)}</p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
