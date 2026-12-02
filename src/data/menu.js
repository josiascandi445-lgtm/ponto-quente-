// Catálogo de demonstração. Preços fictícios em Kz.
// Cada produto tem "groups" de opções; o preço final = base + soma das opções escolhidas.

const burgerGroups = [
  { id: 'size', label: 'Tamanho', type: 'single', choices: [
    { id: 'normal', label: 'Normal', hint: '180 g', price: 0 },
    { id: 'grande', label: 'Grande', hint: '250 g', price: 1000 },
    { id: 'xl', label: 'XL', hint: '320 g', price: 1800 },
  ] },
  { id: 'addons', label: 'Queijo, bacon e ovo', type: 'multi', choices: [
    { id: 'queijo', label: 'Queijo extra', price: 300, layer: 'cheese' },
    { id: 'bacon', label: 'Bacon extra', price: 500, layer: 'bacon' },
    { id: 'ovo', label: 'Ovo estrelado', price: 250, layer: 'egg' },
  ] },
  { id: 'extras', label: 'Ingredientes extra', type: 'multi', choices: [
    { id: 'tomate', label: 'Tomate', price: 150, layer: 'tomato' },
    { id: 'cebola', label: 'Cebola roxa', price: 150, layer: 'onion' },
    { id: 'alface', label: 'Alface', price: 100, layer: 'lettuce' },
    { id: 'pepino', label: 'Pepino', price: 150, layer: 'cucumber' },
    { id: 'molho', label: 'Molho da casa', price: 150 },
  ] },
];

const pizzaBase = { suprema: 8500, pepperoni: 7800, margherita: 6500, quatro: 8200 };
const pizzaNames = { suprema: 'Suprema', pepperoni: 'Pepperoni', margherita: 'Margherita', quatro: 'Quatro Queijos' };

const pizzaGroups = (self) => [
  { id: 'size', label: 'Tamanho', type: 'single', choices: [
    { id: 'pequena', label: 'Pequena', hint: '25 cm · 4 fatias', price: -1500 },
    { id: 'media', label: 'Média', hint: '32 cm · 6 fatias', price: 0 },
    { id: 'grande', label: 'Grande', hint: '40 cm · 8 fatias', price: 2500 },
    { id: 'familia', label: 'Família', hint: '48 cm · 12 fatias', price: 5000 },
  ] },
  { id: 'crust', label: 'Massa', type: 'single', choices: [
    { id: 'classica', label: 'Clássica', price: 0 },
    { id: 'fina', label: 'Fina e estaladiça', price: 0 },
    { id: 'recheada', label: 'Borda recheada com queijo', price: 800 },
  ] },
  { id: 'flavor2', label: 'Meio a meio (opcional)', type: 'single', optional: true,
    hint: 'Escolhe um segundo sabor e a pizza vem metade de cada.',
    choices: Object.keys(pizzaBase).filter((k) => k !== self).map((k) => ({
      id: k, label: pizzaNames[k], price: Math.max(0, pizzaBase[k] - pizzaBase[self]),
    })) },
  { id: 'extras', label: 'Ingredientes extra', type: 'multi', choices: [
    { id: 'queijo', label: 'Queijo extra', price: 600 },
    { id: 'pepperoni', label: 'Pepperoni', price: 700 },
    { id: 'bacon', label: 'Bacon', price: 600 },
    { id: 'cogumelos', label: 'Cogumelos', price: 500 },
    { id: 'azeitonas', label: 'Azeitonas', price: 400 },
    { id: 'milho', label: 'Milho doce', price: 300 },
  ] },
];

export const categories = [
  { id: 'hamburgueres', label: 'Hambúrgueres' },
  { id: 'pizzas', label: 'Pizzas' },
  { id: 'acompanhamentos', label: 'Acompanhamentos' },
  { id: 'bebidas', label: 'Bebidas' },
];

