/* Histórias da Serra da Mantiqueira. Só acontecem nesse cenário. Não usa a tela. */
'use strict';
const ehCorrego=i=>yd(i)<34&&xd(i)>=38;
/* mapa personalizado guarda em E.corr os quadrados de córrego */
let _corr=null,_corrS=null;const doCorrego=(E,i)=>{if(!E.corr)return ehCorrego(i);if(_corr!==E.corr){_corr=E.corr;_corrS=new Set(E.corr)}return _corrS.has(i)};
const semCorrego=(E,i)=>!!E.ev.baixo&&doCorrego(E,i);
const nascentes=E=>quais(E,(m,i)=>m.t[i]===T.NASC);
/* a serra que chora: mata em pé vira nascente; mata derrubada faz o córrego baixar */
function serraChora(E){const m=E.mapa,fr=nativa(E),mt=quais(E,(m,i)=>m.t[i]===T.MATA||m.t[i]===T.IPE).length,ns=nascentes(E);
 if(fr>=.2&&mt>=25&&ns.length<2&&rz()<.4){const l=quais(E,(m,i)=>m.t[i]===T.PASTO&&!m.cult[i]&&!m.arado[i]&&!E.pend[i]&&viz4(i).some(j=>m.t[j]===T.MATA)).filter(i=>ns.every(j=>Math.hypot(xd(i)-xd(j),yd(i)-yd(j))>5)&&!E.maq.some(q=>ix(Math.round(q.x),Math.round(q.y))===i));
  if(l.length){const i=l[rz()*l.length|0];m.t[i]=T.NASC;redeSuja=true;sujo(i);dial(E,'dito','Brotou uma nascente no pé da sua mata! Mantiqueira quer dizer isso, serra que chora. Encoste canais nela: abastece até 24, de graça.')}}
 else if(fr<.1&&ns.length){const i=ns[0];m.t[i]=T.PASTO;redeSuja=true;sujo(i);dial(E,'dito','A nascente secou. Sem mata para segurar a chuva, a água vai embora. Com 20% do sítio em mata, ela pode voltar.')}
 if(!E.ev.baixo&&!(E.corr&&!E.corr.length)&&fr<.06&&(E.tot.cortou||0)>=25){E.ev.baixo=1;redeSuja=tudoSujo=true;dial(E,'dito','O córrego baixou. Foi mata demais no chão. Bomba e canal ligados nele ficam sem água até o sítio ter 12% de mata. Em Obras, use Reflorestar.')}
 else if(E.ev.baixo&&fr>=.12){E.ev.baixo=0;redeSuja=tudoSujo=true;dial(E,'dito','Escute só: o córrego voltou a correr cheio. A mata nova já está segurando a água.')}}
function vendePalha(E){const t=E.tot.colh.banana||0,n=Math.min(400,t-(E.ev.palha||0)),v=n*1.3;E.ev.palha=t;lanca(E,'Artesanato',v);ganhaXP(E,v*.15);return v}
function historiasSerra(E){const ev=E.ev;
 if(!ev.chora&&E.dia>=262){ev.chora=1;dial(E,'dito','Sabe o que é Mantiqueira? Serra que chora. Quem deixa mata em pé ganha nascente. Quem derruba tudo vê o córrego baixar. Mire em 20% do sítio.')}
 if(diaDe(E.dia)===2)serraChora(E);
 // Família Zé Pereira: 30 dias antes do carnaval
 if(dataHoje(E,0,13)){const o=[];if(E.est.algodao>=8)o.push(['Dar 8 de algodão','ze1']);if(E.est.la>=5)o.push(['Dar 5 de lã','ze2']);if(E.din>=150)o.push(['Comprar chita, R$ 150','ze3']);o.push(['Dar só o pouso','ze4'],['Desta vez não','ze0']);dial(E,'zepereira','Boa noite! Somos a família Zé Pereira, de São Bento do Sapucaí. A gente sai toda noite até o carnaval, e a roupa já rasgou. Tem pouso e pano para bonecão?',o)}
 // Palha de bananeira
 if(diaDe(E.dia)===5){const n=(E.tot.colh.banana||0)-(ev.palha||0);if(n>=24){if(ev.artesa){const v=vendePalha(E);avisa('As artesãs do Quilombo levaram a palha do bananal: '+R$(v)+'.')}else if(!(ev.artN>E.dia)){ev.artN=E.dia+180;dial(E,'artesa','Sou artesã do Quilombo, em São Bento. Dessa palha de bananeira que sobra no seu bananal, a gente faz boneca, cesto e presépio. Vende para nós?',[['Combinar a venda','art1'],['Agora não','art0']])}}}}
const roupa=(E,f,t)=>{E.ev.zepe=E.dia+32;daFama(E,f,34);return t};
Object.assign(EFEITO,{
 ze1:E=>{E.ev.roupa=1;E.est.algodao-=8;return roupa(E,1.12,'Maria Pereira costurou a noite inteira. Saíram de roupa nova, e a cidade veio atrás até a sua porteira. Vai vender melhor até o carnaval.')},
 ze2:E=>{E.ev.roupa=1;E.est.la-=5;return roupa(E,1.12,'Bonecão de lã no verão! Ninguém passou calor, porque são de papel. A cidade veio atrás até a sua porteira. Vai vender melhor até o carnaval.')},
 ze3:E=>custa(E,150)?(E.ev.roupa=1,roupa(E,1.09,'A chita durou só até a primeira curva, mas foi bonito. A freguesia aumenta até o carnaval.')):'Faltou dinheiro para o pano.',
 ze4:E=>roupa(E,1.05,'Dormiram em pé, encostados no galpão. A Paçoca não entendeu nada. A freguesia melhora um pouco até o carnaval.'),
 ze0:()=>'Foram embora batendo o bumbo. Dava para ouvir até a outra serra.',
 art1:E=>{E.ev.artesa=1;return`Fechado! Já levaram a primeira carga por ${R$(vendePalha(E))}. Todo mês elas passam para buscar o que sobrar da colheita de banana.`},art0:()=>'Ela deixou uma bonequinha de palha de lembrança. Volta daqui a uns meses.'});
