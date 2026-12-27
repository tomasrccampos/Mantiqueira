/* Geração do mapa a partir de uma semente e do cenário */
'use strict';
const ix=(x,y)=>y*LARG+x, xd=i=>i%LARG, yd=i=>(i/LARG)|0, dentro=(x,y)=>x>=0&&y>=0&&x<LARG&&y<ALT;
const lim=(v,a,b)=>v<a?a:v>b?b:v;
const V4=[[1,0],[-1,0],[0,1],[0,-1]];
const viz4=i=>{const x=xd(i),y=yd(i),r=[];for(const[a,b]of V4)if(dentro(x+a,y+b))r.push(ix(x+a,y+b));return r};
const hash=(a,b=0)=>{let h=(a*374761393+b*668265263)|0;h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)/4294967296};
function semente(s){return()=>{s=(s+0x6D2B79F5)|0;let t=Math.imul(s^(s>>>15),1|s);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296}}
function ruido(s,esc){const g=(x,y)=>hash(x*7919+s,y*104729+s*3);return(x,y)=>{x/=esc;y/=esc;const a=Math.floor(x),b=Math.floor(y),u=x-a,v=y-b,f=t=>t*t*(3-2*t);const p=g(a,b)+(g(a+1,b)-g(a,b))*f(u),q=g(a,b+1)+(g(a+1,b+1)-g(a,b+1))*f(u);return p+(q-p)*f(v)}}
const CAMPOS={t:Uint8Array,solo:Uint8Array,dono:Uint8Array,arado:Uint8Array,cult:Uint8Array,g:Float32Array,sa:Float32Array,n:Float32Array,p:Float32Array,k:Float32Array,ph:Float32Array,mo:Float32Array,um:Float32Array,pra:Uint8Array,pri:Float32Array,ult:Uint8Array,rep:Uint8Array,mad:Uint8Array,ob:Uint8Array,morro:Uint8Array,bu:Uint8Array,im:Uint8Array,gen:Uint8Array}; // bu: canal passando por baixo de estrada ou trilho
const ehCanal=(m,i)=>m.t[i]===T.CANAL||m.bu[i]===1;
const ehVia=t=>t===T.ESTRADA||t===T.TRILHO||t===T.TERRA;
const SX=24,SY=16; // canto do sítio inicial (2 lotes de largura)
function quimica(m,i,r){const S=SOLOS[m.solo[i]],v=()=>.8+r()*.4;
  m.n[i]=S.npk[0]*v();m.p[i]=S.npk[1]*v();m.k[i]=S.npk[2]*v();m.mo[i]=S.mo*v();m.ph[i]=S.ph+(r()-.5)*.6;m.um[i]=52;m.sa[i]=100}
