import { Minus, Plus } from 'lucide-react';

export default function Stepper({ value, onChange, min = 1, max = 99, label = 'Quantidade', small = false }) {
  return (
    <div className={`stepper ${small ? 'stepper--sm' : ''}`} role="group" aria-label={label}>
      <button type="button" onClick={() => onChange(Math.max(min, value - 1))} disabled={value <= min} aria-label="Diminuir quantidade"><Minus size={small ? 14 : 16} /></button>
      <output aria-live="polite">{value}</output>
      <button type="button" onClick={() => onChange(Math.min(max, value + 1))} disabled={value >= max} aria-label="Aumentar quantidade"><Plus size={small ? 14 : 16} /></button>
    </div>
  );
}
