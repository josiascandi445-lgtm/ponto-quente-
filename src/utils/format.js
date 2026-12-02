// 1500 -> "1.500" (milhares com ponto, como é habitual em Angola). Sem depender de Intl/locale.
export const formatNumber = (n) =>
  String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
export const formatKz = (n) => `${formatNumber(n)} Kz`;
