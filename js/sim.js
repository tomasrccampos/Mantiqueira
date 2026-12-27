/* Simulação: tempo, clima, lavoura, água, pragas, máquinas, mercado, banco. Não usa a tela. */
'use strict';
const PASSOS=60; // passos de simulação por dia
const VAZIO=()=>({v:2,nome:'Sítio Mantiqueira',reg:'vale',dif:'medio',modo:'campanha',sem:1,dia:240,passo:0,din:0,div:0,atraso:0,seg:0,xp:0,nivel:1,est:{},pre:{},his:{},fila:[],maq:[],cli:[],hoje:null,seca:0,semChuva:0,chuva3:[0,0,0],fogo:[],cheia:0,ev:{},contr:[],ofer:[],tut:0,conq:{},met:{},tot:{colh:{},vend:0,arar:0,plantar:0,contr:0,quim:0,nat:0,quita:0},livro:[],mes:{},pat:[],ultQuim:-999,dial:[],festa:null,bic:[],nb:0,rac:0,res:{},replanta:0,racAuto:1,auto:1,cria:1,esterco:0,preso:0,fim:0,lote0:[],pend:{},anot:[]});
let avisos=[]; // mensagens para a interface
const avisa=(t,g=0)=>{avisos.push([t,g]);if(avisos.length>12)avisos.shift()};
const mesDe=d=>((d/30)|0)%12, diaDe=d=>d%30+1, anoDe=d=>((d/360)|0)+1;
const R$=v=>(v<0?'−':'')+'R$\u00a0'+Math.abs(Math.round(v)).toLocaleString('pt-BR');
const rz=Math.random;
function novoJogo(o){const E=Object.assign(VAZIO(),o);E.sem=o.sem||(rz()*1e6|0);const D=DIF[E.dif],Mo=MODO[E.modo];E.din=D.din;E.div=Mo.div;gerarMapa(E);preparaCentro(E);
 semeiaGen(E);E.lote0=[...new Set(Array.from(E.mapa.dono).map((d,i)=>d===1?loteDe(i):-1))].filter(l=>l>=0);
 for(const k in ITEM){E.pre[k]=ITEM[k].pr0*(.94+rz()*.12);E.his[k]=[];let q=E.pre[k];for(let i=0;i<36;i++){q+=(ITEM[k].pr0-q)*.1+(rz()-.5)*ITEM[k].pr0*.07;E.his[k].push(+q.toFixed(2))}E.pre[k]=q;E.est[k]=0}
 E.maq.push(novaMaq(E,'trator'));for(let k=0;k<7;k++)E.cli.push(geraClima(E,E.dia+k));E.hoje=E.cli[0];ofertas(E);E.pat.push(patrimonio(E));return E}
/* quadrado livre mais perto, para máquina nunca ficar dentro de construção */
function vagaMaq(E,x,y){let b=ix(x,y),bd=1e9;for(let i=0;i<NT;i++){if(!passa(E.mapa,i))continue;const d=Math.abs(xd(i)-x)+Math.abs(yd(i)-y);if(d<bd){bd=d;b=i}}return b}
function novaMaq(E,k){const c=E.obras.find(o=>o.k==='casa'),v=vagaMaq(E,c.x+E.maq.length%4,c.y+2);return{k,x:xd(v),y:yd(v),d:0,cam:[],job:null,pr:0,id:(E.maq.at(-1)?.id||0)+1}}
function lanca(E,cat,v){E.din+=v;E.mes[cat]=(E.mes[cat]||0)+v}

/* ---------- clima ---------- */
function geraClima(E,d){const m=mesDe(d),R=REG[E.reg],dd=DIF[E.dif].desastre,f=(MODO[E.modo].chuva||1)*(E.seca>d-E.dia?.12:1);
 const chove=rz()<CLIMA.chuva[m]*f,t=CLIMA.temp[m]+R.dt+(rz()+rz()-1)*4.5-(chove?1.5:0);
 let mm=chove?-Math.log(1-rz())*11:0;if(mm>45&&rz()<.6)mm*=.6;if(chove&&R.cheia&&m<3&&rz()<.1)mm+=30*rz();
 const min=t-6-rz()*3-(chove?-3:0);const c={t:+t.toFixed(1),min:+min.toFixed(1),mm:Math.round(mm),v:Math.round(6+rz()*16+(mm>25?20:0)),ev:''};
 if(!chove&&min<1.5&&m>=4&&m<=8)c.ev='geada';else if(mm>32)c.ev='temporal';else if(t>29)c.ev='calor';
 if(c.ev==='temporal'&&rz()<.05*dd)c.ev='granizo';
 c.vis=rz()<.22?{mm:mm>0?0:8,ev:''}:null;return c}
const icClima=c=>c.ev==='geada'?'geada':c.ev==='granizo'?'granizo':c.ev==='temporal'?'temporal':c.mm>0?'chuva':c.t>28?'calor':c.v>17?'nuvem':'sol';
const prev=(E,k)=>{const c=E.cli[k];return k>=3&&c.vis?{...c,...c.vis}:c};

/* ---------- água ---------- */
let redeSuja=true,redeSeca=null;
function rede(E){ // alcance da irrigação: canais ligados a poço, bomba ou água
 const m=E.mapa,irr=new Uint8Array(NT),fila=[];
 const espalha=(ini,max,f)=>{const v=new Set(ini);let q=[...ini],n=0;while(q.length&&n<max){const i=q.shift();for(const j of viz4(i))if(ehCanal(m,j)&&!v.has(j)){v.add(j);q.push(j);n++;if(n>=max)break}}
  for(const i of v){if(f===2&&!ehCanal(m,i))continue;const x=xd(i),y=yd(i);for(let b=-2;b<=2;b++)for(let a=-2;a<=2;a++)if(dentro(x+a,y+b))irr[ix(x+a,y+b)]|=f}};
 for(const o of E.obras){if(o.k==='poco')espalha([ix(o.x,o.y)],14,1);if(o.k==='bomba'&&viz4(ix(o.x,o.y)).some(j=>m.t[j]===T.AGUA&&!semCorrego(E,j)))espalha([ix(o.x,o.y)],60,1)}
 const beira=[];for(let i=0;i<NT;i++)if(m.t[i]===T.NASC)espalha([i],24,1);for(let i=0;i<NT;i++)if(m.t[i]===T.AGUA&&!semCorrego(E,i)&&viz4(i).some(j=>ehCanal(m,j)))beira.push(i);
 if(beira.length)espalha(beira,400,2);
 redeSeca=irr;redeSuja=false;for(let i=0;i<NT;i++)if(ehCanal(m,i))sujo(i); // canal seco que recebeu água muda de cor
 return irr}
const irriga=E=>redeSuja||!redeSeca?rede(E):redeSeca;

/* ---------- lavoura ---------- */
const faixa=(v,[a,b],f)=>v<a?lim(1-(a-v)/f,0,1):v>b?lim(1-(v-b)/f,0,1):1;
function fatores(E,i,c){const m=E.mapa;
 const ge=m.gen[i];return{agua:genClima(faixa(m.um[i],c.ag,28),ge),ph:Math.max(.35,faixa(m.ph[i],c.ph,1.6)),temp:genClima(Math.max(.15,faixa(E.hoje.t,c.t,9)),ge),
  nut:lim(Math.min(m.n[i],m.p[i]*1.5,m.k[i])/22,.25,1),solo:c.solo.includes(m.solo[i])?1:.82,rot:1-.09*Math.min(3,m.rep[i])}}
