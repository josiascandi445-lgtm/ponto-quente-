// Configuração central. Valores vêm de variáveis VITE_* (ver .env.example).
const env = import.meta.env;

export const DEMO_WHATSAPP = '244900000000';

export const config = {
  brand: 'Ponto Quente',
  slogan: 'O sabor que acende a tua fome.',
  whatsappNumber: (env.VITE_WHATSAPP_NUMBER || DEMO_WHATSAPP).replace(/\D/g, ''),
  whatsappConfigured: env.VITE_WHATSAPP_CONFIGURED === 'true',
  orderApiUrl: (env.VITE_ORDER_API_URL || '').trim(),
  phone: env.VITE_CONTACT_PHONE || '+244 900 000 000',
  email: env.VITE_CONTACT_EMAIL || 'ola@pontoquente.demo',
  instagramUrl: env.VITE_INSTAGRAM_URL || 'https://www.instagram.com/',
  address: 'Talatona, Luanda',
  freeDeliveryFrom: 15000,
  hours: [
    { days: 'Segunda a quinta', time: '11h00 – 23h00' },
    { days: 'Sexta e sábado', time: '11h00 – 01h00' },
    { days: 'Domingo', time: '12h00 – 22h00' },
  ],
};

export const isDemoNumber = () => !config.whatsappConfigured || config.whatsappNumber === DEMO_WHATSAPP;
