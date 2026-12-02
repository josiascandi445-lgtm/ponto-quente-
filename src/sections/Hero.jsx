import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Flame, MessageCircle, Truck } from 'lucide-react';
import LayerBurger from '../components/LayerBurger';
import { buildLayers } from '../data/layers';
import { getProduct } from '../data/menu';
import { useCart } from '../context/CartContext';
import { formatKz } from '../utils/format';
import useViewportWidth from '../hooks/useViewport';

const heroLayers = buildLayers(['bun_bottom', 'lettuce', 'patty', 'cheese', 'onion', 'tomato', 'bun_top']);

const floaters = [
  { img: 'ing-tomato', cls: 'f1', w: 96, rot: -20, par: -70, delay: 0.7 },
  { img: 'ing-cucumber', cls: 'f2', w: 86, rot: 14, par: -40, delay: 0.85 },
  { img: 'ing-onion', cls: 'f3', w: 78, rot: 30, par: -110, delay: 1.0 },
  { img: 'ing-egg', cls: 'f4', w: 92, rot: -8, par: -55, delay: 1.1 },
  { img: 'ing-lettuce', cls: 'f5', w: 100, rot: 40, par: -90, delay: 0.95 },
  { img: 'ing-cheese', cls: 'f6', w: 90, rot: -24, par: -30, delay: 1.2 },
];

function Floater({ f, scrollY, reduce }) {
  const y = useTransform(scrollY, [0, 700], [0, reduce ? 0 : f.par]);
  return (
    <motion.div className={`floater ${f.cls}`} style={{ y }}
      initial={reduce ? false : { opacity: 0, scale: 0.4 }} animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: f.delay, type: 'spring', stiffness: 120, damping: 14 }}>
      <img src={`/img/${f.img}.webp`} alt="" width={f.w} style={{ transform: `rotate(${f.rot}deg)` }} loading="eager" decoding="async" />
    </motion.div>
  );
}

export default function Hero() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const { openCustomize } = useCart();
  const vw = useViewportWidth();
  const size = vw < 480 ? 215 : vw < 900 ? 300 : vw < 1200 ? 380 : 420;
  const especial = getProduct('especial');
  const sunY = useTransform(scrollY, [0, 700], [0, reduce ? 0 : 50]);

  return (
    <section className="hero" id="inicio">
      <div className="container hero-grid">
        <div className="hero-copy">
          <motion.span className="tag" initial={reduce ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <Flame size={14} fill="currentColor" /> SABOR SEM LIMITES
          </motion.span>
          <motion.h1 initial={reduce ? false : { opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}>
            A tua fome merece algo extraordinário.
          </motion.h1>
          <motion.p className="hero-lead" initial={reduce ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.8 }}>
            Hambúrgueres grelhados na hora, pizzas de forno quente e batata crocante. Escolhe, personaliza e faz o teu pedido em menos de um minuto.
          </motion.p>
          <motion.div className="hero-cta" initial={reduce ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.8 }}>
            <Link to="/#menu" className="btn btn-primary btn-lg">Explorar menu</Link>
            <button type="button" className="btn btn-ghost btn-lg" onClick={() => openCustomize('especial')}>Fazer pedido</button>
          </motion.div>
          <ul className="hero-facts">
            <li><Flame size={16} /> Grelhado na hora</li>
            <li><Truck size={16} /> Entrega ou levantamento</li>
            <li><MessageCircle size={16} /> Confirmação por WhatsApp</li>
          </ul>
        </div>

        <div className="hero-art" aria-label="Hambúrguer Ponto Quente com os ingredientes separados em camadas">
          <motion.div className="hero-sun" style={{ y: sunY }} initial={reduce ? false : { scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 1, ease: [0.2, 0.8, 0.2, 1] }}>
            <span className="sun-ring" />
            <span className="sun-ring sun-ring--2" />
          </motion.div>
          <div className="hero-burger">
            <LayerBurger layers={heroLayers} size={size} spread={Math.round(size * 0.18)} float entrance interactive eager />
          </div>
          {floaters.map((f) => <Floater key={f.cls} f={f} scrollY={scrollY} reduce={reduce} />)}
          <span className="spark s1" aria-hidden="true" /><span className="spark s2" aria-hidden="true" /><span className="spark s3" aria-hidden="true" />
          <motion.button type="button" className="sticker" onClick={() => openCustomize('especial')}
            initial={reduce ? false : { scale: 0, rotate: -30 }} animate={{ scale: 1, rotate: -8 }} transition={{ delay: 1.4, type: 'spring', stiffness: 160, damping: 11 }}
            whileHover={reduce ? undefined : { rotate: 0, scale: 1.06 }} whileTap={{ scale: 0.95 }}>
            <span>{especial.name}</span>
            <strong>{formatKz(especial.price)}</strong>
          </motion.button>
        </div>
      </div>
    </section>
  );
}