function alvo(E,i,c){const f=fatores(E,i,c);return 100*(.25+.75*f.agua)*f.ph*(.45+.55*f.temp)*(.35+.65*f.nut)*f.solo*f.rot}
const colheita=(E,i)=>{const m=E.mapa,c=C[m.cult[i]-1];return Math.max(1,Math.round(c.rend*genProd(m.gen[i])*m.sa[i]/100*(.92+.16*Math.min(1,m.mo[i]/80))*1.05*((c.cic||c.fam==='cucurbitácea')&&temAbelha(E,i)?1.12:1)*temBencao(E)))};
const capac=E=>200+E.obras.reduce((a,o)=>a+(O[o.k].cap||0),0);
const cheio=E=>Object.values(E.est).reduce((a,b)=>a+b,0);
const organico=E=>E.dia-E.ultQuim>=180&&E.dia>=420;
function perde(E,i,v,motivo){const m=E.mapa,c=C[m.cult[i]-1];if(v<100)v*=genDano(m.gen[i]);const real=Math.min(m.sa[i],v);m.sa[i]-=real;E._dano=(E._dano||0)+c.rend*c.pr0*real/100*m.g[i];if(m.sa[i]<=4)mata(m,i)}
function mata(m,i){m.cult[i]=0;m.g[i]=0;m.pra[i]=0;m.pri[i]=0;m.mad[i]=0;m.sa[i]=100;sujo(i)}
let sujos=new Set(),tudoSujo=true;const sujo=i=>sujos.add(i);
function diaLavoura(E){const m=E.mapa,h=E.hoje,irr=irriga(E),mm=h.mm;let novas=[0,0,0],perdas=0;const maduras=new Set();
 const et=1.5+Math.max(0,h.t-13)*.16+h.v*.02;
 for(let i=0;i<NT;i++){if(m.dono[i]!==1)continue;const t=m.t[i];if(t!==T.PASTO)continue;
  const S=SOLOS[m.solo[i]],c=m.cult[i]?C[m.cult[i]-1]:null;let u=m.um[i];
  u+=Math.min(mm,45)*(m.morro[i]?.55:.85)-et*(1.25-S.ret*.5);if(u>62)u-=(u-62)*S.dren;
  if(irr[i]&1){const al=c?Math.min(78,(c.ag[0]+c.ag[1])/2):50;if(u<al)u=Math.min(al,u+14)}
  if(irr[i]&3&&!(c&&c.k==='arroz')&&u>72)u-=(u-72)*.4; if(irr[i]&1&&c&&c.k==='arroz'&&u<85)u=Math.min(85,u+10);
  m.um[i]=lim(u,0,100);m.n[i]=lim(m.n[i]+m.mo[i]*.0011,0,100);
  if(!c){if(!m.arado[i])m.mo[i]=Math.min(75,m.mo[i]+.02);continue}
  const f=fatores(E,i,c),al=alvo(E,i,c),f0=m.g[i];
  m.sa[i]+=(al-m.sa[i])*.022;
  if(m.g[i]<1){const d=c.cic&&m.g[i]>=.55&&m.mad[i]===200?.45/c.cic:1/c.dias;m.g[i]=Math.min(1,m.g[i]+d*(.35+.7*Math.min(f.agua,f.temp)));
   const q=1/c.dias;m.n[i]=lim(m.n[i]-c.npk[0]*q,0,100);m.p[i]=lim(m.p[i]-c.npk[1]*q,0,100);m.k[i]=lim(m.k[i]-c.npk[2]*q,0,100);
   if(m.g[i]>=1){m.mad[i]=1;sujo(i);maduras.add(c)}else if(est5(f0)!==est5(m.g[i]))sujo(i)}
  else{m.mad[i]=Math.min(199,m.mad[i]+1);if(m.mad[i]>(c.per>.02?18:35))m.sa[i]-=1.4}
  if(h.ev==='geada'&&c.frio!==0){const d=(9+rz()*8)*(c.frio||1);if(c.t[0]>8)perde(E,i,d)}
  if(h.ev==='granizo'&&rz()<.7)perde(E,i,18+rz()*30);
  if(h.ev==='calor'&&m.um[i]<30&&m.cult[i])m.sa[i]-=1.2*genDano(m.gen[i]);
  if(!m.cult[i]){perdas++;continue}
  if(m.pra[i]){{const d=genDano(m.gen[i]);m.pri[i]=Math.min(100,m.pri[i]+2.6*d);m.sa[i]-=m.pri[i]*.028*d}if((E.dia+i)%6===0)sujo(i)}
  else{const co=[h.t>21?1.4:.7,m.um[i]>68||mm>8?1.7:.6,1];for(let q=0;q<3;q++){if(q===1&&m.im[i])continue;let p=.0011*c.pr[q]*co[q]*(1+m.rep[i]*.5);/* agro: manejo aprendido com o MST */for(const j of viz4(i))if(m.pra[j]===q+1&&m.pri[j]>25)p+=q===2?.012:m.cult[j]===m.cult[i]?.028:.006;if(E.ev.agro)p*=MENOS_PRAGA;p*=genPraga(m.gen[i]);if(rz()<p){m.pra[i]=q+1;m.pri[i]=8;novas[q]++;sujo(i);break}}}
  if(m.sa[i]<=4){mata(m,i);perdas++}}
 const pi=novas.indexOf(Math.max(...novas));if(novas[pi]&&(!E.ev.pragaAv||E.dia>E.ev.pragaAv)){avisa(PRAGA[pi].n+' apareceu na lavoura. Remédio: '+PRAGA[pi].r+'.',1);E.ev.pragaAv=E.dia+12}
 for(const c of maduras)if(!(E.ev['pt'+c.k]>E.dia-15)){avisa(c.n+' no ponto de colheita.');E.ev['pt'+c.k]=E.dia}
 const pd=E.ev.perd=(E.ev.perd||0)+perdas;if(pd&&(perdas>=8||!(E.dia<E.ev.perdAv))){avisa(pd+(pd>1?' quadrados de lavoura perdidos.':' quadrado de lavoura perdido.'),1);E.ev.perd=0;E.ev.perdAv=E.dia+8}}
const est5=g=>g>=1?5:g>.75?4:g>.5?3:g>.28?2:g>.08?1:0;

/* ---------- ordens e máquinas ---------- */
const custoOp=(op,a)=>op==='plantar'?C[a].sem:op==='adubar'?ADUBO[a].preco:op==='pulverizar'?VENENO[a].preco:op==='canal'?25:op==='limpar'?6:0;
function podeOrdem(E,op,i,a){const m=E.mapa,t=m.t[i],pe=E.pend[i]||[];
 // água é de todos: canal pode ser aberto e desfeito em terra sem dono, e cruza estrada e trilho por baixo
 if(op==='canal'){if(pe.includes(op))return'Ordem já dada aqui.';if(ehCanal(m,i))return'Já tem canal aqui.';if(m.dono[i]===2)return'A cidade não deixa cavar aqui.';if(m.cult[i])return'Tem planta aqui.';if(ehVia(t))return'';if(m.morro[i])return'Canal não sobe morro.';return t===T.PASTO||(t===T.MATA||t===T.PEDRA)&&m.dono[i]!==1?'':t===T.MATA?'Tem mata aqui. Use Limpar antes.':t===T.PEDRA?'Tem pedra aqui. Use Limpar antes.':'Aqui não dá para abrir canal.'}
 if(op==='limpar'&&m.dono[i]!==2&&ehCanal(m,i))return pe.includes(op)?'Ordem já dada aqui.':'';
 if(m.dono[i]!==1)return'Essa terra não é sua. Compre o lote.';if(pe.includes(op))return'Ordem já dada aqui.';
 const livre=t===T.PASTO;
 if(op==='limpar')return t===T.MATA||t===T.PEDRA||t===T.CERCA||t===T.FLOR||t===T.IPE||t===T.TERRA||t===T.PAVAO||m.cult[i]?'':'Nada para limpar aqui.';
 if(!livre)return t===T.MATA?'Tem mata aqui. Use Limpar antes.':t===T.PEDRA?'Tem pedra aqui. Use Limpar antes.':'Aqui não dá para plantar.';
 if(op==='arar')return m.cult[i]?'Já tem '+C[m.cult[i]-1].n.toLowerCase()+' aqui.':m.arado[i]?'Já está arado.':m.morro[i]?'Morro não se ara. Plante café ou árvores direto.':'';
 if(op==='plantar'){const c=C[a];if(m.cult[i]||pe.includes('plantar'))return'Já está plantado.';if(!daqui(E,c))return c.n+' não vai bem nesta região.';if(c.nv>E.nivel)return c.n+' libera no nível '+c.nv+'.';if(m.morro[i])return c.morro?'':'No morro só vão café, uva e árvores.';return m.arado[i]||pe.includes('arar')?'':'Are a terra antes de plantar.'}
 if(op==='colher')return!m.cult[i]?'Nada plantado aqui.':m.g[i]<1?'Ainda não está no ponto.':'';
 if(op==='pulverizar')return m.cult[i]||m.arado[i]?'':'Nada plantado aqui.';
 if(op==='adubar'&&a==='composto'&&semVida(E,i))return'O corpo-seco passou aqui: composto não pega por '+(E.ev.morta[i]-E.dia)+' dias.';
 if(op==='adubar')return a==='calcario'&&m.ph[i]>=7?'O pH já passou de 7.':'';
 return''}
