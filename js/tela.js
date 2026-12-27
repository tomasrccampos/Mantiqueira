/* Câmera, desenho do mapa e toque */
'use strict';
const $=i=>document.getElementById(i),cv=$('cv'),g=cv.getContext('2d'),calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
let E=null,cam={x:0,y:0,z:2},VW=0,VH=0,DPR=1,fer='olhar',opc={plantar:0,adubar:'npk',pulverizar:'inseticida',construir:'poco'},sel=-1,ret=null,fant=null,camada='',flut=[],bichos=[],trem=null,bordas=[];
const ZS=[.75,1,1.5,2,3,4,5];
function mede(){const r=cv.getBoundingClientRect();if(!r.width)return;DPR=Math.min(2,window.devicePixelRatio||1);VW=r.width;VH=r.height;$('mapa').style.setProperty('--mh',Math.round(VH)+'px');cv.width=Math.round(VW*DPR);cv.height=Math.round(VH*DPR);prende()}
const obsTela=new ResizeObserver(mede);obsTela.observe(cv);
function prende(){const w=VW/cam.z/2,h=VH/cam.z/2,W=LARG*Q,H=ALT*Q;cam.x=w*2>=W?W/2:lim(cam.x,w,W-w);cam.y=h*2>=H?H/2:lim(cam.y,h,H-h)}
function zoom(d,cx=VW/2,cy=VH/2){const mx=cam.x+(cx-VW/2)/cam.z,my=cam.y+(cy-VH/2)/cam.z;let k=ZS.findIndex(z=>z>=cam.z-.01);cam.z=ZS[lim(k+d,0,ZS.length-1)];cam.x=mx-(cx-VW/2)/cam.z;cam.y=my-(cy-VH/2)/cam.z;prende()}
const tileEm=(cx,cy)=>{const x=Math.floor((cam.x+(cx-VW/2)/cam.z)/Q),y=Math.floor((cam.y+(cy-VH/2)/cam.z)/Q);return dentro(x,y)?ix(x,y):-1};
function achaBordas(){bordas=[];const d=E.mapa.dono;for(let i=0;i<NT;i++){if(d[i]!==1)continue;const x=xd(i),y=yd(i),f=(a,b)=>!dentro(a,b)||d[ix(a,b)]!==1;if(f(x,y-1))bordas.push([x,y,1,0]);if(f(x,y+1))bordas.push([x,y+1,1,0]);if(f(x-1,y))bordas.push([x,y,0,1]);if(f(x+1,y))bordas.push([x+1,y,0,1])}}
const CAPI=['.mm.....','mmmmmmm.','MmmmmmmM','.mmmmmm.','.M....M.'];const capi=tela(8,5);spr(capi.getContext('2d'),CAPI,0,0);
function soltaBichos(){bichos=[];const m=E.mapa,b=[];for(let i=0;i<NT;i++)if(m.t[i]===T.PASTO&&m.dono[i]!==1&&viz4(i).some(j=>m.t[j]===T.AGUA))b.push(i);for(let a=0;a<6&&b.length;a++){const i=b[Math.random()*b.length|0];bichos.push({s:'capi',x:xd(i)*Q+4,y:yd(i)*Q+8,ox:xd(i)*Q+4,oy:yd(i)*Q+8,t:0,vx:0,vy:0})}sincroniza();const c=E.obras.find(o=>o.k==='casa');bichos.push({s:'cao',x:c.x*Q+20,y:c.y*Q+38,ox:c.x*Q+20,oy:c.y*Q+44,t:0,vx:0,vy:0})}
/* cada animal do rebanho tem seu bonequinho, que passeia perto do abrigo */
function sincroniza(){const v=new Set(E.bic.map(b=>b.n));bichos=bichos.filter(b=>b.s!=='reb'||v.has(b.b.n));const t=new Set(bichos.filter(b=>b.s==='reb').map(b=>b.b.n));for(const b of E.bic)if(!t.has(b.n)){const o=E.obras.find(o=>o.id===b.o);if(!o)continue;const x=(o.x+O[o.k].w/2)*Q-5+(Math.random()-.5)*20,y=(o.y+O[o.k].h)*Q+3+Math.random()*8;bichos.push({s:'reb',b,x,y,ox:x,oy:y+14,t:Math.random()*3,vx:0,vy:0})}}
const podeBicho=(b,i)=>b.s==='reb'?E.mapa.t[i]!==T.AGUA&&E.mapa.t[i]!==T.CIDADE&&E.mapa.t[i]!==T.MATA&&E.mapa.t[i]!==T.CANAL&&(E.mapa.t[i]!==T.CERCA||E.mapa.t[ix(lim(b.x/Q|0,0,LARG-1),lim(b.y/Q|0,0,ALT-1))]===T.CERCA)&&!E.mapa.cult[i]&&(E.mapa.t[i]!==T.OBRA||b.y<b.oy-8):passa(E.mapa,i);
function mexeBichos(dt){sincroniza();for(const b of bichos){b.t-=dt;if(b.t<=0){b.t=1+Math.random()*4;if(Math.random()<.5)b.vx=b.vy=0;else{const ax=b.ox-b.x+(Math.random()-.5)*(b.s==='reb'?84:50),ay=b.oy-b.y+(Math.random()-.5)*(b.s==='reb'?60:40),l=Math.hypot(ax,ay)||1,v=b.s==='cao'?22:b.s==='reb'?(b.b.d?2:b.b.e==='cavalo'?11:6):6;b.vx=ax/l*v;b.vy=ay/l*v}}const nx=b.x+b.vx*dt,ny=b.y+b.vy*dt,i=ix(lim(nx/Q|0,0,LARG-1),lim(ny/Q|0,0,ALT-1));if(podeBicho(b,i)){b.x=nx;b.y=ny}else b.t=0}
 if(trem){trem.x+=dt*70*trem.d;if(trem.x>LARG*Q+260||trem.x<-260)trem=null}else if(Math.random()<dt/45)trem=Math.random()<.5?{x:-20,d:1}:{x:LARG*Q+20,d:-1}}
