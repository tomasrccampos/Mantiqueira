/* Hotel fazenda: obra única. A variedade do sítio traz hóspedes; estrelas e melhorias aumentam o que cada um paga. Não usa a tela. */
'use strict';
const ESTRELA=[null,
 {preco:0,q:4,dia:32},{preco:60000,q:6,dia:40},{preco:120000,q:9,dia:50},{preco:200000,q:12,dia:64},{preco:340000,q:16,dia:82}];
/* e: estrelas mínimas · r: quanto aumenta a renda · se: o que precisa para funcionar */
const MELHORIA={
 piscina:{n:'Piscina',e:1,preco:18000,r:.12,d:'Rasa de um lado, funda do outro, e boia de pato.'},
 cavalgada:{n:'Passeio a cavalo',e:1,preco:14000,r:.1,d:'Volta pelo sítio ao amanhecer.',se:E=>E.bic.some(b=>b.e==='cavalo'&&adulto(b)),falta:'precisa de cavalo adulto'},
 restaurante:{n:'Restaurante da roça',e:2,preco:32000,r:.15,d:'Fogão a lenha e comida do próprio sítio.',se:(E,a)=>a.prod.length+a.plan.length>=6,falta:'precisa de 6 plantas ou produtos'},
 sauna:{n:'Sauna',e:2,preco:36000,r:.12,d:'Quente dentro, gelada fora.'},
 degusta:{n:'Degustação de vinho e café',e:3,preco:52000,r:.18,d:'Taça, xícara e muita conversa.',se:(E,a)=>a.vinho||a.cafe,falta:'precisa de vinho ou café'},
 salao:{n:'Salão de festas',e:3,preco:70000,r:.18,d:'Casamento na roça todo fim de semana.'},
 spa:{n:'Spa',e:4,preco:110000,r:.22,d:'Massagem, silêncio e pepino no olho.'}};
const oHotel=E=>E.obras.find(o=>o.k==='hotel');
const investido=o=>o.k==='hotel'?ESTRELA.slice(1,(o.e||1)+1).reduce((a,s)=>a+s.preco,0)+Object.keys(o.m||{}).reduce((a,k)=>a+MELHORIA[k].preco,0):0;
const manObra=o=>O[o.k].man||0;
/* exig: o que o hóspede espera encontrar em cada categoria. Hotel de luxo em sítio sem graça fica vazio */
const EXIGE=[0,8,22,36,50,64];
/* custo por dia: fixo (gente, luz, limpeza), que cresce com estrelas e melhorias, mais o que cada hóspede gasta */
const fixoHotel=o=>{const S=ESTRELA[o.e||1],r=Object.keys(o.m||{}).reduce((s,k)=>s+MELHORIA[k].r,0);return S.q*S.dia*(.3+r*.3)*(o.off?.25:1)};
const porHosp=o=>ESTRELA[o.e||1].dia*.12;
/* o que o hóspede encontra no sítio: até 100 pontos. Animais, uva, vinho e café pesam mais */
function atrai(E,o){const m=E.mapa,n={};for(let i=0;i<NT;i++)if(m.dono[i]===1&&m.cult[i])n[m.cult[i]]=(n[m.cult[i]]||0)+1;
 const plan=C.filter(c=>n[c.i+1]>=4).map(c=>c.k),ult=o.ult||{},feito=k=>ult[k]!=null&&E.dia-ult[k]<=120,prod=Object.keys(ITEM).filter(k=>!ITEM[k].mes&&feito(k)),esp=Object.keys(ESP).filter(e=>E.bic.some(b=>b.e===e)),peixe=E.obras.some(o=>o.px),abelha=E.obras.some(o=>o.k==='colmeia'),lotes=lotesMeus(E).size;
 const uva=(n[ITEM.uva.i+1]||0)>=8,cafe=(n[ITEM.cafe.i+1]||0)>=8||feito('cafe')||feito('torrado'),vinho=feito('vinho'),ne=esp.length+(peixe?1:0)+(abelha?1:0);
 const p={plantas:Math.min(15,plan.length*1.5),produtos:Math.min(15,prod.length*1.5),animais:Math.min(24,ne*4)+Math.min(6,E.bic.length*.3),uva:uva?7:0,vinho:vinho?9:0,cafe:cafe?9:0,tamanho:Math.min(15,lotes*1.25),eco:atraiEco(E)};
 return{p,t:Math.min(100,soma(p)),plan,prod,ne,lotes,uva,vinho,cafe}}
const bonusHotel=(E,o,a)=>Object.keys(o.m||{}).reduce((s,k)=>s+(!MELHORIA[k].se||MELHORIA[k].se(E,a)?MELHORIA[k].r:0),0);
const diariaHotel=(E,o,a)=>ESTRELA[o.e||1].dia*(1+bonusHotel(E,o,a))*DIF[E.dif].preco;
const lotacao=(E,o,a)=>o.off?0:Math.min(1,(.05+a.t/100*.95)*Math.min(1,a.t/EXIGE[o.e||1])*(E.festa?1.2:1)*temFama(E));
const lucroPrev=(E,o,a)=>{const h=ESTRELA[o.e||1].q*lotacao(E,o,a);return h*(diariaHotel(E,o,a)-porHosp(o))-fixoHotel(o)};
function diaHotel(E){const o=oHotel(E);if(!o)return;o.ult=o.ult||{};o.tc=o.tc||{};for(const k in ITEM){const v=E.tot.colh[k]||0;if(o.tc[k]==null?E.est[k]>=1:v>o.tc[k])o.ult[k]=E.dia;o.tc[k]=v}
 const a=atrai(E,o),q=ESTRELA[o.e||1].q,alvo=lotacao(E,o,a);o.oc=(o.oc??.1)+(alvo-(o.oc??.1))*.06;const x=q*o.oc*(E.dia%7>=5?1.25:.9);o.h=o.off?0:Math.min(q,Math.floor(x)+(rz()<x%1?1:0));
 const v=o.h*diariaHotel(E,o,a),c=fixoHotel(o)+o.h*porHosp(o);o.renda=(o.renda||[]).concat(Math.round(v)).slice(-30);o.gasto=(o.gasto||[]).concat(Math.round(c)).slice(-30);lanca(E,'Hotel',v);lanca(E,'Custos do hotel',-c);if(v>c)ganhaXP(E,(v-c)*.1);
 if(diaDe(E.dia)===30&&o.gasto.length>=30&&!o.off){const l=soma(o.renda)-soma(o.gasto);if(l<0)avisa('O hotel deu prejuízo de '+R$(-l)+' no mês. Varie o que o sítio produz ou feche por um tempo.',1)}}
function subirHotel(E){const o=oHotel(E),s=o&&ESTRELA[(o.e||1)+1];if(!s)return'O hotel já tem 5 estrelas.';if(E.din<s.preco)return'Falta dinheiro.';lanca(E,'Obras',-s.preco);o.e=(o.e||1)+1;ganhaXP(E,s.preco*.03);tudoSujo=true;return''}
function melhoraHotel(E,k){const o=oHotel(E),M_=MELHORIA[k];if(!o||!M_||o.m?.[k])return'Já está pronto.';if((o.e||1)<M_.e)return'Precisa de '+M_.e+' estrelas.';if(E.din<M_.preco)return'Falta dinheiro.';lanca(E,'Obras',-M_.preco);o.m={...o.m,[k]:1};ganhaXP(E,M_.preco*.03);tudoSujo=true;return''}