/* sg: qual semente usar no plantio ('comum', 'melhor' ou um nível). prop: quantas saíram do armazém */
function ordena(E,op,lista,a,sg){let n=0,er='',prop=0;for(const i of lista){const e=podeOrdem(E,op,i,a);if(e){er=er||e;continue}if(op==='plantar'&&sg&&sg!=='comum'){const g=pegaSem(E,C[a].k,sg);if(g!=null){(E.sg=E.sg||{})[i]=g;prop++}else if(sg!=='melhor'){er=er||'Acabaram as sementes de nível '+sg+'.';continue}}E.fila.push({op,i,a});(E.pend[i]=E.pend[i]||[]).push(op);n++}return{n,er,prop}}
function tiraPend(E,j){const p=E.pend[j.i];if(p){const q=p.indexOf(j.op);if(q>=0)p.splice(q,1);if(!p.length)delete E.pend[j.i]}}
function cancela(E,lista){const s=new Set(lista);let n=0;if(E.rp)for(const i of s)if(E.rp[i]!=null){delete E.rp[i];if(!E.pend[i])n++}for(const q of E.maq)if(q.job&&s.has(q.job.i)){if(q.job.op==='plantar')devolveSem(E,q.job.i,q.job.a);tiraPend(E,q.job);q.job=null;q.cam=[];n++}E.fila=E.fila.filter(j=>{if(s.has(j.i)){if(j.op==='plantar')devolveSem(E,j.i,j.a);tiraPend(E,j);n++;return false}return true});return n}
const passa=(m,i)=>{const t=m.t[i];return t!==T.AGUA&&t!==T.OBRA&&t!==T.CIDADE};
function caminho(E,x,y,al){const m=E.mapa,ini=ix(Math.round(x),Math.round(y));if(ini===al)return[];const de=new Int32Array(NT).fill(-1);de[ini]=ini;let q=[ini];while(q.length){const nx=[];for(const i of q)for(const j of viz4(i)){if(de[j]>=0||(!passa(m,j)&&j!==al))continue;de[j]=i;if(j===al){const r=[];let k=j;while(k!==ini){r.push(k);k=de[k]}return r.reverse()}nx.push(j)}q=nx}return null}
function escolhe(E,q){const M_=M[q.k],m=E.mapa,visto=new Set();let best=-1,bd=1e9;
 for(const o of E.maq)if(o.job)visto.add(o.job.i);
 for(let a=0;a<E.fila.length;a++){const j=E.fila[a];if(visto.has(j.i))continue;visto.add(j.i);if(!M_.op.includes(j.op))continue;if(j.op==='colher'&&M_.grao&&!(m.cult[j.i]&&C[m.cult[j.i]-1].grao))continue;if(j.op==='colher'&&E._cheio===E.dia)continue;
  if(q.k==='trator'&&E.maq.some(o=>o!==q&&!o.job&&M[o.k].vel>1&&M[o.k].op.includes(j.op)&&!(M[o.k].grao&&!(m.cult[j.i]&&C[m.cult[j.i]-1].grao))))continue;
  const d=Math.abs(xd(j.i)-q.x)+Math.abs(yd(j.i)-q.y)+a*.02;if(d<bd){bd=d;best=a}}
 if(best<0)return;const j=E.fila.splice(best,1)[0],cam=caminho(E,q.x,q.y,j.i);if(!cam){tiraPend(E,j);if(j.op==='plantar')devolveSem(E,j.i,j.a);avisa('A máquina não consegue chegar lá.',1);return}q.job=j;q.cam=cam;q.pr=0}
function executa(E,q){const j=q.job,m=E.mapa,i=j.i,es=j.a==='composto'&&E.esterco>=1,pr=j.op==='plantar'&&E.sg?.[i]!=null,c=es||pr?0:custoOp(j.op,j.a);tiraPend(E,j);q.job=null;const er=podeOrdem(E,j.op,i,j.a);if(er){if(pr)devolveSem(E,i,j.a);return}
 if(c>E.din){if(E.ev.semDin!==E.dia)avisa('Dinheiro acabou no meio do serviço.',1);E.ev.semDin=E.dia;return}
 if(c)lanca(E,{plantar:'Sementes e mudas',adubar:'Adubo e calcário',pulverizar:'Defensivos',canal:'Obras',limpar:'Obras'}[j.op],-c);
 if(j.op==='arar'){m.arado[i]=1;m.pra[i]=0;m.pri[i]=0;E.tot.arar++}
 else if(j.op==='plantar'){const cu=C[j.a];if(E.rp)delete E.rp[i];m.cult[i]=j.a+1;if(pr){m.gen[i]=E.sg[i];delete E.sg[i]}else m.gen[i]=genComum();m.g[i]=.01;m.sa[i]=cu.mes.includes(mesDe(E.dia))?100:72;m.pra[i]=0;m.pri[i]=0;m.mad[i]=0;m.rep[i]=m.ult[i]===j.a+1?Math.min(5,m.rep[i]+1):0;m.ult[i]=j.a+1;E.tot.plantar++}
 else if(j.op==='adubar'){if(j.a==='calcario')m.ph[i]=Math.min(8,m.ph[i]+.6);else{const n=j.a==='npk'?30:14;for(const k of'npk')m[k][i]=Math.min(100,m[k][i]+n);if(j.a==='npk'){m.ph[i]-=.07;m.mo[i]=Math.max(5,m.mo[i]-1);E.ultQuim=E.dia;E.tot.quim++}else{m.mo[i]=Math.min(100,m.mo[i]+10);E.tot.nat++;if(es)E.esterco--}}}
 else if(j.op==='pulverizar'){const v=VENENO[j.a];if(v.mata<0){m.pri[i]*=.45;if(m.pri[i]<14){m.pra[i]=0;m.pri[i]=0}E.tot.nat++}else{E.ultQuim=E.dia;E.tot.quim++;if(j.a==='inseticida')for(const o of E.obras)if(o.k==='colmeia'&&Math.max(Math.abs(o.x-xd(i)),Math.abs(o.y-yd(i)))<=5){if(!(o.paz>E.dia))avisa('Inseticida perto da colmeia: abelhas param por 20 dias.',1);o.paz=E.dia+20}if(m.pra[i]===v.mata+1){m.pra[i]=0;m.pri[i]=0}}}
 else if(j.op==='colher'){const cu=C[m.cult[i]-1],n=colheita(E,i);if(cheio(E)+n>capac(E)){E._cheio=E.dia;E.fila.push(j);(E.pend[i]=E.pend[i]||[]).push('colher');if(E.ev.cheioAv!==E.dia)avisa('Galpão cheio. Venda ou construa armazém.',1);E.ev.cheioAv=E.dia;return}
  somaQual(E,cu.k,n,m.gen[i]);const sm=daSemente(E,i);E.est[cu.k]+=n;E.tot.colh[cu.k]=(E.tot.colh[cu.k]||0)+n;ganhaXP(E,n*cu.pr0*.35);E.flut=E.flut||[];E.flut.push([i,'+'+n+(sm!=null?' e semente '+sm:'')]);
  m.mad[i]=0;if(cu.cic){m.g[i]=.55;m.mad[i]=200}else{m.arado[i]=0;m.cult[i]=0;m.g[i]=0;m.pra[i]=0;m.pri[i]=0;m.sa[i]=100;m.mo[i]=Math.min(100,m.mo[i]+1);
   if(E.replanta){(E.rp=E.rp||{})[i]=cu.i;if(cu.mes.includes(mesDe(E.dia)))replantaTile(E,i);else if(!(E.ev['fe'+cu.k]>E.dia-20)){E.ev['fe'+cu.k]=E.dia;avisa(cu.n+' está fora de época. Replanto sozinho em '+MES[proxEpoca(E,cu)]+'.')}}}}
 else if(j.op==='limpar'&&m.bu[i]){m.bu[i]=0;redeSuja=true}
 else if(j.op==='limpar'){if(m.t[i]===T.PAVAO)E.ev.pavoes--;if(m.t[i]===T.MATA)E.tot.cortou=(E.tot.cortou||0)+1;if(m.t[i]===T.MATA)E.ev.corte=(E.ev.corte||0)+1;m.t[i]=T.PASTO;m.cult[i]=0;m.arado[i]=0;m.g[i]=0;m.pra[i]=0;m.sa[i]=100;redeSuja=true}
 else if(j.op==='canal'){if(ehVia(m.t[i]))m.bu[i]=1;else{if(m.t[i]===T.MATA)E.ev.corte=(E.ev.corte||0)+1;m.t[i]=T.CANAL}m.arado[i]=0;redeSuja=true}
 sujo(i);for(const k of viz4(i))sujo(k)}