function desTrem(){const y=33*Q+3;for(let a=0;a<8;a++){const x=Math.round(trem.x-trem.d*a*26);if(a===0){px(g,'#183c80',x-12,y,24,10);px(g,'#f8d838',x-12,y+4,24,2);px(g,'#70c0e8',x+(trem.d>0?6:-9),y+1,3,8)}else{px(g,a%3?'#803820':'#686860',x-11,y,22,10);px(g,a%3?'#a05030':'#888880',x-10,y+1,20,3);px(g,'#181410',x-13,y+4,2,2)}}}
/* mapas temáticos: b = faixas [cor, texto]; f devolve a faixa do quadrado, ou -1; meu = só nas suas terras */
const RUIM='#d02818',MEDIO='#f0b020',BOM='#1098a8',ALTO='#6048c8';
const faixaN=(v,a,b)=>v<a?0:v<b?1:2, NUT=[[RUIM,'Falta'],[MEDIO,'Regular'],[BOM,'Bom']];
const fertil=(m,i)=>{const nu=Math.min(1,Math.min(m.n[i],m.p[i]*1.5,m.k[i])/42),ph=lim(1-Math.max(0,5.6-m.ph[i],m.ph[i]-7)/1.4,0,1),mo=Math.min(1,m.mo[i]/45);return nu*.5+ph*.3+mo*.2};
const CAMS={
 solo:{n:'Tipo de solo',d:'Latossolo, argiloso, arenoso, várzea e morro',b:[['#c83c20','Latossolo'],['#805038','Argiloso'],['#f0c868','Arenoso'],['#4060b0','Várzea'],['#a0a098','Morro']],f:(m,i)=>m.morro[i]?4:m.solo[i]},
 fert:{n:'Fertilidade',d:'Nota geral: nutrientes, pH e matéria orgânica',b:[[RUIM,'Fraca'],[MEDIO,'Média'],[BOM,'Boa']],f:(m,i)=>faixaN(fertil(m,i),.6,.8)},
 umidade:{n:'Umidade',d:'Onde está seco ou encharcado agora',meu:1,b:[[RUIM,'Seco'],[MEDIO,'Pouca água'],['#60c0f0','Boa'],['#1830a0','Encharcado']],f:(m,i)=>m.um[i]<25?0:m.um[i]<42?1:m.um[i]<78?2:3},
 ph:{n:'Acidez (pH)',d:'Vermelho pede calcário',b:[[RUIM,'Ácido, até 5'],[MEDIO,'5 a 5,5'],[BOM,'Bom, 5,5 a 7'],[ALTO,'Alcalino']],f:(m,i)=>m.ph[i]<5?0:m.ph[i]<5.5?1:m.ph[i]<=7?2:3},
 n:{n:'Nitrogênio (N)',d:'Crescimento das folhas',b:NUT,f:(m,i)=>faixaN(m.n[i],22,42)},
 p:{n:'Fósforo (P)',d:'Raiz e flor',b:NUT,f:(m,i)=>faixaN(m.p[i],15,28)},
 k:{n:'Potássio (K)',d:'Fruto e resistência',b:NUT,f:(m,i)=>faixaN(m.k[i],22,42)},
 saude:{n:'Saúde da lavoura',d:'Quanto cada planta vai render',meu:1,b:[[RUIM,'Ruim'],[MEDIO,'Regular'],[BOM,'Boa']],f:(m,i)=>m.cult[i]?faixaN(m.sa[i],45,72):-1},
 im:{n:'Caminho do corpo-seco',d:'Onde nunca mais nasce fungo',meu:1,se:E=>E.mapa.im.some(Boolean),b:[['#b8a8d8','Sem fungo'],['#a0a098','Comum']],f:(m,i)=>m.im[i]?0:1},
 agua:{n:'Alcance da irrigação',d:'Onde os canais ligados à água molham',meu:1,b:[['#2868d0','Irrigado'],['#a0a098','Sem irrigação']],f:(m,i)=>irriga(E)[i]&1?0:1}};
function desCamada(x0,y0,x1,y1){const m=E.mapa,c=CAMS[camada];g.globalAlpha=.8;for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const i=ix(x,y),t=m.t[i];if(c.meu&&m.dono[i]!==1||m.dono[i]===2||[T.AGUA,T.OBRA,T.ESTRADA,T.TRILHO,T.PONTE,T.CIDADE,T.CANAL].includes(t))continue;const k=c.f(m,i);if(k>=0){g.fillStyle=c.b[k][0];g.fillRect(x*Q,y*Q,Q-1,Q-1)}}g.globalAlpha=1}
const COROP={arar:'#f8a058',plantar:'#80f060',adubar:'#f8f0a0',pulverizar:'#70d8f8',colher:'#f8d838',limpar:'#f8f8f8',canal:'#4890f0'};
/* talhões prontos: quadrados no ponto que se encostam formam um grupo, com uma cestinha no meio */
let prontos=[],prontoN=0,prontoK='';
const limiteMad=c=>c.per>.02?18:35;
function achaProntos(){const m=E.mapa;let n=0,h=0;for(let i=0;i<NT;i++)if(m.cult[i]&&m.g[i]>=1&&m.dono[i]===1){n++;h=(h*31+i)|0}const k=n+','+h+','+E.dia+','+E.fila.length;if(k===prontoK)return;prontoK=k;prontoN=n;prontos=[];if(n){const v=new Set();for(let i=0;i<NT;i++){if(v.has(i)||!m.cult[i]||m.g[i]<1||m.dono[i]!==1)continue;const c=m.cult[i],q=[i],l=[];v.add(i);while(q.length){const a=q.pop();l.push(a);for(const j of viz4(a))if(!v.has(j)&&m.cult[j]===c&&m.g[j]>=1&&m.dono[j]===1){v.add(j);q.push(j)}}
   const X=l.reduce((a,j)=>a+xd(j),0)/l.length,Y=l.reduce((a,j)=>a+yd(j),0)/l.length,ce=l.reduce((a,j)=>Math.hypot(xd(j)-X,yd(j)-Y)<Math.hypot(xd(a)-X,yd(a)-Y)?j:a,l[0]);
   prontos.push({l,ce,n:l.length,set:new Set(l),mal:Math.max(...l.map(j=>m.mad[j]))>limiteMad(C[c-1])*.65,ord:l.every(j=>(E.pend[j]||[]).includes('colher'))})}}
 const b=document.querySelector('[data-f=colher]');let s=b.querySelector('.cont');if(!s){s=document.createElement('span');s.className='cont';b.append(s)}s.hidden=!n;s.textContent=n}
