/* Unidade de Fungicultura: 6 espaços independentes. Cada um tem cogumelo, temperatura e umidade próprias.
   Espaço vazio é null; cheio é {k,g:crescimento,sa:saúde,p:dias pronto}. o.amb guarda [temperatura, umidade] de cada espaço */
'use strict';
const INSUMO={palha:{n:'Palha',preco:6},tora:{n:'Tora de madeira',preco:9},composto:{n:'Composto',preco:8},inoculo:{n:'Inóculo',preco:16}};
const FUNGO={
 shimeji:{n:'Shimeji',nv:4,dias:35,q:34,t:[18,24],u:[80,90],ins:{palha:12,inoculo:2},d:'O mais fácil e rápido.'},
 paris:{n:'Cogumelo Paris',nv:4,dias:50,q:44,t:[14,18],u:[85,92],ins:{composto:16,inoculo:3},d:'Pede frio e ar bem úmido.'},
 portobello:{n:'Portobello',nv:5,dias:65,q:38,t:[16,20],u:[82,90],ins:{composto:20,inoculo:3},d:'Demora mais e vale mais.'},
 shiitake:{n:'Shiitake',nv:6,dias:120,q:78,t:[14,20],u:[75,85],ins:{tora:26,inoculo:5},d:'Cresce em tora. É o mais demorado e o mais caro.'}};
const PFUNGO={shimeji:{n:'Shimeji',pr0:19,per:.05,alta:6},paris:{n:'Cogumelo Paris',pr0:22,per:.06,alta:6},portobello:{n:'Portobello',pr0:33,per:.05,alta:6},shiitake:{n:'Shiitake',pr0:39,per:.02,alta:6}};
Object.assign(PROD,PFUNGO);Object.assign(ITEM,PFUNGO);
O.fungi={n:'Unidade de Fungicultura',w:4,h:2,nv:4,preco:28000,man:150,d:'Galpão fechado com 6 espaços para cogumelos. Gasta energia para manter o clima.'};
const espF=o=>o.f||(o.f=[0,0,0,0,0,0].map(()=>null)), ambF=o=>o.amb||(o.amb=[0,0,0,0,0,0].map(()=>[20,85]));
const custoIns=k=>Object.entries(FUNGO[k].ins).reduce((a,[i,n])=>a+INSUMO[i].preco*n,0);
const faltaIns=(E,k)=>Object.entries(FUNGO[k].ins).filter(([i,n])=>(E.ins?.[i]||0)<n).map(([i,n])=>[i,n-(E.ins?.[i]||0)]);
function compraIns(E,i,n){const v=INSUMO[i].preco*n;if(v>E.din)return'Falta dinheiro.';lanca(E,'Insumos de cogumelo',-v);(E.ins=E.ins||{})[i]=(E.ins[i]||0)+n;return''}
/* composto também sai do esterco do sítio: 1 esterco vira 2 */
function fazComposto(E){const n=Math.min(10,Math.floor(E.esterco));if(!n)return'Não há esterco guardado.';E.esterco-=n;(E.ins=E.ins||{}).composto=(E.ins.composto||0)+n*2;return''}
/* sem energia (desligada ou caixa vazio) vale o ar de fora, com o galpão segurando um pouco */
const foraF=E=>[E.hoje.t*.6+20*.4,lim(52+E.hoje.mm*1.5,45,85)];
const semLuz=(E,o)=>!!o.off||E.din<=0;
const climaF=(E,o,n)=>semLuz(E,o)?foraF(E):ambF(o)[n];
const notaT=(k,t)=>faixa(t,FUNGO[k].t,8),notaU=(k,u)=>faixa(u,FUNGO[k].u,25);
/* energia por dia: luz e ventilação, mais a distância entre o clima pedido e o de fora, só nos espaços em uso */
const energiaEsp=(E,o,n)=>{const f=foraF(E),a=ambF(o)[n];return 1+Math.abs(a[0]-f[0])*.32+Math.max(0,a[1]-f[1])*.05};
const energiaF=(E,o)=>semLuz(E,o)?0:2+espF(o).reduce((s,c,n)=>s+(c?energiaEsp(E,o,n):0),0);
const rendeF=c=>Math.max(1,Math.round(FUNGO[c.k].q*(.35+.65*c.sa/100)));
function semeiaF(E,o,n,k){const F=FUNGO[k],e=espF(o);if(e[n])return'Esse espaço está ocupado.';if(F.nv>E.nivel)return F.n+' libera no nível '+F.nv+'.';const f=faltaIns(E,k);if(f.length)return'Falta '+f.map(([i,q])=>q+' de '+INSUMO[i].n.toLowerCase()).join(' e ')+'.';for(const i in F.ins)E.ins[i]-=F.ins[i];e[n]={k,g:0,sa:100,p:0};return''}
function colheF(E,o,n){const e=espF(o),c=e[n];if(!c||c.g<1)return'Ainda não está no ponto.';const q=rendeF(c);if(cheio(E)+q>capac(E))return'Galpão cheio. Venda ou construa armazém.';E.est[c.k]+=q;E.tot.colh[c.k]=(E.tot.colh[c.k]||0)+q;ganhaXP(E,q*ITEM[c.k].pr0*.12);e[n]=null;E.esterco+=1;return''}
/* pedidos de restaurantes, hotéis e empórios: pagam acima do mercado e não cobram multa */
const QUEM_F=[['Restaurante Fogão da Serra',1.3],['Hotel Alto da Mata',1.35],['Empório da Estação',1.2],['Restaurante Beira-Rio',1.25],['Pousada Boa Vista',1.25],['Empório Queijo e Prosa',1.2]];
function entregaF(E,a){const p=E.pedF?.[a];if(!p)return'';if(Math.floor(E.est[p.k])<p.q)return'Falta '+ITEM[p.k].n.toLowerCase()+' no galpão.';E.est[p.k]-=p.q;const v=p.q*p.pr;lanca(E,'Pedidos de cogumelo',v);E.tot.vend+=v;ganhaXP(E,v*.15);E.pedF.splice(a,1);return''}
function diaFungos(E){const l=E.obras.filter(o=>o.k==='fungi');if(!l.length)return;let pr=0,mo=0;
 for(const o of l){const en=energiaF(E,o);if(en)lanca(E,'Energia',-en);
  espF(o).forEach((c,n)=>{if(!c)return;const F=FUNGO[c.k],a=climaF(E,o,n),nt=notaT(c.k,a[0])*notaU(c.k,a[1]);c.sa=lim(c.sa+(100*nt-c.sa)*.07,0,100);
   if(c.g<1){c.g=Math.min(1,c.g+(.3+.7*nt)/F.dias);if(c.g>=1){c.p=0;pr++}}else{c.p++;if(c.p>12)c.sa-=5}
   if(c.sa<12){o.f[n]=null;mo++}})}
 if(pr)avisa(pr>1?pr+' espaços de cogumelo no ponto.':'Cogumelo no ponto na Unidade de Fungicultura.');if(mo)avisa('Cogumelo mofou por falta de clima certo.',1);
 E.pedF=(E.pedF||[]).filter(p=>E.dia<=p.ate);
 if(E.pedF.length<4&&rz()<.14){const ks=Object.keys(FUNGO).filter(k=>FUNGO[k].nv<=E.nivel),k=ks[rz()*ks.length|0],[quem,f]=QUEM_F[rz()*QUEM_F.length|0];E.pedF.push({quem,k,q:8+Math.floor(rz()*5)*4,pr:+(E.pre[k]*f).toFixed(2),ate:E.dia+20+Math.floor(rz()*25)})}}