/* replantar: E.rp guarda o que cada quadrado colhido espera, até chegar a época e haver dinheiro */
const proxEpoca=(E,cu)=>{for(let a=0;a<12;a++){const m=(mesDe(E.dia)+a)%12;if(cu.mes.includes(m))return m}return 0};
function replantaTile(E,i){const m=E.mapa;if(!m.arado[i])ordena(E,'arar',[i]);ordena(E,'plantar',[i],E.rp[i],E.semRep||'melhor')}
function diaReplanta(E){if(!E.rp)return;const m=E.mapa;let din=E.din,falta=null;for(const k in E.rp){const i=+k,cu=C[E.rp[k]];if(!cu||!E.replanta||m.dono[i]!==1||m.t[i]!==T.PASTO||m.cult[i]){delete E.rp[k];continue}
  if(E.pend[i]?.includes('plantar')){if(E.sg?.[i]==null)din-=cu.sem;continue}if(E.pend[i]||!cu.mes.includes(mesDe(E.dia)))continue;if(E.maq.some(q=>q.job&&q.job.i===i))continue;if(E.semRep==='comum'||!contaSem(E,cu.k)){if(din<cu.sem){falta=cu;continue}din-=cu.sem}replantaTile(E,i)}
 if(falta&&!(E.ev.rpDin>E.dia-15)){E.ev.rpDin=E.dia;avisa('Falta dinheiro para replantar '+falta.n.toLowerCase()+'. Tento de novo quando entrar.',1)}}
function passoMaq(E){const m=E.mapa,of=E.obras.some(o=>o.k==='oficina')?1.25:1;for(const q of E.maq){let r=1/PASSOS;if(E.preso>E.dia)return;
  for(let v=0;v<40&&r>1e-6;v++){if(!q.job){escolhe(E,q);if(!q.job)break}
   if(q.cam.length){const a=q.cam[0],tx=xd(a),ty=yd(a),dx=tx-q.x,dy=ty-q.y,d=Math.abs(dx)+Math.abs(dy),vel=(m.t[a]===T.TERRA||m.t[a]===T.ESTRADA?48:26)*of;if(d>.001)q.d=Math.abs(dx)>Math.abs(dy)?dx>0?0:2:dy>0?1:3;const p=Math.min(d,vel*r);r-=p/vel;if(p>=d-1e-6){q.x=tx;q.y=ty;q.cam.shift()}else{q.x+=dx/d*p;q.y+=dy/d*p}continue}
   const dur=DUR[q.job.op]/(M[q.k].vel*of),f=(1-q.pr)*dur;if(f<=r){r-=f;q.pr=0;executa(E,q)}else{q.pr+=r/dur;r=0}}}}

/* ---------- mercado ---------- */
function diaMercado(E){const me=mesDe(E.dia),dm=(E.dia%360)/30;for(const k in ITEM){const I=ITEM[k];let b=I.pr0*(1+.17*Math.cos(2*Math.PI*(dm-I.alta-.5)/12))*DIF[E.dif].preco;
  if(E.festa&&E.festa.k.includes(k))b*=E.festa.f||1.35;if(E.ev.preco&&E.ev.preco.k===k)b*=E.ev.preco.f;if(E.seca>0&&ITEM[k].mes)b*=1.15;
  E.pre[k]=Math.max(I.pr0*.3,E.pre[k]+(b-E.pre[k])*.045+(rz()-.5)*I.pr0*.045);if(E.dia%5===0){E.his[k].push(+E.pre[k].toFixed(2));if(E.his[k].length>72)E.his[k].shift()}
  const fr=E.obras.some(o=>o.k==='fria')&&I.per>.008?.2:1;if(E.est[k]>0){E.est[k]*=1-I.per*fr;if(E.est[k]<.3)E.est[k]=0}}
 if(E.ev.preco&&E.dia>E.ev.preco.ate)E.ev.preco=null;
 if(!E.ev.preco&&rz()<.018){const l=C.filter(c=>c.nv<=E.nivel+1&&daqui(E,c)),c=l[rz()*l.length|0],up=rz()<.6;E.ev.preco={k:c.k,f:up?1.5:.65,ate:E.dia+25};avisa(up?'Falta '+c.n.toLowerCase()+' na região. Preço subindo.':'Supersafra de '+c.n.toLowerCase()+'. Preço caindo.')}
 for(const o of E.obras){if(!O[o.k].para||o.off)continue;const D=fabDe(o);for(const k of D.de){const max=Math.min(D.taxa*D.q,livre_(E,k));if(max>=D.q){let f=max/D.q;if(D.com){const cm=D.com[0]==='leite'&&livre_(E,'leitec')>livre_(E,'leite')?'leitec':D.com[0];f=Math.min(f,livre_(E,cm)/D.com[1]);if(f<.5)break;E.est[cm]-=f*D.com[1]}if(D.gasta)lanca(E,'Ingredientes',-f*D.gasta);E.est[k]-=f*D.q;const s=f*(D.rende||1);somaQual(E,D.para,s,E.qual?.[k]||0);E.est[D.para]+=s;E.tot.colh[D.para]=(E.tot.colh[D.para]||0)+s;if(D.sub){E.est[D.sub[0]]+=f*D.sub[1];E.tot.colh[D.sub[0]]=(E.tot.colh[D.sub[0]]||0)+f*D.sub[1]}break}}}}
/* reserva: o que o jogador mandou guardar mais o que já está prometido em contrato. Fábrica e "vender tudo" não mexem nisso */
const prometido=(E,k)=>E.contr.reduce((a,c)=>a+(c.k===k?c.q:0),0);
const reserva=(E,k)=>(E.res[k]||0)+prometido(E,k);
const livre_=(E,k)=>Math.max(0,E.est[k]-reserva(E,k));
const precoVenda=(E,k)=>E.pre[k]*(organico(E)&&ITEM[k].mes?1.2:1)*temFama(E)*genPreco(E.qual?.[k]);
function vende(E,k,n){n=Math.min(Math.floor(n),Math.floor(E.est[k]));if(n<=0)return 0;let v=0;const q=ITEM[k].pr0,imp=lim(.0011*q/14,.0006,.004);for(let i=0;i<n;i++){v+=precoVenda(E,k);E.pre[k]=Math.max(q*.3,E.pre[k]*(1-imp))}E.est[k]-=n;lanca(E,'Vendas',v);E.tot.vend+=v;ganhaXP(E,v*.12);return v}
function cota(E,k,n){let p=E.pre[k],v=0;const q=ITEM[k].pr0,imp=lim(.0011*q/14,.0006,.004),f=precoVenda(E,k)/p;for(let i=0;i<n;i++){v+=p*f;p=Math.max(q*.3,p*(1-imp))}return v}
const aVender=E=>Object.keys(ITEM).map(k=>[k,Math.floor(livre_(E,k))]).filter(a=>a[1]>0);
function vendeTudo(E){const l=aVender(E),pre={...E.pre};let v=0;for(const[k,n]of l)v+=vende(E,k,n);return{v,n:l.length,l,pre}}
function desfazTudo(E,t){if(E.din<t.v)return'O dinheiro da venda já foi gasto.';for(const[k,n]of t.l){E.est[k]+=n;E.pre[k]=t.pre[k]}lanca(E,'Vendas',-t.v);E.tot.vend-=t.v;E.xp=Math.max(XP[E.nivel],E.xp-t.v*.12);return''}
/* prazo que dá para cumprir: espera a época, o ciclo com folga e a colheita. Quem já tem a planta no pé precisa só da próxima safra */
function prazoJusto(E,c){const m=E.mapa;if(c.cic){let ad=0,mo=0;for(let i=0;i<NT;i++)if(m.dono[i]===1&&m.cult[i]===c.i+1){if(m.mad[i]>0||m.g[i]>=1)ad++;else mo=Math.max(mo,m.g[i])}if(ad)return c.cic*1.3;if(mo)return c.dias*(1-mo)*1.25+20}
 let es=0;while(!c.mes.includes(mesDe(E.dia+es))&&es<360)es++;return es+8+c.dias*1.25}
function ofertas(E){E.ofer=[];const l=C.filter(c=>c.nv<=E.nivel&&daqui(E,c)),m=E.mapa,ja=l.filter(c=>E.tot.colh[c.k]||E.est[c.k]>0||m.cult.includes(c.i+1));for(let a=0;a<3;a++){const op=(a<2&&ja.length?ja:l).filter(c=>!E.ofer.some(o=>o.k===c.k)),c=(op.length?op:l)[rz()*(op.length||l.length)|0],q=Math.max(20,Math.round((30+rz()*70*(1+E.nivel*.35))*c.rend/110)*10);E.ofer.push({k:c.k,q,pr:+(c.pr0*DIF[E.dif].preco*(1.1+rz()*.25)).toFixed(2),pz:Math.round(prazoJusto(E,c)+20+rz()*50),quem:['Mercado municipal','Escola da cidade','Restaurante da serra','Pousada do Dito','Cooperativa'][rz()*5|0]})}}
function aceita(E,a){if(E.contr.length>=3)return'Você já tem 3 contratos.';const o=E.ofer.splice(a,1)[0];E.contr.push({...o,ate:E.dia+o.pz});return''}
function entrega(E,a){const c=E.contr[a];if(E.est[c.k]<c.q)return'Falta produto no galpão.';E.est[c.k]-=c.q;lanca(E,'Contratos',c.q*c.pr);E.tot.vend+=c.q*c.pr;E.contr.splice(a,1);E.tot.contr++;if(c.mar)E.ev.chita=1;ganhaXP(E,c.q*c.pr*.3);return''}

