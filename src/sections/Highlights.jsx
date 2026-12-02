import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import LayerBurger from '../components/LayerBurger';
import Reveal from '../components/Reveal';
import { buildLayers } from '../data/layers';
import { getProduct } from '../data/menu';
import { useCart } from '../context/CartContext';
import { formatKz } from '../utils/format';
import useViewportWidth from '../hooks/useViewport';

const especial = buildLayers(getProduct('especial').visual.layers);
const double = buildLayers(getProduct('double').visual.layers);

function Panel({ id, cls, children, delay = 0 }) {
  const { openCustomize } = useCart();
  return (
    <Reveal className={`hl ${cls}`} delay={delay}>
      <button type="button" className="hl-hit" onClick={() => openCustomize(id)} aria-label={`Personalizar ${getProduct(id).name}`} />
      {children}
    </Reveal>
  );
}

function Info({ id, line }) {
  const p = getProduct(id);
  return (
    <div className="hl-info">
      <h3>{p.name}</h3>
      <p>{line || p.desc}</p>
      <span className="hl-cta"><strong>{formatKz(p.price)}</strong><i><ArrowUpRight size={18} /></i></span>
    </div>
  );
}

export default function Highlights() {
  const reduce = useReducedMotion();
  const vw = useViewportWidth();
  const big = vw < 600 ? 250 : vw < 1000 ? 300 : 340;
  return (
    <section className="section highlights" id="destaques">
      <div className="container">
        <Reveal className="section-head">
          <h2>Os mais pedidos da casa</h2>
          <p>Quatro razões para a tua próxima refeição não ser igual às outras.</p>
        </Reveal>
        <div className="hl-grid">
          <Panel id="especial" cls="hl--a">
            <Info id="especial" />
            <div className="hl-art hl-art--burger"><LayerBurger layers={especial} size={big} spread={Math.round(big * 0.17)} float /></div>
          </Panel>
          <Panel id="double" cls="hl--b" delay={0.08}>
            <Info id="double" line="Duas carnes, duas fatias de cheddar. Para quem não faz as coisas pela metade." />
            <div className="hl-art hl-art--burger"><LayerBurger layers={double} size={Math.round(big * 0.72)} spread={Math.round(big * 0.14)} float /></div>
          </Panel>
          <Panel id="suprema" cls="hl--c" delay={0.04}>
            <Info id="suprema" />
            <motion.img className="hl-pizza" src="/img/pizza-tabua.webp" alt="" loading="lazy" decoding="async"
              animate={reduce ? undefined : { rotate: 360 }} transition={{ duration: 90, repeat: Infinity, ease: 'linear' }} />
          </Panel>
          <Panel id="pepperoni" cls="hl--d" delay={0.12}>
            <Info id="pepperoni" line="Pepperoni a sério e mozzarella até à borda." />
            <img className="hl-pizza hl-pizza--crop" src="/img/pizza-tabua.webp" alt="" loading="lazy" decoding="async" />
            <img className="hl-bit hl-bit--1" src="/img/ing-tomato.webp" alt="" loading="lazy" />
            <img className="hl-bit hl-bit--2" src="/img/ing-onion.webp" alt="" loading="lazy" />
          </Panel>
        </div>
      </div>
    </section>
  );
}
