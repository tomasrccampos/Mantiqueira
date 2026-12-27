/* Histórias do Vale do Paraíba. Só acontecem nesse cenário. Não usa a tela. */
'use strict';
const freiGalvao=E=>E.reg==='vale'&&mesDe(E.dia)===9&&diaDe(E.dia)>=16&&diaDe(E.dia)<=25;
const precoObra=(E,k)=>Math.round(O[k].preco*(freiGalvao(E)?.9:1));
/* algumas fábricas fazem mais de um produto: o.prod diz qual */
const receitas=(E,k)=>Object.entries(O[k].op||{}).filter(([p])=>daqui(E,ITEM[p]));
const fabDe=o=>{const D=O[o.k],r=D.op&&D.op[o.prod];return r?{...D,com:undefined,rende:1,gasta:0,...r,para:o.prod}:D};
const quais=(E,f)=>{const l=[];for(let i=0;i<NT;i++)if(E.mapa.dono[i]===1&&f(E.mapa,i))l.push(i);return l};
const iLav=C.find(c=>c.k==='lavanda').i+1,iMan=C.find(c=>c.k==='mandioca').i+1;
const melhorB=(E,f)=>E.bic.filter(b=>adulto(b)&&!b.d&&f(b)).sort((a,b)=>b.g-a.g)[0];
const pegaBic=(E,n)=>E.bic.find(b=>b.n===n);

/* Porca dos Sete Leitões: entra pela beira do mapa, revira a roça e some */
function saiPorca(E){const l=quais(E,(m,i)=>m.cult[i]&&m.t[i]===T.PASTO),p=l.length>5?l:quais(E,(m,i)=>m.t[i]===T.PASTO);if(!p.length)return false;const a=p[rz()*p.length|0],ay=yd(a);let x=0,y=lim(ay+(rz()<.5?-4:4),1,ALT-2);const cam=[];
 const fim=Math.min(LARG-1,xd(a)+9);cam.push(ix(x,y));while(x<fim){cam.push(ix(++x,y));if(x>xd(a)-10&&y!==ay)cam.push(ix(x,y+=Math.sign(ay-y)));else if(x%4===3){const n=lim(y+(rz()<.5?1:-1),1,ALT-2);if(n!==y)cam.push(ix(x,y=n))}}
 for(let k=0;k<12&&y>0;k++)cam.push(ix(x,--y));E.ev.porca={cam,p:0,n:0};avisa('Tem barulho de porco na roça, e não é do seu chiqueiro.',1);return true}
function passoVale(E){const s=E.ev.porca;if(!s)return;const a=s.p|0,m=E.mapa;s.p+=.4;for(let k=a+1;k<=(s.p|0)&&k<s.cam.length;k++){const i=s.cam[k];if(m.dono[i]!==1||m.t[i]!==T.PASTO||m.morro[i])continue;s.n++;if(m.cult[i])perde(E,i,22+rz()*22);else m.arado[i]=1;sujo(i)}
 if(s.p>=s.cam.length-1){E.ev.porca=null;const v=vagaPara(E,'porco');if(v&&rz()<.6){const b=novoB(E,'porco',rz()<.5?'f':'m',20,58+rz()*16,v.id);b.no='Sétimo';if(b.s==='f')b.no='Sétima';E.bic.push(b);dial(E,'dito','Era a Porca dos Sete Leitões, lá de Monteiro Lobato! Revirou a roça e sumiu na neblina. Mas foi embora com seis. '+b.no+' ficou no seu chiqueiro.')}
  else dial(E,'dito','Era a Porca dos Sete Leitões, lá de Monteiro Lobato! Revirou a roça e sumiu na neblina com os sete atrás. Se tivesse vaga no chiqueiro, às vezes um fica.')}}

