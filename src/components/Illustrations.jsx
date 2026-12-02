import { useId } from 'react';

// Ilustrações vetoriais próprias (sem fotografia) para itens sem foto fornecida.
// São PROVISÓRIAS: substituir por fotografia/3D licenciada quando disponível (ver ASSETS.md).

export function Fries({ topping = false, className }) {
  const id = useId();
  const sticks = [[52, 28, -12, 70], [68, 18, -6, 82], [84, 10, -2, 90], [100, 6, 2, 94], [116, 12, 6, 86], [132, 22, 12, 76], [76, 24, 8, 80], [108, 20, -8, 84]];
  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label="Batata frita">
      <defs>
        <linearGradient id={`f${id}`} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#FFD35A" /><stop offset="1" stopColor="#F2A81D" /></linearGradient>
        <linearGradient id={`b${id}`} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#FF6B00" /><stop offset="1" stopColor="#D94F00" /></linearGradient>
      </defs>
      {sticks.map(([x, y, r, h], i) => (
        <rect key={i} x={x} y={y} width="13" height={h} rx="3" fill={`url(#f${id})`} stroke="#D98E10" strokeWidth="1" transform={`rotate(${r} ${x + 6} ${y + h})`} />
      ))}
      {topping && (
        <g>
          <path d="M58 84c10-10 22-4 34-8s26-2 34 6 10 14 2 18-20-4-30 2-26 4-38-2-12-10-2-16z" fill="#FFB400" />
          <path d="M70 80c6-3 12 0 18-2" stroke="#FFE08A" strokeWidth="3" strokeLinecap="round" fill="none" />
          {[[74, 88, 20], [96, 80, -10], [114, 92, 30], [88, 98, 5]].map(([x, y, r], i) => <rect key={i} x={x} y={y} width="14" height="5" rx="2" fill="#9B2C1C" transform={`rotate(${r} ${x} ${y})`} />)}
        </g>
      )}
      <path d="M44 100h112l-14 84a8 8 0 0 1-8 7H66a8 8 0 0 1-8-7z" fill={`url(#b${id})`} />
      <path d="M44 100h112l-2 12H46z" fill="#FF8A24" />
      <path d="M100 124c3 6 9 8 9 15a9 9 0 0 1-18 0c0-4 2-7 4-9 0 2 1 3 2 4-1-4 0-7 3-10z" fill="#fff" />
    </svg>
  );
}

export function Rings({ className }) {
  const id = useId();
  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label="Anéis de cebola">
      <defs><radialGradient id={`r${id}`} cx=".4" cy=".35"><stop offset="0" stopColor="#FFD27A" /><stop offset="1" stopColor="#D98B1E" /></radialGradient></defs>
      {[[100, 68, 46], [64, 118, 42], [138, 122, 44]].map(([x, y, r], i) => (
        <g key={i}>
          <circle cx={x} cy={y + 4} r={r} fill="none" stroke="rgba(0,0,0,.18)" strokeWidth="22" />
          <circle cx={x} cy={y} r={r} fill="none" stroke={`url(#r${id})`} strokeWidth="22" />
          <circle cx={x} cy={y} r={r + 8} fill="none" stroke="#B8721A" strokeWidth="1.5" strokeDasharray="3 5" opacity=".7" />
        </g>
      ))}
    </svg>
  );
}

export function Can({ color = '#E11D2E', className }) {
  const id = useId();
  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label="Lata de refrigerante">
      <defs>
        <linearGradient id={`c${id}`} x1="0" x2="1"><stop offset="0" stopColor={color} /><stop offset=".35" stopColor="#fff" stopOpacity=".55" /><stop offset=".6" stopColor={color} /><stop offset="1" stopColor="#000" stopOpacity=".35" /></linearGradient>
        <linearGradient id={`m${id}`} x1="0" x2="1"><stop offset="0" stopColor="#bfc4c9" /><stop offset=".4" stopColor="#f4f6f8" /><stop offset="1" stopColor="#8d949a" /></linearGradient>
      </defs>
      <ellipse cx="100" cy="186" rx="44" ry="8" fill="rgba(0,0,0,.25)" />
      <path d="M62 38h76v132c0 8-17 14-38 14s-38-6-38-14z" fill={color} />
      <path d="M62 38h76v132c0 8-17 14-38 14s-38-6-38-14z" fill={`url(#c${id})`} />
      <path d="M62 66h76v52H62z" fill="#fff" opacity=".92" />
      <path d="M100 74c3 8 11 11 11 19a11 11 0 0 1-22 0c0-5 3-9 5-11 0 3 1 5 3 6-1-5 0-10 3-14z" fill="#FF6B00" />
      <text x="100" y="112" textAnchor="middle" fontSize="11" fontWeight="800" fill="#171717" fontFamily="Bricolage Grotesque, sans-serif">PONTO QUENTE</text>
      <ellipse cx="100" cy="38" rx="38" ry="9" fill={`url(#m${id})`} />
      <ellipse cx="100" cy="37" rx="28" ry="5" fill="#9aa1a7" />
      <rect x="92" y="34" width="16" height="5" rx="2.5" fill="#d9dde0" />
    </svg>
  );
}

