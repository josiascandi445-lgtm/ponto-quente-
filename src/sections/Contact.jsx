import { Clock, Instagram, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import Reveal from '../components/Reveal';
import { config } from '../config';

const telHref = `tel:${config.phone.replace(/[^\d+]/g, '')}`;

export default function Contact() {
  const wa = `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent('Olá! Gostava de fazer uma pergunta sobre o menu.')}`;
  return (
    <section className="section contact" id="contactos">
      <div className="container">
        <Reveal className="section-head">
          <h2>Fala connosco</h2>
          <p>Dúvidas sobre o pedido, eventos ou encomendas grandes? Responde-se no WhatsApp e por telefone durante o horário de funcionamento.</p>
        </Reveal>
        <div className="contact-grid">
          <Reveal className="c-card c-card--main">
            <MessageCircle size={26} />
            <h3>WhatsApp</h3>
            <p>Abre a conversa numa nova janela e continua aqui no site quando quiseres.</p>
            <a className="btn btn-primary" href={wa} target="_blank" rel="noopener noreferrer">Abrir conversa</a>
          </Reveal>
          <Reveal className="c-card" delay={0.05}>
            <Phone size={24} /><h3>Telefone</h3>
            <a href={telHref}>{config.phone}</a>
            <Mail size={24} className="c-gap" /><h3>Email</h3>
            <a href={`mailto:${config.email}`}>{config.email}</a>
          </Reveal>
          <Reveal className="c-card" delay={0.1}>
            <Clock size={24} /><h3>Horário</h3>
            <dl className="hours">
              {config.hours.map((h) => <div key={h.days}><dt>{h.days}</dt><dd>{h.time}</dd></div>)}
            </dl>
          </Reveal>
          <Reveal className="c-card" delay={0.15}>
            <MapPin size={24} /><h3>Onde estamos</h3>
            <p>{config.address}</p>
            <p className="muted">Endereço de demonstração.</p>
            <a className="inline-link" href={config.instagramUrl} target="_blank" rel="noopener noreferrer"><Instagram size={16} /> Instagram</a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
