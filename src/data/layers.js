// Camadas do hambúrguer 3D. "img" = ficheiro em /img (PNG transparente exportado para WebP).
// "svg" = ilustração própria (sem foto): ver components/Illustrations.jsx
// rank = ordem de baixo para cima. scale = tamanho relativo ao pão. rot = rotação base.
const L = {
  bun_bottom: { img: 'ing-bun-bottom', rank: 0, scale: 1, rot: 0, gap: 1 },
  lettuce: { img: 'ing-lettuce', rank: 1, scale: 1.12, rot: -18, gap: 0.8 },
  cucumber: { img: 'ing-cucumber', rank: 2, scale: 0.86, rot: 10, gap: 0.55 },
  patty: { img: 'ing-patty', rank: 3, scale: 0.98, rot: 24, gap: 1.2 },
  egg: { img: 'ing-egg', rank: 3.5, scale: 0.84, rot: -12, gap: 0.7 },
  bacon: { svg: 'bacon', rank: 4, scale: 0.98, rot: 8, gap: 0.6 },
  cheese: { img: 'ing-cheese', rank: 5, scale: 1.0, rot: 14, gap: 0.55 },
  patty2: { img: 'ing-patty', rank: 6, scale: 0.98, rot: -30, gap: 1.2 },
  cheese2: { img: 'ing-cheese', rank: 7, scale: 1.0, rot: -10, gap: 0.55 },
  onion: { img: 'ing-onion', rank: 8, scale: 0.84, rot: 0, gap: 0.5 },
  tomato: { img: 'ing-tomato', rank: 9, scale: 0.84, rot: 20, gap: 0.7 },
  bun_top: { img: 'ing-bun-top', rank: 10, scale: 1, rot: -8, gap: 1.2 },
};

// "cheesex" = uma segunda cópia do mesmo ingrediente (extra), logo acima da primeira.
export function layerDef(key) {
  const m = key.match(/^(.*?)(x+)$/);
  const base = L[m ? m[1] : key];
  if (!base) return null;
  if (!m) return { key, ...base };
  const n = m[2].length;
  return { key, ...base, rank: base.rank + 0.1 * n, rot: base.rot + 37 * n };
}

// Recebe chaves (podem repetir-se) e devolve camadas ordenadas, com chaves únicas.
export function buildLayers(keys) {
  const seen = {};
  const out = keys.map((k) => {
    seen[k] = (seen[k] || 0) + 1;
    const uniq = k + 'x'.repeat(seen[k] - 1);
    return layerDef(uniq);
  }).filter(Boolean);
  return out.sort((a, b) => a.rank - b.rank);
}
