/* Criação: espécies, abrigos, ração, reprodução, doenças, peixes e abelhas. Não usa a tela. */
'use strict';
/* ad: dias até adulto · b0: valor do recém-nascido · cp: idade na compra · com: ração por dia · pas: quadrados de pasto por cabeça
   ges: gestação · nin: filhotes · pd: [produto, por dia] · est: esterco por dia */
const ESP={
 galinha:{n:'Galinha',m:'Galo',f:'Pintinho',ab:'galinheiro',preco:42,ad:70,b0:.15,cp:75,com:.12,ges:21,nin:[2,5],pd:['ovo',.78],est:.01,vida:900,do:['coriza','piolho']},
 porco:{n:'Porca',m:'Porco',f:'Leitão',ab:'chiqueiro',preco:950,ad:170,b0:.1,cp:45,com:.5,ges:65,nin:[4,7],est:.06,vida:1500,do:['pneumonia','verme']},
 ovelha:{n:'Ovelha',m:'Carneiro',f:'Cordeiro',ab:'aprisco',preco:640,ad:160,b0:.3,cp:165,com:.45,pas:3,ges:80,nin:[1,2],pd:['la',.13],machoPd:1,est:.04,vida:1800,do:['verme','pneumonia']},
 cabra:{n:'Cabra',m:'Bode',f:'Cabrito',ab:'aprisco',preco:600,ad:150,b0:.3,cp:155,com:.45,pas:3,ges:80,nin:[1,2],pd:['leitec',1.9],est:.04,vida:1800,do:['verme','mastite']},
 vaca:{n:'Vaca',m:'Touro',f:'Bezerro',ab:'curral',preco:2700,ad:300,b0:.28,cp:310,com:1.6,pas:8,ges:140,nin:[1,1],pd:['leite',5],est:.16,vida:2600,do:['mastite','tristeza','pneumonia','verme']},
 cavalo:{n:'Égua',m:'Cavalo',f:'Potro',ab:'cocheira',preco:5400,ad:320,b0:.3,cp:330,com:1.2,pas:8,ges:170,nin:[1,1],est:.12,vida:3400,do:['colica','verme']}};