/* parto difícil: a vizinha traz a pílula de Frei Galvão, e a veterinária faz a parte dela */
function partoDificil(E,b){if(E.reg!=='vale'||b.dif||b.e==='galinha'||E.bic.some(q=>q.dif)||rz()>.18)return false;b.pr=1;b.dif=1;
 dial(E,'vizinha',`${b.no} está num parto difícil. Trouxe a pílula de Frei Galvão, o papelzinho com a oração. Eu rezo daqui, e a veterinária trabalha dali. Chamo ela?`,[['Chamar a veterinária, R$ 150','parto1'],['Ficar só com a oração','parto2']]);return true}

function historiasVale(E){const m=E.mapa,ano=anoDe(E.dia),hj=E.dia%360,ev=E.ev,me=mesDe(E.dia);
 if(ev.tunel&&E.dia>ev.tunel.ate)ev.tunel=null;
 if(!ev.receita&&E.obras.some(o=>o.k==='padaria')){ev.receita=1;dial(E,'dito','Padaria no Vale tem que ter bolinho caipira, de Jacareí, e taiada, de Caçapava. Toque na padaria e em Ajustar para escolher a receita.')}
 // Lavandário: turista vem no fim de semana, quando a lavanda está bonita
 if(E.dia%7>=5&&E.hoje.mm<3){const o=E.obras.find(o=>o.k==='lavandario'&&!o.off);if(o){const lv=quais(E,(m,i)=>m.cult[i]===iLav&&m.g[i]>=.75),n=Math.min(40,lv.length);if(n>=8){const v=n*4;lanca(E,'Turismo',v);ganhaXP(E,v*.15);ev.tur={d:E.dia,l:Array.from({length:Math.min(8,2+(n/6|0))},()=>lv[rz()*lv.length|0])};if(!(ev.turAv>E.dia-60)){ev.turAv=E.dia;avisa(`Turistas vieram ver o pôr do sol na lavanda. Deixaram ${R$(v)}.`)}}}}
 // Cavalaria de São Benedito
 if(dataHoje(E,3,16)){const b=melhorB(E,b=>b.e==='cavalo');if(b){ev.cavB=b.n;dial(E,'cavaleiro',`A cavalaria de São Benedito sai de Guaratinguetá amanhã cedo. ${b.no} tem linhagem ${b.g}. Vem com a gente no cortejo?`,[['Levar '+b.no,'cav1'],['Ficar no sítio','cav0']])}else if(!ev.cavAv){ev.cavAv=1;dial(E,'cavaleiro','A cavalaria de São Benedito está passando! Quem tem cavalo entra no cortejo. Ano que vem, venha montado.')}}
 // Festa do Peão de Piquete
 if(dataHoje(E,6,13)){const t=melhorB(E,b=>b.e==='vaca'&&b.s==='m'),c=melhorB(E,b=>b.e==='cavalo'),o=[];ev.peao=[t?.n,c?.n];if(t)o.push([`Inscrever o touro ${t.no}, linhagem ${t.g}`,'peao1']);if(c)o.push([`Inscrever ${c.no}, linhagem ${c.g}`,'peao2']);o.push(['Só assistir','peao0']);dial(E,'locutor','Seguuura, Piquete! Hoje tem julgamento de touro e de cavalo. Linhagem alta leva o prêmio. Quem o sítio vai inscrever?',o)}
 // romeiros a caminho da festa da Padroeira, em Aparecida
 if(dataHoje(E,9,10)){const o=[['Dar água fresca','rom1']];if(E.din>=150)o.push(['Dar pouso, R$ 150','rom2']);if(maior(E,Object.keys(ITEM).filter(k=>!NAOCOME.includes(k)),10))o.push(['Repartir comida','rom3']);dial(E,'romeira','Falta pouco para Aparecida, mas o pé já não quer. Dia 12 é a festa da Padroeira. Tem um canto para a gente descansar?',o)}
 // revoada de içá: primeira chuva boa depois de 26 de outubro
 if(ev.icaAno!==ano&&(me===9&&diaDe(E.dia)>25||me===10)&&E.hoje.mm>4&&E.dia>300){ev.icaAno=ano;ev.ica=E.dia+2;dial(E,'dito','Choveu, abriu o sol, e as içás saíram voando! Em Silveiras isso vira farofa. Mas cada uma que escapa pode virar um formigueiro de saúva na sua roça.',[['Catar para vender','ica1'],['Proteger a lavoura','ica2']])}
 // Pavão azul das figureiras de Taubaté
 if(dataHoje(E,11,8)&&(ev.pavoes||0)<3&&quais(E,barro).length>=4)dial(E,'figureira','Sou figureira em Taubaté. O barro da sua várzea é bom demais. Troco por um pavão azul, daqueles que dão sorte na porta de casa.',[['Trocar o barro pelo pavão','pav1'],['Hoje não','pav0']]);
 // perdidos no Pico dos Marins
 if(hj===168+Math.floor(hash(ano,E.sem+3)*55)&&E.dia>300){ev.nebl=E.dia+1;const o=[];if(E.din>=60)o.push(['Acender uma fogueira, R$ 60','per1']);o.push(['Tocar o sino','per2'],['Mandar o trator com a Paçoca','per3']);dial(E,'dito','A neblina fechou no Pico dos Marins, e um grupo subiu sem guia. Dá para ouvir gente gritando longe. O que a gente faz?',o)}
 // Porca dos Sete Leitões
 const np=95+Math.floor(hash(ano,E.sem+7)*50);if(E.dia>300&&hj===np-3)dial(E,'dito','Ouvi porco grunhindo na estrada, de noite. Contei oito rastros: um grande e sete pequenos. Se for quem eu penso, tranque a horta.');if(E.dia>300&&hj===np&&!ev.porca)saiPorca(E);
 // Fuga do presídio
 if(E.dia>400&&E.dia-(ev.fugaD||-999)>500&&!ev.porca&&rz()<.012){const l=quais(E,(m,i)=>m.cult[i]===iMan);if(l.length>=6){const i=l[rz()*l.length|0];ev.fugaD=E.dia;ev.tunel={i,ate:E.dia+20};mata(m,i);m.arado[i]=0;avisa('Sirene em Tremembé!',1);dial(E,'fugitivo','Psiu! Aqui é o Zé Tatu. Cavei três anos e errei a conta: saí no seu mandiocal. Posso ficar no galpão até a sirene parar?',[['Chamar a polícia','fug1'],['Dar um café','fug2'],['Fingir que não viu','fug3']])}}
 // Barqueiro do Paraíba
 if(ev.barca&&E.dia>=ev.barca.ate){const b=ev.barca;ev.barca=null;if(b.ok){lanca(E,'Vendas',b.v);E.tot.vend+=b.v;ganhaXP(E,b.v*.12);dial(E,'barqueiro',`Carga entregue em Jacareí. Aqui estão seus ${R$(b.v)}. Não pergunte pelo troco, nem pelo meu rosto.`)}else dial(E,'dito',`O barco do homem sem rosto entrou na neblina e não saiu. Suas ${b.q} unidades de ${nomeIt(b.k)} foram junto. Eu avisei? Não avisei. Devia.`)}
 if(!ev.barca&&E.dia>360&&E.dia-(ev.barcaD||-999)>150&&rz()<.02){const k=Object.keys(ITEM).filter(k=>livre_(E,k)>=10&&livre_(E,k)*E.pre[k]>=250).sort((a,b)=>livre_(E,b)*E.pre[b]-livre_(E,a)*E.pre[a])[0];if(k){ev.barcaD=E.dia;const q=Math.min(60,Math.floor(livre_(E,k)),Math.max(5,Math.round((800+E.nivel*250)/E.pre[k])));ev.barcaP={k,q,v:Math.round(q*E.pre[k]*2)};dial(E,'barqueiro',`Boa noite. Desço o Paraíba até Jacareí. Levo suas ${q} unidades de ${nomeIt(k)} e trago ${R$(ev.barcaP.v)}, o dobro do mercado. Só não acenda a luz.`,[['Entregar a carga','bar_1'],['Recusar','bar_0']])}}}
