import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ShoppingBag, Trash2, Truck, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { config } from '../config';
import { formatKz } from '../utils/format';
import AnimatedNumber from './AnimatedNumber';
import { ProductThumb } from './ProductVisual';
import Stepper from './Stepper';
import useOverlay from '../hooks/useOverlay';

export function CartLines({ editable = true }) {
  const { items, setQty, removeItem } = useCart();
  return (
    <ul className="lines">
      <AnimatePresence initial={false}>
        {items.map((i) => (
          <motion.li key={i.key} layout className="line"
            initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -60, backgroundColor: 'rgba(225,29,46,.16)', transition: { duration: 0.28 } }}>
            <div className="line-thumb"><ProductThumb product={i.product} sel={i.sel} /></div>
            <div className="line-main">
              <strong>{i.product.name}</strong>
              {i.details.length > 0 && <span className="line-det">{i.details.join(' · ')}</span>}
              <span className="line-unit">{formatKz(i.unit)} cada</span>
              {editable && (
                <div className="line-ctrl">
                  <Stepper small value={i.qty} onChange={(q) => setQty(i.key, q)} label={`Quantidade de ${i.product.name}`} />
                  <button type="button" className="link-btn danger" onClick={() => removeItem(i.key)}><Trash2 size={14} /> Remover</button>
                </div>
              )}
            </div>
            <div className="line-price"><AnimatedNumber value={i.unit * i.qty} /></div>
          </motion.li>
        ))}
      </AnimatePresence>
    </ul>
  );
}

export function FreeDeliveryBar({ subtotal }) {
  const pct = Math.min(100, (subtotal / config.freeDeliveryFrom) * 100);
  const left = Math.max(0, config.freeDeliveryFrom - subtotal);
  return (
    <div className="freebar">
      <p><Truck size={15} /> {left > 0 ? <>Faltam <strong>{formatKz(left)}</strong> para entrega grátis</> : <strong>Entrega grátis neste pedido</strong>}</p>
      <div className="freebar-track"><motion.div className="freebar-fill" animate={{ width: `${pct}%` }} transition={{ type: 'spring', stiffness: 120, damping: 20 }} /></div>
    </div>
  );
}

export default function CartDrawer() {
  const { drawerOpen, closeDrawer, items } = useCart();
  const navigate = useNavigate();
  const closeRef = useRef(null);
  useOverlay(drawerOpen, closeDrawer);
  useEffect(() => { if (drawerOpen) closeRef.current?.focus(); }, [drawerOpen]);
  const subtotal = items.reduce((s, i) => s + i.unit * i.qty, 0);

  const goMenu = () => { closeDrawer(); navigate('/#menu'); };
  const checkout = () => { closeDrawer(); navigate('/pedido'); window.scrollTo({ top: 0 }); };

  return (
    <AnimatePresence>
      {drawerOpen && (
        <motion.div className="overlay overlay--side" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(e) => e.target === e.currentTarget && closeDrawer()}>
          <motion.aside className="drawer" role="dialog" aria-modal="true" aria-labelledby="drawer-title"
            initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', stiffness: 280, damping: 32 }}>
            <header className="drawer-head">
              <h2 id="drawer-title">O teu pedido</h2>
              <button type="button" ref={closeRef} className="icon-btn" onClick={closeDrawer} aria-label="Fechar pedido"><X size={20} /></button>
            </header>
            {items.length === 0 ? (
              <div className="empty">
                <span className="empty-ic"><ShoppingBag size={30} /></span>
                <h3>Ainda não escolheste nada</h3>
                <p>Abre o menu, personaliza um hambúrguer ou uma pizza e ele aparece aqui.</p>
                <button type="button" className="btn btn-primary" onClick={goMenu}>Ver o menu</button>
              </div>
            ) : (
              <>
                <div className="drawer-scroll"><CartLines /></div>
                <footer className="drawer-foot">
                  <FreeDeliveryBar subtotal={subtotal} />
                  <div className="sum-row"><span>Subtotal</span><strong><AnimatedNumber value={subtotal} /></strong></div>
                  <p className="sum-note">A taxa de entrega é calculada no passo seguinte, conforme o bairro.</p>
                  <button type="button" className="btn btn-primary btn-block" onClick={checkout}>Finalizar pedido</button>
                  <button type="button" className="link-btn center" onClick={goMenu}>Continuar a escolher</button>
                </footer>
              </>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