const CRIA={ovo:{n:'Ovo',pr0:1.45,per:.008,alta:3},leite:{n:'Leite',pr0:2.7,per:.12,alta:7},leitec:{n:'Leite de cabra',pr0:3,per:.12,alta:7},la:{n:'Lã',pr0:31,per:0,alta:5},mel:{n:'Mel',pr0:26,per:0,alta:6},tilapia:{n:'Tilápia',pr0:18,per:.14,alta:3},truta:{n:'Truta',r:['serra'],pr0:27,per:.14,alta:4}};
const FEITO={queijo:{n:'Queijo',pr0:25,per:.001,alta:6},manteiga:{n:'Manteiga',pr0:36,per:.006,alta:6},paoq:{n:'Pão de queijo',pr0:24,per:.05,alta:6},linguica:{n:'Linguiça',pr0:36,per:.004,alta:6},iogurte:{n:'Iogurte',pr0:14,per:.06,alta:0},requeijao:{n:'Requeijão de corte',pr0:50,per:.003,alta:6},qcabra:{n:'Queijo de cabra',pr0:31,per:.002,alta:6},chancliche:{n:'Chancliche',pr0:36,per:.001,alta:11},pastrami:{n:'Pastrami',pr0:58,per:.004,alta:6},rolola:{n:'Rolo de lã',pr0:134,per:0,alta:5},tecido:{n:'Tecido de algodão',pr0:206,per:0,alta:10}};
Object.assign(PROD,FEITO);Object.assign(ITEM,CRIA,FEITO);
Object.assign(O,{
 galinheiro:{n:'Galinheiro',w:2,h:2,nv:1,preco:1500,man:12,lot:16,d:'Abriga 16 aves.'},
 chiqueiro:{n:'Chiqueiro',w:3,h:2,nv:2,preco:3800,man:28,lot:12,d:'Abriga 12 porcos.'},
 colmeia:{n:'Colmeia',w:1,h:1,nv:2,preco:650,man:4,d:'Dá mel perto de mata, flores e pomar, e 12% a mais de fruta em volta.'},
 aprisco:{n:'Aprisco',w:3,h:2,nv:3,preco:4600,man:32,lot:10,d:'Abriga 10 ovelhas e cabras. Gosta de pasto em volta.'},
 curral:{n:'Curral',w:3,h:2,nv:3,preco:6200,man:45,lot:8,d:'Abriga 8 bovinos. Gosta de pasto em volta.'},
 viveiro:{n:'Viveiro de peixe',w:3,h:3,nv:3,preco:3900,man:25,d:'Tanque para 120 alevinos. Na Serra cria truta, que gosta de frio; nos outros lugares, tilápia.'},
 cocheira:{n:'Cocheira',w:3,h:2,nv:4,preco:8500,man:55,lot:4,d:'Abriga 4 cavalos. Potro de boa linhagem vale muito.'},
 queijaria:{n:'Queijaria',w:2,h:2,nv:4,preco:9200,man:70,leite:32,d:'Faz queijo, manteiga, iogurte, requeijão de corte, queijo de cabra e chancliche. Escolha no botão Receitas.'},
 padaria:{n:'Padaria',w:2,h:2,nv:5,preco:9800,man:75,de:['queijo'],com:['mandioca',2],para:'paoq',q:1,taxa:3,rende:3,d:'1 queijo e 2 mandiocas viram 3 pães de queijo.',op:{paoq:{de:['queijo'],com:['mandioca',2],q:1,taxa:3,rende:3,d:'1 queijo e 2 mandiocas viram 3 pães de queijo.'},bolinho:{de:['linguica'],com:['fuba',1],q:1,taxa:3,rende:6,d:'1 linguiça e 1 fubá viram 6 bolinhos. Vende melhor nas festas.'},taiada:{de:['cana'],com:['mandioca',1],q:2,taxa:4,rende:2,gasta:3,d:'2 canas e 1 mandioca viram 2 taiadas. O gengibre vem da venda, por R$ 3.'}}},
 charcutaria:{n:'Charcutaria',w:2,h:2,nv:4,preco:9600,man:75,fila:4,d:'Porco adulto vira linguiça e boi ou vaca vira pastrami. Vale mais que o animal vivo.'}});
/* sinais aparecem no exame; o jogador escolhe o tratamento */
const REMED={antibiotico:{n:'Antibiótico',p:60},vermifugo:{n:'Vermífugo',p:35},carrapato:{n:'Contra carrapato',p:50},suporte:{n:'Soro e analgésico',p:80}};
const DOEN={
 mastite:{n:'Mastite',s:['Úbere quente, duro e dolorido','Leite com grumos','Febre'],r:'antibiotico',dano:1.3},
 tristeza:{n:'Tristeza parasitária',s:['Febre alta','Mucosas amareladas e urina escura','Carrapatos pelo corpo'],r:'carrapato',dano:2.6},
 pneumonia:{n:'Pneumonia',s:['Tosse e respiração rápida','Secreção no focinho','Febre'],r:'antibiotico',dano:2.1,pega:.03},
 verme:{n:'Verminose',s:['Mucosas pálidas','Magreza e pelo sem brilho','Diarreia, sem febre'],r:'vermifugo',dano:1.2,pega:.015},
 coriza:{n:'Coriza aviária',s:['Secreção no bico e espirros','Cara inchada','Parou de botar'],r:'antibiotico',dano:2.4,pega:.035},
 piolho:{n:'Piolhinho',s:['Coça e arranca penas','Crista pálida','Pontinhos andando nas penas'],r:'carrapato',dano:1.1,pega:.03},
 colica:{n:'Cólica',s:['Rola no chão e olha para o flanco','Não come e não estercou','Sua muito'],r:'suporte',dano:5}};