function desProntos(x0,y0,x1,y1){const f=calmo?.5:.5+.5*Math.sin(relogio*4),lw=Math.max(1,2/cam.z);
 for(const p of prontos){const cor=p.mal?'#ff4020':'#ffe020';
  for(const i of p.l){const x=xd(i),y=yd(i);if(x<x0||x>x1||y<y0||y>y1)continue;const X=x*Q,Y=y*Q;if(!camada&&!p.ord){g.globalAlpha=.1+.22*f;g.fillStyle=p.mal?'#ff8040':'#fff080';g.fillRect(X,Y,Q,Q);g.globalAlpha=1}
   const L=[[i-LARG,y>0,X,Y,Q,lw,0,-1],[i+LARG,y<ALT-1,X,Y+Q-lw,Q,lw,0,1],[i-1,x>0,X,Y,lw,Q,-1,0],[i+1,x<LARG-1,X+Q-lw,Y,lw,Q,1,0]];for(const[j,ok,a,b,w,h,dx,dy]of L)if(!ok||!p.set.has(j)){px(g,'#302000',a+dx*lw,b+dy*lw,w,h);px(g,cor,a,b,w,h)}}}
 // a cestinha tem tamanho mínimo na tela, para aparecer mesmo com o mapa afastado
 for(const p of prontos){if(p.ord)continue;const e=Math.max(.7,1.6/cam.z),X=xd(p.ce)*Q+8,Y=yd(p.ce)*Q+2-(calmo?0:Math.abs(Math.sin(relogio*3.2))*4*e);g.save();g.translate(X,Y);g.scale(e,e);px(g,'#302000',-10,-19,20,19);px(g,p.mal?'#ff4020':'#ffe020',-9,-18,18,17);px(g,'#fffbe0',-8,-17,16,15);px(g,'#302000',-3,0,6,1);px(g,p.mal?'#ff4020':'#ffe020',-2,-1,4,2);px(g,'#302000',-1,1,2,2);g.drawImage(cestinha,-8,-17);g.restore()}}
const cestinha=icone('colher');
let relogio=0;
/* personagens e enfeites das histórias, por cima do mapa */
const porCaminho=(pts,t)=>{let L=0;const s=pts.slice(1).map((p,i)=>{const d=Math.hypot(p[0]-pts[i][0],p[1]-pts[i][1]);L+=d;return d});t=((t%(2*L))+2*L)%(2*L);if(t>L)t=2*L-t;for(let i=0;i<s.length;i++){if(t<=s[i])return[pts[i][0]+(pts[i+1][0]-pts[i][0])*t/s[i],pts[i][1]+(pts[i+1][1]-pts[i][1])*t/s[i]];t-=s[i]}return pts.at(-1)};
const boneco=(k,x,y)=>{const im=bonSpr[k],b=calmo?0:Math.round(Math.sin(relogio*6+x)*1);g.fillStyle='#0004';g.fillRect(x-4,y-1,9,2);g.drawImage(im,Math.round(x-im.width/2),Math.round(y-im.height+b))};
const RUA=[[52*Q,29*Q+13],[60*Q,29*Q+13]],ESTR=[[54*Q,32*Q+13],[(SX+8)*Q+8,32*Q+13],[(SX+8)*Q+8,(SY+4)*Q+13]];
function varal(x0,y0,x1,y1,cs){const n=Math.hypot(x1-x0,y1-y0)/5|0;for(let a=0;a<=n;a++){const f=a/n,X=x0+(x1-x0)*f,Y=y0+(y1-y0)*f+Math.sin(f*Math.PI)*3+(calmo?0:Math.sin(relogio*3+a)*.4);px(g,cs[a%cs.length],X,Y,3,3);px(g,'#604020',X,Y-.5,5,.6)}}
/* chi: sobe assobiando; pul, pul: dois estouros */
function fogos(){for(let a=0;a<3;a++){const per=4.2,w=(calmo?a*1.3+1.9:relogio+a*1.4),n=Math.floor(w/per),u=w-n*per,x=(52.5+hash(n*7+a,5)*7)*Q,y1=(23.6+hash(n*5+a,8)*2)*Q,y0=30*Q,c=['#f8d838','#ff5070','#58b8f8','#60d878','#f8f4e4','#f088d0'][(hash(n+a*9,2)*6)|0];
 if(u<1){const y=y0+(y1-y0)*(1-(1-u)*(1-u));for(let b=0;b<5;b++)px(g,b?'#f8c070':'#fff',x+(b&1),y+b*2.5,1.4,2)}
 else for(const[t0,dx,dy,R]of[[1,0,0,17],[1.45,11,7,12]]){const v=u-t0;if(v<0||v>1.5)continue;const r=R*(1-Math.pow(1-v/1.5,3));g.globalAlpha=Math.min(1,(1.5-v)*1.6);if(v<.12)px(g,'#fff',x+dx-3,y1+dy-3,6,6);for(let b=0;b<14;b++){const an=b*Math.PI/7;for(const k of[1,.6]){const X=x+dx+Math.cos(an)*r*k,Y=y1+dy+Math.sin(an)*r*k+v*v*4;px(g,'#3028488c',X-.5,Y-.5,3,3);px(g,k===1?c:'#fff8d0',X,Y,2,2)}}g.globalAlpha=1}}}
