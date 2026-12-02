import { useEffect, useRef } from 'react';

// Bloqueia o scroll do fundo, fecha com Esc e devolve o foco ao elemento que abriu o painel.
export default function useOverlay(open, onClose) {
  const last = useRef(null);
  useEffect(() => {
    if (!open) return undefined;
    last.current = document.activeElement;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const esc = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', esc);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', esc);
      if (last.current && last.current.focus) last.current.focus();
    };
  }, [open, onClose]);
}
