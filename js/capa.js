/* Abertura: entardecer no Vale com o Gigante Adormecido (o Pico do Itaguaré é o nariz) no alto da serra.
   A cena é redesenhada no formato da tela para o gigante aparecer inteiro, deitado ou em pé. */
'use strict';
/* contorno do gigante deitado, da cabeça (esquerda) aos pés: [posição, altura], de 0 a 1 */
const GIGANTE=[[0,.05],[.018,.22],[.035,.42],[.06,.58],[.09,.68],[.125,.735],[.16,.75],[.19,.735],[.208,.7],[.22,.675],[.232,.685],[.25,.77],[.27,.88],[.286,.97],[.297,1],[.307,.985],[.314,.93],[.318,.84],[.323,.77],[.334,.755],[.345,.79],[.356,.805],[.365,.78],[.371,.745],[.379,.775],[.39,.775],[.399,.735],[.406,.69],[.418,.71],[.435,.745],[.452,.735],[.464,.68],[.474,.58],[.488,.46],[.505,.385],[.525,.37],[.545,.42],[.57,.52],[.605,.6],[.645,.625],[.685,.6],[.715,.545],[.745,.53],[.78,.555],[.81,.54],[.835,.48],[.855,.47],[.885,.55],[.905,.575],[.925,.53],[.945,.41],[.957,.36],[.966,.4],[.974,.51],[.984,.51],[.991,.4],[1,.06]];
const alturaG=u=>{for(let i=1;i<GIGANTE.length;i++)if(u<=GIGANTE[i][0]){const[a,b]=GIGANTE[i-1],[c,d]=GIGANTE[i];return b+(d-b)*(u-a)/(c-a)}return 0};
let fundoC=null,cenaC=null;
function cena(){const cv_=$('cena'),r=cv_.parentNode.getBoundingClientRect(),vw=Math.max(200,r.width||innerWidth),vh=Math.max(200,r.height||innerHeight),pe=vh>vw,W=pe?170:Math.round(180*Math.min(2.6,vw/vh)),H=pe?Math.round(170*vh/vw):180;
 cv_.width=W;cv_.height=H;fundoC=tela(W,H);const c=fundoC.getContext('2d'),hz=Math.round(pe?H*.45:H*.66);
 // céu
 const ceu=['#141838','#1c2450','#2c3068','#483c7c','#704880','#a05878','#d07068','#f09060','#f8b868','#f8d888'],hf=hz/ceu.length;
 ceu.forEach((a,i)=>{const y=Math.round(i*hf);px(c,a,0,y,W,Math.ceil(hf)+1);if(i)for(let x=0;x<W;x+=2){px(c,a,x+(i&1),y-1,1,1);px(c,a,x*2,y-3,1,1);px(c,ceu[i-1],x+(i&1),y,1,1)}});
 const livre=pe?W:W*(1-Math.min(.46,(Math.min(250,vw*.34)+vw*.05+8)/vw)),gw=Math.round(livre-10),gx=5,am=Math.min(gw*.33,hz*.58),sx=Math.round(pe?W*.72:Math.min(W-26,gx+gw+12));
 // sol se pondo atrás da serra
 for(const[q,co]of[[17,'#f8c878'],[14,'#f8e0a0'],[11,'#fff4c8']])for(let y=-q;y<=q;y++){const w=Math.round(Math.sqrt(q*q-y*y));px(c,co,sx-w,hz-22+y,w*2,1)}
 const serra=(b,h,f,cor,s,luz)=>{for(let x=0;x<W;x++){const y=Math.round(b-h*(.5+.5*Math.sin(x/f+s))-h*.4*Math.sin(x/(f*.4)+s*2)-hash(x>>1,s)*2);px(c,cor,x,y,1,H-y);if(luz)px(c,luz,x,y,1,1)}};
 serra(hz-8,12,30,'#8c6088',1,'#c87c80');
 // o gigante
 const top=[];for(let x=0;x<=gw;x++){const u=x/gw;top.push(Math.round(hz+4-am*alturaG(u)-(u>.5?hash(x>>1,7)*1.5:u<.17?hash(x>>1,7)*1.2:0)))}
 for(let x=0;x<=gw;x++){const y=top[x],X=gx+x;px(c,'#443c74',X,y,1,hz+14-y);px(c,'#383264',X,y+Math.round((hz+8-y)*.45),1,H);const desce=top[Math.min(gw,x+1)]>y;px(c,desce?'#f8b880':'#c07888',X,y,1,1);px(c,desce?'#a86880':'#685088',X,y+1,1,1)}
 // paredões e grotas na pedra
 for(let a=0;a<gw/3;a++){const x=(hash(a,41)*(gw-4)|0)+2,u=x/gw;if(u>.17&&u<.5)continue;const y=top[x]+3+(hash(a,42)*am*.3|0),l=3+hash(a,43)*am*.15|0;px(c,a%3?'#30285a':'#5c4c88',gx+x,y,1,l);if(a%4===0)px(c,'#30285a',gx+x+1,y+l-1,1,3)}
 // rosto: cabelo de mata, olho fechado, narina, boca e orelha
 const X_=u=>gx+Math.round(gw*u),tp=u=>top[Math.round(gw*u)],d=Math.max(1,Math.round(am/34));
 for(let a=0;a<gw*.5;a++){const u=.012+hash(a,51)*.135,x=Math.round(gw*u);px(c,a%3?'#2c3058':'#565090',gx+x,top[x]+1+(hash(a,52)*am*(.5-u*2.2)|0),2,1)}
 const ey=tp(.222)+Math.round(am*.12);for(let k=0;k<=gw*.042;k++){const q=k/(gw*.042);px(c,'#1c1840',X_(.205)+k,ey+Math.round(Math.sin(q*3.14)*am*.035),1,d)}px(c,'#1c1840',X_(.205)+Math.round(gw*.042)+1,ey-1,1,1);
 for(let k=0;k<gw*.03;k++)px(c,'#6c5890',X_(.262)+k,tp(.262)+Math.round(am*.12)-Math.round(k*.55),1,1);
 px(c,'#1c1840',X_(.303),tp(.318)+1,Math.max(2,d+1),d);
 for(let k=0;k<am*.12;k++)px(c,'#1c1840',X_(.371)-Math.round(k*.35),tp(.371)+1+k,1,1);
 const oy=hz-Math.round(am*.3);px(c,'#5c4c88',X_(.17),oy,2,Math.round(am*.12));px(c,'#5c4c88',X_(.17)+2,oy-1,2,1);px(c,'#2c2454',X_(.17)+2,oy,1,Math.round(am*.1));
 // braço dobrado sobre o peito
 for(let k=0;k<gw*.13;k++)px(c,'#5c4c88',X_(.58)+k,tp(.62)+Math.round(am*.17+Math.sin(k/(gw*.13)*3)*-am*.03),1,1);
 const nev=(y,a,co)=>{for(let x=0;x<W;x++){const h=2+Math.sin(x/11+a)*2+hash(x>>3,a)*2;px(c,co,x,Math.round(y-h/2),1,Math.max(1,Math.round(h)))}};nev(hz+2,2,'#b8809080');
 serra(hz+8,9,26,'#2c3c5c',4,'#4c5478');nev(hz+8,6,'#c890a058');serra(hz+16,7,34,'#1f3c48',2,'#38585c');
 // vale: pasto, rio e cidade
 const y0=hz+16;px(c,'#2c5834',0,y0,W,H);for(let a=0;a<W*3;a++)px(c,hash(a,60)<.5?'#386840':'#244c30',hash(a,61)*W|0,y0+(hash(a,62)*(H-y0)|0),3,1);
 for(let x=0;x<W;x++){const y=Math.round(y0+7+Math.sin(x/19)*2.5+Math.sin(x/7)*.8);px(c,'#c87870',x,y,1,3);px(c,'#f8c080',x,y+1,1,1);if(x%5<2)px(c,'#fff0c0',x,y+1,1,1)}
 // cidade ao longe, com a igreja
 const cx=Math.round(pe?W*.16:W*.1);for(let a=0;a<7;a++){px(c,['#e8d0b0','#c8a898','#d8b8a0'][a%3],cx+a*5,y0+2-(a%2),4,3);px(c,'#7c3430',cx+a*5,y0+1-(a%2),4,1);px(c,'#f8e068',cx+a*5+1,y0+3-(a%2),1,1)}px(c,'#f0e0c8',cx+16,y0-5,4,8);px(c,'#7c3430',cx+16,y0-7,4,2);px(c,'#f8e8b0',cx+17,y0-10,1,3);px(c,'#f8e068',cx+17,y0-3,2,2);
 // roça em primeiro plano
 const yr=pe?Math.round(H*.6):y0+22;for(let y=yr;y<H;y++){const t=(y-yr)/Math.max(1,H-yr);px(c,(y-yr)%6<3?'#7c3424':'#94442c',0,y,W,1);if((y-yr)%6===0)for(let x=(y%12)?0:3;x<W;x+=6+(t*3|0)){px(c,'#2c6c2c',x,y-2,3,3);px(c,'#58a030',x+1,y-3,1,3)}}
 px(c,'#3c7038',0,yr-3,W,3);
 // araucárias, ipê e casa
 const arau=(x,y,s)=>{px(c,'#2c1c18',x-1,y-s,2,s);for(let a=0;a<3;a++){const w=Math.round(s*.66-a*s*.14);px(c,'#102c28',x-(w>>1),y-s+a*4,w,2);px(c,'#1c4838',x-(w>>1)+1,y-s+a*4-1,w-2,1);px(c,'#1c4838',x-(w>>1),y-s+a*4-2,2,2);px(c,'#1c4838',x+(w>>1)-2,y-s+a*4-2,2,2)}};
 const k=pe?[[.05,26],[.95,30]]:[[.015,34],[.055,25],[.975,38],[.93,27]];for(const[a,s]of k)arau(Math.round(W*a)+1,yr,s);
 const hx=Math.round(pe?W*.44:W*.47),hy=yr-15;px(c,'#f0dcc0',hx,hy+4,30,12);px(c,'#c8a890',hx+24,hy+4,6,12);px(c,'#a84028',hx-3,hy-4,36,9);for(let a=0;a<36;a+=4)px(c,'#883020',hx-3+a,hy-4,1,9);px(c,'#d06040',hx-3,hy-4,36,1);px(c,'#583028',hx+13,hy+7,5,9);for(const a of[4,21]){px(c,'#583028',hx+a-1,hy+6,6,6);px(c,'#f8e068',hx+a,hy+7,4,4);px(c,'#fff4b0',hx+a,hy+7,2,2)}px(c,'#786058',hx+25,hy-10,4,8);
 const ix_=hx-20;px(c,'#4c2c20',ix_,yr-14,3,14);for(let a=0;a<42;a++){const an=hash(a,81)*6.3,q=Math.sqrt(hash(a,82))*10;px(c,['#c88808','#e8b010','#f8d838'][a%3],Math.round(ix_+1+Math.cos(an)*q*1.1)-1,Math.round(yr-19+Math.sin(an)*q*.75)-1,3,2)}for(let a=0;a<9;a++)px(c,'#e8b010',ix_-8+(hash(a,84)*19|0),yr-1,2,1);
 px(c,'#d8c8a8',hx+34,yr-6,W*.16|0,1);px(c,'#d8c8a8',hx+34,yr-3,W*.16|0,1);for(let a=0;a<W*.16;a+=6)px(c,'#f0e8d0',hx+34+a,yr-8,1,8);const vc=BIC.vaca;spr(c,vc,hx+40,yr-9);
 cenaC={W,H,hz,am,gw,gx,yr,hx,hy,pe};pintaCena()}