const NOMEB={f:['Mimosa','Estrela','Malhada','Pretinha','Jurema','Formosa','Princesa','Rosinha','Baiana','Fumaça','Lindeza','Canela','Dengosa','Pipoca','Serrana','Violeta','Garoa','Paçoquinha','Cocada','Neblina'],m:['Trovão','Sultão','Barão','Pingo','Xodó','Faísca','Rojão','Coronel','Bento','Tufão','Gibão','Moleque']};
const RACAO=3.2, ALEV={tilapia:200,truta:290}, PEIXE_D=150;
const lotado=(E,o)=>E.bic.filter(b=>b.o===o.id).length;
const adulto=b=>b.id_>=ESP[b.e].ad;
const nomeEsp=b=>{const S=ESP[b.e];return!adulto(b)?S.f:b.s==='f'?S.n:S.m};
function valorBicho(b){const S=ESP[b.e],a=Math.min(1,b.id_/S.ad),v=b.id_>S.vida*.8?.5:1;return S.preco*(S.b0+(1-S.b0)*a)*(.7+.6*b.g/100)*(.3+.7*b.sa/100)*(b.d?.6:1)*v}
/* linhagem do filhote: média dos pais, com sorte para cima ou para baixo. Acima de 50, cada ponto a mais fica mais difícil. */
const linhaFilho=me=>{const d=(rz()-.44)*16;return me+(d>0?d*(1-.62*lim((me-50)/50,0,1)):d)};
const novoB=(E,e,s,idade,gen,o)=>({n:E.nb=(E.nb||0)+1,e,s,id_:idade,g:Math.round(lim(gen,5,100)),sa:92,pr:0,d:'',dx:0,vac:0,o,no:NOMEB[s][rz()*NOMEB[s].length|0]});
/* cercados: o que não tem saída para a beira do mapa, fechado por cerca, construção ou água, é um cercado à parte.
   grupo 0 é o pasto aberto. Os animais saem pela frente do abrigo (lado de baixo). */
function medeCercados(E){const m=E.mapa,p=i=>m.t[i]!==T.CERCA&&m.t[i]!==T.OBRA&&m.t[i]!==T.AGUA,co=new Int16Array(NT).fill(-1);let n=0;
 const enche=(ini,k)=>{const q=[];for(const i of ini)if(p(i)&&co[i]<0){co[i]=k;q.push(i)}while(q.length)for(const j of viz4(q.pop()))if(co[j]<0&&p(j)){co[j]=k;q.push(j)}};
 const beira=[];for(let i=0;i<NT;i++)if(!xd(i)||!yd(i)||xd(i)===LARG-1||yd(i)===ALT-1)beira.push(i);enche(beira,0);
 const g={};for(const o of E.obras){if(!O[o.k].lot)continue;const y=o.y+O[o.k].h;let k=null;for(let x=o.x;x<o.x+O[o.k].w&&k===null;x++)if(dentro(x,y)&&p(ix(x,y))){const i=ix(x,y);if(co[i]<0)enche([i],++n);k=co[i]}g[o.id]=k===null?++n:k}
 E._co=co;E._gr=g;return g}
const grupo=(E,id)=>(E._gr&&id in E._gr?E._gr:medeCercados(E))[id]??0;
const nomeGr=k=>k?'Cercado '+k:'Pasto aberto';
/* abrigos do mesmo tipo e no mesmo cercado valem como um só: quem chega vai para o mais vazio */
const abrigos=(E,e,gr=null)=>E.obras.filter(o=>o.k===ESP[e].ab&&(gr===null||grupo(E,o.id)===gr));
const gruposDe=(E,e)=>[...new Set(abrigos(E,e).map(o=>grupo(E,o.id)))].sort((a,b)=>a-b);
const vagaPara=(E,e,novos=[],gr=null)=>{let m=null,mv=0;for(const o of abrigos(E,e,gr)){const v=O[o.k].lot-lotado(E,o)-novos.filter(b=>b.o===o.id).length;if(v>mv){mv=v;m=o}}return m};
function mudaBicho(E,n,gr){const b=E.bic.find(b=>b.n===n),o=b&&vagaPara(E,b.e,[],gr);if(!o)return'Sem vaga lá.';b.o=o.id;return''}
/* por que a espécie não está procriando agora; '' quando está tudo certo */
function travaCria(E,e,gr){const l=E.bic.filter(b=>b.e===e&&grupo(E,b.o)===gr),S=ESP[e],ve=b=>b.id_>=S.vida*.8;if(!E.cria)return'reprodução desligada';if(!vagaPara(E,e,[],gr))return'sem vaga: faça mais um abrigo ('+O[S.ab].n.toLowerCase()+') ou venda';
 const f=l.filter(b=>b.s==='f'&&adulto(b)&&!ve(b)),m=l.filter(b=>b.s==='m'&&adulto(b));if(!m.length)return l.some(b=>b.s==='m')?'macho ainda é filhote':'falta '+S.m.toLowerCase();if(!f.length)return l.some(b=>b.s==='f'&&!adulto(b))?'fêmeas ainda são filhotes':'falta fêmea em idade de criar';
 if(m.every(b=>b.d))return S.m.toLowerCase()+' doente';if(f.every(b=>b.d||b.sa<=60))return'fêmeas doentes ou fracas';return''}