function gerarMapa(E){
 const R=REG[E.reg],r=semente(E.sem),m=E.mapa={};for(const k in CAMPOS)m[k]=new CAMPOS[k](NT);
 const rel=ruido(E.sem,9),mat=ruido(E.sem+5,7),sol=ruido(E.sem+9,11),fase=r()*6;
 const rioY=x=>Math.round(38+2.4*Math.sin(x/8+fase)+1.3*Math.sin(x/3.7+fase*2));
 const corX=y=>Math.round(43.5+1.5*Math.sin(y/4+fase));
 if(E.cfgm)relevoPessoal(E,m,r);else for(let y=0;y<ALT;y++)for(let x=0;x<LARG;x++){const i=ix(x,y),ry=rioY(x),dr=y-ry;
  let t=T.PASTO;const alt=(R.serra+3*rel(x,y)*2-y)/5+rel(x+40,y)*.6;
  if(alt>.35){t=mat(x,y)>.42?T.MATA:T.PASTO;m.morro[i]=1;if(rel(x*2,y*2)>.78)t=T.PEDRA}
  else if(mat(x,y)>.66)t=T.MATA;else if(hash(i,E.sem)>.985)t=T.PEDRA;
  let s=sol(x,y)>.62?1:sol(x+30,y+9)>.66?2:0;if(dr>-4*R.varz-1&&dr<5*R.varz+3)s=3;
  if(dr>=0&&dr<3){t=T.AGUA;m.morro[i]=0}
  if(y<ry&&y>2&&x>=Math.min(corX(y),corX(y+1))&&x<=Math.max(corX(y),corX(y+1))){t=T.AGUA;m.morro[i]=0}
  const lx=(x-11)/5,ly=(y-24)/3.2;if(lx*lx+ly*ly<1){t=T.AGUA;m.morro[i]=0}else if(lx*lx+ly*ly<2)s=3;
  if(y===32){t=t===T.AGUA?T.PONTE:T.ESTRADA;m.morro[i]=0}if(y===33){t=T.TRILHO;m.morro[i]=0}
  m.t[i]=t;m.solo[i]=s;quimica(m,i,r)}
 if(E.cfgm)for(let i=0;i<NT;i++)quimica(m,i,r);
 // cidade
 E.cid=[56,30];const[X0,X1,Y0,de]=E.cfgm?[[53,59,28,.6],[52,60,27,.62],[50,62,25,.75]][E.cfgm.cid]:[52,60,27,.62];if(X0>52)for(let x=52;x<60;x++){const i=ix(x,29);m.t[i]=T.ESTRADA;m.dono[i]=2;m.morro[i]=0}
 for(let y=Y0;y<32;y++)for(let x=X0;x<X1;x++){const i=ix(x,y);if(x===55||y===29)m.t[i]=T.ESTRADA;else if(r()<de)m.t[i]=T.CIDADE;else m.t[i]=T.PASTO;m.dono[i]=2;m.morro[i]=0}
 // sítio inicial
 for(let y=SY;y<SY+LOTE;y++)for(let x=SX;x<SX+16;x++){const i=ix(x,y);m.dono[i]=1;m.morro[i]=0;if(m.t[i]===T.PEDRA||m.t[i]===T.AGUA)m.t[i]=T.PASTO;if(m.t[i]===T.MATA&&(y>SY+2||x>SX+4))m.t[i]=T.PASTO;if(MODO[E.modo].pobre){m.n[i]*=.45;m.p[i]*=.5;m.k[i]*=.5;m.ph[i]-=.4;m.mo[i]*=.5}}
 for(let y=SY+LOTE;y<32;y++)m.t[ix(SX+8,y)]=T.ESTRADA;
 E.obras=[];porObra(E,'casa',SX+10,SY+1);porObra(E,'galpao',SX+13,SY+1);
 for(let x=SX+8;x<SX+16;x++)m.t[ix(x,SY+3)]=T.TERRA;for(let y=SY+4;y<SY+LOTE;y++)m.t[ix(SX+8,y)]=T.TERRA;
 m.t[ix(SX+9,SY+2)]=T.FLOR;m.t[ix(SX+9,SY+1)]=T.IPE;
 // roça de milho deixada pelo dono anterior, quase no ponto
 for(let y=SY+4;y<SY+6;y++)for(let x=SX+10;x<SX+15;x++){const i=ix(x,y);m.t[i]=T.PASTO;m.arado[i]=1;m.cult[i]=1;m.g[i]=.94;m.sa[i]=82}
 for(let x=SX+1;x<SX+7;x++)for(let y=SY+4;y<SY+7;y++)m.t[ix(x,y)]=T.PASTO
 if(E.cfgm){mataPessoal(E,m);E.corr=E.corr.filter(i=>m.t[i]===T.AGUA)}}
function porObra(E,k,x,y){let id=1;while(E.obras.some(o=>o.id===id))id++;const o={id,k,x,y};E.obras.push(o);for(let b=0;b<O[k].h;b++)for(let a=0;a<O[k].w;a++){const i=ix(x+a,y+b);E.mapa.t[i]=T.OBRA;E.mapa.ob[i]=id;E.mapa.arado[i]=0}return o}
/* lotes de 8x8 */
const loteDe=i=>((yd(i)/LOTE)|0)*(LARG/LOTE)+((xd(i)/LOTE)|0);
function tilesLote(l){const x0=(l%8)*LOTE,y0=((l/8)|0)*LOTE,r=[];for(let y=y0;y<y0+LOTE;y++)for(let x=x0;x<x0+LOTE;x++)r.push(ix(x,y));return r}
