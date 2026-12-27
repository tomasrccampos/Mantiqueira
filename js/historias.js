/* Histórias por região. Cada cenário tem as suas; aqui estão as de Paraitinga. Não usa a tela. */
'use strict';
const dataHoje=(E,m,d)=>mesDe(E.dia)===m&&diaDe(E.dia)===d;
const temFama=E=>E.ev.fama&&E.ev.fama.ate>=E.dia?E.ev.fama.f:1;
const temBencao=E=>E.ev.bencao&&E.ev.bencao.ate>=E.dia?E.ev.bencao.f:1;
const daFama=(E,f,d)=>{E.ev.fama={f:Math.max(f,temFama(E)),ate:Math.max(E.dia+d,temFama(E)>1?E.ev.fama.ate:0)}};
const maior=(E,ks,n)=>ks.filter(k=>E.est[k]>=n).sort((a,b)=>E.est[b]-E.est[a])[0];
const nomeIt=k=>ITEM[k].n.toLowerCase();

/* centro de São Luiz: Matriz com o cemitério atrás, coreto e praça */
const CENTRO={mat:[[56,27],[57,27],[56,28],[57,28]],cem:[[56,26],[57,26]],cor:[[56,30]],pra:[[57,30],[58,30]]};
const MARCO={};for(const k in CENTRO)CENTRO[k].forEach(([x,y],n)=>MARCO[ix(x,y)]=[k,n]);
const marco=(E,i)=>E.reg==='paraitinga'?MARCO[i]:undefined;
const NOMEM={mat:'Matriz de São Luiz. O sino toca certo duas vezes por dia.',cem:'Cemitério atrás da Matriz. De madrugada, melhor não passar.',cor:'Coreto',pra:'Praça'};
function preparaCentro(E){if(E.reg!=='paraitinga')return;const m=E.mapa;for(const s in MARCO){const i=+s;if(m.dono[i]===1)continue;m.t[i]=T.CIDADE;m.dono[i]=2;m.morro[i]=0;m.bu[i]=0}}

/* corpo-seco: sai do cemitério, atravessa a lavoura e deixa um caminho sem fungo para sempre */
function saiCorpoSeco(E){const m=E.mapa,l=[],p=[];for(let i=0;i<NT;i++)if(m.dono[i]===1&&m.t[i]===T.PASTO&&!m.im[i]){p.push(i);if(m.cult[i])l.push(i)}
 const o=l.length>5?l:p;if(!o.length)return false;const a=o[rz()*o.length|0],ax=xd(a),ay=yd(a);let x=56,y=26;const cam=[ix(x,y)],anda=(dx,dy)=>{if(!dentro(x+dx,y+dy))return false;x+=dx;y+=dy;cam.push(ix(x,y));return true};
 while(x!==ax+8&&dentro(x+Math.sign(ax+8-x),y)){if(!anda(Math.sign(ax+8-x),0))break;if(y!==ay&&cam.length%3===0)anda(0,Math.sign(ay-y))}while(y!==ay)anda(0,Math.sign(ay-y));
 for(let k=0;k<17&&anda(-1,0);k++)if(k%4===3)anda(0,rz()<.5?1:-1);for(let k=0;k<9;k++)anda(0,-1);
 E.ev.seco={cam,p:0,n:0};avisa('Madrugada estranha. A Paçoca não para de latir para a estrada.',1);return true}
function passoHistoria(E){passoVale(E);const s=E.ev.seco;if(!s)return;const a=s.p|0;s.p+=.45;for(let k=a+1;k<=(s.p|0)&&k<s.cam.length;k++)pisaSeco(E,s,s.cam[k]);
 if(s.p>=s.cam.length-1){E.ev.seco=null;if(s.n)dial(E,'dito','Era ele. Tão ruim, mas tão ruim, que nem bactéria quis. A terra por onde passou ficou sem vida. Só que ali fungo nenhum nasce mais, nunca mais.',[['Chamar a benzedeira, R$ 250','benze'],['Deixar como está','nbenze']])}}
