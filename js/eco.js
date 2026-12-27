/* Ecoturismo: cinco atrações. Cada uma recebe hóspedes do hotel e gente de fora, cobra ingresso e soma pontos à atração do hotel. */
'use strict';
const perto=(E,o,r,f)=>{const m=E.mapa,D=O[o.k];let n=0;for(let y=o.y-r;y<o.y+D.h+r;y++)for(let x=o.x-r;x<o.x+D.w+r;x++)if(dentro(x,y)&&f(m,ix(x,y)))n++;return n};
const eMata=(m,i)=>m.t[i]===T.MATA||m.t[i]===T.IPE;
/* rio principal: água da metade de baixo do mapa. Córrego e lago não levam bote */
const eRio=E=>(m,i)=>m.t[i]===T.AGUA&&yd(i)>=34&&!semRio(E);
const cavalosEco=E=>E.bic.filter(b=>b.e==='cavalo'&&adulto(b)&&!b.d&&!b.pr).length;
/* cap: visitantes por dia · ing: ingresso · pts: pontos de atração do hotel · exige: motivo para não funcionar · hoje: fecha pelo tempo, ou quanto o dia ajuda */
const ECO={
 rafting:{cap:18,ing:16,pts:7,exige:(E,o)=>perto(E,o,2,eRio(E))?'':'Precisa ficar a até 2 quadrados do rio.',hoje:E=>E.cheia>0?'Rio cheio demais.':E.hoje.mm>25?'Temporal: ninguém desce o rio.':E.seca>0?'Rio baixo, com pedra aparecendo.':soma(E.chuva3)>12?1.25:E.semChuva>20?.6:1},
 trilha:{cap:20,ing:5,pts:5,guia:1,exige:(E,o)=>perto(E,o,8,eMata)>=20?'':'Precisa de 20 quadrados de mata a até 8 de distância.',hoje:E=>E.hoje.mm>20?'Chuva forte: trilha escorregadia.':E.hoje.mm>8?.6:1,
  bonus:(E,o)=>(perto(E,o,8,(m,i)=>m.t[i]===T.AGUA||m.t[i]===T.NASC)?.25:0)+(perto(E,o,8,(m,i)=>m.morro[i])>=10?.25:0)},
 tirolesa:{cap:16,ing:12,pts:6,exige:(E,o)=>perto(E,o,4,eMata)>=12?'':'Precisa de 12 quadrados de mata a até 4 de distância.',hoje:E=>E.hoje.ev==='granizo'||E.hoje.mm>15||E.hoje.v>30?'Chuva ou vento: cabos parados.':1},
 mirante:{cap:25,ing:3,pts:3,exige:()=>'',hoje:E=>E.hoje.mm>12?.3:1,bonus:(E,o)=>(E.mapa.morro[ix(o.x,o.y)]?.5:0)+(perto(E,o,7,eMata)>=20?.25:0)+(perto(E,o,7,(m,i)=>m.t[i]===T.AGUA)>=6?.25:0)},
 cavalgada:{cap:12,ing:9,pts:4,exige:E=>cavalosEco(E)?'':'Precisa de cavalo ou égua adultos e com saúde.',hoje:E=>E.hoje.mm>12?'Chuva: cavalos na cocheira.':1,cabe:E=>Math.min(12,cavalosEco(E)*3),bonus:(E,o)=>perto(E,o,8,(m,i)=>m.t[i]===T.TERRA)>=10?.25:0}};
Object.assign(O,{
 trilha:{n:'Trilhas ecológicas',w:2,h:1,nv:3,preco:9000,man:90,unico:1,d:'Caminhos pela mata, com cachoeira e montanha. Pede 20 quadrados de mata por perto.'},
 mirante:{n:'Mirante ecológico',w:2,h:2,nv:3,preco:14000,man:60,unico:1,morro:1,d:'Vista da região. Pode ficar no morro, e lá atrai mais gente.'},
 cavalgada:{n:'Centro de cavalgadas',w:3,h:2,nv:4,preco:18000,man:160,unico:1,d:'Passeios por trilha e estradinha. Cada cavalo adulto leva 3 pessoas por dia.'},
 tirolesa:{n:'Tirolesa e arvorismo',w:3,h:2,nv:5,preco:34000,man:300,unico:1,d:'Aventura na copa das árvores. Pede 12 quadrados de mata encostados.'},
 rafting:{n:'Base de rafting',w:3,h:2,nv:5,preco:48000,man:420,unico:1,d:'Botes, coletes e guias. Fica a até 2 quadrados do rio e depende do tempo.'}});