const barro=(m,i)=>m.solo[i]===3&&m.t[i]===T.PASTO&&!m.cult[i];
const nasceDepois=(E,q)=>{const b=E.bic.find(b=>b.dif);if(b)b.dif=q};
function salvou(E,p,ruim){if(rz()<p){E.ev.salvou=1;const v=300+Math.round(rz()*6)*100;lanca(E,'Prêmios',v);E.est.doce+=6;daFama(E,1.1,35);return`Acharam todos, com frio e com fome. Voltaram no domingo com ${R$(v)} e 6 doces, e contaram a história pela cidade inteira. Pico, agora, só com guia.`}return ruim+' Os bombeiros trouxeram todos bem, de manhã. Pico, agora, só com guia.'}
function julga(E,n,qual){const b=pegaBic(E,n);if(!b)return'O animal não estava mais no sítio.';const p=b.g+rz()*18;if(p>=88){lanca(E,'Prêmios',3000);daFama(E,1.12,40);return`${b.no} ganhou o primeiro lugar! ${R$(3000)} e faixa no peito. O locutor perdeu a voz.`}if(p>=68){lanca(E,'Prêmios',1000);daFama(E,1.05,20);return`${b.no} ficou em terceiro. ${R$(1000)} e muita foto.`}return`${b.no} não se classificou, mas foi o mais simpático. ${qual} de linhagem acima de 70 tem boa chance.`}
Object.assign(EFEITO,{
 parto1:E=>{if(!custa(E,150)){nasceDepois(E,3);return'Faltou dinheiro para a veterinária. A vizinha ficou rezando com você.'}nasceDepois(E,2);return'A veterinária virou o filhote, a vizinha rezou, e todo mundo suou. Vai dar tudo certo.'},
 parto2:E=>{nasceDepois(E,3);return'A vizinha rezou a noite inteira. Sem ajuda no parto, a mãe vai sofrer mais.'},
 cav1:E=>{const b=pegaBic(E,E.ev.cavB);if(!b)return'O cavalo não estava mais no sítio.';E.ev.caval=E.dia+4;const bom=b.g>=65;daFama(E,bom?1.12:1.05,bom?40:20);const o=E.bic.filter(q=>q.e==='cavalo'&&q!==b&&adulto(q)&&!q.d&&!q.pr).sort((a,c)=>c.g-a.g)[0];if(bom&&o){E.ev.compra={n:o.n,v:Math.round(valorBicho(o)*1.4)};dial(E,'cavaleiro',`Um criador viu ${b.no} no cortejo e quer sangue parecido. Paga ${R$(E.ev.compra.v)} por ${o.no}, bem acima do mercado.`,[['Vender '+o.no,'com1'],['Não está à venda','com0']])}return bom?`${b.no} foi na frente, de crina trançada. A cidade inteira perguntou de que sítio era.`:`${b.no} foi no fim da fila, comendo o enfeite do cavalo da frente. Mas foi.`},
 cav0:()=>'O cortejo passou na porta, e o santo acenou do andor.',
 com1:E=>{const c=E.ev.compra,b=c&&pegaBic(E,c.n);if(!b)return'O cavalo não estava mais no sítio.';lanca(E,'Animais',c.v);E.tot.vend+=c.v;ganhaXP(E,c.v*.12);E.bic=E.bic.filter(q=>q!==b);return`${b.no} foi embora de caminhão novo. Entraram ${R$(c.v)}.`},com0:()=>'Ele deixou o telefone num guardanapo.',
 peao1:E=>julga(E,E.ev.peao?.[0],'Touro'),peao2:E=>julga(E,E.ev.peao?.[1],'Cavalo'),peao0:()=>'Pastel, poeira e berrante. O domingo valeu.',
 ica1:E=>{const v=250+E.nivel*70;lanca(E,'Vendas',v);const l=quais(E,(m,i)=>m.cult[i]);let n=0;for(let a=0;a<Math.min(8,l.length/5|0);a++){const i=l[rz()*l.length|0];if(E.mapa.cult[i]){perde(E,i,30+rz()*20);n++}}return`Encheu três latas e vendeu por ${R$(v)}. ${n?`Umas escaparam, e as saúvas cortaram ${n} quadrados.`:'Nenhuma escapou.'}`},
 ica2:E=>{const l=quais(E,(m,i)=>m.cult[i]&&m.pra[i]===1);for(const i of l){E.mapa.pra[i]=0;E.mapa.pri[i]=0;sujo(i)}return'As galinhas da vizinhança fizeram a festa. Nenhuma saúva na roça'+(l.length?', e de quebra comeram as lagartas.':'.')},
 pav1:E=>{const m=E.mapa,l=quais(E,barro);if(l.length<4)return'O barro bom acabou.';for(let a=0;a<4;a++){const i=l.splice(rz()*l.length|0,1)[0];m.mo[i]=Math.max(5,m.mo[i]-18);sujo(i)}const c=E.obras.find(o=>o.k==='casa'),p=quais(E,(m,i)=>m.t[i]===T.PASTO&&!m.cult[i]&&!m.arado[i]&&!E.pend[i]).sort((a,b)=>Math.hypot(xd(a)-c.x-1,yd(a)-c.y-2)-Math.hypot(xd(b)-c.x-1,yd(b)-c.y-2))[0];if(p==null)return'Ela levou o barro e guardou o pavão: não havia um canto livre no sítio.';m.t[p]=T.PAVAO;sujo(p);E.ev.pavoes=(E.ev.pavoes||0)+1;return'O pavão azul está perto da casa, de cauda aberta. Quatro quadrados da várzea perderam um pouco de matéria orgânica.'},
 pav0:()=>'Ela foi embora assobiando. Dezembro que vem ela volta.',
 per1:E=>{if(!custa(E,60))return'Faltou lenha.';return salvou(E,.65,'A neblina engoliu a luz da fogueira.')},per2:E=>salvou(E,.5,'O sino ecoou para todo lado e confundiu o caminho.'),per3:E=>{E.preso=Math.max(E.preso||0,E.dia+2);return salvou(E,.9,'A Paçoca achou um tatu e se distraiu.')+' As máquinas ficaram 2 dias paradas.'},
 fug1:E=>{lanca(E,'Prêmios',700);return`A polícia chegou em dez minutos e tomou café por uma hora. Zé Tatu foi de volta, reclamando da mira. Recompensa: ${R$(700)}.`},
 fug2:E=>{E.ev.cafe=1;if(rz()<.65){const l=quais(E,(m,i)=>m.pra[i]===3);for(const i of l){E.mapa.pra[i]=0;E.mapa.pri[i]=0;sujo(i)}for(const i of quais(E,(m,i)=>m.cult[i]))E.mapa.mo[i]=Math.min(100,E.mapa.mo[i]+3);return'Tomou o café, capinou a roça inteira de vergonha e se entregou na delegacia. Disse que lá o café é pior.'}const k=maior(E,Object.keys(ITEM),6);if(k)E.est[k]-=5;return`Tomou o café, agradeceu e sumiu${k?` com 5 de ${nomeIt(k)}`:''}. Deixou um bilhete: "Desculpe o buraco".`},
 fug3:E=>{if(rz()<.5)return'De manhã ele não estava mais. A polícia passou, olhou o buraco e perguntou se era poço.';const k=maior(E,Object.keys(ITEM),12);if(k)E.est[k]-=Math.min(12,Math.floor(E.est[k]*.3));return`De manhã ele não estava mais${k?`. Nem uma parte do estoque de ${nomeIt(k)}`:''}.`},
 bar_1:E=>{const b=E.ev.barcaP;if(!b||E.est[b.k]<b.q)return'A carga não estava mais completa. O barco seguiu vazio.';E.est[b.k]-=b.q;E.ev.barca={...b,ate:E.dia+6,ok:rz()<.55};return'A carga desceu o rio sem barulho de remo. Notícia, só daqui a uns 6 dias.'},
 bar_0:()=>'O barco se afastou sem fazer onda. A Paçoca só voltou a respirar depois da curva.'});
