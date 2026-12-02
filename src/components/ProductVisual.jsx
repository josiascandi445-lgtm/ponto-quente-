import { art as artMap } from './Illustrations';
import LayerBurger from './LayerBurger';
import { burgerLayers } from '../utils/pricing';
import { buildLayers } from '../data/layers';

// Imagem do produto conforme o tipo: burger em camadas, fotografia ou ilustração.
export default function ProductVisual({ product, sel, size = 220, explode = 1, entrance = false, spread = 30, shadow = true }) {
  const v = product.visual;
  if (v.type === 'burger') {
    const layers = sel ? burgerLayers(product, sel) : buildLayers(v.layers);
    return <LayerBurger layers={layers} size={size} spread={spread} explode={explode} entrance={entrance} shadow={shadow} />;
  }
  if (v.type === 'photo') {
    return (
      <div className="pv-photo" style={{ width: size, height: size }}>
        <img src={`/img/${v.src}.webp`} alt={product.name} loading="lazy" decoding="async"
          style={{ transform: `rotate(${v.tilt || 0}deg) scale(${explode > 1 ? 1.06 : 1})` }} />
      </div>
    );
  }
  const Art = artMap[v.art];
  // cor escolhida (sabor) tem prioridade sobre a cor base
  let color = v.color;
  if (sel && product.groups) {
    product.groups.forEach((g) => {
      const c = g.choices.find((x) => x.id === sel[g.id] && x.color);
      if (c) color = c.color;
    });
  }
  return (
    <div className="pv-art" style={{ width: size, height: size }}>
      <Art color={color} topping={v.topping} className="pv-art-svg" />
    </div>
  );
}

// Miniatura para carrinho/resumo.
export function ProductThumb({ product, sel, size = 56 }) {
  const v = product.visual;
  if (v.type === 'burger') return <img className="thumb-img" width={size} height={size} src="/img/ing-bun-top.webp" alt="" loading="lazy" />;
  if (v.type === 'photo') return <img className="thumb-img" width={size} height={size} src={`/img/${v.src}.webp`} alt="" loading="lazy" />;
  return <ProductVisual product={product} sel={sel} size={size} />;
}