const precoB=(e,s,tipo)=>{const S=ESP[e];return Math.round(valorBicho({e,s,id_:S.cp,g:tipo==='sel'?78:40,sa:100})*(tipo==='sel'?2.4:1.12))};
function compraBicho(E,e,s,tipo,gr=null){const o=vagaPara(E,e,[],gr);if(!o)return E.obras.some(o=>o.k===ESP[e].ab)?O[ESP[e].ab].n+' cheio.':'Construa um '+O[ESP[e].ab].n.toLowerCase()+' antes.';const p=precoB(e,s,tipo);if(p>E.din)return'Falta dinheiro.';lanca(E,'Animais',-p);E.bic.push(novoB(E,e,s,ESP[e].cp,tipo==='sel'?74+rz()*10:30+rz()*22,o.id));return''}
function vendeBicho(E,n){const b=E.bic.find(b=>b.n===n);if(!b)return 0;const v=valorBicho(b);lanca(E,'Animais',v);E.tot.vend+=v;ganhaXP(E,v*.12);E.bic=E.bic.filter(a=>a!==b);return v}
function desfazVenda(E,v){const b=v.b;if(E.din<v.v)return'O dinheiro da venda já foi gasto.';const o=E.obras.find(o=>o.id===b.o),d=o&&lotado(E,o)<O[o.k].lot?o:vagaPara(E,b.e);if(!d)return'Não há mais vaga no abrigo.';b.o=d.id;lanca(E,'Animais',-v.v);E.tot.vend-=v.v;E.xp=Math.max(XP[E.nivel],E.xp-v.v*.12);E.bic.push(b);return''}
/* charcutaria: cada uma tem uma fila de até 4 animais. Porco vira linguiça, 12 por dia; bovino vira pastrami, 8 por dia. Animal melhor rende mais.
   im: idade mínima. O bovino se compra já adulto, então precisa engordar no sítio antes */