/* o que se mexe: estrelas, nuvens, pássaros, fumaça e vaga-lumes */
function pintaCena(){if(!fundoC)return;const{W,hz,yr,hx,hy,H}=cenaC,c=$('cena').getContext('2d'),t=calmo?4:performance.now()/1000;c.drawImage(fundoC,0,0);
 for(let a=0;a<W/7;a++)if(Math.sin(t*(1+hash(a,3))+a*2)>-.5)px(c,a%5?'#a8a8d8':'#fff8e0',hash(a,1)*W|0,hash(a,2)*hz*.36|0,1,1);
 for(let a=0;a<4;a++){const x=((hash(a,11)*W+t*(1+a*.5))%(W+60))-40|0,y=hz*(.3+a*.075)|0,l=18+a*5;px(c,'#e8908070',x,y,l,2);px(c,'#f8b88870',x+4,y-1,l-10,1);px(c,'#c0687880',x+3,y+2,l-4,1)}
 for(let a=0;a<5;a++){const x=((t*5+a*7+(a%2)*3)%(W+80))-30|0,y=hz*.42+Math.abs(a-2)*3+Math.sin(t+a)|0,b=Math.sin(t*7+a)>0;px(c,'#201830',x,y,1,1);px(c,'#201830',x-1,y-(b?1:0),1,1);px(c,'#201830',x+1,y-(b?1:0),1,1)}
 for(let a=0;a<5;a++){const f=(t*.5+a/5)%1;px(c,`rgba(232,216,216,${.55*(1-f)})`,hx+26+Math.sin(f*5+a)*2+f*5|0,hy-11-f*20|0,2+f*3|0,2+f*2|0)}
 for(let a=0;a<14;a++){if(Math.sin(t*2+a*1.7)<.2)continue;px(c,'#f0f880',(hash(a,21)*W+Math.sin(t*.6+a)*7)|0,yr-4+(hash(a,22)*(H-yr)*.8)+Math.cos(t*.8+a)*3|0,1,1)}}
setInterval(()=>{if(capaOn&&!document.hidden&&!calmo&&!aberta)pintaCena()},110);
addEventListener('resize',()=>{if(capaOn)cena()});
