/* Mapa personalizado: opções de "Nova partida" e gerador que respeita cada escolha. Não usa a tela.
   Cada valor é [guardado, nome]. O que o cenário não deixa mudar aparece com um valor só. */
'use strict';
const NUM=(a,b)=>Array.from({length:b-a+1},(_,i)=>[a+i,a+i?String(a+i):'Nenhum']);
const PCT=l=>l.map(v=>[v,v+'%']);
const NIVEL_MORRO=[[8,'Pouco'],[20,'Médio'],[38,'Muito']],NIVEL_VARZ=[[0,'Nenhuma'],[10,'Pouca'],[20,'Média'],[32,'Muita']];
const OPM=[
 {k:'rio',n:'Rio principal',v:{paraitinga:[[1,'Sempre: Paraitinga']],vale:[[1,'Sempre: Paraíba do Sul']],serra:[[0,'Sem rio'],[1,'Com rio']]},p:{serra:1}},
 {k:'larg',n:'Largura do rio',v:{paraitinga:[[3,'Médio'],[5,'Largo']],vale:[[3,'Médio'],[5,'Largo']],serra:[[2,'Fino'],[3,'Médio']]},p:{serra:3}},
 {k:'corr',n:'Córregos',v:{paraitinga:NUM(0,2),vale:NUM(0,2),serra:NUM(0,3)},p:{paraitinga:1,vale:1,serra:1}},
 {k:'lagos',n:'Lagos',v:NUM(0,3),p:{paraitinga:1,vale:1,serra:1}},
 {k:'mata',n:'Mata nativa',v:{paraitinga:PCT([10,20,30,40,50,60,70]),vale:PCT([5,10,20,30,40,50,60]),serra:PCT([20,30,40,50,60,70,80])},p:{paraitinga:30,vale:30,serra:40}},
 {k:'morro',n:'Morro',v:{paraitinga:NIVEL_MORRO.slice(1),vale:NIVEL_MORRO.slice(0,2),serra:NIVEL_MORRO.slice(2)},p:{paraitinga:20,vale:20}},
 {k:'varz',n:'Várzea',v:{paraitinga:NIVEL_VARZ.slice(1,3),vale:NIVEL_VARZ.slice(2),serra:NIVEL_VARZ.slice(0,2)},p:{paraitinga:20,vale:20,serra:10}},
 {k:'pedra',n:'Pedras',v:[[1,'Poucas'],[3.5,'Algumas'],[8,'Muitas']],p:{paraitinga:3.5,vale:3.5,serra:3.5}},
 {k:'solo',n:'Solo mais comum',v:[['mix','Misturado'],['verm','Vermelho'],['arg','Argiloso'],['are','Arenoso']],p:{}},
 {k:'cid',n:'Cidade',v:[[0,'Pequena'],[1,'Média'],[2,'Grande']],p:{paraitinga:1,vale:1,serra:1}}];
