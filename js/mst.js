/* MST: Bento é personagem inventado. Duas ações, nos três cenários:
   1. lote comprado que passa de 6 meses sem produzir recebe aviso e pode ser ocupado; com 1 ano, é ocupado.
   2. com metade das terras da região, ele pede um lote para a reforma agrária. Quem doa aprende manejo e tem 80% menos pragas. */
'use strict';
const OCIO_AV=180,OCIO_MAX=360,MENOS_PRAGA=.2;
const TERRA_FIXA=[T.AGUA,T.ESTRADA,T.TRILHO,T.PONTE,T.CIDADE];
const terraDoLote=(E,l)=>tilesLote(l).filter(i=>E.mapa.dono[i]===1&&!TERRA_FIXA.includes(E.mapa.t[i]));
/* produz: lavoura, ordem de serviço, replantio à espera, construção, pasto de rebanho ou mata preservada em metade do lote */
function loteProduz(E,l){const m=E.mapa,t=terraDoLote(E,l);if(t.length<16)return true;let n=0,mt=0;for(const i of t){if(m.t[i]===T.OBRA)return true;if(m.t[i]===T.MATA||m.t[i]===T.IPE||m.t[i]===T.NASC)mt++;if(m.cult[i]||E.pend[i]||E.rp?.[i]!=null)n++}
 if(n>=4||mt>=t.length/2)return true;
 return E.obras.some(o=>O[o.k].lot&&E.bic.some(b=>b.o===o.id&&ESP[b.e].pas)&&t.filter(i=>m.t[i]===T.PASTO&&xd(i)>=o.x-7&&xd(i)<o.x+10&&yd(i)>=o.y-7&&yd(i)<o.y+9).length>=8)}
/* quanto da terra da região é sua, sem contar água, estrada e cidade */
function parteMinha(E){const m=E.mapa;let a=0,t=0;for(let i=0;i<NT;i++){if(m.dono[i]===2||TERRA_FIXA.includes(m.t[i]))continue;t++;if(m.dono[i]===1)a++}return a/t}
function rumoLote(E,l){const c=E.obras.find(o=>o.k==='casa'),dx=(l%8)*8+4-c.x-1,dy=(l/8|0)*8+4-c.y-1,v=dy<-5?'norte':dy>5?'sul':'',h=dx<-5?'oeste':dx>5?'leste':'';return v||h?'a '+[v,h].filter(Boolean).join(' e ').replace('sul e leste','sudeste').replace('sul e oeste','sudoeste').replace('norte e leste','nordeste').replace('norte e oeste','noroeste')+' da casa':'perto da casa'}
const lotesDoar=E=>[...lotesMeus(E)].filter(l=>loteVendavel(E,l)&&terraDoLote(E,l).length>=16);
function assenta(E,l,doado){const m=E.mapa,ts=tilesLote(l);cancela(E,ts);for(const i of ts){if(m.dono[i]!==1)continue;if(m.t[i]===T.PAVAO)E.ev.pavoes--;m.dono[i]=3;m.cult[i]=0;m.arado[i]=0;m.pra[i]=0;m.g[i]=0;if(![...TERRA_FIXA,T.MATA,T.IPE,T.NASC,T.CANAL].includes(m.t[i]))m.t[i]=T.MST}
 (E.ev.mst=E.ev.mst||[]).push({l,d:E.dia,doado:doado?1:0});if(E.ev.ocio)delete E.ev.ocio[l];redeSuja=tudoSujo=true}
function doaMST(E,l){assenta(E,l,1);E.ev.agro=1;E.ev.mstEspera=0;ganhaXP(E,600);
 return'O lote '+rumoLote(E,l)+' já tem casa, horta e gente trabalhando. Como combinado, ficam com você os cadernos do nosso manejo: planta companheira, cobertura do solo e olho na roça todo dia. Mato, fungo e lagarta vão aparecer 80% menos.'}
function diaMST(E){const ev=E.ev,oc=ev.ocio=ev.ocio||{},meus=lotesMeus(E);
 for(const k in oc)if(!meus.has(+k))delete oc[k];
 for(const l of meus){if(E.lote0.includes(l)){delete oc[l];continue}if(loteProduz(E,l)){delete oc[l];continue}
  const n=oc[l]=(oc[l]||0)+1;
  if(n===OCIO_AV){const t='O lote '+rumoLote(E,l)+' está há 6 meses sem produzir. ';if(!ev.mstAv){ev.mstAv=1;dial(E,'mst','Bom dia, sou o Bento, do MST. '+t+'Tem família acampada na estrada precisando de terra. Se continuar parado, nós vamos ocupar. Plante, ponha rebanho ou construa, e ninguém mexe.')}else avisa(t+'O MST pode ocupar.',1)}
  else if(n>OCIO_AV+30&&E.dia-(ev.mstOc||-999)>90&&(n>=OCIO_MAX||rz()<.006)){ev.mstOc=E.dia;const r=rumoLote(E,l);assenta(E,l,0);dial(E,'mst','Ocupamos o lote '+r+', que passou '+Math.floor(n/30)+' meses sem produzir. Agora ali é um assentamento, com casa, horta e roça.');break}}
 if(ev.mstEspera&&E.dia>ev.mstEspera){ev.mstEspera=0;dial(E,'mst','Os 60 dias passaram e o lote não veio. Vamos seguir para outra região. Fique em paz.')}
 if(!ev.mstPediu&&!E.dial.length&&E.dia%5===0&&parteMinha(E)>=.5&&lotesDoar(E).length){ev.mstPediu=1;dial(E,'mst','Sou o Bento, do MST. Metade das terras da região agora é sua, e tem família aqui sem nenhuma. Peço que doe um lote para a reforma agrária. Em troca, ensinamos o que sabemos de agricultura familiar.',[['Doar o lote mais vazio','mst1'],['Escolher o lote','mst2'],['Não doar','mst3']])}}