ARTE2.fungi=(g,x,y,o)=>{px(g,'#0004',x+2,y+30,61,2);px(g,'#d8ccb0',x+1,y+12,62,18);px(g,'#b8a888',x+1,y+27,62,3);px(g,'#8c6038',x+1,y+12,62,1);for(let a=3;a<62;a+=6)px(g,'#c4b694',x+a,y+13,1,14);
 px(g,'#486848',x,y+3,64,9);px(g,'#6c9068',x,y+3,64,2);px(g,'#344c38',x,y+11,64,1);for(let a=4;a<64;a+=8)px(g,'#3c583c',x+a,y+4,1,7);
 for(const a of[8,48]){px(g,'#787870',x+a,y,8,4);px(g,'#b8b8b0',x+a,y,8,1);px(g,'#383830',x+a+1,y+2,6,1)}
 px(g,'#583410',x+26,y+16,12,14);px(g,'#8c5828',x+27,y+17,5,13);px(g,'#8c5828',x+33,y+17,4,13);px(g,'#f8d838',x+31,y+23,1,2);px(g,'#f8d838',x+33,y+23,1,2);
 for(const a of[5,14,42,51]){px(g,'#384858',x+a,y+16,7,5);px(g,'#7898a8',x+a+1,y+17,5,3);px(g,'#a8c8d0',x+a+1,y+17,2,1)}
 const cg=(a,b,c,d)=>{px(g,'#f0e4cc',x+a+2,y+b+3,2,4);px(g,c,x+a,y+b+1,6,2);px(g,c,x+a+1,y+b,4,1);px(g,d,x+a+1,y+b+1,1,1);px(g,d,x+a+4,y+b+1,1,1)};
 cg(5,23,'#b04028','#f8e8d8');cg(12,24,'#c8b8a0','#f8f4e8');cg(42,24,'#8c5830','#d8b080');cg(49,23,'#e8dcc8','#ffffff');px(g,'#7c4c28',x+56,y+24,7,6);px(g,'#a87040',x+56,y+24,7,1);cg(56,19,'#8c5830','#d8b080')};
