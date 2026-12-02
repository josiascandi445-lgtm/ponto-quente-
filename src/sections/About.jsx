import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { Beef, Flame, Users } from 'lucide-react';
import AnimatedNumber from '../components/AnimatedNumber';
import Reveal from '../components/Reveal';
import { categories, deliveryZones, products } from '../data/menu';
import { formatNumber } from '../utils/format';

function Stat({ value, label }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const [v, setV] = useState(0);
  useEffect(() => { if (inView) setV(value); }, [inView, value]);
  return (
    <div ref={ref} className="stat">
      <strong><AnimatedNumber value={v} format={formatNumber} duration={1.2} /></strong>
      <span>{label}</span>
    </div>
  );
}

export default function About() {
  const reduce = useReducedMotion();
  return (
    <section className="section about" id="sobre">
      <div className="container about-grid">
        <Reveal className="about-art" y={20}>
          <div className="about-blob" />
          <motion.img className="about-pizza" src="/img/pizza-tabua.webp" alt="Pizza Suprema numa tábua de madeira" loading="lazy" decoding="async"
            animate={reduce ? undefined : { rotate: [0, 6, 0] }} transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }} />
          <img className="about-bit ab1" src="/img/ing-tomato.webp" alt="" loading="lazy" />
          <img className="about-bit ab2" src="/img/ing-lettuce.webp" alt="" loading="lazy" />
          <img className="about-bit ab3" src="/img/ing-cheese.webp" alt="" loading="lazy" />
        </Reveal>
        <div className="about-copy">
          <Reveal as="h2">Mais do que matar a fome</Reveal>
          <Reveal as="p" className="about-quote" delay={0.05}>
            Mais do que matar a fome, queremos transformar cada refeição numa experiência. Ingredientes selecionados, sabores intensos e aquele toque especial que faz toda a diferença.
          </Reveal>
          <Reveal as="ul" className="about-points" delay={0.1}>
            <li><span><Beef size={20} /></span><div><strong>Ingredientes selecionados</strong><p>Carne grelhada, queijo a sério e legumes frescos em cada camada.</p></div></li>
            <li><span><Flame size={20} /></span><div><strong>Sempre na hora</strong><p>Nada fica à espera debaixo de uma lâmpada. Fazemos quando pedes.</p></div></li>
            <li><span><Users size={20} /></span><div><strong>Feito à tua medida</strong><p>Tamanho, massa, extras: o pedido é teu e muda como quiseres.</p></div></li>
          </Reveal>
          <div className="stats">
            <Stat value={products.length} label="produtos no menu" />
            <Stat value={categories.length} label="categorias" />
            <Stat value={deliveryZones.length} label="bairros com entrega" />
          </div>
        </div>
      </div>
    </section>
  );
}
