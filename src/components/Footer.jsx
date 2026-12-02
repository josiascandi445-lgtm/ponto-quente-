import { Link } from 'react-router-dom';
import { Instagram, MessageCircle } from 'lucide-react';
import Logo from './Logo';
import { config } from '../config';

export default function Footer() {
  const wa = `https://wa.me/${config.whatsappNumber}`;
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Logo />
          <p>{config.slogan} Hambúrgueres, pizzas e fast food feitos na hora, com entrega ou levantamento.</p>
          <div className="socials">
            <a href={wa} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><MessageCircle size={18} /></a>
            <a href={config.instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><Instagram size={18} /></a>
          </div>
        </div>
        <nav aria-label="Rodapé">
          <h4>Navegação</h4>
          <Link to="/">Início</Link>
          <Link to="/#menu">Menu</Link>
          <Link to="/#sobre">Sobre nós</Link>
          <Link to="/#contactos">Contactos</Link>
          <Link to="/pedido">O meu pedido</Link>
        </nav>
        <div>
          <h4>Contactos</h4>
          <a href={`tel:${config.phone.replace(/[^\d+]/g, '')}`}>{config.phone}</a>
          <a href={`mailto:${config.email}`}>{config.email}</a>
          <a href={wa} target="_blank" rel="noopener noreferrer">WhatsApp</a>
          <a href={config.instagramUrl} target="_blank" rel="noopener noreferrer">Instagram</a>
          <span>{config.address}</span>
        </div>
        <div>
          <h4>Horário</h4>
          {config.hours.map((h) => <span key={h.days}>{h.days}<br /><b>{h.time}</b></span>)}
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Ponto Quente. Todos os direitos reservados.</span>
        <span>Site de demonstração com produtos e preços fictícios.</span>
      </div>
    </footer>
  );
}
