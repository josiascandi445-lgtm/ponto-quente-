import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, Check, Copy, ExternalLink, Loader2, MapPin, Store, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { deliveryZones } from '../data/menu';
import { config, isDemoNumber } from '../config';
import { cartTotals } from '../utils/pricing';
import { formatKz } from '../utils/format';
import {
  buildMessage, buildOrder, integrationMode, newOrderId, openWhatsApp, sendViaApi, validateOrder, waLink,
} from '../utils/order';
import AnimatedNumber from '../components/AnimatedNumber';
import { CartLines, FreeDeliveryBar } from '../components/CartDrawer';
import useOverlay from '../hooks/useOverlay';

const FORM_KEY = 'pq-form-v1';
const blank = { name: '', phone: '', zone: '', address: '', notes: '' };
const loadForm = () => { try { return { ...blank, ...JSON.parse(localStorage.getItem(FORM_KEY) || '{}'), notes: '' }; } catch (e) { return blank; } };

function Field({ label, error, children, hint, id }) {
  return (
    <div className={`field ${error ? 'has-error' : ''}`}>
      <label htmlFor={id}>{label}</label>
      {children}
      {hint && !error && <small className="field-hint">{hint}</small>}
      {error && <small className="field-err" id={`${id}-err`}><AlertCircle size={13} /> {error}</small>}
    </div>
  );
}

function Totals({ totals, mode, zone }) {
  return (
    <dl className="totals">
      <div><dt>Subtotal</dt><dd><AnimatedNumber value={totals.subtotal} /></dd></div>
      <div>
        <dt>Entrega{mode === 'delivery' && zone ? ` · ${zone.label}` : ''}</dt>
        <dd>
          {mode === 'pickup' ? 'Levantamento' : !zone ? 'Escolhe o bairro' : totals.delivery === 0 ? 'Grátis' : <AnimatedNumber value={totals.delivery} />}
        </dd>
      </div>
      <div className="totals-final"><dt>Total</dt><dd><AnimatedNumber value={totals.total} /></dd></div>
    </dl>
  );
}

function DemoNotice() {
  if (!isDemoNumber()) return null;
  return (
    <p className="notice">
      <AlertCircle size={16} /> Estás a usar o número de demonstração (+{config.whatsappNumber}). Define <code>VITE_WHATSAPP_NUMBER</code> para receber pedidos reais.
    </p>
  );
}