const CARNE={porco:{p:'linguica',dia:12,im:170},vaca:{p:'pastrami',dia:8,im:420}};
const rendeLin=b=>Math.max(1,Math.round(valorBicho(b)*1.65/ITEM[CARNE[b.e].p].pr0));
const podeLin=b=>!!CARNE[b.e]&&b.id_>=CARNE[b.e].im&&!b.d&&!b.pr;
const charc=E=>E.obras.filter(o=>o.k==='charcutaria').sort((a,b)=>(a.fl||[]).length-(b.fl||[]).length)[0];
const filaLin=E=>E.obras.reduce((a,o)=>a+(o.fl||[]).length,0);
function fazLin(E,n){const b=E.bic.find(b=>b.n===n),o=charc(E);if(!b||!podeLin(b))return'Só porco adulto ou bovino com 14 meses, com saúde e sem estar prenhe.';if(!o)return'Construa uma charcutaria em Obras.';o.fl=o.fl||[];if(o.fl.length>=O.charcutaria.fila)return'Charcutaria cheia. Espere uns dias.';const q=rendeLin(b);o.fl.push({b,q,n:q});E.bic=E.bic.filter(a=>a!==b);return''}
function desfazLin(E,b){for(const o of E.obras){const f=(o.fl||[]).find(f=>f.b.n===b.n);if(!f)continue;if(f.n<f.q)break;const c=E.obras.find(c=>c.id===b.o),d=c&&lotado(E,c)<O[c.k].lot?c:vagaPara(E,b.e);if(!d)return'Não há mais vaga no abrigo.';o.fl=o.fl.filter(a=>a!==f);f.b.o=d.id;E.bic.push(f.b);return''}return'A charcutaria já começou a preparar.'}
/* no automático ficam em cada cercado o melhor macho e as 4 melhores porcas */
function autoLin(E){if(!E.linAuto||!charc(E))return;const v={},l=[];for(const b of E.bic.filter(b=>b.e==='porco'&&adulto(b)).sort((a,c)=>(a.id_>ESP.porco.vida*.8)-(c.id_>ESP.porco.vida*.8)||c.g-a.g)){const k=grupo(E,b.o)+b.s;v[k]=(v[k]||0)+1;if(v[k]>(b.s==='m'?1:4)&&podeLin(b))l.push(b)}for(const b of l.reverse())if(fazLin(E,b.n))break}
function diaCharc(E){autoLin(E);for(const o of E.obras){if(!o.fl?.length)continue;const R=CARNE[o.fl[0].b.e],vaga=Math.floor(capac(E)-cheio(E)),q=Math.min(R.dia,o.fl[0].n,vaga);if(q<=0){if(!(E.ev.cheioLin>E.dia-10)){E.ev.cheioLin=E.dia;avisa('Galpão cheio: a charcutaria parou.',1)}continue}guarda(E,R.p,q);o.fl[0].n-=q;if(!o.fl[0].n)o.fl.shift()}}
const comeDia=(E,b)=>{const S=ESP[b.e];return S.com*(adulto(b)?1:.5)*(S.pas?1-.7*(E._pas?.[b.o]||0):1)};
const peixeCome=o=>o.px?o.px.n*.01*(.35+1.3*o.px.d/PEIXE_D):0;
const gasto=E=>E.bic.reduce((a,b)=>a+comeDia(E,b),0)+E.obras.reduce((a,o)=>a+(o.px&&o.px.d<PEIXE_D?peixeCome(o):0),0);
function medePasto(E){const m=E.mapa,p=E._pas={},seco=mesDe(E.dia)>=5&&mesDe(E.dia)<=8?.55:1;for(const o of E.obras){if(!O[o.k].lot)continue;const nec=E.bic.reduce((a,b)=>a+(b.o===o.id?(ESP[b.e].pas||0):0),0);if(!nec){p[o.id]=0;continue}const gr=grupo(E,o.id);let n=0;for(let y=o.y-7;y<o.y+9;y++)for(let x=o.x-7;x<o.x+10;x++)if(dentro(x,y)){const i=ix(x,y);if(m.dono[i]===1&&m.t[i]===T.PASTO&&!m.arado[i]&&!m.cult[i]&&(!gr||E._co[i]===gr))n++}p[o.id]=Math.min(1,n/nec)*seco}}
const compraRac=(E,n)=>{const c=n*RACAO;if(c>E.din)return'Falta dinheiro.';lanca(E,'Ração',-c);E.rac+=n;return''};
const moeRac=(E,n)=>{n=Math.min(n,Math.floor(E.est.milho));E.est.milho-=n;E.rac+=n*5;return n};
/* alcance da abelha, em quadrados para cada lado. O inseticida (sim.js) e a divisão entre colmeias continuam em 5 */
const ALCANCE=8;
const temAbelha=(E,i)=>E.obras.some(o=>o.k==='colmeia'&&Math.max(Math.abs(o.x-xd(i)),Math.abs(o.y-yd(i)))<=ALCANCE);
/* flores que a colmeia alcança: ALCANCE quadrados para cada lado. Com 25, produz o máximo; colmeias vizinhas dividem */
function contaFlor(E,o){const m=E.mapa;let n=0;for(let y=o.y-ALCANCE;y<=o.y+ALCANCE;y++)for(let x=o.x-ALCANCE;x<=o.x+ALCANCE;x++)if(dentro(x,y)){const i=ix(x,y),t=m.t[i];if(m.cult[i]&&C[m.cult[i]-1].k==='lavanda'&&m.g[i]>.5)n++;if(t===T.MATA||t===T.IPE||t===T.FLOR||m.cult[i]&&m.g[i]>.5&&!C[m.cult[i]-1].grao)n++}const v=E.obras.filter(q=>q.k==='colmeia'&&Math.max(Math.abs(o.x-q.x),Math.abs(o.y-q.y))<=5).length;return{n,v}}
const flores=(E,o)=>{const{n,v}=contaFlor(E,o);return Math.min(1,n/25/v)};
function guarda(E,k,n){const cabe=Math.max(0,capac(E)-cheio(E)),q=Math.min(n,cabe);if(q<n&&E.ev.cheioAn!==E.dia&&!(E.auto&&k!=='la'&&k!=='mel')){if(!(E.ev.cheioAn>E.dia-10))avisa('Galpão cheio: produção dos animais se perdendo.',1);E.ev.cheioAn=E.dia}
 E.est[k]+=q;E.tot.colh[k]=(E.tot.colh[k]||0)+n;ganhaXP(E,n*ITEM[k].pr0*.15);if(q<n&&E.auto&&(k==='ovo'||k==='leite'||k==='leitec'))vendeAuto(E,k,n-q)}
