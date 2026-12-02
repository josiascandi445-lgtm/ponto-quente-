import { useEffect, useMemo, useRef } from 'react';
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { Bacon } from './Illustrations';

const TILT = 58; // inclinação (graus) do hambúrguer "explodido"
const RAD = (Math.PI / 180) * TILT;

/**
 * Hambúrguer em camadas reais (PNG transparentes) com profundidade 3D por CSS.
 * Cada ingrediente é uma imagem independente que flutua e se separa ao passar o rato.
 */
export default function LayerBurger({
  layers, size = 320, spread = 44, explode = 1, float = false, entrance = false,
  interactive = false, shadow = true, eager = false, className = '',
}) {
  const reduce = useReducedMotion();
  const wrap = useRef(null);

  const zs = useMemo(() => {
    const out = [];
    layers.forEach((l, i) => {
      out.push(i === 0 ? 0 : out[i - 1] + ((l.gap + layers[i - 1].gap) / 2) * spread);
    });
    return out;
  }, [layers, spread]);

  const zTop = (zs[zs.length - 1] || 0) * explode;
  const flat = size * Math.cos(RAD);
  const H = Math.round(flat + zTop * Math.sin(RAD) + size * 0.16);
  const groupTop = H - flat / 2 - size / 2 - size * 0.04;

  // inclinação reativa ao rato (só quando interactive e sem reduced motion)
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rz = useSpring(px, { stiffness: 90, damping: 18 });
  useEffect(() => {
    if (!interactive || reduce) return undefined;
    const el = wrap.current;
    const move = (e) => {
      const r = el.getBoundingClientRect();
      px.set(((e.clientX - (r.left + r.width / 2)) / r.width) * 16);
      py.set(0);
    };
    const leave = () => { px.set(0); py.set(0); };
    window.addEventListener('pointermove', move, { passive: true });
    el.addEventListener('pointerleave', leave);
    return () => { window.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave); };
  }, [interactive, reduce, px, py]);

  const baseW = size * 0.9;

  return (
    <div ref={wrap} className={`lb ${float ? 'lb--float' : ''} ${className}`} style={{ width: size, height: H }}>
      <motion.div
        className="lb-group"
        style={{ width: size, height: size, top: groupTop, rotateX: TILT, rotateZ: interactive && !reduce ? rz : 0 }}
      >
        {shadow && <div className="lb-shadow" style={{ transform: 'translateZ(-26px)' }} />}
        <AnimatePresence initial={entrance}>
          {layers.map((l, i) => {
            const z = zs[i] * explode;
            const w = baseW * l.scale;
            const delay = entrance ? i * 0.09 : 0;
            return (
              <motion.div
                key={l.key}
                className="lb-layer"
                style={{ width: w, marginLeft: -w / 2, marginTop: -w / 2, height: w }}
                initial={reduce ? false : { z: z + 260, opacity: 0, rotate: l.rot - 25 }}
                animate={{ z, opacity: 1, rotate: l.rot }}
                exit={reduce ? { opacity: 0 } : { z: z + 220, opacity: 0, transition: { duration: 0.28 } }}
                transition={{ type: 'spring', stiffness: 130, damping: 17, delay, opacity: { duration: 0.3, delay } }}
              >
                <div
                  className="lb-bob"
                  style={{ '--bob': `${6 + (i % 3) * 3}px`, '--dur': `${5 + (i % 4) * 0.7}s`, '--del': `${-i * 0.8}s` }}
                >
                  {l.svg === 'bacon'
                    ? <Bacon className="lb-img" />
                    : <img className="lb-img" src={`/img/${l.img}.webp`} alt="" draggable="false" loading={eager ? 'eager' : 'lazy'} decoding="async" />}
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
