import { Link } from 'react-router-dom';
import { Flame } from 'lucide-react';

export default function Logo({ onClick }) {
  return (
    <Link to="/" className="logo" onClick={onClick} aria-label="Ponto Quente, página inicial">
      <span className="logo-mark"><Flame size={20} strokeWidth={2.4} fill="currentColor" /></span>
      <span className="logo-word">PONTO <em>QUENTE</em></span>
    </Link>
  );
}