function vendeAuto(E,k,n){const v=n*E.pre[k]*.92;lanca(E,'Cooperativa',v);E.tot.vend+=v;ganhaXP(E,v*.12)}
function diaAnimais(E){if(E.bic.length)medeCercados(E);const soCom=E.bic.length||E.obras.some(o=>o.px);
 if(E.dia%5===0||!E._pas)medePasto(E);
 let r=1;if(soCom){const g=gasto(E);if(E.racAuto&&E.rac<g*4){const falta=g*14-E.rac,mi=Math.min(Math.floor(livre_(E,'milho')),Math.ceil(falta/5));if(mi>0)moeRac(E,mi);const f2=Math.ceil(g*10-E.rac);if(f2>0&&f2*RACAO<=E.din)compraRac(E,f2)}
  r=g>0?Math.min(1,E.rac/g):1;E.rac=Math.max(0,E.rac-g);if(r<1&&!(E.ev.fome>E.dia-6)){avisa('Acabou a ração. Os animais estão com fome.',1);E.ev.fome=E.dia}}
 const nasc=[],mortos=new Set(),faz={};
 for(const b of E.bic){const S=ESP[b.e],o=E.obras.find(o=>o.id===b.o),cheioO=o?lotado(E,o)/O[o.k].lot:1;b.id_++;
  if(r<1)b.sa-=4*(1-r);else if(!b.d)b.sa=Math.min(100,b.sa+.8);
  if(b.d){const D=DOEN[b.d];b.sa-=D.dano;if(D.pega&&rz()<D.pega){const v=E.bic.find(a=>grupo(E,a.o)===grupo(E,b.o)&&!a.d&&ESP[a.e].do.includes(b.d)&&!(a.vac>E.dia&&rz()<.7));if(v){v.d=b.d;v.dx=0}}}
  else if(rz()<.0008*(b.e==='galinha'?.5:1)*(b.vac>E.dia?.25:1)*(cheioO>.85?1.4:1)*(b.sa<60?2:1)*DIF[E.dif].desastre){const op=S.do.filter(d=>d!=='mastite'||b.s==='f'&&adulto(b));b.d=op[rz()*op.length|0];b.dx=0;avisa(b.no+' ('+nomeEsp(b).toLowerCase()+') adoeceu. Examine em Animais.',1)}
  if(b.id_>S.vida&&rz()<.01){mortos.add(b);avisa(b.no+' morreu de velhice, bem tratada pela vida.'.replace('tratada',b.s==='f'?'tratada':'tratado'));continue}
  if(b.sa<=0){mortos.add(b);avisa(b.no+' morreu'+(b.d?' de '+(b.dx?DOEN[b.d].n.toLowerCase():'doença sem diagnóstico'):' de fome')+'.',1);continue}
  if(!adulto(b))continue;E.esterco=Math.min(400,E.esterco+S.est);
  if(S.pd&&(b.s==='f'||S.machoPd)&&r>.3){const q=S.pd[1]*(.7+.6*b.g/100)*Math.max(0,(b.sa-20)/80)*(b.d?.3:1)*(b.id_>S.vida*.8?.6:1);faz[S.pd[0]]=(faz[S.pd[0]]||0)+q}
  if(b.s==='f'){if(b.pr>0){b.pr--;if(b.pr===0&&!partoDificil(E,b)){let n=S.nin[0]+(rz()*(S.nin[1]-S.nin[0]+1)|0);if(b.dif===3){b.sa=Math.max(12,b.sa-35);if(rz()<.45){n--;avisa(b.no+(n?' perdeu um filhote no parto.':' perdeu o filhote no parto.'),1)}}b.dif=0;let k=0;for(let a=0;a<n;a++){const ca=vagaPara(E,b.e,nasc,grupo(E,b.o));if(!ca)break;const f=novoB(E,b.e,rz()<(b.e==='galinha'?.75:.55)?'f':'m',0,linhaFilho((b.g+(b.pg||b.g))/2),ca.id);nasc.push(f);k++}if(k){E.tot.nasc=(E.tot.nasc||0)+k;avisa(b.no+' teve '+(k>1?k+' filhotes.':'um filhote.'))}}}
   else if(E.cria&&!b.d&&b.sa>60&&vagaPara(E,b.e,[],grupo(E,b.o))&&b.id_<S.vida*.8&&rz()<.035){const p=E.bic.filter(a=>a.e===b.e&&a.s==='m'&&grupo(E,a.o)===grupo(E,b.o)&&adulto(a)&&!a.d).sort((a,c)=>c.g-a.g)[0];if(p){b.pr=S.ges;b.pg=p.g}}}}
 if(mortos.size)E.bic=E.bic.filter(b=>!mortos.has(b));E.bic.push(...nasc);
 for(const o of E.obras){if(o.k==='colmeia'&&!(o.paz>E.dia)&&E.hoje.mm<10)faz.mel=(faz.mel||0)+.17*flores(E,o);
  if(o.px&&o.px.d<PEIXE_D){o.px.d=Math.min(PEIXE_D,o.px.d+(o.px.k==='truta'?lim((25-E.hoje.t)/8,.15,1.05):lim((E.hoje.t-11)/11,.15,1.1)));o.px.sa=lim(o.px.sa-(1-r)*3+(r===1?.2:0),0,100);if(o.px.d>=PEIXE_D)avisa('As '+PEIXES[o.px.k||'tilapia']+' estão no ponto. Pesque em Animais.');sujo(ix(o.x,o.y))}}
 for(const k in faz)guarda(E,k,faz[k]);diaCharc(E)}
