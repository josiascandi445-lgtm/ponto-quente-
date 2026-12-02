import { useState } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import ProductCard from '../components/ProductCard';
import Reveal from '../components/Reveal';
import { categories, products } from '../data/menu';

export default function MenuSection() {
  const [cat, setCat] = useState('hamburgueres');
  const list = products.filter((p) => p.category === cat);
  return (
    <section className="section menu" id="menu">
      <div className="container">
        <Reveal className="section-head">
          <h2>Escolhe, personaliza, pede</h2>
          <p>Toca num produto para mudar o tamanho, juntar queijo, bacon ou ovo. O preço atualiza em tempo real.</p>
        </Reveal>
        <LayoutGroup id="menu-tabs">
          <div className="tabs" role="tablist" aria-label="Categorias do menu">
            {categories.map((c) => (
              <button key={c.id} type="button" role="tab" id={`tab-${c.id}`} aria-selected={cat === c.id} aria-controls="menu-panel"
                className={`tab ${cat === c.id ? 'is-on' : ''}`} onClick={() => setCat(c.id)}>
                {cat === c.id && <motion.span layoutId="tab-pill" className="tab-pill" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
                <span className="tab-label">{c.label}</span>
              </button>
            ))}
          </div>
        </LayoutGroup>
        <motion.div layout className="grid" id="menu-panel" role="tabpanel" aria-labelledby={`tab-${cat}`}>
          <AnimatePresence mode="popLayout" initial={false}>
            {list.map((p) => <ProductCard key={p.id} product={p} />)}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