/* preço do ingresso: barato enche e agrada; caro afasta */
const INGR=[{n:'Barato',f:.7,dem:1.3,pt:1.2},{n:'Normal',f:1,dem:1,pt:1},{n:'Caro',f:1.4,dem:.6,pt:.75}];
const ingrEco=o=>INGR[o.ing??1];
const precoEco=(E,o)=>ECO[o.k].ing*ingrEco(o).f*(o.guia?1.6:1)*DIF[E.dif].preco;
const capEco=(E,o)=>ECO[o.k].cabe?ECO[o.k].cabe(E):ECO[o.k].cap;
const custoGuia=o=>o.guia?14:0;
const estadoEco=(E,o)=>o.off?'Fechada por você.':ECO[o.k].exige(E,o)||(t=>typeof t==='string'?t:'')(ECO[o.k].hoje(E));
const ptsEco=(E,o)=>o.off||ECO[o.k].exige(E,o)?0:ECO[o.k].pts*(1+(ECO[o.k].bonus?.(E,o)||0)*.4)*ingrEco(o).pt+(o.guia?1:0);
const atraiEco=E=>Math.min(30,E.obras.reduce((a,o)=>a+(ECO[o.k]?ptsEco(E,o):0),0));
function visitasEco(E,o,hosp){if(estadoEco(E,o))return 0;const X=ECO[o.k],t=X.hoje(E),fds=E.dia%7>=5?1.6:.8;return Math.min(capEco(E,o),(hosp*.4+X.cap*.13*fds*temFama(E)*(E.festa?1.3:1))*t*ingrEco(o).dem*(1+(X.bonus?.(E,o)||0)))}
function diaEco(E){const h=oHotel(E)?.h||0;for(const o of E.obras){if(!ECO[o.k])continue;const x=visitasEco(E,o,h);o.v=Math.floor(x)+(rz()<x%1?1:0);const v=o.v*precoEco(E,o)*.8,g=o.off||estadoEco(E,o)?0:custoGuia(o);if(v)lanca(E,'Ecoturismo',v);if(g)lanca(E,'Guias',-g);o.renda=(o.renda||[]).concat(Math.round((v-g)*100)/100).slice(-30);o.total=(o.total||0)+o.v;if(v)ganhaXP(E,v*.1)}}
{const casinha=(g,x,y,w,h,c1,c2)=>{px(g,'#0004',x+1,y+h-1,w,2);px(g,'#a87040',x+1,y+6,w-2,h-6);for(let a=3;a<w-2;a+=3)px(g,'#8c5830',x+a,y+6,1,h-6);px(g,c1,x,y+1,w,6);px(g,c2,x,y+6,w,1);px(g,'#ffffff50',x,y+1,w,1);px(g,'#402810',x+(w>>1)-2,y+h-7,5,6)};
 const arv=(g,x,y)=>{px(g,'#583410',x+3,y+8,2,8);px(g,'#184c20',x,y,8,9);px(g,'#2c7430',x+1,y,5,5);px(g,'#58a040',x+2,y+1,2,2)};
 ARTE2.rafting=(g,x,y)=>{casinha(g,x+1,y+1,24,18,'#2868a8','#184878');px(g,'#f8f4e4',x+4,y+9,6,4);px(g,'#c02818',x+5,y+10,4,2);const bote=(a,b,c,d)=>{px(g,'#0003',x+a,y+b+6,17,1);px(g,d,x+a,y+b+1,17,5);px(g,c,x+a+1,y+b,15,5);px(g,'#383838',x+a+3,y+b+2,11,2);px(g,d,x+a+6,y+b+1,1,3);px(g,d,x+a+10,y+b+1,1,3)};bote(28,3,'#f87820','#c04810');bote(28,12,'#f8d030','#c89010');bote(3,22,'#e83828','#a01818');px(g,'#a87040',x+24,y+22,1,9);for(const[a,c]of[[26,'#f87820'],[31,'#f8d030'],[36,'#f87820'],[41,'#38a0d8']]){px(g,c,x+a,y+23,4,6);px(g,'#f8f4e4',x+a+1,y+25,2,1)}px(g,'#583410',x+25,y+22,21,1)};
 ARTE2.trilha=(g,x,y)=>{px(g,'#c89860',x+12,y+4,8,12);px(g,'#b08050',x+13,y+9,3,1);px(g,'#b08050',x+16,y+13,3,1);px(g,'#583410',x+9,y+1,2,15);px(g,'#583410',x+21,y+1,2,15);px(g,'#7c4c20',x+7,y,18,5);px(g,'#a87040',x+7,y,18,1);px(g,'#f8f4e4',x+10,y+2,12,1);px(g,'#f8d838',x+20,y+1,1,3);px(g,'#f8d838',x+21,y+2,1,1);arv(g,x,y);px(g,'#888880',x+26,y+11,5,4);px(g,'#b8b8b0',x+26,y+11,5,1);px(g,'#38882c',x+25,y+6,5,5);px(g,'#e04878',x+27,y+7,2,1)};
 ARTE2.tirolesa=(g,x,y)=>{arv(g,x+18,y+2);arv(g,x+27,y+12);const tor=(a,b,h)=>{px(g,'#0003',x+a,y+b+h,10,1);px(g,'#7c4c20',x+a+1,y+b,1,h);px(g,'#7c4c20',x+a+8,y+b,1,h);for(let k=3;k<h;k+=4)px(g,'#a87040',x+a+1,y+b+k,8,1);px(g,'#a87040',x+a-1,y+b+4,12,2);px(g,'#c83828',x+a-1,y+b-3,12,3);px(g,'#e86048',x+a-1,y+b-3,12,1)};tor(2,4,26);tor(36,12,18);for(let a=0;a<27;a++)px(g,'#282828',x+11+a,y+6+Math.round(a*.3),1,1);px(g,'#282828',x+23,y+10,1,2);px(g,'#f8d030',x+22,y+12,3,2);px(g,'#3868c0',x+22,y+14,3,3);px(g,'#a87040',x+22,y+11,2,1);for(let a=0;a<25;a+=3)px(g,'#a87040',x+12+a,y+24,2,1);px(g,'#583410',x+11,y+23,26,1)};
 ARTE2.mirante=(g,x,y)=>{px(g,'#0004',x+4,y+30,25,2);for(const a of[5,25]){px(g,'#583410',x+a,y+15,2,15);px(g,'#7c4c20',x+a,y+15,1,15)}for(let a=0;a<18;a++){px(g,'#7c4c20',x+7+a,y+28-Math.round(a*.6),1,1);px(g,'#7c4c20',x+7+a,y+18+Math.round(a*.6),1,1)}px(g,'#a87040',x+2,y+13,28,3);px(g,'#7c4c20',x+2,y+15,28,1);for(let a=2;a<30;a+=4)px(g,'#c89050',x+a,y+8,1,5);px(g,'#c89050',x+2,y+8,28,1);px(g,'#583410',x+5,y+4,1,9);px(g,'#583410',x+26,y+4,1,9);px(g,'#486848',x+1,y+1,30,4);px(g,'#6c9068',x+3,y,26,1);px(g,'#304830',x+1,y+4,30,1);px(g,'#e0a878',x+12,y+6,2,2);px(g,'#c83828',x+11,y+8,4,4);px(g,'#383838',x+17,y+7,4,2);px(g,'#383838',x+18,y+9,1,4)};
 ARTE2.cavalgada=(g,x,y)=>{casinha(g,x+1,y+1,22,19,'#a84028','#782818');px(g,'#f8d838',x+5,y+10,3,3);px(g,'#a87040',x+6,y+11,1,2);px(g,'#c89860',x+24,y+3,23,26);for(const b of[2,29]){px(g,'#e8dcc0',x+24,y+b,24,1);px(g,'#e8dcc0',x+24,y+b-2>=y?y+b-2:y,24,1)}for(let a=24;a<48;a+=6){px(g,'#b8a888',x+a,y,1,4);px(g,'#b8a888',x+a,y+26,1,5)}spr(g,BIC.cavalo,x+30,y+8);px(g,'#c83828',x+33,y+9,4,2);px(g,'#e8c860',x+2,y+23,8,6);px(g,'#c8a040',x+2,y+26,8,1);px(g,'#684420',x+13,y+25,8,4);px(g,'#58a8e0',x+14,y+25,6,2)}}