/* queijaria: até 32 leites por dia, divididos pelas partes que o jogador escolheu (o.rec, de 0 a 4) */
const LAT={manteiga:{q:6,d:'6 leites viram 1. Também é usada no requeijão.'},queijo:{q:4,d:'4 leites viram 1. Dura bastante.'},iogurte:{q:2,d:'2 leites viram 1. Rende rápido, mas estraga logo.'},requeijao:{q:4,com:['manteiga',.5],d:'4 leites e meia manteiga viram 1. É o mais caro.'},chancliche:{q:3,com:['iogurte',1],d:'3 leites e 1 iogurte viram 1, com zátar e pimenta. Dura bastante.'},qcabra:{q:4,cabra:1,d:'4 leites de cabra viram 1. Só usa leite de cabra.'}};
const recDe=o=>{const r=o.rec||(o.rec={manteiga:1,queijo:3,iogurte:0,requeijao:0});for(const k in LAT)r[k]??=0;return r};
/* sem queijo de cabra na receita, o leite de cabra entra junto com o de vaca */
const leites=(E,r)=>r.qcabra?[livre_(E,'leite'),livre_(E,'leitec')]:[livre_(E,'leite')+livre_(E,'leitec'),0];
const precisaLeite=E=>E.obras.reduce((a,o)=>a+(o.k==='queijaria'&&soma(recDe(o))?O.queijaria.leite:0),0);
function diaLat(E){for(const o of E.obras){if(o.k!=='queijaria')continue;const r=recDe(o),t=soma(r),mx=O.queijaria.leite,faz=(k,n)=>{E.est[k]+=n;E.tot.colh[k]=(E.tot.colh[k]||0)+n};if(!t)continue;
 const[dv,dc]=leites(E,r),tv=t-r.qcabra,Lc=r.qcabra?Math.min(dc,Math.max(mx*r.qcabra/t,mx-(tv?dv:0))):0,L=tv?Math.min(dv,mx-Lc):0;
 if(Lc>=1){E.est.leitec=Math.max(0,E.est.leitec-Lc);faz('qcabra',Lc/LAT.qcabra.q)}
 if(L<1)continue;for(const k in LAT){if(!r[k]||LAT[k].cabra)continue;const R=LAT[k],l=L*r[k]/tv;let n=l/R.q;if(R.com){const c=Math.min(n,livre_(E,R.com[0])/R.com[1]),fal=(n-c)*R.q;E.est[R.com[0]]=Math.max(0,E.est[R.com[0]]-c*R.com[1]);n=c;if(fal>.01)faz(R.com[0],fal/LAT[R.com[0]].q)}if(n>0)faz(k,n)}
 const a=Math.min(L,livre_(E,'leite'));E.est.leite=Math.max(0,E.est.leite-a);if(L>a)E.est.leitec=Math.max(0,E.est.leitec-(L-a))}}