/* festas, cortejos e assombrações do Vale */
const LADO=(k,x,y,esq)=>{const im=bonSpr[k],b=calmo?0:Math.round(Math.sin(relogio*6+x));g.fillStyle='#0004';g.fillRect(x-im.width/2+1,y-1,im.width-2,2);if(esq){g.save();g.translate(Math.round(x+im.width/2),Math.round(y-im.height+b));g.scale(-1,1);g.drawImage(im,0,0);g.restore()}else g.drawImage(im,Math.round(x-im.width/2),Math.round(y-im.height+b))};
const naVista=(x,y)=>{const[X,Y]=paraTela(x/Q,y/Q);return X>0&&Y>0&&X<VW&&Y<VH};
function desVale(pisca){const ev=E.ev,f=E.festa?.n||'',t=calmo?30:relogio*9,W=LARG*Q,fila=(l,v,d,y)=>l.forEach((k,a)=>LADO(k,(((t*v-a*d)%(W+60))+W+60)%(W+60)-30,y));
 if(f){const cs=f.includes('Benedito')?['#f8f4e4','#c02818','#2868c0']:f.includes('Peão')?['#c02818','#f8d838','#2868c0']:f.includes('Galvão')?['#8c5828','#f8f4e4']:f.includes('Senhora')?['#2868c0','#f8d838','#f8f4e4']:['#f8d838','#e83058','#3878d0','#30a058','#f8f4e4'];varal(52*Q,28*Q+15,60*Q,28*Q+15,cs);varal(52*Q,30*Q+1,60*Q,30*Q+1,cs)}
 if(f.includes('Benedito'))fila(['bandeira','caixa','congo','congo','congo','congo','caixa','moca','moca','moca','moca'],1.1,11,32*Q+13);
 if(ev.caval>E.dia)fila(['bandeira','cavalo','cavalo','cavalo','cavalo','cavalo'],1.5,18,32*Q+11);
 if(f.includes('Senhora'))fila(['romeiro','romeiro','romeiro','romeiro','romeiro','romeiro'],1,13,32*Q+13);
 if(f.includes('Peão')){const X=50*Q,Y=30*Q+12;px(g,'#c8a068',X-18,Y-6,38,10);for(let a=0;a<5;a++){px(g,'#8c5828',X-16+a*8,Y-8,2,10);if(a<4){px(g,'#a87840',X-14+a*8,Y-7,6,1);px(g,'#a87840',X-14+a*8,Y-3,6,1)}}const h=calmo?0:Math.abs(Math.sin(relogio*5))*4;LADO('touro',X,Y-1-h,Math.sin(relogio*1.3)>0);LADO('peao',X,Y-6-h*1.6)}
 if(ev.tunel){const X=xd(ev.tunel.i)*Q+8,Y=yd(ev.tunel.i)*Q+13,s=calmo?1:Math.max(0,Math.sin(relogio*1.1));if(ev.tunel.ate-E.dia>17&&s>.05){const im=bonSpr.tatu,h=Math.ceil(im.height*s);g.drawImage(im,0,0,im.width,h,X-2,Y-h,im.width,h)}}
 if(ev.barca){const p=lim((E.dia+E.passo/PASSOS-(ev.barca.ate-6))/6,0,1),x=Math.min(LARG-2,24+p*42),m=E.mapa,rio=c=>{let y=34;while(y<ALT-1&&m.t[ix(c,y)]!==T.AGUA&&m.t[ix(c,y)]!==T.PONTE)y++;return y},c=lim(x|0,0,LARG-2),y=rio(c)+(rio(c+1)-rio(c))*(x-c)+1.7;g.fillStyle='#d8e0e830';g.beginPath();g.arc(x*Q,y*Q-3,13,0,7);g.fill();LADO('barco',x*Q,y*Q)}
 if(ev.tur&&ev.tur.d>=E.dia-1)ev.tur.l.forEach((i,a)=>{const w=(calmo?0:relogio*.5)+a*1.7;LADO(a&1?'turista':'turista2',xd(i)*Q+8+Math.sin(w)*6,yd(i)*Q+13+Math.cos(w*.7)*2,Math.cos(w)<0)});
 if(ev.ica>=E.dia&&!calmo)for(let a=0;a<46;a++){const w=relogio*(1+hash(a,6))+a,x=(SX-2+hash(a,1)*22)*Q+Math.sin(w)*18,y=(SY-1+hash(a,2)*12)*Q+Math.cos(w*1.4)*12;px(g,'#582810',x,y,3,2);px(g,'#f8f4e4',x-2+(a+(relogio*12|0)&1)*2,y-1,3,1)}
 const s=ev.porca;if(s)for(let a=7;a>=0;a--){const q=s.p-(a?a*.62+.9:0);if(q<0)continue;const A=s.cam[Math.min(s.cam.length-1,q|0)],B_=s.cam[Math.min(s.cam.length-1,(q|0)+1)],k=q%1,x=(xd(A)+(xd(B_)-xd(A))*k)*Q+8,y=(yd(A)+(yd(B_)-yd(A))*k)*Q+13;if(!a){g.fillStyle='#ff903030';g.beginPath();g.arc(x,y-5,15,0,7);g.fill()}LADO(a?'leitao':'porca',x,y,xd(B_)<xd(A))}}
