/* Mantiqueira: tabelas do jogo. Para criar cultura, construção ou máquina nova, basta acrescentar uma linha aqui. */
'use strict';
const LARG=64, ALT=48, LOTE=8, NT=LARG*ALT;
const T={PASTO:0,MATA:1,PEDRA:2,AGUA:3,MORRO:4,ESTRADA:5,TRILHO:6,CIDADE:7,CANAL:8,OBRA:9,CERCA:10,FLOR:11,IPE:12,TERRA:13,PONTE:14,PAVAO:15,NASC:16,MST:17};
const MESES=['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];
const MES=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
const estacao=m=>m===11||m<2?'Verão, águas':m<5?'Outono':m<8?'Inverno, seca':'Primavera';
const SOLOS=[
 {n:'Latossolo vermelho',ret:.55,dren:.12,ph:5.4,npk:[45,28,42],mo:45},
 {n:'Argiloso',ret:.75,dren:.07,ph:5.7,npk:[52,38,50],mo:50},
 {n:'Arenoso',ret:.3,dren:.24,ph:5.1,npk:[30,24,28],mo:28},
 {n:'Várzea',ret:.9,dren:.04,ph:5.6,npk:[62,46,54],mo:70}];
/* art: desenho · mes: plantio (0=jan) · ag: umidade ideal · t: temperatura · npk: consumo no ciclo
   pr: chance de [lagarta, fungo, mato] · per: perda por dia no estoque · cic: dias entre safras das perenes */
const C=[
 {k:'milho',n:'Milho',nv:1,art:'alto',cor:'#f8d838',mes:[8,9,10,11,0],dias:90,ag:[40,75],ph:[5.5,7],t:[17,32],npk:[34,14,20],solo:[0,1],pr:[1.4,.6,1],rend:8,sem:18,pr0:16,per:.0005,fam:'gramínea',grao:1,alta:7},
 {k:'feijao',n:'Feijão',nv:1,art:'baixo',cor:'#a84820',mes:[8,9,10,0,1,2],dias:75,ag:[38,68],ph:[5.6,6.8],t:[15,29],npk:[-22,14,14],solo:[0,1],pr:[1,1.2,1.2],rend:5,sem:22,pr0:26,per:.0005,fam:'leguminosa',grao:1,alta:8},
 {k:'mandioca',n:'Mandioca',nv:1,art:'raiz',cor:'#c89058',mes:[7,8,9,10,11],dias:180,ag:[25,70],ph:[4.9,6.8],t:[16,34],npk:[18,10,26],solo:[0,2],pr:[.4,.5,1],rend:14,sem:14,pr0:15,per:.006,fam:'raiz',alta:2},
 {k:'alface',n:'Alface',nv:1,art:'folha',cor:'#80e048',mes:[0,1,2,3,4,5,6,7,8,9,10,11],dias:40,ag:[55,82],ph:[5.8,7],t:[9,25],npk:[16,10,14],solo:[1,3],pr:[1.2,1,.8],rend:10,sem:16,pr0:8,per:.05,fam:'folhosa',alta:0},
 {k:'abobora',n:'Abóbora',nv:2,art:'rasteiro',cor:'#f08020',mes:[8,9,10,11,0,1],dias:90,ag:[42,72],ph:[5.5,6.9],t:[17,32],npk:[20,14,20],solo:[0,1],pr:[.9,1,.5],rend:9,sem:16,pr0:17,per:.003,fam:'cucurbitácea',alta:6},
 {k:'tomate',n:'Tomate',nv:2,art:'baixo',cor:'#e83020',mes:[1,2,3,4,5,6,7,8,9],dias:80,ag:[50,74],ph:[5.6,6.9],t:[13,28],npk:[34,24,36],solo:[0,1],pr:[1.8,2,1],rend:14,sem:42,pr0:15,per:.03,fam:'solanácea',frio:2,alta:0},
 {k:'banana',n:'Banana',nv:2,art:'bananeira',cor:'#f8e040',mes:[8,9,10,11,0,1,2],dias:240,cic:120,ag:[48,82],ph:[5.4,6.9],t:[15,33],npk:[22,8,34],solo:[1,3],pr:[.6,1.3,.5],rend:12,sem:45,pr0:14,per:.03,fam:'fruta',morro:1,frio:1.5,alta:7},
 {k:'arroz',n:'Arroz',nv:3,art:'grama',cor:'#e8d070',mes:[8,9,10,11],dias:120,ag:[70,100],ph:[5,6.8],t:[18,33],npk:[26,12,18],solo:[3],pr:[1,1.2,1.3],rend:12,sem:20,pr0:23,per:.0005,fam:'gramínea',grao:1,alta:9},
 {k:'cenoura',n:'Cenoura',nv:3,art:'raiz',cor:'#f87818',mes:[1,2,3,4,5,6,7],dias:80,ag:[48,72],ph:[5.7,6.9],t:[9,25],npk:[18,16,26],solo:[2,0],pr:[.5,1,1.3],rend:12,sem:22,pr0:14,per:.01,fam:'raiz',alta:0},
 {k:'cafe',n:'Café',nv:3,art:'arbusto',cor:'#d82018',mes:[9,10,11,0,1],dias:280,cic:170,ag:[42,72],ph:[5.2,6.6],t:[13,27],npk:[36,12,34],solo:[0,1],pr:[1.2,1.4,.6],rend:7,sem:85,pr0:56,per:.0003,fam:'café',morro:1,frio:1.8,alta:3},
 {k:'cana',n:'Cana',nv:4,art:'alto',cor:'#b8d058',mes:[8,9,10,0,1,2],dias:260,cic:200,ag:[42,78],ph:[5.3,7],t:[17,35],npk:[30,12,36],solo:[0,1],pr:[1,.6,.8],rend:24,sem:34,pr0:11,per:.02,fam:'gramínea',grao:1,alta:1},
 {k:'batata',n:'Batata',nv:4,art:'raiz',cor:'#d8b060',mes:[1,2,3,6,7,8,10],dias:95,ag:[48,72],ph:[4.9,6.4],t:[9,24],npk:[34,26,42],solo:[0,2],pr:[1.2,2,1],rend:15,sem:45,pr0:15,per:.004,fam:'solanácea',alta:10},
 {k:'laranja',n:'Laranja',nv:4,art:'arvore',cor:'#f88010',mes:[9,10,11,0,1,2],dias:300,cic:150,ag:[38,70],ph:[5.4,6.9],t:[13,32],npk:[28,10,26],solo:[0,2],pr:[1.1,1,.4],rend:15,sem:80,pr0:18,per:.012,fam:'fruta',morro:1,alta:1},
 {k:'algodao',n:'Algodão',nv:5,art:'baixo',cor:'#ffffff',mes:[9,10,11],dias:150,ag:[35,64],ph:[5.7,7],t:[19,33],npk:[34,16,28],solo:[0,1],pr:[2,.8,1],rend:8,sem:38,pr0:48,per:.0002,fam:'algodão',grao:1,alta:10},
 {k:'morango',n:'Morango',nv:5,art:'folha',cor:'#e81838',mes:[2,3,4,5,6],dias:90,ag:[55,76],ph:[5.4,6.6],t:[6,23],npk:[26,20,32],solo:[0,1,2],pr:[1.2,2,1],rend:11,sem:75,pr0:33,per:.09,fam:'fruta',alta:0},
 {k:'cebola',n:'Cebola',nv:5,art:'raiz',cor:'#c04870',mes:[2,3,4,5],dias:115,ag:[42,66],ph:[5.9,7],t:[9,26],npk:[24,18,26],solo:[0,1],pr:[.7,1.4,1.4],rend:14,sem:35,pr0:22,per:.003,fam:'raiz',alta:4},
 {k:'flores',n:'Flores',nv:6,art:'folha',cor:'#e858c8',mes:[0,1,2,3,4,5,6,7,8,9,10,11],dias:65,ag:[48,72],ph:[5.6,6.8],t:[11,26],npk:[24,20,24],solo:[1,0],pr:[1.4,1.4,1],rend:10,sem:62,pr0:24,per:.12,fam:'ornamental',alta:4},
 {k:'goiaba',n:'Goiaba',nv:6,art:'arvore',cor:'#f08090',mes:[9,10,11,0,1],dias:260,cic:130,ag:[38,72],ph:[5.2,6.8],t:[15,33],npk:[26,10,26],solo:[0,2],pr:[1.6,1,.4],rend:13,sem:70,pr0:21,per:.05,fam:'fruta',morro:1,alta:8},
 {k:'uva',n:'Uva',nv:7,art:'parreira',cor:'#7830a0',mes:[6,7,8],dias:290,cic:160,ag:[35,62],ph:[5.6,6.8],t:[10,29],npk:[24,16,32],solo:[0,1,2],pr:[.9,2.2,.5],rend:12,sem:130,pr0:38,per:.03,fam:'fruta',morro:1,alta:6},
 {k:'maracuja',n:'Maracujá',nv:7,art:'parreira',cor:'#f8c820',mes:[8,9,10,11],dias:200,cic:100,ag:[45,72],ph:[5.3,6.6],t:[16,32],npk:[26,12,30],solo:[0,2],pr:[1.3,1.4,.5],rend:10,sem:80,pr0:25,per:.03,fam:'fruta',frio:1.5,alta:8},
 {k:'melancia',n:'Melancia',nv:8,art:'rasteiro',cor:'#287828',mes:[7,8,9,10,11],dias:85,ag:[42,68],ph:[5.4,6.9],t:[19,34],npk:[26,20,30],solo:[2],pr:[1.1,1.5,.8],rend:9,sem:32,pr0:35,per:.015,fam:'cucurbitácea',frio:2,alta:0},
 {k:'jabuticaba',n:'Jabuticaba',nv:4,art:'arvore',cor:'#201030',mes:[9,10,11,0,1],dias:340,cic:165,ag:[48,80],ph:[5.4,6.7],t:[11,30],npk:[22,10,24],solo:[0,1],pr:[.6,.8,.4],rend:11,sem:140,pr0:42,per:.12,fam:'fruta',morro:1,alta:4},
 {k:'cacau',n:'Cacau',nv:9,art:'arvore',cor:'#c87820',mes:[9,10,11,0],dias:350,cic:165,ag:[58,85],ph:[5.4,6.8],t:[19,32],npk:[28,14,32],solo:[1,3],pr:[1,2.2,.5],rend:7,sem:160,pr0:88,per:.0005,fam:'fruta',frio:2.5,alta:2},
 {k:'manga',n:'Manga',nv:9,art:'arvore',cor:'#f8a030',mes:[9,10,11,0],dias:320,cic:165,ag:[28,64],ph:[5.4,7],t:[18,36],npk:[24,10,26],solo:[2,0],pr:[1.3,1.4,.4],rend:14,sem:110,pr0:32,per:.05,fam:'fruta',frio:1.6,alta:6},
 {k:'pinhao',n:'Pinhão',nv:10,art:'araucaria',cor:'#a85020',mes:[4,5,6,7,8],dias:380,cic:230,ag:[42,80],ph:[4.8,6.4],t:[6,25],npk:[16,8,18],solo:[0,1],pr:[.3,.6,.3],rend:10,sem:110,pr0:66,per:.004,fam:'araucária',morro:1,frio:0,alta:10},
 /* culturas novas entram sempre no fim: as partidas salvas guardam a posição na lista */
 {k:'pitanga',n:'Pitanga',nv:3,art:'arvore',cor:'#f03018',mes:[8,9,10,11,0,1],dias:250,cic:130,ag:[38,74],ph:[5,6.8],t:[12,31],npk:[18,8,20],solo:[0,2],pr:[.8,.7,.4],rend:10,sem:62,pr0:24,per:.12,fam:'fruta',morro:1,alta:3},
 {k:'uvaia',n:'Uvaia',nv:5,art:'arvore',cor:'#f8c020',mes:[8,9,10,11,0,1],dias:290,cic:145,ag:[45,78],ph:[4.9,6.6],t:[10,28],npk:[20,9,22],solo:[0,1],pr:[.9,.8,.4],rend:10,sem:95,pr0:37,per:.14,fam:'fruta',morro:1,alta:5},
 {k:'alho',n:'Alho',nv:3,art:'raiz',cor:'#f8f0f0',mes:[2,3,4,5],dias:130,ag:[40,64],ph:[5.9,7],t:[7,23],npk:[26,18,24],solo:[0,1],pr:[.6,1.4,1.4],rend:9,sem:38,pr0:36,per:.001,fam:'raiz',alta:3},
 {k:'azeitona',n:'Azeitona',nv:6,art:'arvore',cor:'#401848',mes:[6,7,8,9,10],dias:360,cic:180,ag:[28,60],ph:[6,7.4],t:[5,24],npk:[20,10,24],solo:[0,2],pr:[.7,1.3,.4],rend:9,sem:145,pr0:50,per:.012,fam:'oliveira',morro:1,frio:0,alta:8},
 /* r: só nesses cenários */
 {k:'lavanda',n:'Lavanda',r:['vale'],nv:4,art:'lavanda',cor:'#9858d8',mes:[2,3,4,5,6,7,8],dias:150,cic:120,ag:[22,54],ph:[5.9,7.5],t:[7,25],npk:[14,10,16],solo:[0,2],pr:[.3,1.1,.9],rend:8,sem:52,pr0:32,per:.004,fam:'aromática',frio:0,alta:4},
 {k:'marmelo',n:'Marmelo',r:['serra'],nv:5,art:'arvore',cor:'#f0d040',mes:[5,6,7,8],dias:290,cic:160,ag:[38,72],ph:[5.4,6.8],t:[5,24],npk:[20,9,22],solo:[0,1],pr:[.8,1,.4],rend:12,sem:88,pr0:31,per:.01,fam:'fruta',morro:1,frio:0,alta:8}];
const daqui=(E,o)=>!o.r||o.r.includes(E.reg);
C.forEach((c,i)=>c.i=i);
const PROD={fuba:{n:'Fubá',pr0:46,per:.0005,alta:5},cachaca:{n:'Cachaça',pr0:46,per:0,alta:5},torrado:{n:'Café torrado',pr0:98,per:.001,alta:5},doce:{n:'Doce de fruta',pr0:46,per:.001,alta:5},azeite:{n:'Azeite',pr0:212,per:0,alta:11},vinho:{n:'Vinho',pr0:134,per:0,alta:6},marmelada:{n:'Marmelada',r:['serra'],pr0:88,per:0,alta:5},oleo:{n:'Óleo de lavanda',r:['vale'],pr0:196,per:0,alta:4},sorvete:{n:'Sorvete de lavanda',r:['vale'],pr0:21,per:.02,alta:0},bolinho:{n:'Bolinho caipira',r:['vale'],pr0:19,per:.05,alta:5},taiada:{n:'Taiada',r:['vale'],pr0:27,per:.001,alta:5}};
const ITEM={};C.forEach(c=>ITEM[c.k]=c);Object.assign(ITEM,PROD);
/* construções: w,h em quadrados · man: manutenção por mês */
const O={
 casa:{n:'Casa',w:3,h:2,fixo:1},
 galpao:{n:'Galpão pequeno',w:3,h:2,nv:1,preco:3800,man:35,cap:300,d:'Guarda mais 300 unidades.'},
 galpaom:{n:'Galpão médio',w:4,h:2,nv:3,preco:8200,man:70,cap:750,d:'Guarda mais 750 unidades.'},
 galpaog:{n:'Galpão grande',w:4,h:3,nv:5,preco:17000,man:130,cap:1800,d:'Guarda mais 1.800 unidades.'},
 poco:{n:'Poço',w:1,h:1,nv:1,preco:900,man:8,d:'Dá água para até 14 canais ligados a ele.'},
 bomba:{n:'Bomba de rio',w:1,h:1,nv:2,preco:1900,man:22,d:'Encostada na água, abastece até 60 canais. Pode ficar fora do sítio.'},
 silop:{n:'Silo pequeno',w:1,h:1,nv:2,preco:3200,man:24,cap:350,d:'Guarda mais 350 unidades e ocupa só um quadrado.'},
 silo:{n:'Silo médio',w:1,h:2,nv:3,preco:6500,man:45,cap:800,d:'Guarda mais 800 unidades.'},
 silog:{n:'Silo grande',w:2,h:2,nv:5,preco:14000,man:90,cap:2000,d:'Guarda mais 2.000 unidades.'},
 moinho:{n:'Moinho',w:2,h:2,nv:3,preco:5200,man:40,de:['milho'],para:'fuba',q:2,taxa:4,d:'Cada 2 milhos viram 1 fubá.'},
 fria:{n:'Câmara fria',w:2,h:2,nv:4,preco:8200,man:110,cap:200,d:'Perecíveis estragam 5 vezes mais devagar.'},
 alambique:{n:'Alambique',w:2,h:2,nv:5,preco:9800,man:70,de:['cana'],para:'cachaca',q:3,taxa:6,d:'Cada 3 canas viram 1 cachaça.'},
 torra:{n:'Torrefação',w:2,h:2,nv:5,preco:11500,man:80,de:['cafe'],para:'torrado',q:1.3,taxa:3,d:'Cada 1,3 café vira 1 café torrado.'},
 tacho:{n:'Tacho de doces',w:2,h:2,nv:6,preco:8800,man:60,de:['goiaba','abobora','banana','laranja','jabuticaba','maracuja','manga','morango','pitanga','uvaia'],para:'doce',q:1.6,taxa:4,d:'Frutas e abóbora viram doce, antes de estragar.',op:{doce:{d:'1,6 fruta ou abóbora vira 1 doce.'},marmelada:{de:['marmelo'],q:2,taxa:4,d:'2 marmelos viram 1 marmelada, que não estraga.'}}},
 lagar:{n:'Lagar de azeite',w:2,h:2,nv:6,preco:13500,man:85,de:['azeitona'],para:'azeite',q:3,taxa:3,d:'Cada 3 azeitonas viram 1 azeite, que não estraga.'},
 vinicola:{n:'Vinícola',w:3,h:2,nv:7,preco:16500,man:110,de:['uva'],para:'vinho',q:2.5,taxa:5,d:'Cada 2,5 uvas viram 1 vinho, que não estraga.'},
 lavandario:{n:'Lavandário',r:['vale'],w:3,h:2,nv:4,preco:9800,man:65,de:['lavanda'],para:'oleo',q:4,taxa:3,d:'Faz óleo ou sorvete. Com 8 pés de lavanda bonitos, turistas pagam para ver o pôr do sol.',op:{oleo:{de:['lavanda'],q:4,taxa:3,d:'4 lavandas viram 1 óleo, que não estraga.'},sorvete:{de:['lavanda'],com:['leite',3],q:.5,taxa:6,rende:2,d:'Meia lavanda e 3 leites viram 2 sorvetes.'}}},
 tecidos:{n:'Fábrica de tecidos',w:3,h:2,nv:5,preco:14500,man:95,de:['la'],para:'rolola',q:3,taxa:4,d:'Faz rolo de lã ou tecido de algodão.',op:{rolola:{de:['la'],q:3,taxa:4,d:'3 lãs viram 1 rolo, que não estraga.'},tecido:{de:['algodao'],q:3,taxa:4,d:'3 algodões viram 1 tecido, que não estraga.'}}},
 hotel:{n:'Hotel fazenda',w:4,h:3,nv:6,preco:55000,unico:1,d:'Só cabe um. Sítio variado traz hóspedes; vazio, dá prejuízo.'},
 oficina:{n:'Oficina',w:3,h:2,nv:3,preco:7000,man:50,d:'Máquinas trabalham 25% mais rápido.'}};
const ENF={ponte:{n:'Ponte',t:T.PONTE,preco:400,d:'Arraste sobre a água, de uma margem à outra. As máquinas atravessam.'},terra:{n:'Estradinha',t:T.TERRA,preco:15,d:'Máquinas andam mais rápido nela.'},cerca:{n:'Cerca',t:T.CERCA,preco:12,d:'Volta fechada separa os animais: cada cercado procria e adoece à parte.'},flor:{n:'Canteiro',t:T.FLOR,preco:20,d:'Só enfeite.'},ipe:{n:'Ipê-amarelo',t:T.IPE,preco:60,d:'Conta como árvore nativa e floresce na seca.'},mata:{n:'Reflorestar',t:T.MATA,preco:35,d:'Volta a ser mata nativa.'}};
const M={
 trator:{n:'Trator',preco:14000,man:60,op:['arar','plantar','adubar','pulverizar','colher','limpar','canal'],vel:1,d:'Faz de tudo, um quadrado por vez.'},
 pulverizador:{n:'Pulverizador',nv:3,preco:12000,man:55,op:['adubar','pulverizar'],vel:3,d:'Aduba e pulveriza 3 vezes mais rápido.'},
 plantadeira:{n:'Plantadeira',nv:4,preco:21000,man:80,op:['arar','plantar'],vel:3,d:'Ara e planta 3 vezes mais rápido.'},
 colheitadeira:{n:'Colheitadeira',nv:4,preco:34000,man:140,op:['colher'],vel:4,grao:1,d:'Colhe grãos, cana e algodão 4 vezes mais rápido.'}};
const DUR={arar:.1,plantar:.09,adubar:.06,pulverizar:.06,colher:.12,limpar:.4,canal:.15};
const ADUBO={npk:{n:'NPK químico',preco:14,d:'+30 de N, P e K. Acidifica um pouco.'},composto:{n:'Composto orgânico',preco:20,d:'+14 de N, P e K e +10 de matéria orgânica.'},calcario:{n:'Calcário',preco:8,d:'Sobe o pH em 0,6.'}};
const PRAGA=[{n:'Lagarta',r:'inseticida'},{n:'Ferrugem (fungo)',r:'fungicida'},{n:'Mato (erva daninha)',r:'herbicida'}];
const VENENO={inseticida:{n:'Inseticida',preco:8,mata:0,d:'Contra lagarta.'},fungicida:{n:'Fungicida',preco:9,mata:1,d:'Contra ferrugem.'},herbicida:{n:'Herbicida',preco:7,mata:2,d:'Contra mato.'},natural:{n:'Manejo natural',preco:15,mata:-1,d:'Age em tudo, pela metade, sem perder o selo orgânico.'}};
/* clima do Vale do Paraíba, mês a mês */
const CLIMA={temp:[24.5,24.8,24,21.8,18.8,17.4,17,18.6,20.5,22,22.9,23.8],chuva:[.56,.54,.46,.28,.2,.13,.1,.12,.25,.37,.45,.55]};
const REG={
 vale:{n:'Vale do Paraíba',cid:'Tremembé',d:'Várzea larga, terra de arroz, clima quente.',dt:0,serra:5,varz:1},
 serra:{n:'Serra da Mantiqueira',cid:'São Bento do Sapucaí',d:'Morro, frio e geada. Bom para café, morango e pinhão.',dt:-4.2,serra:13,varz:.4},
 paraitinga:{n:'Paraitinga',cid:'São Luiz do Paraitinga',d:'Chuva forte, rio que sobe e festa o ano todo.',dt:-1.5,serra:9,varz:.8,cheia:2.2}};
const DIF={facil:{n:'Fácil',din:26000,juro:.07,desastre:.4,preco:1.15},medio:{n:'Médio',din:16000,juro:.13,desastre:1,preco:1},dificil:{n:'Difícil',din:12000,juro:.17,desastre:1.5,preco:.92}};
const MODO={
 livre:{n:'Livre',d:'Sem prazo e sem dívida. Você inventa o objetivo.',div:0},
 campanha:{n:'Campanha',d:'Você largou São Paulo e financiou o sítio. Quite R$ 60 mil com o banco.',div:60000},
 seca:{n:'Desafio: seca braba',d:'A chuva sumiu. Junte R$ 45 mil em caixa em 3 anos.',div:0,anos:3,meta:45000,chuva:.4},
 cheia:{n:'Desafio: depois da enchente',d:'Solo lavado e dívida de R$ 25 mil. Quite em 2 anos.',div:25000,anos:2,pobre:1}};
const XP=[0,0,900,2800,6500,12500,21500,35000,54000,80000,115000];
/* r: cenários em que a festa acontece (sem r, em todos) · dur: dias de preço alto */
const FESTAS=[
 {m:0,d:6,n:'Folia de Reis',t:'A bandeira chegou no terreiro com viola e caixa. Comida na cidade em dobro.',k:['mandioca','feijao','cachaca']},
 {m:1,d:12,r:['paraitinga'],n:'Carnaval de marchinhas',t:'São Luiz vestiu chita da cabeça aos pés, e os bonecões tomaram a rua.',k:['cachaca','laranja','melancia','maracuja','queijo']},
 {m:4,d:19,r:['paraitinga'],n:'Festa do Divino',t:'Congada, cavalhada e afogado para a cidade inteira. O panelão pede mandioca, alho, cebola e batata.',k:['mandioca','alho','cebola','batata','tomate']},
 {m:3,d:14,r:['vale'],f:1.6,n:'Festa de São Benedito',t:'Congadas e moçambiques passam na estrada, a caminho de Aparecida. Doce não para na barraca.',k:['doce','taiada','bolinho','mel']},
 {m:9,d:16,r:['vale'],dur:9,n:'Festa de Frei Galvão',t:'O santo de Guaratinguetá é padroeiro dos construtores: até o dia 25, as obras saem 10% mais baratas.',k:['paoq','bolinho','doce']},
 {m:5,d:20,r:['vale','serra'],n:'Festa junina',t:'Fogueira, quadrilha e pamonha. O milho virou ouro.',k:['bolinho','taiada','milho','fuba','pinhao','doce','abobora','linguica']},
 {m:5,d:10,r:['paraitinga'],dur:30,n:'Arraiá do Chi Pul Pul',t:'Chi... pul, pul! É o som dos fogos no céu. Um mês de fogueira, viola e dança de fita, com final em julho no Mercado.',k:['milho','fuba','pinhao','doce','abobora','paoq','linguica']},
 {m:7,d:15,n:'Quermesse da paróquia',t:'O leiloeiro já vendeu o mesmo frango assado três vezes.',k:['doce','flores','fuba','alface','linguica']},
 {m:6,d:12,r:['vale'],n:'Festa do Peão de Piquete',t:'A cidade encheu de chapéu, e o locutor já está rouco.',k:['bolinho','batata','torrado','cachaca','milho','linguica']},
 {m:9,d:12,r:['vale'],dur:3,f:1.6,n:'Nossa Senhora Aparecida',t:'Dia da Padroeira. Aparecida recebe romeiro do Brasil inteiro, e a comida acaba cedo.',k:['bolinho','taiada','paoq','doce','fuba','torrado']},
 {m:1,d:12,r:['serra'],dur:6,n:'Carnaval do Zé Pereira',t:'Os bonecões desceram a rua com bumbo e corneta, e São Bento foi atrás.',k:['cachaca','laranja','truta','queijo']},
 {m:3,d:20,r:['serra'],dur:30,f:1.5,n:'Festa do Pinhão e da truta',t:'Campos do Jordão e Santo Antônio do Pinhal acenderam a chapa. No frio, todo mundo quer pinhão e truta.',k:['pinhao','truta']},
 {m:9,d:11,r:['paraitinga'],n:'Nossa Senhora Aparecida',t:'A estrada encheu de romeiro, e à noite tem quermesse na praça.',k:['paoq','doce','fuba','torrado']},
 {m:9,d:29,r:['paraitinga'],dur:4,n:'Festa do Saci',t:'A praça amanheceu cheia de carapuça vermelha.',k:['fuba','doce','cachaca']}];