Object.assign(EFEITO,{
 mst1:E=>{const m=E.mapa,n=l=>tilesLote(l).filter(i=>m.cult[i]).length,l=lotesDoar(E).sort((a,b)=>n(a)-n(b)||precoLote(E,a)-precoLote(E,b))[0];return l==null?'Não há lote livre para doar agora. Fica para outra vez.':doaMST(E,l)},
 mst2:E=>{E.ev.mstEspera=E.dia+60;return'Combinado. Toque em Lote, depois no lote que quer doar, e em Doar ao MST. Esperamos 60 dias.'},
 mst3:()=>'Entendo. A terra é sua. Vamos seguir para outra região, e o conhecimento vai junto.'});
/* chão do assentamento, um desenho por quadrado do lote: C casa, G e g barracão, b e B bandeira, P poço, V varal, K galinhas,
   F feijão, M mandioca, H horta, A bananeira, T laranjeira, . terreiro */
const PLANTA_MST=['AFFFFMMA','TC.HH.CT','.VHHHMMK','C..b..Gg','.K.B.P..','MM.HHHV.','TC.FF.CT','AFFFFMMA'];
const codMST=(X,Y)=>X<0||Y<0||X>7||Y>7?'A':PLANTA_MST[Y][X];
function desMST(g,x,y,i){const X=xd(i)%8,Y=yd(i)%8,k=codMST(X,Y),q=(c,a,b,w,h)=>px(g,c,x+a,y+b,w,h),viz=[codMST(X-1,Y),codMST(X+1,Y),codMST(X,Y-1),codMST(X,Y+1)];grao(g,x,y,i,GRAMA[0]);
 if('FMH'.includes(k)){const L=viz[0]===k?0:1,R=viz[1]===k?16:15;q('#6c3c1c',L,1,R-L,14);for(let b=0;b<3;b++){q('#a05c34',L,2+b*5,R-L,2);q('#84482a',L,4+b*5,R-L,1)}
  for(let b=0;b<3;b++)for(let a=0;a<(k==='M'?2:4);a++){const Z=k==='M'?1+a*8:1+a*4,W=b*5;
   if(k==='H'){const t=(b+Y)%3;if(t===0){q('#2c7c28',Z,W+1,3,3);q('#78cc48',Z,W+1,3,2);q('#c8f088',Z+1,W+1,1,1)}else if(t===1){q('#5c1c48',Z,W+1,3,3);q('#a83c70',Z,W+1,3,2);q('#e080a8',Z+1,W+1,1,1)}else{q('#3c9830',Z,W,3,2);q('#68c048',Z+1,W,1,1);q('#f08020',Z+1,W+2,1,2)}}
   else if(k==='F'){q('#b89058',Z+1,W,1,4);q('#247024',Z,W+1,3,3);q('#58b038',Z,W+1,2,1);q('#90d858',Z+2,W+2,1,1);if((a+b+i)%4===0)q('#f0f0e0',Z,W+2,1,1)}
   else{q('#7c4c28',Z+2,W+2,1,3);q('#1c6c30',Z,W+1,6,2);q('#48a848',Z+1,W,4,1);q('#48a848',Z,W+1,1,1);q('#80d068',Z+2,W,1,1);q('#1c6c30',Z+1,W+3,1,1);q('#1c6c30',Z+4,W+3,1,1)}}}
 else if(k==='A'){q('#0003',3,14,10,1);q('#6c8c34',7,6,3,9);q('#a0bc58',7,6,1,9);q('#1c6c28',1,4,7,2);q('#1c6c28',8,4,7,2);q('#38a040',2,2,5,2);q('#38a040',9,2,5,2);q('#70cc58',5,0,6,2);q('#1c6c28',0,6,3,3);q('#1c6c28',13,6,3,3);q('#38a040',4,5,3,4);q('#f8d838',10,7,3,3);q('#c89818',10,10,2,1);q('#883060',10,11,2,2)}
 else if(k==='T'){q('#0003',3,14,10,1);q('#6c4420',7,10,2,5);q('#1c5c24',2,2,12,9);q('#1c5c24',4,1,8,11);q('#38883c',3,2,9,6);q('#60b048',4,2,5,3);for(const[a,b]of[[4,6],[8,4],[11,7],[7,9],[12,3]]){q('#f89020',a,b,2,2);q('#ffc868',a,b,1,1)}}
 else{q('#c89860',0,0,16,16);for(let a=0;a<4;a++)q(a&1?'#b88850':'#d8ac74',hash(i,a)*13|0,hash(i,a+9)*15|0,2+(a&1),1);
  // beirada de capim
  viz.forEach((v,n)=>{if(!'ATFMH'.includes(v))return;for(let a=0;a<16;a+=2){const h=1+(hash(i,n*20+a)*3|0),c=a%4?'#68a838':'#58982c';n===0?q(c,0,a,h,2):n===1?q(c,16-h,a,h,2):n===2?q(c,a,0,2,h):q(c,a,16-h,2,h)}});
  if(k==='C'){const n=(X+Y*3)%4,c=['#f0dcb0','#90c8e0','#f8b878','#a8d490'][n],d=['#d0b888','#6ca4c0','#d89458','#84b070'][n];q('#0004',2,15,14,1);q('#686058',11,0,2,4);q(c,2,7,12,8);q(d,12,7,2,8);q(d,2,14,12,1);q('#b84c28',1,3,14,5);q('#d87040',2,2,12,2);q('#8c3418',1,7,14,1);for(let a=2;a<14;a+=3)q('#983c1c',a,4,1,3);q('#4c2c10',6,9,4,6);q('#885028',7,10,2,5);q('#f8d838',8,12,1,1);q('#f8f4e4',2,9,3,3);q('#305888',3,10,2,2);q('#f8f4e4',11,9,3,3);q('#f8e088',11,10,2,2);q('#c83048',2,13,2,1);q('#e8b828',12,13,2,1)}
  else if(k==='G'||k==='g'){const f=k==='G'?0:-16;q('#0004',Math.max(0,1+f),15,16,1);const w=(c,a,b,l,h)=>{const A=Math.max(0,a+f),B=Math.min(16,a+f+l);if(B>A)q(c,A,b,B-A,h)};w('#9c6838',2,6,28,9);for(let a=3;a<30;a+=3)w('#80502a',a,6,1,9);w('#a8b0b0',0,2,32,5);w('#d0d8d8',0,2,32,1);w('#788484',0,6,32,1);for(let a=2;a<32;a+=4)w('#8c9898',a,3,1,3);w('#38200c',5,8,9,7);w('#e8d8a8',6,11,3,4);w('#c0a868',6,14,3,1);w('#e8d8a8',10,12,3,3);w('#f8f4e4',18,8,9,5);w('#c83028',19,9,7,1);w('#2c6c48',19,11,5,1)}
  else if(k==='b'){q('#4c2c10',4,2,2,14);q('#8c5828',4,2,1,14);q('#f8d838',4,1,2,1);q('#c81818',6,2,10,8);q('#e84030',6,2,10,2);q('#981010',9,4,2,6);q('#e84030',11,3,3,6);q('#981010',14,4,2,5);q('#c89860',15,9,1,1)}
  else if(k==='B'){q('#4c2c10',4,0,2,10);q('#8c5828',4,0,1,10);q('#787870',1,10,8,4);q('#b0b0a8',1,10,8,1);q('#585850',1,13,8,1);for(const[a,c]of[[0,'#e83858'],[3,'#f8d838'],[6,'#f8f4e4'],[9,'#e83858']]){q('#2c7828',a,14,2,2);q(c,a,13,2,1)}}
  else if(k==='P'){q('#0004',3,14,11,1);q('#787870',3,8,10,6);q('#b8b8b0',3,8,10,2);q('#585850',5,11,2,1);q('#585850',9,12,2,1);q('#102848',5,9,6,1);q('#583410',3,3,1,6);q('#583410',12,3,1,6);q('#d8d0b0',8,3,1,5);q('#a84828',1,2,14,2);q('#d87040',3,0,10,2)}
  else if(k==='V'){q('#583410',1,3,1,11);q('#583410',14,3,1,11);q('#f0f0e8',2,4,12,1);q('#e84858',3,5,3,5);q('#f8f4e4',7,5,3,4);q('#3878c8',11,5,2,6);q('#a82838',3,9,3,1);q('#0002',2,13,12,1)}
  else if(k==='K'){for(const[a,b,c]of[[2,4,'#f8f4e4'],[9,8,'#c06828'],[4,11,'#f8f4e4']]){q('#0003',a,b+3,5,1);q(c,a,b,4,3);q(c,a+3,b-2,2,3);q('#d02020',a+3,b-3,2,1);q('#f0a020',a+5,b-1,1,1)}for(let a=0;a<6;a++)q('#f0d060',1+(hash(i,a+40)*13|0),2+(hash(i,a+50)*12|0),1,1)}}}