export const products = [
  {
    id: 'classico', category: 'hamburgueres', name: 'Clássico da Casa', price: 3000, badge: null,
    desc: 'Carne grelhada, queijo cheddar, tomate e alface fresca no pão de sésamo.',
    visual: { type: 'burger', layers: ['bun_bottom', 'lettuce', 'patty', 'cheese', 'tomato', 'bun_top'] },
    groups: burgerGroups,
  },
  {
    id: 'especial', category: 'hamburgueres', name: 'Burger Especial', price: 4500, badge: 'Mais pedido',
    desc: 'Carne de 180 g, cheddar derretido, cebola roxa, tomate e alface crocante.',
    visual: { type: 'burger', layers: ['bun_bottom', 'lettuce', 'patty', 'cheese', 'onion', 'tomato', 'bun_top'] },
    groups: burgerGroups,
  },
  {
    id: 'double', category: 'hamburgueres', name: 'Double Cheese', price: 5800, badge: 'Para fome grande',
    desc: 'Duas carnes grelhadas, duas camadas de cheddar e cebola roxa. Sem cerimónias.',
    visual: { type: 'burger', layers: ['bun_bottom', 'lettuce', 'patty', 'cheese', 'patty2', 'cheese2', 'onion', 'bun_top'] },
    groups: burgerGroups,
  },
  {
    id: 'bacon-ovo', category: 'hamburgueres', name: 'Bacon & Ovo', price: 5200, badge: null,
    desc: 'Bacon estaladiço, ovo estrelado, cheddar e carne grelhada na chapa.',
    visual: { type: 'burger', layers: ['bun_bottom', 'lettuce', 'patty', 'egg', 'bacon', 'cheese', 'bun_top'] },
    groups: burgerGroups,
  },
  {
    id: 'suprema', category: 'pizzas', name: 'Pizza Suprema', price: pizzaBase.suprema, badge: 'Destaque',
    desc: 'Mozzarella, pepperoni, tomate cereja, azeitonas pretas e manjericão fresco.',
    visual: { type: 'photo', src: 'pizza-tabua', tilt: 0 },
    groups: pizzaGroups('suprema'),
  },
  {
    id: 'pepperoni', category: 'pizzas', name: 'Pizza Pepperoni', price: pizzaBase.pepperoni, badge: null,
    desc: 'Molho de tomate da casa, muita mozzarella e fatias generosas de pepperoni.',
    visual: { type: 'photo', src: 'pizza-tabua', tilt: 60 },
    groups: pizzaGroups('pepperoni'),
  },
  {
    id: 'margherita', category: 'pizzas', name: 'Pizza Margherita', price: pizzaBase.margherita, badge: null,
    desc: 'A clássica: tomate, mozzarella e manjericão. Simples e bem feita.',
    visual: { type: 'photo', src: 'pizza-tabua', tilt: 120 },
    groups: pizzaGroups('margherita'),
  },
  {
    id: 'quatro', category: 'pizzas', name: 'Quatro Queijos', price: pizzaBase.quatro, badge: null,
    desc: 'Mozzarella, cheddar, gorgonzola e parmesão numa massa fofa.',
    visual: { type: 'photo', src: 'pizza-tabua', tilt: 200 },
    groups: pizzaGroups('quatro'),
  },
  {
    id: 'batata', category: 'acompanhamentos', name: 'Batata Frita', price: 1500, badge: null,
    desc: 'Cortada na hora, frita até ficar dourada e salgada no ponto.',
    visual: { type: 'art', art: 'fries' },
    groups: [
      { id: 'size', label: 'Tamanho', type: 'single', choices: [
        { id: 'pequena', label: 'Pequena', price: 0 },
        { id: 'grande', label: 'Grande', price: 700 },
        { id: 'partilha', label: 'Para partilhar', price: 1800 },
      ] },
      { id: 'extras', label: 'Molhos', type: 'multi', choices: [
        { id: 'ketchup', label: 'Ketchup', price: 100 },
        { id: 'maionese', label: 'Maionese de alho', price: 150 },
        { id: 'picante', label: 'Molho picante', price: 150 },
      ] },
    ],
  },
  {
    id: 'batata-loaded', category: 'acompanhamentos', name: 'Batata Loaded', price: 3200, badge: null,
    desc: 'Batata frita coberta com cheddar derretido e bacon crocante.',
    visual: { type: 'art', art: 'fries', topping: true },
    groups: [
      { id: 'size', label: 'Tamanho', type: 'single', choices: [
        { id: 'normal', label: 'Normal', price: 0 },
        { id: 'grande', label: 'Grande', price: 1200 },
      ] },
      { id: 'extras', label: 'Extras', type: 'multi', choices: [
        { id: 'queijo', label: 'Mais cheddar', price: 300 },
        { id: 'bacon', label: 'Mais bacon', price: 400 },
      ] },
    ],
  },
  {
    id: 'aneis', category: 'acompanhamentos', name: 'Anéis de Cebola', price: 2000, badge: null,
    desc: 'Panados e fritos até ficarem estaladiços por fora e macios por dentro.',
    visual: { type: 'art', art: 'rings' },
    groups: [
      { id: 'size', label: 'Porção', type: 'single', choices: [
        { id: 'normal', label: '8 anéis', price: 0 },
        { id: 'grande', label: '14 anéis', price: 1000 },
      ] },
      { id: 'extras', label: 'Molhos', type: 'multi', choices: [
        { id: 'ketchup', label: 'Ketchup', price: 100 },
        { id: 'bbq', label: 'Molho barbecue', price: 150 },
      ] },
    ],
  },
  {
    id: 'refri', category: 'bebidas', name: 'Refrigerante', price: 800, badge: null,
    desc: 'Lata de 350 ml bem gelada.',
    visual: { type: 'art', art: 'can', color: '#E11D2E' },
    groups: [
      { id: 'flavor', label: 'Sabor', type: 'single', choices: [
        { id: 'cola', label: 'Cola', price: 0, color: '#E11D2E' },
        { id: 'laranja', label: 'Laranja', price: 0, color: '#FF8A24' },
        { id: 'limao', label: 'Lima-limão', price: 0, color: '#3BA935' },
      ] },
    ],
  },
  {
    id: 'sumo', category: 'bebidas', name: 'Sumo Natural', price: 1200, badge: null,
    desc: 'Espremido na hora, sem adição de açúcar.',
    visual: { type: 'art', art: 'cup', color: '#FF9A1F' },
    groups: [
      { id: 'flavor', label: 'Fruta', type: 'single', choices: [
        { id: 'laranja', label: 'Laranja', price: 0, color: '#FF9A1F' },
        { id: 'maracuja', label: 'Maracujá', price: 200, color: '#F2C21B' },
        { id: 'ananas', label: 'Ananás', price: 200, color: '#F6D84C' },
      ] },
      { id: 'size', label: 'Copo', type: 'single', choices: [
        { id: 'normal', label: '400 ml', price: 0 },
        { id: 'grande', label: '600 ml', price: 500 },
      ] },
    ],
  },
  {
    id: 'milkshake', category: 'bebidas', name: 'Milkshake', price: 2500, badge: null,
    desc: 'Batido cremoso com gelado artesanal.',
    visual: { type: 'art', art: 'shake', color: '#FF7AA2' },
    groups: [
      { id: 'flavor', label: 'Sabor', type: 'single', choices: [
        { id: 'morango', label: 'Morango', price: 0, color: '#FF7AA2' },
        { id: 'chocolate', label: 'Chocolate', price: 0, color: '#7A4A2E' },
        { id: 'baunilha', label: 'Baunilha', price: 0, color: '#F6E3B4' },
      ] },
    ],
  },
  {
    id: 'agua', category: 'bebidas', name: 'Água Mineral', price: 500, badge: null,
    desc: 'Garrafa de 500 ml, natural.',
    visual: { type: 'art', art: 'bottle', color: '#5BB8F0' },
    groups: [],
  },
];

export const getProduct = (id) => products.find((p) => p.id === id);

// Zonas de entrega (valores fictícios).
export const deliveryZones = [
  { id: 'talatona', label: 'Talatona', fee: 500 },
  { id: 'belas', label: 'Belas', fee: 700 },
  { id: 'kilamba', label: 'Kilamba', fee: 900 },
  { id: 'camama', label: 'Camama', fee: 700 },
  { id: 'maianga', label: 'Maianga', fee: 800 },
  { id: 'alvalade', label: 'Alvalade', fee: 800 },
  { id: 'ingombota', label: 'Ingombota', fee: 900 },
  { id: 'miramar', label: 'Miramar', fee: 900 },
  { id: 'rangel', label: 'Rangel', fee: 1000 },
  { id: 'viana', label: 'Viana', fee: 1200 },
  { id: 'cazenga', label: 'Cazenga', fee: 1200 },
  { id: 'cacuaco', label: 'Cacuaco', fee: 1500 },
];