function CupShape({ color, id, whipped, ariaLabel, className, tall }) {
  const top = tall ? 44 : 56;
  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label={ariaLabel}>
      <defs>
        <linearGradient id={`l${id}`} x1="0" x2="1"><stop offset="0" stopColor={color} /><stop offset=".5" stopColor={color} stopOpacity=".8" /><stop offset="1" stopColor={color} /></linearGradient>
      </defs>
      <ellipse cx="100" cy="188" rx="46" ry="7" fill="rgba(0,0,0,.22)" />
      <rect x="104" y="6" width="9" height="70" rx="4.5" fill="#FF6B00" transform="rotate(10 108 40)" />
      <path d={`M56 ${top}h88l-12 132a8 8 0 0 1-8 7H76a8 8 0 0 1-8-7z`} fill="rgba(255,255,255,.35)" stroke="rgba(255,255,255,.7)" strokeWidth="2" />
      <path d={`M60 ${top + 26}h80l-10 106a8 8 0 0 1-8 7H78a8 8 0 0 1-8-7z`} fill={`url(#l${id})`} />
      <path d={`M72 ${top + 34}l6 100`} stroke="#fff" strokeOpacity=".5" strokeWidth="5" strokeLinecap="round" />
      {whipped ? (
        <g>
          <path d="M60 52c-4-14 10-22 20-18 4-12 26-14 32-2 14-4 26 8 18 20z" fill="#fff" />
          <circle cx="108" cy="26" r="9" fill="#D4182B" />
          <path d="M108 17c2-6 6-9 10-10" stroke="#3a7d2d" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </g>
      ) : (
        <path d={`M52 ${top}h96`} stroke="#fff" strokeWidth="9" strokeLinecap="round" />
      )}
    </svg>
  );
}
export function JuiceCup({ color = '#FF9A1F', className }) {
  const id = useId();
  return <CupShape color={color} id={id} className={className} ariaLabel="Copo de sumo natural" />;
}
export function Shake({ color = '#FF7AA2', className }) {
  const id = useId();
  return <CupShape color={color} id={id} whipped tall className={className} ariaLabel="Milkshake" />;
}

export function Bottle({ color = '#5BB8F0', className }) {
  const id = useId();
  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label="Garrafa de água">
      <defs><linearGradient id={`w${id}`} x1="0" x2="1"><stop offset="0" stopColor={color} stopOpacity=".55" /><stop offset=".4" stopColor="#fff" stopOpacity=".8" /><stop offset="1" stopColor={color} stopOpacity=".65" /></linearGradient></defs>
      <ellipse cx="100" cy="188" rx="34" ry="6" fill="rgba(0,0,0,.22)" />
      <rect x="90" y="8" width="20" height="14" rx="4" fill="#FF6B00" />
      <path d="M92 22h16v18c0 8 26 14 26 34v96c0 8-8 14-34 14s-34-6-34-14V74c0-20 26-26 26-34z" fill={`url(#w${id})`} stroke={color} strokeWidth="2" />
      <rect x="66" y="96" width="68" height="40" fill="#fff" opacity=".9" />
      <text x="100" y="121" textAnchor="middle" fontSize="11" fontWeight="800" fill="#171717" fontFamily="Bricolage Grotesque, sans-serif">ÁGUA</text>
    </svg>
  );
}

// Tiras de bacon vistas de cima (camada do hambúrguer).
export function Bacon({ className }) {
  const id = useId();
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      <defs><linearGradient id={`k${id}`} x1="0" x2="1"><stop offset="0" stopColor="#B83A2A" /><stop offset=".5" stopColor="#E0674F" /><stop offset="1" stopColor="#A12E20" /></linearGradient></defs>
      {[[18, 70, -6], [34, 112, 4]].map(([x, y, r], i) => (
        <g key={i} transform={`rotate(${r} 100 ${y})`}>
          <path d={`M${x} ${y}c20-14 36 12 56 0s36 12 56 0 30 6 40-4v24c-10 10-24-6-40 4s-36-12-56 0-36-14-56 0z`} fill={`url(#k${id})`} stroke="#7a2418" strokeWidth="1.5" />
          <path d={`M${x + 8} ${y + 8}c20-10 36 10 56 0s36 10 56 0`} stroke="#F6C2B2" strokeWidth="4" fill="none" opacity=".7" strokeLinecap="round" />
        </g>
      ))}
    </svg>
  );
}

export const art = { fries: Fries, rings: Rings, can: Can, cup: JuiceCup, shake: Shake, bottle: Bottle };