/* ---------- banco e contas ---------- */
const precoLote=(E,l)=>{const m=E.mapa,ts=tilesLote(l);let v=0;for(const i of ts)v+=m.dono[i]===2?0:[95,0,40,12,45,0,0,0,95][m.t[i]]===undefined?80:m.t[i]===T.MATA?55:m.t[i]===T.AGUA?14:m.t[i]===T.PEDRA?40:m.t[i]===T.ESTRADA||m.t[i]===T.TRILHO||m.t[i]===T.PONTE?0:(m.morro[i]?55:88)*(m.solo[i]===1||m.solo[i]===3?1.15:1);
 const dx=(l%8)*8+4-E.cid[0],dy=((l/8)|0)*8+4-E.cid[1];return Math.round(v*(1+Math.max(0,1-Math.hypot(dx,dy)/40)*.6)*(1+anoDe(E.dia)*.02)/10)*10};
const lotesMeus=E=>{const s=new Set();for(let l=0;l<48;l++)if(tilesLote(l).some(i=>E.mapa.dono[i]===1))s.add(l);return s};
function podeLote(E,l){const s=lotesMeus(E);if(s.has(l))return'Esse lote já é seu.';if((E.ev.mst||[]).some(a=>a.l===l))return'Aqui é o assentamento do MST. Não está à venda.';const x=l%8,y=(l/8)|0;if(!V4.some(([a,b])=>x+a>=0&&x+a<8&&y+b>=0&&y+b<6&&s.has((y+b)*8+x+a)))return'Só dá para comprar terra vizinha à sua.';if(tilesLote(l).filter(i=>E.mapa.dono[i]===2).length>24)return'A cidade já tomou esse lote.';return precoLote(E,l)>E.din?'Falta dinheiro: custa '+R$(precoLote(E,l))+'.':''}
function compraLote(E,l){const p=precoLote(E,l);lanca(E,'Terras',-p);const m=E.mapa;for(const i of tilesLote(l))if(m.dono[i]===0&&![T.ESTRADA,T.TRILHO,T.PONTE].includes(m.t[i])){m.dono[i]=1}tudoSujo=true}
function vendeLote(E,l,f=.75){const m=E.mapa,ts=tilesLote(l);const v=precoLote(E,l)*f;lanca(E,'Terras',v);cancela(E,ts);for(const i of ts){if(m.dono[i]!==1)continue;m.dono[i]=0;m.cult[i]=0;m.arado[i]=0;m.pra[i]=0}redeSuja=tudoSujo=true;return v}
const loteVendavel=(E,l)=>!E.lote0.includes(l)&&lotesMeus(E).has(l)&&!E.obras.some(o=>{for(let b=0;b<O[o.k].h;b++)for(let a=0;a<O[o.k].w;a++)if(loteDe(ix(o.x+a,o.y+b))===l)return true});
function patrimonio(E){let v=E.din;for(const l of lotesMeus(E))v+=precoLote(E,l);for(const q of E.maq)v+=M[q.k].preco*.6;for(const o of E.obras)v+=((O[o.k].preco||6000)+investido(o))*.6;for(const b of E.bic)v+=valorBicho(b);for(const k in E.est)v+=E.est[k]*E.pre[k];return Math.round(v-E.div)}
const limite=E=>Math.max(0,Math.round((patrimonio(E)+E.div-E.din)*.45/500)*500-E.div);
const juroMes=E=>E.div*DIF[E.dif].juro/12, parcela=E=>E.div>0?Math.min(E.div,Math.max(120,E.div/72))+juroMes(E):0;
function plantados(E){let n=0;for(let i=0;i<NT;i++)if(E.mapa.cult[i]&&E.mapa.dono[i]===1)n++;return n}
const premio=E=>40+plantados(E)*2.2;
function viraMes(E){const me=mesDe(E.dia);let man=0;for(const q of E.maq)man+=M[q.k].man;for(const o of E.obras)man+=manObra(o);lanca(E,'Manutenção',-man);
 lanca(E,'Impostos',-lotesMeus(E).size*28);if(E.div>0||E.seg)lanca(E,'Tarifas do banco',-29.9);if(E.seg)lanca(E,'Seguro',-premio(E));
 if(E.div>0&&!(E.caren>E.dia)){const p=parcela(E),j=juroMes(E);if(E.din>=p){lanca(E,'Juros',-j);lanca(E,'Amortização',-(p-j));E.div-=p-j;E.atraso=0;if(E.div<1)quitou(E)}
  else{E.atraso++;E.div+=j*1.2;if(E.atraso===1)dial(E,'gerente','O senhor atrasou a parcela. O sistema já cobrou multa, juros e a tarifa de cobrança da multa.');if(E.atraso===2)dial(E,'gerente','Segundo atraso. Mais um e eu passo aí com o caminhão. Não é nada pessoal, é meta.');if(E.atraso>=3)confisca(E)}}
 if(E.din<0){E.div+=-E.din*1.05;E.din=0;avisa('Conta no vermelho virou dívida.',1)}
 E.pat.push(patrimonio(E));if(E.pat.length>120)E.pat.shift();E.livro.push({d:E.dia,...E.mes});if(E.livro.length>24)E.livro.shift();E.mes={};
 if(me%2===0)ofertas(E);crescCidade(E);tudoSujo=true;fimDesafio(E)}
function confisca(E){E.atraso=0;const q=E.maq.filter(a=>a.k!=='trator').sort((a,b)=>M[b.k].preco-M[a.k].preco)[0],ls=[...lotesMeus(E)].filter(l=>loteVendavel(E,l));
 if(q){if(q.job){E.fila.push(q.job)}E.maq=E.maq.filter(a=>a!==q);const v=M[q.k].preco*.45;E.div=Math.max(0,E.div-v);dial(E,'gerente','Levamos a '+M[q.k].n.toLowerCase()+' e abatemos '+R$(v)+'. O café estava bom, obrigado.')}
 else if(ls.length){const l=ls.sort((a,b)=>precoLote(E,b)-precoLote(E,a))[0],v=precoLote(E,l)*.5;vendeLote(E,l,0);E.div=Math.max(0,E.div-v);dial(E,'gerente','Um lote seu foi a leilão por '+R$(v)+'. O comprador é primo meu, coincidência.')}
 else{E.div=Math.min(70000,E.div*.75);E.caren=E.dia+240;lanca(E,'Empréstimos',4000);E.div+=4000;dial(E,'gerente','Não achei nada para levar. A matriz mandou renegociar: dívida menor, 8 meses sem parcela e R$ 4.000 para semente. Eu fui contra.')}tudoSujo=true}
function quitou(E){E.div=0;if(!E.tot.quita){E.tot.quita=E.dia;dial(E,'gerente','Dívida quitada. O banco sentirá sua falta. Posso oferecer um consórcio?')}}
function pagaDiv(E,v){v=Math.min(v,E.div,E.din);if(v<=0)return;lanca(E,'Amortização',-v);E.div-=v;if(E.div<1)quitou(E)}
function pegaEmp(E,v){if(v>limite(E))return'O banco não libera esse valor.';E.div+=v*1.02;lanca(E,'Empréstimos',v);return''}
function fimDesafio(E){const D=MODO[E.modo];if(!D.anos||E.fim)return;const ok=D.meta?E.din>=D.meta:E.div<=0;if(ok){E.fim=1;dial(E,'dito','Conseguiu! '+D.n+' vencido. A cidade inteira já sabe, porque eu contei.')}else if(E.dia-240>=D.anos*360){E.fim=2;dial(E,'gerente','O prazo do desafio acabou. Pode continuar tocando o sítio, sem medalha.')}}

/* ---------- obras ---------- */
function podeObra(E,k,x,y){const o=O[k],m=E.mapa;if(!daqui(E,o))return o.n+' é de outra região.';if(o.nv>E.nivel)return o.n+' libera no nível '+o.nv+'.';if(o.unico&&E.obras.some(q=>q.k===k))return'O sítio só pode ter '+(FEM.has(k)?'uma ':'um ')+o.n.toLowerCase()+'.';for(let b=0;b<o.h;b++)for(let a=0;a<o.w;a++){if(!dentro(x+a,y+b))return'Fora do mapa.';const i=ix(x+a,y+b);if(m.dono[i]!==1&&!(k==='bomba'&&m.dono[i]===0))return'Fora das suas terras.';if(m.t[i]!==T.PASTO||m.cult[i])return'Precisa de terreno limpo.';if(m.morro[i]&&!o.morro)return'Morro não segura construção.';if(E.maq.some(q=>Math.round(q.x)===x+a&&Math.round(q.y)===y+b))return'Tem máquina parada aí.'}
 if(k==='bomba'&&!viz4(ix(x,y)).some(i=>m.t[i]===T.AGUA))return'A bomba precisa encostar no rio, córrego ou lago.';if(ECO[k]&&k!=='cavalgada'){const e=ECO[k].exige(E,{k,x,y});if(e)return e}return precoObra(E,k)>E.din?'Falta dinheiro: custa '+R$(precoObra(E,k))+'.':''}