/* Serra: bonecões do Zé Pereira, chapa de pinhão e nascente */
function desSerra(pisca){const ev=E.ev,f=E.festa?.n||'',t=calmo?30:relogio*8;
 if(f){const cs=f.startsWith('Carnaval')?['#e83058','#f8d838','#30a058','#3878d0','#e868b8']:f.includes('Pinhão')?['#a85020','#f8f4e4','#88a8b8']:['#f8d838','#e83058','#3878d0','#30a058','#f8f4e4'];varal(52*Q,28*Q+15,60*Q,28*Q+15,cs);varal(52*Q,30*Q+1,60*Q,30*Q+1,cs)}
 const L=['bumbo','zepe','zema','zefi','foliao','foliao2','foliao'];if(f.startsWith('Carnaval'))L.forEach((k,a)=>boneco(k,...porCaminho(RUA,t-a*13+400)));else if(ev.zepe>E.dia)L.slice(0,5).forEach((k,a)=>boneco(k,...porCaminho(ESTR,t*1.3-a*14+900)));
 if(f.includes('Pinhão')){const X=50*Q,Y=30*Q+10;px(g,'#583410',X-12,Y-2,24,3);px(g,'#383838',X-11,Y-5,22,3);for(let a=0;a<5;a++)px(g,a&1?'#c8c8b8':'#a85020',X-9+a*4,Y-6,3,1);px(g,'#e85010',X-8,Y+1-pisca,4,2+pisca);px(g,'#f8d838',X+3,Y+1-pisca,4,2+pisca);if(!calmo)for(let a=0;a<4;a++){const w=(relogio*.4+a/4)%1;g.fillStyle=`rgba(240,240,240,${.55*(1-w)})`;g.fillRect(X-8+a*5+w*4,Y-8-w*14,2+w*4,2+w*4)}['turista','turista2','turista'].forEach((k,a)=>LADO(k,X-17+a*17+Math.sin((calmo?0:relogio)*.6+a)*3,Y+13,a&1))}
 if(!calmo)for(const i of nascentes(E)){const w=(relogio*.8+hash(i))%1;px(g,'#e8f8ff',xd(i)*Q+6+(w*4|0),yd(i)*Q+7+(w*5|0),2,1);px(g,'#a8d8f8',xd(i)*Q+7,yd(i)*Q+12+(w*3|0),1,1)}}
function desHistorias(pisca){const s=E.ev.seco;if(E.reg==='serra')return desSerra(pisca);if(E.reg==='vale')return desVale(pisca);if(E.reg!=='paraitinga')return;
 if(E.ev.cobra){const m=E.mapa,t=calmo?20:relogio*4;for(let a=0;a<16;a++){const x=((t-a*.55)%(LARG+12)+LARG+12)%(LARG+12)-6,c=lim(x|0,0,LARG-1);if(x<0||x>=LARG)continue;const rio=c=>{let y=34;while(y<ALT-1&&m.t[ix(c,y)]!==T.AGUA)y++;return y},y=rio(c)+(rio(Math.min(LARG-1,c+1))-rio(c))*(x-c);const w=a?Math.max(3,9-a*.4):11;px(g,'#102848b0',x*Q-w/2,(y+1.4)*Q+Math.sin(a*.8+relogio*2)*5,w,w*.7)}}
 const f=E.festa?.n||'';if(f){const cs=f[0]==='C'?['#e83058','#f8d838','#30a058','#3878d0','#e868b8']:f.includes('Divino')?['#d02018','#f8f4e4']:f.includes('Saci')?['#d02018','#402818']:['#f8d838','#e83058','#3878d0','#30a058','#f8f4e4'];varal(52*Q,28*Q+15,60*Q,28*Q+15,cs);varal(52*Q,30*Q+1,60*Q,30*Q+1,cs);varal(55*Q,27*Q,55*Q+15,31*Q,cs)}
 const t=calmo?30:relogio*9;
 if(f.startsWith('Carnaval')){['juca','maricota','foliao','foliao2','foliao'].forEach((k,a)=>boneco(k,...porCaminho(RUA,t-a*14+400)));}
 if(f.includes('Divino'))['joao','angu','bandeira'].forEach((k,a)=>boneco(k,...porCaminho(RUA,t-a*16+400)));
 if(f.startsWith('Arraiá')){fogos();const X=57*Q+8,Y=30*Q+10;px(g,'#583410',X-4,Y,9,2);px(g,'#e85010',X-3,Y-6-pisca,7,6+pisca);px(g,'#f8d838',X-1,Y-4-pisca,3,4);const MX=58*Q+8,MY=30*Q+13;px(g,'#c89858',MX,MY-15,1,15);for(let a=0;a<6;a++){const w=(calmo?0:relogio)*1.4+a*Math.PI/3,dx=Math.cos(w)*8,dy=Math.sin(w)*3;g.strokeStyle=['#e83058','#f8d838','#3878d0','#30a058','#e868b8','#f8f4e4'][a];g.lineWidth=.8;g.beginPath();g.moveTo(MX+.5,MY-15);g.lineTo(MX+dx,MY-4+dy);g.stroke();px(g,'#c88858',MX+dx-1,MY-5+dy,2,2);px(g,['#e83058','#3878d0'][a&1],MX+dx-1,MY-3+dy,2,3)}}
 if(f.includes('Aparecida'))['romeiro','romeiro','romeiro','romeiro'].forEach((k,a)=>{const x=((t*1.1-a*13)%(LARG*Q)+LARG*Q)%(LARG*Q);boneco(k,x,32*Q+13)});
 if(f.includes('Saci')||E.dial[0]?.q==='saci'){const p=porCaminho(RUA,t*2.2);for(let a=0;a<5;a++)px(g,'#d8c8a8',p[0]-3-a*.8+Math.sin(relogio*9+a)*2,p[1]-a*2.4,7+a*1.6-2,1);px(g,'#d02018',p[0]-2,p[1]-14,5,3)}
 if(E.ev.cortejo>E.dia&&!f.includes('Divino'))['juca','maricota','foliao','foliao2','foliao','foliao2'].forEach((k,a)=>boneco(k,...porCaminho(ESTR,t*1.6-a*13+900)));
 if(s){const sp=s.p+.45*Math.min(1,acum),a=s.cam[Math.min(s.cam.length-1,sp|0)],b=s.cam[Math.min(s.cam.length-1,(sp|0)+1)],k=sp%1,x=(xd(a)+(xd(b)-xd(a))*k)*Q+8,y=(yd(a)+(yd(b)-yd(a))*k)*Q+14;g.fillStyle='#d8e0a030';g.beginPath();g.arc(x,y-8,15+(calmo?0:Math.sin(relogio*5)*2),0,7);g.fill();boneco('seco',x,y);const[X,Y]=paraTela(x/Q,y/Q);if(X>0&&Y>0&&X<VW&&Y<VH)E.ev.viuSeco=1}}