const valsM=(o,reg)=>Array.isArray(o.v)?o.v:o.v[reg];
/* mantém o que o cenário novo aceita e troca o resto pelo valor padrão dele */
function ajustaCfgm(c,reg){const r={};for(const o of OPM){const l=valsM(o,reg),ok=v=>l.some(a=>a[0]===v);r[o.k]=c&&ok(c[o.k])?c[o.k]:ok(o.p[reg])?o.p[reg]:l[0][0]}return r}
const temAguaM=c=>c.rio||c.corr||c.lagos;
const semRio=E=>!!E.cfgm&&!E.cfgm.rio;
function relevoPessoal(E,m,r){const c=E.cfgm,S=E.sem,rel=ruido(S,9),mat=ruido(S+5,7),sol=ruido(S+9,11),fase=r()*6,terra=[];
 const emb=l=>{const a=l.slice();for(let i=a.length-1;i>0;i--){const j=r()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
 const topo=(l,f,n)=>l.map(i=>[f(i),i]).sort((a,b)=>b[0]-a[0]).slice(0,Math.round(n)).map(a=>a[1]);
 const rioY=x=>c.rio?Math.round((c.larg>3?37:38)+2.4*Math.sin(x/8+fase)+1.3*Math.sin(x/3.7+fase*2)):ALT,dist=new Float32Array(NT).fill(99),ag=(i,p)=>{m.t[i]=T.AGUA;dist[i]=p};
 m.t.fill(T.PASTO);
 if(c.rio)for(let x=0;x<LARG;x++)for(let d=0;d<c.larg;d++)if(rioY(x)+d<ALT)ag(ix(x,rioY(x)+d),0);
 E.corr=[];emb([43.5,19.5,4.5]).slice(0,c.corr).forEach((bx,n)=>{const f=fase+n*2,cx=y=>Math.round(bx+1.5*Math.sin(y/4+f));for(let y=3;y<ALT;y++){const a=Math.min(cx(y),cx(y+1)),b=Math.max(cx(y),cx(y+1));for(let x=a;x<=b;x++){if(y>=rioY(x))continue;const i=ix(x,y);if(m.t[i]!==T.AGUA)E.corr.push(i);ag(i,2)}}});
 emb([[11,24],[31,7],[57,13],[11,9]]).slice(0,c.lagos).forEach(([a,b])=>{const X=a+r()*2-1,Y=b+r()*2-1,rx=4+r()*1.3,ry=2.6+r()*.8;for(let y=0;y<31;y++)for(let x=0;x<LARG;x++){const dx=(x-X)/rx,dy=(y-Y)/ry;if(dx*dx+dy*dy<1){const i=ix(x,y);ag(i,2);E.corr=E.corr.filter(j=>j!==i)}}});
 // distância até a água: a várzea acompanha o rio e, menos, córregos e lagos
 for(let v=0;v<2;v++){for(let i=0;i<NT;i++){const x=xd(i),y=yd(i);if(x)dist[i]=Math.min(dist[i],dist[i-1]+1);if(y)dist[i]=Math.min(dist[i],dist[i-LARG]+1)}for(let i=NT-1;i>=0;i--){const x=xd(i),y=yd(i);if(x<LARG-1)dist[i]=Math.min(dist[i],dist[i+1]+1);if(y<ALT-1)dist[i]=Math.min(dist[i],dist[i+LARG]+1)}}
 for(let i=0;i<NT;i++)if(m.t[i]!==T.AGUA)terra.push(i);const N=terra.length/100;
 for(const i of topo(terra,i=>{const x=xd(i),y=yd(i);return(6*rel(x,y)-y)/5+rel(x+40,y)*.6-(dist[i]<2?2:0)},N*c.morro))m.morro[i]=1;
 if(c.varz&&temAguaM(c))for(const i of topo(terra.filter(i=>!m.morro[i]&&dist[i]<14),i=>-dist[i]-hash(i,S+2)*.9,N*c.varz))m.solo[i]=3;
 const[pa,pe]={mix:[20,16],verm:[7,6],arg:[52,8],are:[9,50]}[c.solo],seco=()=>terra.filter(i=>!m.solo[i]);
 for(const i of topo(seco(),i=>sol(xd(i),yd(i)),N*pa))m.solo[i]=1;for(const i of topo(seco(),i=>sol(xd(i)+30,yd(i)+9),N*pe))m.solo[i]=2;
 for(const i of topo(terra,i=>hash(i,S)+(m.morro[i]?.02:0),N*c.pedra))m.t[i]=T.PEDRA;
 for(let x=0;x<LARG;x++){let i=ix(x,32);m.t[i]=m.t[i]===T.AGUA?T.PONTE:T.ESTRADA;m.morro[i]=0;i=ix(x,33);m.t[i]=T.TRILHO;m.morro[i]=0}
 E.corr=E.corr.filter(i=>m.t[i]===T.AGUA)}
/* depois de pôr cidade e sítio: planta a mata até chegar à porcentagem pedida */
function mataPessoal(E,m){const mat=ruido(E.sem+5,7),l=[];let te=0,ja=0;for(let i=0;i<NT;i++){const t=m.t[i];if(m.dono[i]===2||[T.AGUA,T.ESTRADA,T.TRILHO,T.PONTE].includes(t))continue;te++;if(t===T.MATA)ja++;else if(t===T.PASTO&&!m.dono[i])l.push(i)}
 l.map(i=>[mat(xd(i),yd(i))+(m.morro[i]?.14:0)+hash(i,E.sem+4)*.05,i]).sort((a,b)=>b[0]-a[0]).slice(0,Math.max(0,Math.round(te*E.cfgm.mata/100)-ja)).forEach(a=>m.t[a[1]]=T.MATA)}
/* só o mapa, para a prévia */
function previa(c,reg,sem){const P={reg,modo:'livre',sem,cfgm:c,obras:[]};gerarMapa(P);preparaCentro(P);return P.mapa}