function constroi(E,k,x,y){lanca(E,'Obras',-precoObra(E,k));cancela(E,Array.from({length:O[k].w*O[k].h},(_,a)=>ix(x+a%O[k].w,y+(a/O[k].w|0))));porObra(E,k,x,y);ganhaXP(E,O[k].preco*.05);redeSuja=tudoSujo=true}
const FEM=new Set(['bomba','fria','torra','oficina','colmeia','cocheira','queijaria','padaria','charcutaria','vinicola','tecidos','joaninha','fungi','trilha','tirolesa','rafting']);
function demole(E,id){const o=E.obras.find(o=>o.id===id);if(!o||o.k==='casa')return'';if(lotado(E,o))return'Venda os animais antes de demolir.';if(o.fl?.length)return'Espere a charcutaria terminar os animais da fila.';if(o.px)return'Pesque os peixes antes de demolir.';if(o.f?.some(Boolean))return'Colha ou descarte os cogumelos antes de demolir.';E.obras=E.obras.filter(a=>a!==o);const m=E.mapa;for(let i=0;i<NT;i++)if(m.ob[i]===id&&m.t[i]===T.OBRA){m.t[i]=T.PASTO;m.ob[i]=0}const vo=(O[o.k].preco+investido(o))*.3;lanca(E,'Obras',vo);redeSuja=tudoSujo=true;return O[o.k].n+(FEM.has(o.k)?' demolida':' demolido')+'. Voltou '+R$(vo)+' em material.'}
function poePonte(E,lista){const m=E.mapa;let n=0,er='';for(const i of lista){const x=m.dono[i]===2||m.t[i]!==T.AGUA?'Ponte só se faz sobre a água.':ENF.ponte.preco>E.din?'Falta dinheiro.':'';if(x){er=er||x;continue}lanca(E,'Obras',-ENF.ponte.preco);m.t[i]=T.PONTE;sujo(i);viz4(i).forEach(sujo);n++}return{n,er}}
/* as pontes da estrada (linha 32) são da prefeitura */
const pontePropria=(E,i)=>E.mapa.t[i]===T.PONTE&&yd(i)!==32;
function tiraPonte(E,i){const m=E.mapa;if(!pontePropria(E,i))return'Essa ponte é da estrada.';if(E.maq.some(q=>ix(Math.round(q.x),Math.round(q.y))===i))return'Tem máquina em cima da ponte.';
 m.t[i]=T.AGUA;const c=E.obras.find(o=>o.k==='casa'),al=ix(c.x,c.y+2);if(E.maq.some(q=>{const a=ix(Math.round(q.x),Math.round(q.y));return a!==al&&!caminho(E,q.x,q.y,al)})){m.t[i]=T.PONTE;return'Uma máquina ficaria presa do outro lado.'}
 for(const q of E.maq)if(q.job&&q.cam.length){const r=caminho(E,q.x,q.y,q.job.i);if(r)q.cam=r;else{E.fila.push(q.job);q.job=null;q.cam=[]}}lanca(E,'Obras',ENF.ponte.preco*.3);sujo(i);viz4(i).forEach(sujo);redeSuja=true;return''}
function enfeita(E,k,lista){if(k==='ponte')return poePonte(E,lista);const e=ENF[k],m=E.mapa;let n=0,er='';for(const i of lista){const x=m.dono[i]!==1?'Fora das suas terras.':m.t[i]!==T.PASTO||m.cult[i]?'Precisa de terreno limpo.':e.preco>E.din?'Falta dinheiro.':'';if(x){er=er||x;continue}lanca(E,'Obras',-e.preco);m.t[i]=e.t;m.arado[i]=0;sujo(i);viz4(i).forEach(sujo);n++;if(k==='mata'||k==='ipe')E.tot.reflo=(E.tot.reflo||0)+1}return{n,er}}
function crescCidade(E){const m=E.mapa,l=[];for(let i=0;i<NT;i++)if(m.dono[i]===2)for(const j of viz4(i))if(m.dono[j]===0&&(m.t[j]===T.PASTO||m.t[j]===T.MATA)&&!m.morro[j]&&!E.maq.some(q=>Math.abs(q.x-xd(j))<1&&Math.abs(q.y-yd(j))<1))l.push(j);for(let a=0;a<2&&l.length;a++){const i=l[rz()*l.length|0];m.dono[i]=2;m.t[i]=xd(i)%4===3&&rz()<.5?T.ESTRADA:T.CIDADE}
 E.pop=Array.from(m.t).filter(t=>t===T.CIDADE).length*137}

/* ---------- progresso ---------- */
function ganhaXP(E,v){E.xp+=v;while(E.nivel<10&&E.xp>=XP[E.nivel+1]){E.nivel++;const n=[...C.filter(c=>c.nv===E.nivel&&daqui(E,c)).map(c=>c.n),...Object.values(O).filter(o=>o.nv===E.nivel&&daqui(E,o)).map(o=>o.n),...Object.values(M).filter(o=>o.nv===E.nivel).map(o=>o.n)];E.subiu=E.nivel;avisa('Nível '+E.nivel+'! Liberou: '+n.join(', ')+'.')}}
const nativa=E=>{let a=0,t=0;for(let i=0;i<NT;i++)if(E.mapa.dono[i]===1){t++;if(E.mapa.t[i]===T.MATA||E.mapa.t[i]===T.IPE)a++}return t?a/t:0};
const soma=o=>Object.values(o).reduce((a,b)=>a+b,0);
const irrig=E=>{const r=irriga(E);let n=0;for(let i=0;i<NT;i++)if(r[i]&1&&E.mapa.cult[i])n++;return n};
const TUT=[
 {t:'Colha o milho pronto',d:'Escolha Colher e arraste sobre a roça de milho quando aparecer a cestinha amarela.',f:E=>soma(E.tot.colh)>=20,p:300},
 {t:'Venda no Mercado',d:'Abra Mercado e venda o milho.',f:E=>E.tot.vend>0,p:200},
 {t:'Are 12 quadrados',d:'Escolha Arar e arraste no pasto do sítio.',f:E=>E.tot.arar>=12,p:300},
 {t:'Plante 12 quadrados',d:'Escolha Plantar, a cultura e arraste na terra arada. Verde na lista é a época certa.',f:E=>E.tot.plantar>=12,p:300},
 {t:'Cuide do solo',d:'Use Olhar para ver pH e nutrientes. Depois Adubar: calcário ou adubo.',f:E=>E.tot.quim+E.tot.nat>0||E.ev.calc,p:300},
 {t:'Leve água à roça',d:'Em Obras, faça um poço. Depois use Canal, começando encostado nele. Cada canal molha 2 quadrados em volta.',f:E=>irrig(E)>=6,p:800},
 {t:'Compre um lote vizinho',d:'Escolha Lote e toque numa terra ao lado da sua.',f:E=>lotesMeus(E).size>2,p:1000},
 {t:'Comece uma criação',d:'Em Obras, faça um galinheiro. Depois abra Animais e compre 4 galinhas e 1 galo.',f:E=>E.bic.length>=5,p:500},
 {t:'Tire o primeiro produto',d:'Com ração, as galinhas botam todo dia. A cooperativa compra sozinha.',f:E=>(E.tot.colh.ovo||0)+(E.tot.colh.leite||0)+(E.tot.colh.leitec||0)>=20,p:500}];
const METAS=[
 {t:'Cumpra 3 contratos',f:E=>E.tot.contr/3,p:1500},{t:'Colha 1.000 unidades',f:E=>soma(E.tot.colh)/1000,p:1500},{t:'Cultive 6 plantas diferentes',f:E=>Object.keys(E.tot.colh).filter(k=>ITEM[k].mes).length/6,p:2000},
 {t:'Quite toda a dívida',f:E=>E.tot.quita?1:0,p:0,se:E=>E.div>0||E.tot.quita},{t:'Conquiste o selo orgânico',f:E=>organico(E)?1:lim((E.dia-Math.max(240,E.ultQuim))/180,0,.99),p:3000},{t:'Mantenha 20% de mata nativa com 5 lotes',f:E=>lotesMeus(E).size>=5?Math.min(1,nativa(E)/.2):lotesMeus(E).size/10,p:3000},
 {t:'Fabrique 100 produtos',f:E=>Object.keys(PROD).reduce((a,k)=>a+(E.tot.colh[k]||0),0)/100,p:4000},{t:'Tenha 10 lotes',f:E=>lotesMeus(E).size/10,p:5000},{t:'Patrimônio de R$ 500 mil',f:E=>patrimonio(E)/5e5,p:10000},{t:'Cultive '+C.filter(c=>!c.r).length+' plantas diferentes',f:E=>Object.keys(E.tot.colh).filter(k=>ITEM[k].mes).length/C.filter(c=>!c.r).length,p:20000},
 {t:'Crie 5 espécies ao mesmo tempo',f:E=>new Set(E.bic.map(b=>b.e)).size/5,p:4000},{t:'Tenha um animal de linhagem 90',f:E=>Math.max(0,...E.bic.map(b=>b.g))/90,p:4000},{t:'Pesque 300 peixes',f:E=>((E.tot.colh.tilapia||0)+(E.tot.colh.truta||0))/300,p:3000}];