function desenha(dt,vel){if(!VW||!E)return;relogio+=dt;const ts=tudoSujo;if(atualizaChao(E)&&ts){achaBordas();minimapa()}
 g.setTransform(1,0,0,1,0,0);g.imageSmoothingEnabled=false;g.fillStyle='#183018';g.fillRect(0,0,cv.width,cv.height);
 const z=cam.z*DPR,ox=Math.round(cv.width/2-cam.x*z),oy=Math.round(cv.height/2-cam.y*z);g.setTransform(z,0,0,z,ox,oy);
 const x0=lim(Math.floor(-ox/z/Q),0,LARG-1),y0=lim(Math.floor(-oy/z/Q),0,ALT-1),x1=lim(Math.ceil((cv.width-ox)/z/Q),0,LARG-1),y1=lim(Math.ceil((cv.height-oy)/z/Q),0,ALT-1);
 g.drawImage(chao,x0*Q,y0*Q,(x1-x0+1)*Q,(y1-y0+1)*Q,x0*Q,y0*Q,(x1-x0+1)*Q,(y1-y0+1)*Q);
 const m=E.mapa,pisca=calmo?1:(relogio*2|0)&1;
 for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const i=ix(x,y);
  if(m.t[i]===T.AGUA&&!calmo){const f=(relogio*.6+hash(i))%1;if(hash(i,2)<.35&&f<.5)px(g,'#88b8e8',x*Q+3+(hash(i,3)*8|0)+(f*4|0),y*Q+5+(hash(i,4)*7|0),3,1)}
  if(m.cult[i]&&m.pra[i]&&m.dono[i]===1){const n=1+(m.pri[i]/25|0),k=m.pra[i];for(let a=0;a<n+1;a++){const h=hash(i,a+60),X=x*Q+1+(h*13|0),Y=y*Q+1+(h*977%13|0);if(k===1)px(g,'#d8f840',X+(pisca&a&1),Y,3,1),px(g,'#181410',X+2+(pisca&a&1),Y,1,1);else if(k===2)px(g,'#f07018',X,Y,2,2),px(g,'#802808',X+1,Y+1,1,1);else px(g,'#0c4010',X,Y-1,1,4),px(g,'#0c4010',X+2,Y,1,3),px(g,'#88c828',X+1,Y-2,1,2)}}}
 if(camada)desCamada(x0,y0,x1,y1);
 achaProntos();desProntos(x0,y0,x1,y1);
 if(fer==='canal'&&!camada){const irr=irriga(E);g.fillStyle='#3078d050';for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)if(irr[ix(x,y)]&1)g.fillRect(x*Q,y*Q,Q,Q)}
 for(const i of E.fogo){const X=xd(i)*Q,Y=yd(i)*Q;px(g,'#c02808',X+2,Y+6,12,9);px(g,'#f88010',X+3+pisca,Y+3,8,10);px(g,'#f8e050',X+5+pisca,Y+7,4,6);px(g,'#60606080',X+4,Y-6-pisca*2,8,6)}
 for(const k in E.pend){const i=+k,X=xd(i)*Q,Y=yd(i)*Q;if(xd(i)<x0||xd(i)>x1||yd(i)<y0||yd(i)>y1)continue;E.pend[k].forEach((o,a)=>{px(g,'#181410',X+1+a*5,Y+1,4,4);px(g,COROP[o],X+2+a*5,Y+2,2,2)})}
 const lw=Math.max(1/z,.75/cam.z);g.lineWidth=lw*2;g.strokeStyle='#f8f4e4';g.setLineDash([3,3]);g.beginPath();for(const[x,y,a,b]of bordas){g.moveTo(x*Q,y*Q);g.lineTo((x+a)*Q,(y+b)*Q)}g.stroke();g.setLineDash([]);
 for(const b of bichos){const im=b.s==='reb'?sprBicho(b.b):b.s==='cao'?CAO[(relogio*6|0)&(b.vx||b.vy?1:0)]:capi;const X=Math.round(b.x),Y=Math.round(b.y);if(X/Q<x0-1||X/Q>x1+1||Y/Q<y0-1||Y/Q>y1+1)continue;const es=b.s==='reb'&&!adulto(b.b)&&b.b.e!=='galinha'?.65:1,w=im.width*es,h=im.height*es;g.fillStyle='#0003';g.fillRect(X+1,Y+h-1,w-2,1.5);if(b.vx>0){g.save();g.translate(X+w,Y);g.scale(-1,1);g.drawImage(im,0,0,w,h);g.restore()}else g.drawImage(im,X,Y,w,h);if(b.s==='reb'&&b.b.d){px(g,'#fff',X+2,Y-6,5,5);px(g,'#d01010',X+4,Y-6,1,5);px(g,'#d01010',X+2,Y-4,5,1)}}
 for(const o of E.obras){if(calmo)break;if(o.k==='colmeia'&&!(o.paz>E.dia))for(let a=0;a<5;a++){const f=relogio*(1+a*.23)+a*2;px(g,a&1?'#f8d838':'#181410',o.x*Q+8+Math.cos(f)*(9+a*2),o.y*Q+6+Math.sin(f*1.7)*(6+a),1,1)}if(o.px)for(let a=0;a<4+o.px.d/20;a++){const f=relogio*.35+a*1.9,X=o.x*Q+22+Math.cos(f)*(6+a),Y=o.y*Q+20+Math.sin(f*1.3)*(5+a);px(g,'#b8c8d0',X,Y,o.px.d>90?3:2,1);px(g,'#6888a0',X+(Math.sin(f)>0?-1:3),Y,1,1)}}
 if(trem)desTrem();
 desHistorias(pisca);
 for(const a of E.ev.mst||[])for(let k=0;k<3;k++){const w=(calmo?0:relogio*.3)+k*2.1+a.l,X=((a.l%8)*8+4)*Q+Math.sin(w)*(20+k*12),Y=((a.l/8|0)*8+4+(k-1)*2)*Q+Math.cos(w*.7)*8;if(E.mapa.t[ix(lim(X/Q|0,0,LARG-1),lim(Y/Q|0,0,ALT-1))]!==T.MST)continue;px(g,'#0004',X-3,Y-1,7,2);px(g,['#c84030','#3868a8','#e8e0c8'][k],X-2,Y-7,5,4);px(g,'#383848',X-2,Y-3,5,3);px(g,'#a87040',X-1,Y-10,3,3);px(g,'#e0c080',X-3,Y-11,7,1);px(g,'#e0c080',X-1,Y-13,3,2)}
 desEco();
 const ho=oHotel(E);if(ho&&ho.h)for(let a=0;a<Math.min(7,ho.h);a++){const w=(calmo?0:relogio*.35)+a*2.1;LADO(a&1?'turista':'turista2',ho.x*Q+32+Math.sin(w)*30,(ho.y+3)*Q+3+(a%4)*4+Math.cos(w*.8)*2,Math.cos(w)<0)}
 for(const q of E.maq){/* entre um passo e outro, a máquina desliza: sem isso anda aos trancos no dia de 30 s */const k=q.ax==null?1:Math.min(1,acum),vx=q.ax==null?q.x:q.ax+(q.x-q.ax)*k,vy=q.ay==null?q.y:q.ay+(q.y-q.ay)*k;const tr=q.job&&!q.cam.length&&!calmo?Math.round(Math.sin(relogio*30)*.6):0;const X=vx*Q,Y=vy*Q+tr;g.fillStyle='#0004';g.fillRect(X+2,Y+13,12,3);g.drawImage(maqSpr[q.k][q.d],X,Y);if(E.preso>E.dia&&pisca)px(g,'#f8d838',X+6,Y-5,4,4)}
 for(const o of E.obras)if(['casa','torra','tacho','alambique','padaria'].includes(o.k)&&!calmo&&(o.k!=='casa'||m.t&&E.hoje.t<19)){const X=o.x*Q+(o.k==='casa'?38:23),Y=o.y*Q;for(let a=0;a<3;a++){const f=(relogio*.35+a/3)%1;g.fillStyle=`rgba(232,232,232,${.6*(1-f)})`;g.fillRect(X+f*7,Y-f*14,2+f*4,2+f*4)}}
 if(fer==='lote')desLotes(x0,y0,x1,y1);
 if(ret){const[a,b]=retang();g.fillStyle='#ffffff50';for(const i of a)g.fillRect(xd(i)*Q,yd(i)*Q,Q,Q);g.lineWidth=2*lw;g.strokeStyle='#fff';g.strokeRect(b[0]*Q,b[1]*Q,(b[2]-b[0]+1)*Q,(b[3]-b[1]+1)*Q)}
 if(fant){const o=O[fant.k];g.globalAlpha=.75;g.drawImage(fantSpr(fant.k),fant.x*Q,fant.y*Q);g.globalAlpha=1;g.fillStyle=fant.er?'#f0201060':'#30d03050';g.fillRect(fant.x*Q,fant.y*Q,o.w*Q,o.h*Q)}
 if(sel>=0&&fer==='olhar'){g.strokeStyle=pisca?'#fff':'#000';g.lineWidth=2*lw;g.strokeRect(xd(sel)*Q,yd(sel)*Q,Q,Q)}
 // luz, chuva e seca em espaço de tela
 g.setTransform(DPR,0,0,DPR,0,0);
 if((vel===1||vel===2)&&!calmo){const f=(E.passo+Math.min(1,acum))/PASSOS,n=Math.max(0,1-Math.min(f,1-f)/.16);if(n>0){g.fillStyle=`rgba(${f>.5?'60,24,72':'24,40,96'},${n*.24})`;g.fillRect(0,0,VW,VH)}}
 if(E.ev.nebl>=E.dia){for(let a=0;a<4;a++){g.fillStyle='#e8f0f43c';g.fillRect(0,(a*.27*VH+(calmo?0:Math.sin(relogio*.4+a)*18))-20,VW,VH*.3)}g.fillStyle='#d8e4ea50';g.fillRect(0,0,VW,VH)}
 if(E.ev.tur?.d===E.dia&&E.passo>PASSOS*.6&&(vel===1||vel===2)){g.fillStyle='#ff784022';g.fillRect(0,0,VW,VH)}
 if(E.ev.seco||E.ev.porca){g.fillStyle='#0a0c3066';g.fillRect(0,0,VW,VH)}
 if(E.seca>0){g.fillStyle='#d8903018';g.fillRect(0,0,VW,VH)}
 if(E.hoje.mm>0){const n=Math.min(140,30+E.hoje.mm*3),gr=E.hoje.ev==='granizo';g.fillStyle=gr?'#f0f8ff':'#c8e0f8b0';for(let a=0;a<n;a++){const X=(hash(a,1)*VW-relogio*60)%VW,Y=(hash(a,2)*VH+(calmo?0:relogio*(420+hash(a,3)*160)))%VH;g.fillRect(X<0?X+VW:X,Y,gr?3:2,gr?3:9)}if(E.hoje.ev==='temporal'&&!calmo&&relogio%3<.06){g.fillStyle='#ffffff50';g.fillRect(0,0,VW,VH)}}
 if(E.hoje.ev==='geada'){g.fillStyle='#d8f0ff38';g.fillRect(0,0,VW,VH)}
 if(E.flut?.length){for(const f of E.flut.splice(0))if(flut.length<40)flut.push({i:f[0],s:f[1],t:0})}
 g.font='600 15px "Pixelify Sans",Arial';g.textAlign='center';for(const f of flut){f.t+=dt;const[X,Y]=paraTela(xd(f.i)+.5,yd(f.i));g.fillStyle='#181410';g.fillText(f.s,X+1,Y-f.t*22+1);g.fillStyle='#fff';g.fillText(f.s,X,Y-f.t*22)}flut=flut.filter(f=>f.t<1)}
