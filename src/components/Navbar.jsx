import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, ShoppingBag, X } from 'lucide-react';
import Logo from './Logo';
import ThemeToggle from './ThemeToggle';
import { useCart } from '../context/CartContext';

const links = [
  { to: '/', label: 'Início' },
  { to: '/#menu', label: 'Menu' },
  { to: '/#sobre', label: 'Sobre nós' },
  { to: '/#contactos', label: 'Contactos' },
];

export default function Navbar() {
  const { count, bump, openDrawer, cartIconRef } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const esc = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', esc);
    return () => { window.removeEventListener('keydown', esc); document.body.style.overflow = ''; };
  }, [open]);

  return (
    <header className={`nav ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="nav-inner">
        <Logo onClick={() => setOpen(false)} />
        <nav className="nav-links" aria-label="Principal">
          {links.map((l) => <Link key={l.label} to={l.to}>{l.label}</Link>)}
        </nav>
        <div className="nav-actions">
          <ThemeToggle />
          <button type="button" className="icon-btn cart-btn" onClick={openDrawer} ref={cartIconRef} aria-label={`Abrir pedido, ${count} ${count === 1 ? 'item' : 'itens'}`}>
            <motion.span key={bump} className="icon-swap" animate={bump ? { rotate: [0, -16, 12, -6, 0], scale: [1, 1.22, 1] } : undefined} transition={{ duration: 0.5 }}>
              <ShoppingBag size={20} />
            </motion.span>
            <AnimatePresence>
              {count > 0 && (
                <motion.span key="badge" className="badge" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span key={count} className="badge-num" initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -10, opacity: 0 }} transition={{ duration: 0.18 }}>{count}</motion.span>
                  </AnimatePresence>
                </motion.span>
              )}
            </AnimatePresence>
          </button>
          <Link to="/#menu" className="btn btn-primary btn-sm nav-cta">Pedir agora</Link>
          <button type="button" className="icon-btn nav-burger" onClick={() => setOpen((o) => !o)} aria-label={open ? 'Fechar menu' : 'Abrir menu'} aria-expanded={open}>
            {open ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav className="mobile-nav" aria-label="Menu móvel"
            initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.22 }}>
            {links.map((l, i) => (
              <motion.div key={l.label} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.04 * i + 0.05 }}>
                <Link to={l.to} onClick={() => setOpen(false)}>{l.label}</Link>
              </motion.div>
            ))}
            <Link to="/#menu" className="btn btn-primary btn-block" onClick={() => setOpen(false)}>Pedir agora</Link>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
