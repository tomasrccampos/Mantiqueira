# Mantiqueira

Jogo de administração de fazenda em pixel art, visto de cima, com janelas no estilo dos computadores dos anos 90. Você assume um sítio endividado no interior de São Paulo e cuida de lavoura, animais, máquinas, fábricas e turismo.

## Cenários

- **Paraitinga:** Maricota, Juca Teles, corpo-seco e o Arraiá do Chi Pul Pul
- **Vale do Paraíba:** Porca dos Sete Leitões, Barqueiro do Paraíba e cavalaria de São Benedito
- **Serra da Mantiqueira:** família Zé Pereira, artesãs do Quilombo e a serra que chora

## Como jogar

Abra `index.html` em um navegador atual, no celular ou no computador. Não precisa instalar nada.

São 3 vagas para salvar. A partida fica guardada no navegador do aparelho, então apagar os dados do navegador também apaga o jogo salvo.

## Arquivos

| Arquivo | O que tem |
|---|---|
| `index.html`, `estilo.css` | Página e aparência |
| `js/dados.js` | Culturas, construções, preços e festas |
| `js/mundo.js`, `js/editor.js` | Criação do mapa |
| `js/sim.js`, `js/animais.js` | Passagem dos dias, lavoura, economia e rebanho |
| `js/genetica.js`, `js/fungos.js`, `js/eco.js`, `js/hotel.js` | Sementes, cogumelos, ecoturismo e hotel |
| `js/historias.js`, `js/vale.js`, `js/serra.js`, `js/mst.js` | Histórias e personagens |
| `js/arte.js`, `js/tela.js`, `js/capa.js`, `js/som.js` | Desenhos, mapa, abertura e sons |
| `js/janelas.js`, `js/janelas2.js`, `js/jogo.js` | Janelas, botões e controles |
| `js/salvar.js` | Partidas salvas |

O jogo é feito em JavaScript puro, sem bibliotecas. A ordem dos arquivos em `index.html` importa.