/* depois das fábricas: o que sobrou de leite e ovo vai para a cooperativa */
function cooperativa(E){diaLat(E);if(!E.auto)return;const q=precisaLeite(E);for(const k of['leite','leitec','ovo']){const dx=k!=='ovo'&&q?q*1.25:0,n=livre_(E,k)-dx;if(n>.01){E.est[k]-=n;vendeAuto(E,k,n)}}}
function trata(E,n,rem){const b=E.bic.find(b=>b.n===n);if(!b||!b.d)return'';if(REMED[rem].p>E.din)return'Falta dinheiro.';lanca(E,'Veterinário',-REMED[rem].p);const D=DOEN[b.d];if(D.r===rem){if(!b.dx)E.tot.acerto=(E.tot.acerto||0)+1;const t=b.dx?b.no+' está em recuperação.':'Acertou: era '+D.n.toLowerCase()+'. '+b.no+' está em recuperação.';b.d='';b.dx=0;b.sa=Math.max(b.sa,35);return t}return'Sem melhora. Não era esse o tratamento.'}
function veterinaria(E,n){const b=E.bic.find(b=>b.n===n);if(!b||E.din<150)return'Falta dinheiro.';lanca(E,'Veterinário',-150);b.dx=1;return''}
const custoVac=E=>E.bic.reduce((a,b)=>a+(b.vac>E.dia+60?0:b.e==='galinha'?2:14),0);
function vacina(E){const c=custoVac(E);if(!c||c>E.din)return;lanca(E,'Veterinário',-c);for(const b of E.bic)if(!(b.vac>E.dia+60))b.vac=E.dia+360}
const peixeK=E=>E.reg==='serra'?'truta':'tilapia',PEIXES={truta:'trutas',tilapia:'tilápias'};
function soltaPeixe(E,id){const k=peixeK(E);const o=E.obras.find(o=>o.id===id);if(!o||o.px||E.din<ALEV[k])return;lanca(E,'Animais',-ALEV[k]);o.px={k,n:120,d:0,sa:92};tudoSujo=true}
function pesca(E,id){const o=E.obras.find(o=>o.id===id);if(!o?.px||o.px.d<PEIXE_D)return'';const q=Math.round(o.px.n*o.px.sa/100*.95),k=o.px.k||'tilapia';if(q>capac(E)-cheio(E))return'Falta espaço no galpão para '+q+' '+PEIXES[k]+'.';guarda(E,k,q);o.px=null;tudoSujo=true;return''}
