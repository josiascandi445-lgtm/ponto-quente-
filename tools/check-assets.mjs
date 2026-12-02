// Lista os recursos que precisam de substituição antes de publicar. Não é um detetor automático de marcas de água.
import fs from 'fs';
const pending = fs.existsSync('assets-src/pending-replacement') ? fs.readdirSync('assets-src/pending-replacement') : [];
console.log('Ficheiros com marca de água identificada (NÃO estão no build):');
pending.forEach((f) => console.log('  -', f));
console.log('\nIlustrações provisórias (SVG próprio, substituir por fotografia/3D licenciada): batata, anéis de cebola, lata, copo de sumo, milkshake, garrafa, bacon.');
console.log('Ver ASSETS.md.');
