import { AnimatePresence, motion } from 'framer-motion';
import { Check, X } from 'lucide-react';
import { useCart } from '../context/CartContext';

// Toasts (confirmações, desfazer) + animação do produto a voar para o carrinho.
export default function Feedback() {
  const { toasts, dismissToast, flights, endFlight } = useCart();
  return (
    <>
      <div className="toasts" role="status" aria-live="polite">
        <AnimatePresence>
          {toasts.map((t) => (
            <motion.div key={t.id} layout className="toast" initial={{ opacity: 0, y: 24, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12, scale: 0.96 }}>
              <span className="toast-ic"><Check size={14} strokeWidth={3} /></span>
              <span className="toast-text">{t.text}</span>
              {t.action && <button type="button" className="toast-act" onClick={() => { t.action.run(); dismissToast(t.id); }}>{t.action.label}</button>}
              <button type="button" className="toast-x" aria-label="Fechar aviso" onClick={() => dismissToast(t.id)}><X size={14} /></button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
      {flights.map((f) => (
        <motion.div key={f.id} className="flyer" aria-hidden="true"
          initial={{ x: f.from.x - 22, y: f.from.y - 22, scale: 1, opacity: 1 }}
          animate={{ x: f.to.x - 22, y: f.to.y - 22, scale: 0.35, opacity: 0.2, rotate: 200 }}
          transition={{ duration: 0.75, ease: [0.5, 0, 0.2, 1] }}
          onAnimationComplete={() => endFlight(f.id)}>
          {f.thumb ? <img src={f.thumb} alt="" /> : null}
        </motion.div>
      ))}
    </>
  );
}