const CONQ=[
 ['Primeira safra','Colher qualquer coisa',E=>soma(E.tot.colh)>0],['Mão na terra','Arar 200 quadrados',E=>E.tot.arar>=200],['Pamonha para todos','Colher 500 milhos',E=>E.tot.colh.milho>=500],['Cafezinho passado','Colher café',E=>E.tot.colh.cafe>0],['Água que passarinho não bebe','Fazer cachaça',E=>E.tot.colh.cachaca>0],['Doce de avó','Fazer 50 doces',E=>E.tot.colh.doce>=50],['Pinhão na chapa','Colher pinhão',E=>E.tot.colh.pinhao>0],['Fruta no pé','Colher 5 frutas diferentes',E=>C.filter(c=>c.fam==='fruta'&&E.tot.colh[c.k]).length>=5],['Nome limpo','Quitar a dívida',E=>E.tot.quita>0],['Palavra dada','Cumprir 10 contratos',E=>E.tot.contr>=10],['Primeiro cem mil','Vender R$ 100 mil no total',E=>E.tot.vend>=1e5],['Milionário caipira','Patrimônio de R$ 1 milhão',E=>patrimonio(E)>=1e6],['Vizinho de si mesmo','Ter 6 lotes',E=>lotesMeus(E).size>=6],['Coronel, não. Produtor','Ter 15 lotes',E=>lotesMeus(E).size>=15],['Frota','Ter 5 máquinas',E=>E.maq.length>=5],['Amigo do Curupira','Reflorestar 40 quadrados',E=>E.tot.reflo>=40],['Selo na caixa','Ganhar o selo orgânico',E=>organico(E)],['Sobrevivi à geada','Passar por 5 geadas',E=>E.ev.geadas>=5],['Peguei o Saci','Prender o Saci na peneira',E=>E.ev.saci],['Cinco invernos','Jogar 5 anos',E=>E.dia>=240+1800],['Mestre da Mantiqueira','Chegar ao nível 10',E=>E.nivel>=10],['Pomar da infância','Colher pitanga, uvaia e jabuticaba',E=>['pitanga','uvaia','jabuticaba'].every(k=>E.tot.colh[k])],['Olho clínico','Acertar 5 tratamentos sem chamar a veterinária',E=>E.tot.acerto>=5],['Cheirinho de forno','Fazer 60 pães de queijo',E=>E.tot.colh.paoq>=60],['Cura da serra','Fazer 50 queijos',E=>E.tot.colh.queijo>=50],['Doçura','Colher 30 de mel',E=>E.tot.colh.mel>=30],['História de pescador','Pescar no viveiro',E=>E.tot.colh.tilapia>0||E.tot.colh.truta>0],['Berçário','Ver 30 filhotes nascerem',E=>E.tot.nasc>=30],['Rainha da chita','Entregar a encomenda da Maricota',E=>E.ev.chita,'paraitinga'],['Panela de afogado','Doar para a Festa do Divino',E=>E.ev.afogado,'paraitinga'],['Nem os micróbios quiseram','Ver o corpo-seco com os próprios olhos',E=>E.ev.viuSeco,'paraitinga'],['Linguiça da casa','Fazer 200 linguiças',E=>E.tot.colh.linguica>=200],['Fio de ouro','Fazer 50 azeites',E=>E.tot.colh.azeite>=50],['Safra engarrafada','Fazer 100 vinhos',E=>E.tot.colh.vinho>=100],['Mesa de laticínios','Fazer queijo, manteiga, iogurte e requeijão de corte',E=>['manteiga','queijo','iogurte','requeijao'].every(k=>E.tot.colh[k]>=10)],['Café com tatu','Servir café ao fugitivo de Tremembé',E=>E.ev.cafe,'vale'],['Ninguém fica na serra','Salvar o grupo perdido no Pico dos Marins',E=>E.ev.salvou,'vale'],['Pôr do sol lilás','Receber turistas na lavanda',E=>E.ev.tur,'vale'],['Bonecão de roupa nova','Dar pano à família Zé Pereira',E=>E.ev.roupa,'serra'],['Serra que chora','Ter uma nascente no sítio',E=>E.mapa.t.some((t,i)=>t===T.NASC&&E.mapa.dono[i]===1),'serra'],['Truta na chapa','Pescar 100 trutas',E=>E.tot.colh.truta>=100,'serra'],
 ['Cinco estrelas na roça','Chegar a 5 estrelas no hotel fazenda',E=>oHotel(E)?.e>=5],['Não há vagas','Lotar todos os quartos do hotel fazenda',E=>{const o=oHotel(E);return!!o&&o.h>=ESTRELA[o.e||1].q}]];
const conqDe=E=>CONQ.map((c,i)=>[c,i]).filter(([c])=>!c[3]||c[3]===E.reg);
function progresso(E){const t=TUT[E.tut];if(t&&t.f(E)){lanca(E,'Prêmios',t.p);E.tut++;avisa('Tarefa cumprida: '+t.t+'. +'+R$(t.p));const n=TUT[E.tut];if(n)dial(E,'dito',n.t+'. '+n.d);else dial(E,'dito','Pronto, já virou gente da roça. Agora veja Metas e escolha seu rumo.')}
 METAS.forEach((g,i)=>{if(!E.met[i]&&(!g.se||g.se(E))&&g.f(E)>=1){E.met[i]=E.dia;if(g.p)lanca(E,'Prêmios',g.p);avisa('Meta cumprida: '+g.t+(g.p?'. +'+R$(g.p):''))}});
 CONQ.forEach((g,i)=>{if(!E.conq[i]&&g[2](E)){E.conq[i]=E.dia;avisa('Conquista: '+g[0])}})}

