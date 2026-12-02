# Recursos gráficos: origem, estado e substituições

Nenhuma licença comercial foi verificada. Não havia acesso à internet durante o desenvolvimento, por isso **não foram pesquisados nem descarregados** recursos de Iconscout, Kenney, Pixabay ou outros. Antes de uma apresentação comercial, confirma a licença de tudo o que vem do ZIP `Pins`.

## Imagens do ZIP (6 JPG com fundo branco)

| Ficheiro original | Conteúdo | Marca de água | Estado no site |
|---|---|---|---|
| `9e8b6e…jpg` | Pizza numa tábua redonda | Nenhuma visível | **Usada** (`public/img/pizza-tabua.webp`) |
| `6d12ae…jpg` | Folha de ingredientes: pão (2), tomate, ovo, alface, queijo, carne, pepino | Nenhuma visível | **Usada** (`ing-*.webp`), base do hambúrguer em camadas |
| `b9b1bd…jpg` | Folha de ingredientes (alface, cebola, queijo, pepino, pães, tomate, carne) | Só a carne tem marca "dreamstime" | **Só a cebola é usada** (`ing-onion.webp`). A carne com marca está em `pending-replacement/` |
| `aaf3aa…jpg` | Hambúrguer clássico (vista lateral) | **Sim** ("pngtree", repetida na imagem) | **Fora do build** |
| `090ecd…jpg` | Hambúrguer explodido com bacon | **Sim** ("pngtree") | **Fora do build** |
| `52c03d…jpg` | Hambúrguer a explodir com molhos | **Sim** ("Vecteezy") | **Fora do build** |
| `video de referência….mp4` | Referência de motion/estrutura | n/a | Só analisado, não incluído |

Os 3 hambúrgueres com marca de água já estão recortados em PNG transparente em `assets-src/pending-replacement/`. Se tiveres licença/versão sem marca, exporta com o mesmo nome em `public/img/` e podes usá-los (hoje nenhum componente os referencia).

O recorte foi feito por `tools/cutout.py` (flood-fill a partir das bordas, alfa suavizado, descontaminação do bordo). Masters PNG em `assets-src/png/`; `tools/export-webp.py` gera os WebP com alfa que o site serve.

## Ilustrações provisórias (SVG próprio, em `src/components/Illustrations.jsx`)

Batata frita (e Loaded), anéis de cebola, lata, copo de sumo, milkshake, garrafa de água e as tiras de bacon do hambúrguer. São desenhos meus, sem terceiros, mas de qualidade inferior à fotografia. **Recomenda-se substituir** por fotografia ou 3D licenciada.

## Outras limitações visuais conhecidas

- As quatro pizzas do menu usam a **mesma fotografia** (com rotações diferentes). Faltam fotos de Pepperoni, Margherita e Quatro Queijos.
- Resolução: as camadas têm ~350 px; em ecrãs de alta densidade o hambúrguer grande do hero pode parecer ligeiramente suave.
- Fontes (Bricolage Grotesque, DM Sans) vêm do Google Fonts via `<link>` em `index.html`. Para privacidade/performance máxima, auto-hospeda-as.
