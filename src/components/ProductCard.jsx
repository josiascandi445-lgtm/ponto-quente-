import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatKz } from '../utils/format';
import ProductVisual from './ProductVisual';

export default function ProductCard({ product }) {
  const { openCustomize } = useCart();
  const [hover, setHover] = useState(false);
  const burger = product.visual.type === 'burger';
  const size = burger ? 200 : product.visual.type === 'photo' ? 210 : 170;

  return (
    <motion.article
      layout
      className={`card card--${product.category}`}
      initial={{ opacity: 0, y: 24, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
      onHoverStart={() => setHover(true)}
      onHoverEnd={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
    >
      <button type="button" className="card-visual" onClick={() => openCustomize(product.id)} aria-label={`Personalizar ${product.name}`}>
        <span className="card-disc" aria-hidden="true" />
        {product.badge && <span className="card-badge">{product.badge}</span>}
        <span className="card-art">
          <ProductVisual product={product} size={size} spread={20} explode={hover ? 1.45 : 1} shadow />
        </span>
      </button>
      <div className="card-body">
        <h3>{product.name}</h3>
        <p>{product.desc}</p>
        <div className="card-foot">
          <span className="card-price"><small>{product.groups.length ? 'desde' : ''}</small> {formatKz(product.price)}</span>
          <motion.button type="button" className="btn btn-primary btn-sm" whileTap={{ scale: 0.94 }} onClick={() => openCustomize(product.id)}>
            <Plus size={16} strokeWidth={2.6} /> Adicionar
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}