function pisaSeco(E,s,i){const m=E.mapa;if(m.dono[i]!==1||m.t[i]!==T.PASTO)return;s.n++;m.im[i]=1;m.mo[i]*=.45;m.um[i]=Math.min(m.um[i],14);if(m.pra[i]===2){m.pra[i]=0;m.pri[i]=0}(E.ev.morta=E.ev.morta||{})[i]=E.dia+75;sujo(i)}
const semVida=(E,i)=>(E.ev.morta?.[i]||0)>E.dia;

/* Cobra Grande: a cheia é decidida quando entra na previsão, e o chão avisa */
function cobraGrande(E){if(E.cheia||E.ev.cobra||E.dia-(E.ev.cheiaD||-99)<=150||E.dia<(E.ev.cobraN||0))return;const s=[4,5,6].reduce((a,k)=>a+E.cli[k].mm,0);if(s<=72)return;
 if(rz()<.55*DIF[E.dif].desastre){E.ev.cobra=E.dia+6;dial(E,'dito','Você sentiu? O chão mexeu debaixo do rio. É a Cobra Grande se virando. Tem uns 6 dias: colha a várzea.')}else E.ev.cobraN=E.dia+7}

const NAOCOME=['la','algodao','flores','cachaca','vinho','azeite','alho','lavanda','oleo'];
function historias(E){if(E.reg==='vale')return historiasVale(E);if(E.reg==='serra')return historiasSerra(E);if(E.reg!=='paraitinga')return;const ano=anoDe(E.dia);cobraGrande(E);if(E.ev.cobra&&E.dia>E.ev.cobra+1)E.ev.cobra=0;
 for(const i in E.ev.morta||{})if(E.ev.morta[i]<=E.dia)delete E.ev.morta[i];
 const noite=165+Math.floor(hash(ano,E.sem)*55),hj=E.dia%360;
 if(hj===noite-4&&E.dia>300)dial(E,'dito','Viram ele de novo atrás da Matriz. Homem tão mau que nem fungo quis o corpo, só secou. Se a Paçoca latir de madrugada, não abra a porta.');
 if(hj===noite&&E.dia>300&&!E.ev.seco)saiCorpoSeco(E);
 if(dataHoje(E,0,20)){const k=C.filter(c=>c.nv<=E.nivel&&(c.k==='flores'||c.fam==='fruta')).map(c=>c.k),e=maior(E,k,15)||k[rz()*k.length|0];if(e){E.ev.pedido={k:e,q:15+5*Math.min(6,E.nivel),pr:+(ITEM[e].pr0*1.8).toFixed(2)};const p=E.ev.pedido;dial(E,'maricota',`O bloco sai em fevereiro e meu vestido está pelado! Quero ${p.q} de ${nomeIt(e)} até o dia 15. Pago ${R$(p.q*p.pr)}, quase o dobro.`,[['Aceitar a encomenda','mar1'],['Desta vez não','mar0']])}}
 if(dataHoje(E,1,13)){const o=[];if(E.est.queijo>=3)o.push(['Servir café com queijo','juca1']);o.push(['Servir um café da manhã, R$ 90','juca2'],['Fingir que não tem ninguém','juca0']);dial(E,'juca','Bom dia, bom dia! O bloco já está na estrada e a barriga está vazia. Tem um café com queijo para o folião?',o)}
 if(dataHoje(E,4,20)){const o=[],k=maior(E,['mandioca','batata','cebola'],20),b=E.bic.find(b=>b.e==='vaca'&&b.s==='m'&&adulto(b));if(k)o.push([`Doar 20 de ${nomeIt(k)}`,'div1']);if(E.din>=400)o.push(['Doar R$ 400','div2']);if(b&&E.bic.filter(q=>q.e==='vaca'&&q.s==='m'&&adulto(q)).length>1)o.push(['Doar um boi','div3']);o.push(['Agora não','div0']);dial(E,'joao','Lá vêm João Paulino e Maria Angu! O panelão do afogado alimenta a cidade inteira. O que o sítio pode dar para a festa do Divino?',o)}
 if(dataHoje(E,5,10))dial(E,'violeiro','Começou o Arraiá do Chi Pul Pul! Tem concurso de músicas até julho. Falta corda nova e um dinheirinho para o ensaio.',[['Patrocinar com R$ 900','vio2'],['Ajudar com R$ 300','vio1'],['Só torcer','vio0']]);
 if(dataHoje(E,5,22)){const o=[];if(barraca(E,1).n)o.push(['Montar a barraca do sítio','bar1']);o.push(['Só dançar','bar0']);dial(E,'dito','Hoje tem fogueira e dança de fita na praça. Barraca de milho, fubá, pinhão, doce ou linguiça vende até a palha.',o)}
 if(dataHoje(E,6,10)&&E.ev.viola!=null){const p=[.15,.4,.75][E.ev.viola],v=E.ev.viola;E.ev.viola=null;if(rz()<p){daFama(E,1.12,45);if(v)lanca(E,'Prêmios',v*700);dial(E,'violeiro','Ganhamos a final no Mercado! A cidade inteira canta o nome do seu sítio. Vai vender melhor por um mês e meio.'+(v?' Sua parte do prêmio: '+R$(v*700)+'.':''))}else dial(E,'violeiro','Não deu na final: a sanfona do outro era maior. Ano que vem tem mais Arraiá.')}
 if(dataHoje(E,9,12)){const o=[['Dar água fresca','rom1']];if(E.din>=150)o.push(['Dar pouso, R$ 150','rom2']);if(maior(E,Object.keys(ITEM).filter(k=>!['la','algodao','flores','cachaca','vinho','azeite','alho'].includes(k)),10))o.push(['Repartir comida','rom3']);dial(E,'romeira','Estamos a pé para Aparecida. Nossa Senhora abençoe esta casa. Tem um canto para a gente descansar?',o)}
 if(dataHoje(E,9,13))dial(E,'dito','Tem quermesse na praça! O leiloeiro já vendeu o mesmo frango três vezes. Vai de quê?',[['Leilão de prendas, R$ 200','que1'],['Bingo, R$ 50','que2'],['Pescaria, R$ 20','que3'],['Só passear','que0']])}