const paraTela=(x,y)=>[(x*Q-cam.x)*cam.z+VW/2,(y*Q-cam.y)*cam.z+VH/2];
const _fs={};const fantSpr=k=>{if(!_fs[k]){const a=tela(O[k].w*Q,O[k].h*Q);obra(a.getContext('2d'),k,0,0);_fs[k]=a}return _fs[k]};
function desLotes(x0,y0,x1,y1){const meu=lotesMeus(E);g.lineWidth=1.5/cam.z;for(let l=0;l<48;l++){const x=(l%8)*8,y=((l/8)|0)*8;if(x>x1||x+8<x0||y>y1||y+8<y0)continue;const er=meu.has(l)?'':podeLote(E,l);const pode=!meu.has(l)&&(!er||er.startsWith('Falta'));g.strokeStyle='#ffffff90';g.strokeRect(x*Q,y*Q,128,128);if(!meu.has(l)){g.fillStyle=pode?'#30d03028':'#00000050';g.fillRect(x*Q,y*Q,128,128)}const oc=E.ev.ocio?.[l]||0,ms=(E.ev.mst||[]).some(a=>a.l===l);if(pode||meu.has(l)||ms){const s=ms?'MST':meu.has(l)?oc>=60?'Parado: '+Math.floor(oc/30)+' meses':'Seu':R$(precoLote(E,l));g.font=`600 ${15/cam.z}px "Pixelify Sans",Arial`;g.textAlign='center';const w=g.measureText(s).width+8/cam.z;g.fillStyle=oc>=OCIO_AV||ms?'#a00000':meu.has(l)?'#000080':er?'#a00000':'#ffffe1';g.fillRect(x*Q+64-w/2,y*Q+64-12/cam.z,w,20/cam.z);g.fillStyle=meu.has(l)||er?'#fff':'#000';g.fillText(s,x*Q+64,y*Q+64+3/cam.z)}}}
function minimapa(){miniImg=pintaMapa($('mini').getContext('2d'),E.mapa)}
/* rel: na prévia, mostra também morro e várzea e não escurece a terra dos outros */
function pintaMapa(c,m,rel){const im=c.createImageData(LARG,ALT),COR={[T.PASTO]:[96,160,56],[T.MATA]:[28,84,32],[T.PEDRA]:[128,128,120],[T.AGUA]:[48,104,184],[T.ESTRADA]:[120,116,112],[T.TRILHO]:[80,64,48],[T.CIDADE]:[232,224,200],[T.CANAL]:[72,144,224],[T.OBRA]:[192,40,24],[T.PONTE]:[168,120,64],[T.TERRA]:[200,152,96],[T.IPE]:[248,208,32],[T.PAVAO]:[40,120,216],[T.NASC]:[112,192,232],[T.MST]:[216,72,48]};for(let i=0;i<NT;i++){let a=COR[m.t[i]]||[96,160,56];if(m.cult[i])a=[216,184,56];else if(m.arado[i])a=[160,76,40];const k=rel?1:m.dono[i]===1?1.12:m.dono[i]>1?1:.72;if(rel&&(m.t[i]===T.PASTO||m.t[i]===T.MATA)&&!m.cult[i]){const f=m.t[i]===T.MATA?.28:.6;if(m.morro[i])a=a.map((v,j)=>v+([184,128,72][j]-v)*f);else if(m.solo[i]===3)a=a.map((v,j)=>v+([80,200,168][j]-v)*f)}im.data.set([a[0]*k,a[1]*k,a[2]*k,255],i*4)}c.putImageData(im,0,0);return im}
let miniImg=null;function miniQuadro(){if(!miniImg)return;const c=$('mini').getContext('2d');c.putImageData(miniImg,0,0);c.strokeStyle='#fff';c.lineWidth=1;const w=VW/cam.z/Q,h=VH/cam.z/Q;c.strokeRect(Math.round(cam.x/Q-w/2)+.5,Math.round(cam.y/Q-h/2)+.5,Math.round(w)-1,Math.round(h)-1);c.fillStyle='#f02010';for(const q of E.maq)c.fillRect(q.x|0,q.y|0,2,2)}
function retang(){const a=[Math.min(ret.a%LARG,ret.b%LARG),Math.min(yd(ret.a),yd(ret.b)),Math.max(ret.a%LARG,ret.b%LARG),Math.max(yd(ret.a),yd(ret.b))];
 if(fer==='canal'||(fer==='construir'&&['terra','cerca'].includes(opc.construir))){const dx=a[2]-a[0],dy=a[3]-a[1];if(dx>=dy)a[1]=a[3]=yd(ret.a);else a[0]=a[2]=xd(ret.a)}
 const l=[];for(let y=a[1];y<=a[3];y++)for(let x=a[0];x<=a[2];x++)l.push(ix(x,y));return[l,a]}