/* ---------- acontecimentos ---------- */
/* notícia já conhecida, sem escolha, vira aviso curto se houve outra conversa nos últimos 25 dias */
const resumo=t=>{let r='';for(const f of t.match(/[^.!?]+[.!?]+/g)||[t]){r+=f;if(r.length>24)break}return r.trim()};
function dial(E,q,t,op){if(!op&&(q==='dito'||q==='lobo')){const v=E.ev.lido=E.ev.lido||{},k=q+t.slice(0,40);if(v[k]&&E.dia-(E.ev.falou||-99)<25)return avisa(resumo(t));v[k]=1}E.ev.falou=E.dia;E.dial.push({q,t,op})}
const FOFOCA=['Dizem que o prefeito plantou grama sintética e está esperando nascer.','O padre benzeu o trator do Zé. Agora ele só pega no domingo.','Vi o gerente do banco sorrindo ontem. Deve ter leilão.','Feijão depois de milho, sempre. Minha avó dizia e a terra confirma.','Se a formiga sobe o barranco, é chuva. Se eu subo, é fiado.','Esfriou lá para os lados de Campos. Cobre a horta e a careca.','Estão falando que vão asfaltar a estrada. Falam desde 1974.','Folha amarela de baixo para cima é falta de nitrogênio. Marido amarelo é outra coisa.','Terra ácida trava o adubo. Primeiro calcário, depois NPK.','O Tonho pescou um lambari deste tamanho. Amanhã ele já é um dourado.'];
function eventos(E){const m=E.mapa,h=E.hoje,me=mesDe(E.dia),dd=DIF[E.dif].desastre,R=REG[E.reg];E._dano=E._dano||0;
 if(E.seca>0){E.seca--;if(!E.seca)avisa('A seca acabou.')}else if(me>=3&&me<=8&&rz()<.0022*dd){E.seca=45+rz()*35|0;dial(E,'dito','O rádio falou em seca comprida. Quem tem poço e canal dorme melhor.')}
 E.chuva3.push(h.mm);E.chuva3.shift();E.semChuva=h.mm>4?0:E.semChuva+1;
 if(E.cheia>0){E.cheia--;if(!E.cheia)tudoSujo=true}
 if(E.reg==='paraitinga'?E.ev.cobra&&E.dia>=E.ev.cobra:!semRio(E)&&soma(E.chuva3)>95&&!E.cheia&&E.dia-(E.ev.cheiaD||-99)>150&&rz()<.55*dd){E.ev.cobra=0;E.cheia=4;E.ev.cheiaD=E.dia;let n=0;for(let i=0;i<NT;i++)if(alaga(E,i)){m.um[i]=100;if(m.cult[i]&&m.dono[i]===1){n++;if(C[m.cult[i]-1].k!=='arroz')perde(E,i,35+rz()*35)}else m.mo[i]=Math.min(100,m.mo[i]+8)}tudoSujo=true;avisa('Enchente! O rio subiu na várzea'+(n?' e pegou '+n+' quadrados.':'.'),1)}
 if(h.ev==='geada'){E.ev.geadas=(E.ev.geadas||0)+1;avisa('Geada na madrugada.',1)}if(h.ev==='granizo')avisa('Granizo na lavoura.',1);
 if(E.fogo.length){const n=[];for(const i of E.fogo){if(m.dono[i]===1&&m.cult[i])perde(E,i,100);if(m.t[i]===T.MATA)m.t[i]=T.PASTO;for(const j of viz4(i))if(!E.fogo.includes(j)&&!n.includes(j)&&(m.t[j]===T.MATA||m.cult[j]&&m.um[j]<34)&&rz()<.3)n.push(j);sujo(i)}E.fogo=h.mm>3||E.ev.queima>7?[]:n;E.ev.queima=(E.ev.queima||0)+1;if(!E.fogo.length)avisa('O fogo apagou.')}
 else if(E.semChuva>24&&rz()<.007*dd){const l=[];for(const a of lotesMeus(E))for(const i of tilesLote(a))if(m.t[i]===T.MATA)l.push(i);if(l.length){E.fogo=[l[rz()*l.length|0]];E.ev.queima=0;avisa('Fogo na mata! Canal, estrada e terra molhada seguram.',1)}}
 if(E._dano>60){if(E.seg){const v=E._dano*.6;lanca(E,'Indenização do seguro',v);avisa('Seguro pagou '+R$(v)+' pelos estragos.')}}E._dano=0;
 if(E.festa&&E.dia>E.festa.ate)E.festa=null;const f=FESTAS.find(f=>f.m===me&&f.d===diaDe(E.dia)&&(!f.r||f.r.includes(E.reg)));if(f){const fk=f.k.filter(k=>daqui(E,ITEM[k]));E.festa={n:f.n,k:fk,f:f.f,ate:E.dia+(f.dur||12)};dial(E,'dito',f.n+'! '+f.t+' Sobe o preço de '+fk.map(k=>ITEM[k].n.toLowerCase()).join(', ')+'.')}
 if(E.dia%47===13&&!E.dial.length&&E.tut>2)dial(E,'dito',FOFOCA[rz()*FOFOCA.length|0]);
 if(E.dia>330&&me===9&&diaDe(E.dia)===30)dial(E,'saci','Um redemoinho entrou no galpão e deu nó em tudo que é mangueira. Só pode ser o Saci!',[['Jogar a peneira','saci1'],['Deixar cachimbo e fumo','saci2']]);
 if((E.ev.corte||0)>=45){E.ev.corte=0;dial(E,'curupira','Você cortou mata demais. Vou virar a trilha do seu trator do avesso.',[['Prometer replantar 15 árvores','cur1'],['Fazer pouco caso','cur2']])}
 if(E.ev.promessa&&E.dia>E.ev.promessa.ate){if((E.tot.reflo||0)>=E.ev.promessa.q)dial(E,'curupira','Promessa cumprida. Deixei a terra mais gorda para você.',[['Agradecer','cur3']]);else{E.preso=E.dia+4;dial(E,'curupira','Promessa é dívida, e eu cobro melhor que banco. Seu trator vai dar voltas por 4 dias.')}E.ev.promessa=null}
 if(E.dia%29===0&&E.dia%7===5&&E.dia>400){const l=[];for(let i=0;i<NT;i++)if(m.cult[i]&&m.dono[i]===1&&!C[m.cult[i]-1].cic)l.push(i);for(let a=0;a<4&&l.length;a++){const i=l[rz()*l.length|0];if(m.cult[i])perde(E,i,40)}const ga=E.bic.filter(b=>b.e==='galinha');if(ga.length>4){const b=ga[0];E.bic=E.bic.filter(a=>a!==b);avisa(b.no+' sumiu do galinheiro. Ficou uma pegada enorme.',1)}dial(E,'lobo','Lua cheia de sexta. Alguma coisa peluda atravessou a roça, e a Paçoca passou a noite embaixo da cama.')}
 E.contr=E.contr.filter(c=>{if(E.dia<=c.ate)return true;const v=c.q*c.pr*.2;lanca(E,'Multas',-v);avisa('Contrato de '+ITEM[c.k].n.toLowerCase()+' venceu. Multa de '+R$(v)+'.',1);return false});historias(E)}
const alaga=(E,i)=>E.mapa.solo[i]===3&&E.mapa.t[i]!==T.AGUA&&yd(i)>=34&&hash(i,E.sem)<.8;
const EFEITO={saci1:E=>{if(rz()<.6){E.ev.saci=1;lanca(E,'Prêmios',1500);return'Pegou! Em troca da carapuça, ele apontou um pote com R$ 1.500.'}E.preso=E.dia+2;return'Escapou rindo. As máquinas param 2 dias para desfazer os nós.'},saci2:E=>{for(let i=0;i<NT;i++)if(E.mapa.dono[i]===1&&E.mapa.pra[i]===3){E.mapa.pra[i]=0;E.mapa.pri[i]=0;sujo(i)}return'Ele fumou, assobiou e arrancou todo o mato da roça.'},cur1:E=>{E.ev.promessa={q:(E.tot.reflo||0)+15,ate:E.dia+90};return'Você tem 90 dias para replantar 15 (em Obras, Reflorestar ou Ipê).'},cur2:E=>{E.preso=E.dia+5;return'As máquinas andaram em círculos por 5 dias.'},cur3:E=>{for(let i=0;i<NT;i++)if(E.mapa.dono[i]===1){E.mapa.mo[i]=Math.min(100,E.mapa.mo[i]+8);E.mapa.n[i]=Math.min(100,E.mapa.n[i]+8)}return'Matéria orgânica e nitrogênio subiram no sítio inteiro.'}};

/* ---------- relógio ---------- */
function passo(E){passoMaq(E);passoHistoria(E);E.passo++;if(E.passo>=PASSOS){E.passo=0;viraDia(E)}}
function viraDia(E){E.dia++;E.cli.shift();E.cli.push(geraClima(E,E.dia+6));E.hoje=E.cli[0];diaLavoura(E);diaReplanta(E);diaAnimais(E);diaMercado(E);cooperativa(E);diaHotel(E);eventos(E);diaMST(E);diaGenetica(E);diaFungos(E);diaEco(E);if(E.dia%30===0)viraMes(E);progresso(E)}

/* ---------- salvamento ---------- */
const DEC={g:50000,n:600,p:600,k:600,ph:4000,mo:600,um:600,sa:600,pri:600};
const b64=u=>{let s='';for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode.apply(null,u.subarray(i,i+8192));return btoa(s)};
function congela(E){const o={};for(const k in E)if(k!=='mapa'&&k!=='flut'&&k!=='subiu'&&k!=='_pas'&&k!=='_co'&&k!=='_gr')o[k]=E[k];const m={};for(const k in CAMPOS){const a=E.mapa[k];m[k]=b64(DEC[k]?new Uint8Array(Uint16Array.from(a,v=>lim(Math.round(v*DEC[k]),0,65535)).buffer):a)}return JSON.stringify({o,m})}
function descongela(s){const j=JSON.parse(s),E=Object.assign(VAZIO(),j.o);if(E.v!==2)throw 0;E.mapa={};for(const k in CAMPOS){if(j.m[k]==null){E.mapa[k]=new CAMPOS[k](NT);continue}const b=atob(j.m[k]),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);E.mapa[k]=DEC[k]?Float32Array.from(new Uint16Array(u.buffer),v=>v/DEC[k]):u;if(E.mapa[k].length!==NT)throw 0}
 for(const k in ITEM)if(E.pre[k]==null){E.pre[k]=ITEM[k].pr0;E.his[k]=[ITEM[k].pr0,ITEM[k].pr0];E.est[k]=0}preparaCentro(E);semeiaGen(E);for(const q of E.maq){const x=Math.round(q.x),y=Math.round(q.y);if(!passa(E.mapa,ix(x,y))){const v=vagaMaq(E,x,y);q.x=xd(v);q.y=yd(v);if(q.job){E.fila.push(q.job);q.job=null}q.cam=[]}}redeSuja=tudoSujo=true;return E}
