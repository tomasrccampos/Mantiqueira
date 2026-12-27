/* Genética das plantas: cada quadrado plantado tem um nível de 0 a 100 (E.mapa.gen), que vem da semente.
   E.banco guarda {cultura:{nível:quadrados que dá para plantar}}, e cada semente planta RENDE quadrados (com 1 só, toda linhagem acabaria: a chance máxima é 75%) · E.sg reserva a semente de cada plantio na fila · E.qual é a qualidade média do estoque */
'use strict';
const ARTE2={}; // desenhos das construções novas, chamados por obra()
const genComum=()=>5+Math.floor(rz()*16); // semente comprada: de 5 a 20
const genProd=g=>.94+.56*g/100, genPraga=g=>1-.7*g/100, genDano=g=>1-.5*g/100, genClima=(f,g)=>f+(1-f)*.4*g/100, genPreco=q=>1+.25*(q||0)/100;
/* planta sem nível (partida antiga ou começo do jogo) recebe o de semente comum */
function semeiaGen(E){const m=E.mapa;for(let i=0;i<NT;i++)if(m.cult[i]&&!m.gen[i])m.gen[i]=genComum()}
/* ---------- armazém de sementes ---------- */
const semDe=(E,k)=>Object.entries(E.banco?.[k]||{}).map(([g,n])=>[+g,n]).filter(a=>a[1]>0).sort((a,b)=>b[0]-a[0]);
const RENDE=8, emSem=n=>{const v=n/RENDE;return Number.isInteger(v)?String(v):v.toFixed(1).replace('.',',')};
const contaSem=(E,k)=>semDe(E,k).reduce((a,b)=>a+b[1],0);
function guardaSem(E,k,g,n=1){const b=(E.banco=E.banco||{})[k]=E.banco[k]||{};b[g]=(b[g]||0)+n}
function tiraSem(E,k,g,n=1){const b=E.banco?.[k];if(!b||!(b[g]>=n))return false;b[g]-=n;if(!b[g])delete b[g];return true}
/* qual: 'comum', 'melhor' ou um nível. Devolve o nível tirado do armazém, ou null para semente comum */
function pegaSem(E,k,qual){if(!qual||qual==='comum')return null;const g=qual==='melhor'?semDe(E,k)[0]?.[0]:+qual;return g!=null&&tiraSem(E,k,g)?g:null}
function devolveSem(E,i,c){const g=E.sg?.[i];if(g==null)return;delete E.sg[i];guardaSem(E,C[c].k,g)}
/* preço de uma semente inteira */
const precoSem=(k,g)=>Math.max(1,ITEM[k].sem*(.3+2.2*(g/100)**2));
function vendeSem(E,k,g,n){if(!tiraSem(E,k,g,n))return 0;const v=precoSem(k,g)*n/RENDE;lanca(E,'Venda de sementes',v);E.tot.vend+=v;ganhaXP(E,v*.12);return v}
/* ---------- produção de sementes na colheita ---------- */
const noLote=(E,l,k)=>E.obras.filter(o=>o.k===k&&loteDe(ix(o.x,o.y))===l);
function polin(E,i){const l=loteDe(i);return{col:noLote(E,l,'colmeia').filter(o=>!(o.paz>E.dia)).length,joa:noLote(E,l,'joaninha').length}}
function chanceSem(E,i,p=polin(E,i)){return Math.min(.75,(p.joa>1?.75:p.joa?.5:.15)+.05*p.col)}
function mediaLote(E,i){const m=E.mapa;let n=0,s=0;for(const j of tilesLote(loteDe(i)))if(m.dono[j]===1&&m.cult[j]===m.cult[i]){n++;s+=m.gen[j]}return n?s/n:m.gen[i]}
const SALTO=[[.5,0],[.7,1],[.85,2],[.95,3],[.99,4],[1,5]];
const evolui=g=>{const r=rz();return Math.min(100,Math.round(g)+SALTO.find(a=>r<a[0])[1])};
function daSemente(E,i){const p=polin(E,i);if(rz()>=chanceSem(E,i,p))return null;const g=evolui(p.col||p.joa?mediaLote(E,i):E.mapa.gen[i]);guardaSem(E,C[E.mapa.cult[i]-1].k,g,RENDE);return g}
/* qualidade: média da genética do que está no galpão */
function somaQual(E,k,n,g){E.qual=E.qual||{};const e=E.est[k]||0;E.qual[k]=e+n>0?(e*(E.qual[k]||0)+n*g)/(e+n):0}
/* ---------- pesquisa com a Embrapa ---------- */
const PESQ_MAX=3,custoPesq=(E,k)=>Math.round((6000+ITEM[k].sem*30)*DIF[E.dif].preco/100)*100;
function pesquisa(E,k){E.pesq=E.pesq||[];const c=ITEM[k];if(!c?.mes||c.nv>E.nivel||!daqui(E,c))return'Essa cultura ainda não está liberada.';if(E.pesq.length>=PESQ_MAX)return'A Embrapa aceita '+PESQ_MAX+' pesquisas suas por vez.';if(E.pesq.some(p=>p.k===k))return'Já há uma pesquisa dessa cultura.';const v=custoPesq(E,k);if(v>E.din)return'Falta dinheiro: custa '+R$(v)+'.';
 lanca(E,'Pesquisa',-v);E.pesq.push({k,ini:E.dia,fim:E.dia+180+Math.floor(rz()*181)});return''}
function diaGenetica(E){if(!E.pesq?.length)return;E.pesq=E.pesq.filter(p=>{if(E.dia<p.fim)return true;const g=[];for(let a=0;a<10;a++){const v=65+Math.floor(rz()*11);g.push(v);guardaSem(E,p.k,v,RENDE)}ganhaXP(E,300);avisa('A pesquisa com a Embrapa terminou: 10 sementes de '+ITEM[p.k].n.toLowerCase()+', nível '+Math.min(...g)+' a '+Math.max(...g)+'.');return false})}
O.joaninha={n:'Caixa de joaninhas',w:1,h:1,nv:2,preco:900,man:6,d:'Ajuda as plantas do mesmo lote a dar semente: 50% com uma caixa, 75% com duas.'};
ARTE2.joaninha=(g,x,y)=>{px(g,'#583410',x+4,y+12,1,3);px(g,'#583410',x+11,y+12,1,3);px(g,'#a86830',x+3,y+4,10,8);px(g,'#c88848',x+3,y+4,10,2);px(g,'#7c4820',x+3,y+11,10,1);px(g,'#b02818',x+2,y+2,12,2);px(g,'#e05038',x+2,y+2,12,1);for(const[a,b]of[[4,7],[7,7],[10,7]])px(g,'#301808',x+a,y+b,2,3);
 for(const[a,b]of[[1,8],[12,5],[8,13]]){px(g,'#e02818',x+a,y+b,3,2);px(g,'#181410',x+a,y+b,1,1);px(g,'#181410',x+a+2,y+b+1,1,1)}};