export default function Checkout() {
  const { items, count, clear } = useCart();
  const navigate = useNavigate();
  const [mode, setMode] = useState('delivery');
  const [form, setForm] = useState(loadForm);
  const [errors, setErrors] = useState({});
  const [review, setReview] = useState(false);
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState(null); // { kind: 'api' | 'wa', order, message, blocked?, error? }
  const firstErr = useRef(null);

  const zone = deliveryZones.find((z) => z.id === form.zone) || null;
  const totals = useMemo(() => cartTotals(items, zone, mode), [items, zone, mode]);
  const set = (k) => (e) => { setForm((f) => ({ ...f, [k]: e.target.value })); if (errors[k]) setErrors((x) => ({ ...x, [k]: undefined })); };

  useEffect(() => {
    try { localStorage.setItem(FORM_KEY, JSON.stringify({ name: form.name, phone: form.phone, zone: form.zone, address: form.address })); } catch (e) { /* ignora */ }
  }, [form]);
  useEffect(() => { document.title = 'O meu pedido · Ponto Quente'; window.scrollTo({ top: 0 }); return () => { document.title = 'Ponto Quente · Hambúrgueres e pizzas'; }; }, []);

  const closeReview = () => { if (!sending) setReview(false); };
  useOverlay(review, closeReview);

  const toReview = (e) => {
    e.preventDefault();
    const errs = validateOrder(form, mode, zone);
    setErrors(errs);
    if (Object.keys(errs).length) {
      const id = Object.keys(errs)[0];
      document.getElementById(`f-${id}`)?.focus();
      return;
    }
    setReview(true);
  };

  const confirm = async () => {
    const order = buildOrder({ id: newOrderId(), items, totals, form, mode, zone });
    const message = buildMessage(order);
    if (integrationMode() === 'api') {
      setSending(true);
      try {
        await sendViaApi(order);
        setResult({ kind: 'api', order, message });
        clear();
      } catch (err) {
        setResult({ kind: 'api-failed', order, message, error: err.message });
      } finally { setSending(false); setReview(false); }
      return;
    }
    // wa.me: abre em nova janela/aplicação e mantém esta página. Tem de correr no clique.
    const opened = openWhatsApp(message);
    setResult({ kind: 'wa', order, message, blocked: !opened });
    setReview(false);
  };

  const copy = async (text) => {
    try { await navigator.clipboard.writeText(text); return true; } catch (e) { return false; }
  };
  const [copied, setCopied] = useState(false);

  const finish = () => { clear(); navigate('/'); window.scrollTo({ top: 0 }); };

  /* ---------- Estados finais ---------- */
  if (result) {
    const { kind, order, message } = result;
    return (
      <section className="section checkout">
        <div className="container narrow">
          <motion.div className="done" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className={`done-ic ${kind === 'api-failed' ? 'is-warn' : ''}`}>{kind === 'api-failed' ? <AlertCircle size={30} /> : <Check size={30} strokeWidth={3} />}</span>
            {kind === 'api' && (<>
              <h1>Pedido enviado</h1>
              <p>O pedido <strong>{order.id}</strong> chegou ao WhatsApp da loja. Vamos confirmar contigo pelo número {order.customer.phone}.</p>
            </>)}
            {kind === 'wa' && (<>
              <h1>Falta só enviar no WhatsApp</h1>
              <p>
                {result.blocked
                  ? 'O browser bloqueou a nova janela. Usa o botão abaixo para abrir o WhatsApp.'
                  : 'Abrimos o WhatsApp noutra janela com o pedido já escrito. Carrega em enviar lá para a loja o receber.'}
              </p>
              <p className="muted">O pedido {order.id} só conta depois de enviares a mensagem. Esta página continua aberta.</p>
            </>)}
            {kind === 'api-failed' && (<>
              <h1>Não conseguimos enviar o pedido</h1>
              <p>{result.error}. O teu carrinho está guardado. Podes enviar a mesma mensagem pelo WhatsApp.</p>
            </>)}
            <DemoNotice />
            <div className="done-actions">
              {kind !== 'api' && (
                <a className="btn btn-primary" href={waLink(message)} target="_blank" rel="noopener noreferrer"><ExternalLink size={16} /> {kind === 'wa' && !result.blocked ? 'Abrir o WhatsApp outra vez' : 'Abrir o WhatsApp'}</a>
              )}
              <button type="button" className="btn btn-ghost" onClick={async () => { if (await copy(message)) { setCopied(true); setTimeout(() => setCopied(false), 2000); } }}>
                <Copy size={16} /> {copied ? 'Mensagem copiada' : 'Copiar mensagem'}
              </button>
            </div>
            <pre className="msg-preview" aria-label="Mensagem do pedido">{message}</pre>
            <div className="done-actions">
              {kind === 'wa' && <button type="button" className="btn btn-primary" onClick={finish}>Já enviei, concluir</button>}
              {kind === 'api' && <Link to="/" className="btn btn-primary">Voltar ao início</Link>}
              {kind !== 'api' && <button type="button" className="link-btn" onClick={() => setResult(null)}>Voltar e editar o pedido</button>}
            </div>
          </motion.div>
        </div>
      </section>
    );
  }

  if (count === 0) {
    return (
      <section className="section checkout">
        <div className="container narrow center-text">
          <h1>O teu pedido está vazio</h1>
          <p>Escolhe um hambúrguer, uma pizza ou um acompanhamento no menu para continuar.</p>
          <Link to="/#menu" className="btn btn-primary">Ver o menu</Link>
        </div>
      </section>
    );
  }

  /* ---------- Formulário ---------- */
  return (
    <section className="section checkout">
      <div className="container">
        <h1 className="checkout-title">Finalizar pedido</h1>
        <div className="checkout-grid">
          <form className="co-form" onSubmit={toReview} noValidate>
            <div className="co-card">
              <h2>1. Os teus itens</h2>
              <CartLines />
              <Link to="/#menu" className="link-btn">+ Adicionar mais produtos</Link>
            </div>

            <div className="co-card">
              <h2>2. Como queres receber?</h2>
              <div className="seg" role="radiogroup" aria-label="Forma de receber">
                <button type="button" role="radio" aria-checked={mode === 'delivery'} className={mode === 'delivery' ? 'is-on' : ''} onClick={() => setMode('delivery')}><MapPin size={16} /> Entrega</button>
                <button type="button" role="radio" aria-checked={mode === 'pickup'} className={mode === 'pickup' ? 'is-on' : ''} onClick={() => setMode('pickup')}><Store size={16} /> Levantamento</button>
              </div>
              {mode === 'pickup' && <p className="muted">Levantas no restaurante, em {config.address}. Sem taxa de entrega.</p>}
            </div>

            <div className="co-card">
              <h2>3. Os teus dados</h2>
              <div className="fields">
                <Field id="f-name" label="Nome completo" error={errors.name}>
                  <input id="f-name" ref={firstErr} value={form.name} onChange={set('name')} autoComplete="name" placeholder="Ex.: Maria da Silva" aria-invalid={!!errors.name} aria-describedby={errors.name ? 'f-name-err' : undefined} />
                </Field>
                <Field id="f-phone" label="Número de telefone" error={errors.phone} hint="Com ou sem +244">
                  <input id="f-phone" value={form.phone} onChange={set('phone')} type="tel" inputMode="tel" autoComplete="tel" placeholder="923 456 789" aria-invalid={!!errors.phone} aria-describedby={errors.phone ? 'f-phone-err' : undefined} />
                </Field>
                {mode === 'delivery' && (<>
                  <Field id="f-zone" label="Bairro" error={errors.zone}>
                    <select id="f-zone" value={form.zone} onChange={set('zone')} aria-invalid={!!errors.zone} aria-describedby={errors.zone ? 'f-zone-err' : undefined}>
                      <option value="">Escolhe o bairro</option>
                      {deliveryZones.map((z) => <option key={z.id} value={z.id}>{z.label} · entrega {formatKz(z.fee)}</option>)}
                    </select>
                  </Field>
                  <Field id="f-address" label="Endereço de entrega" error={errors.address}>
                    <input id="f-address" value={form.address} onChange={set('address')} autoComplete="street-address" placeholder="Rua, número da casa, ponto de referência" aria-invalid={!!errors.address} aria-describedby={errors.address ? 'f-address-err' : undefined} />
                  </Field>
                </>)}
                <Field id="f-notes" label="Observações adicionais (opcional)">
                  <textarea id="f-notes" rows={3} value={form.notes} onChange={set('notes')} placeholder="Ex.: sem cebola, tocar à campainha, troco para 10.000 Kz" maxLength={300} />
                </Field>
              </div>
            </div>
            <button type="submit" className="btn btn-primary btn-block co-submit">Rever e confirmar</button>
          </form>

          <aside className="co-summary">
            <div className="co-card sticky">
              <h2>Resumo</h2>
              <FreeDeliveryBar subtotal={totals.subtotal} />
              <Totals totals={totals} mode={mode} zone={zone} />
              <button type="button" className="btn btn-primary btn-block" onClick={toReview}>Rever e confirmar</button>
              <p className="sum-note">Vais ver o resumo final antes de enviar. Nada é enviado sem a tua confirmação.</p>
            </div>
          </aside>
        </div>
      </div>

      <AnimatePresence>
        {review && (
          <motion.div className="overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(e) => e.target === e.currentTarget && closeReview()}>
            <motion.div className="modal modal--review" role="dialog" aria-modal="true" aria-labelledby="rv-title"
              initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 30, opacity: 0 }} transition={{ type: 'spring', stiffness: 260, damping: 28 }}>
              <button type="button" className="icon-btn modal-x" onClick={closeReview} aria-label="Fechar resumo"><X size={20} /></button>
              <div className="review-scroll">
                <h2 id="rv-title">Confirma o teu pedido</h2>
                <ul className="review-items">
                  {items.map((i) => (
                    <li key={i.key}>
                      <span><strong>{i.qty}× {i.product.name}</strong>{i.details.length > 0 && <small>{i.details.join(' · ')}</small>}</span>
                      <b>{formatKz(i.unit * i.qty)}</b>
                    </li>
                  ))}
                </ul>
                <Totals totals={totals} mode={mode} zone={zone} />
                <div className="review-data">
                  <p><strong>{form.name.trim()}</strong> · {form.phone.trim()}</p>
                  {mode === 'delivery' ? <p>{zone.label} · {form.address.trim()}</p> : <p>Levantamento no restaurante</p>}
                  {form.notes.trim() && <p className="muted">“{form.notes.trim()}”</p>}
                </div>
                <DemoNotice />
                <p className="muted">
                  {integrationMode() === 'api'
                    ? 'Ao confirmar, o pedido é enviado para o WhatsApp da loja sem saíres do site.'
                    : 'Ao confirmar, abrimos o WhatsApp noutra janela com a mensagem pronta. Tens de carregar em enviar lá.'}
                </p>
              </div>
              <div className="modal-foot">
                <button type="button" className="btn btn-ghost" onClick={closeReview} disabled={sending}>Voltar</button>
                <button type="button" className="btn btn-primary" onClick={confirm} disabled={sending}>
                  {sending ? <><Loader2 size={16} className="spin" /> A enviar…</> : integrationMode() === 'api' ? 'Confirmar e enviar' : 'Confirmar e abrir WhatsApp'}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