function barraca(E,so){let n=0,v=0;for(const k of['milho','fuba','pinhao','doce','abobora','paoq','linguica']){const q=Math.min(25,Math.floor(E.est[k]));n+=q;v+=q*E.pre[k]*1.5;if(!so)E.est[k]-=q}return{n,v}}
const custa=(E,v)=>{if(E.din<v)return false;lanca(E,'Festas',-v);return true};
Object.assign(EFEITO,{
 benze:E=>{if(!custa(E,250))return'Faltou dinheiro. A terra se recupera sozinha, devagar.';for(const i in E.ev.morta||{}){E.mapa.mo[i]=Math.min(100,E.mapa.mo[i]*2.4);E.mapa.um[i]=Math.max(E.mapa.um[i],50);sujo(+i)}E.ev.morta={};return'Arruda, reza e três voltas no terreiro. A vida voltou para a terra, e o caminho continua sem fungo.'},
 nbenze:()=>'A terra se recupera em uns 75 dias. Até lá, composto não faz efeito ali.',
 mar1:E=>{const p=E.ev.pedido;E.contr.push({...p,ate:E.dia+25,quem:'Maricota',mar:1});return'Fechado! Entregue em Mercado, Contratos. Eu volto rodando.'},mar0:()=>'Então vou de papel crepom. Fica feio, mas fica animado.',
 juca1:E=>{E.est.queijo-=3;return cortejo(E,1.12)},juca2:E=>custa(E,90)?cortejo(E,1.08):'Sem dinheiro para o café, ficou só a conversa. O bloco seguiu.',juca0:()=>'O bloco cantou na porta até cansar e foi embora sem você.',
 div1:E=>{const k=maior(E,['mandioca','batata','cebola'],20);if(k)E.est[k]-=20;return bencao(E,1.1)},div2:E=>custa(E,400)?bencao(E,1.1):'Faltou dinheiro.',div3:E=>{const b=E.bic.filter(b=>b.e==='vaca'&&b.s==='m'&&adulto(b)).sort((a,c)=>a.g-c.g)[0];if(!b)return bencao(E,1.05);E.bic=E.bic.filter(q=>q!==b);return bencao(E,1.2)},div0:()=>'A bandeira passou e abençoou de longe.',
 vio2:E=>{if(!custa(E,900)){E.ev.viola=0;return'Faltou dinheiro, mas ele agradeceu a torcida.'}E.ev.viola=2;return'Corda nova, chapéu novo. A final é dia 10 de julho, no Mercado.'},vio1:E=>{if(!custa(E,300)){E.ev.viola=0;return'Faltou dinheiro, mas ele agradeceu a torcida.'}E.ev.viola=1;return'Já dá para trocar as cordas. A final é dia 10 de julho, no Mercado.'},vio0:E=>{E.ev.viola=0;return'Torcida também conta. Um pouquinho.'},
 bar1:E=>{const{n,v}=barraca(E);lanca(E,'Festas',v);E.tot.vend+=v;ganhaXP(E,v*.15);return`Vendeu ${n} produtos por ${R$(v)}, bem acima do mercado. Sobrou só a toalha de chita.`},bar0:()=>'Dançou, pisou em dois pés e ganhou um correio elegante sem assinatura.',
 rom1:E=>{daFama(E,1.04,20);return'Beberam, rezaram e seguiram. A fama de casa boa corre na estrada.'},rom2:E=>{custa(E,150);daFama(E,1.08,30);return'Dormiram no paiol e deixaram o terreiro varrido. Vão falar bem do sítio até Aparecida.'},rom3:E=>{const k=maior(E,Object.keys(ITEM).filter(k=>!['la','algodao','flores','cachaca','vinho','azeite','alho'].includes(k)),10);if(k)E.est[k]-=10;daFama(E,1.1,30);return`Comeram ${k?nomeIt(k):'o que havia'} e repartiram a bênção. Vai vender melhor por um mês.`},
 que1:E=>{if(!custa(E,200))return'Faltou dinheiro para o lance.';const r=rz();if(r<.3){lanca(E,'Prêmios',650);return'Arrematou um relógio de parede que valia '+R$(650)+'. O leiloeiro chorou.'}if(r<.7){E.est.doce+=12;return'Arrematou 12 doces de fruta. A concorrência era a sua própria tia.'}return'Arrematou o frango. É o mesmo do ano passado.'},
 que2:E=>{if(!custa(E,50))return'Faltou dinheiro para a cartela.';if(rz()<.25){lanca(E,'Prêmios',400);return'Bingo! '+R$(400)+' na mão.'}return'Faltou o 22, dois patinhos na lagoa.'},que3:E=>{if(!custa(E,20))return'Faltou dinheiro para a vara.';E.est.doce+=2;return'Pescou um peixe de papelão que valia 2 doces.'},que0:()=>'Uma volta na praça, um abraço em cada barraca.'});
const cortejo=(E,f)=>{E.ev.cortejo=E.dia+5;daFama(E,f,12);return'O folião comeu, limpou o bigode e puxou o cortejo para dentro do sítio. A cidade veio atrás, e tudo vende melhor por uns dias.'};
const bencao=(E,f)=>{E.ev.bencao={f,ate:E.dia+150};E.ev.afogado=1;return`A bandeira entrou na casa e abençoou a roça. Colheitas ${Math.round((f-1)*100)}% maiores por 5 meses.`};
