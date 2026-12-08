const ESCONDE=['ard_brilho','ard_luz','ard_distancia','ard_servo'];
const LEDS={vm:['vermelho','#e53935',8,'LED_VERMELHO'],am:['amarelo','#fbc02d',9,'LED_AMARELO'],vd:['verde','#43a047',10,'LED_VERDE'],az:['azul','#1e88e5',6,'LED_AZUL'],pl:['da placa','#ff9800',13,'LED_PLACA']};
const BOT={A:2,B:3,C:4,D:5,E:7};
const NOTAS=[['dó',262],['ré',294],['mi',330],['fá',349],['sol',392],['lá',440],['si',494],['dó agudo',523]];
const NOMENOTA=f=>{const n=NOTAS.find(q=>q[1]===f);return n?n[0]+' ('+f+' Hz)':f+' Hz'};
const W=440,H=262;
const xmlIni=(corpo)=>`<xml xmlns="https://developers.google.com/blockly/xml"><block type="ard_inicio" x="20" y="20" deletable="false">${corpo?`<next>${corpo}</next>`:''}</block></xml>`;
const num=(n)=>`<shadow type="math_number"><field name="NUM">${n}</field></shadow>`;
const nx=s=>s?`<next>${s}</next>`:'';
const led=(o,c,s='')=>`<block type="ard_led"><field name="O">${o}</field><field name="L">${c}</field>${nx(s)}</block>`;
const esp=(n,s='')=>`<block type="ard_esperar"><value name="N">${num(n)}</value>${nx(s)}</block>`;
const sempre=(c)=>`<block type="ard_sempre"><statement name="DO">${c}</statement></block>`;
const nota=(f,ms,s='')=>`<block type="ard_nota"><field name="F">${f}</field><value name="MS">${num(ms)}</value>${nx(s)}</block>`;
const bot=(b)=>`<block type="ard_botao"><field name="B">${b}</field></block>`;
const se=(cond,faz,senao,s='')=>`<block type="controls_if">${senao!=null?'<mutation else="1"></mutation>':''}<value name="IF0">${cond}</value><statement name="DO0">${faz}</statement>${senao!=null?`<statement name="ELSE">${senao}</statement>`:''}${nx(s)}</block>`;
const cmp=(op,a,b)=>`<block type="logic_compare"><field name="OP">${op}</field><value name="A">${a}</value><value name="B">${b}</value></block>`;
const nb=n=>`<block type="math_number"><field name="NUM">${n}</field></block>`;
const rep=(n,c,s='')=>`<block type="controls_repeat_ext"><value name="TIMES">${num(n)}</value><statement name="DO">${c}</statement>${nx(s)}</block>`;
const ate=(c,s='')=>`<block type="ard_esperar_ate"><value name="C">${c}</value>${nx(s)}</block>`;
const A0B='<block type="ard_a0"></block>';

/* ---------- a bancada: pontos de ligação ---------- */
const NC=25,LIN='abcdefghij';
const colX=c=>104+c*13;
const ROWY=[62,75,88,101,114,140,153,166,179,192];
const RAILY={'T+':28,'T-':40,'B+':214,'B-':226};
const PINOS=['13','12','11','10','9','8','7','6','5','4','3','2','5V','GND','A0'];
const pinY=i=>22+i*14.8,PINX=70;
function ptXY(k){const p=k.split(',');if(p[0]==='p'){const i=PINOS.indexOf(p[1]);return [PINX,pinY(i)]}
  if(p[0]==='h')return [colX(+p[1]),ROWY[+p[2]]];return [colX(+p[1]),RAILY[p[0]]]}
function grupo(k){const p=k.split(',');if(p[0]==='p')return 'pino'+p[1];if(p[0]==='h')return 'col'+p[1]+(+p[2]<5?'s':'i');return 'trilho'+p[0]}
const h=(c,r)=>'h,'+c+','+LIN.indexOf(r),tr=(t,c)=>t+','+c,pn=n=>'p,'+n;
function todosPontos(){const L=[];PINOS.forEach(n=>L.push(pn(n)));for(let c=0;c<NC;c++){for(let r=0;r<10;r++)L.push('h,'+c+','+r);for(const t in RAILY)L.push(t+','+c)}return L}
const PONTOS=todosPontos();
const nomePonto=k=>{const p=k.split(',');if(p[0]==='p')return 'pino '+p[1];if(p[0]==='h')return 'furo '+LIN[+p[2]]+(+p[1]+1);return 'trilho '+(p[0][1]==='+'?'+':'−')+(p[0][0]==='T'?' de cima':' de baixo')};

/* ---------- peças ---------- */
const CORES={vm:['vermelho','#e53935','#8e1b1b',2.0],am:['amarelo','#fbc02d','#a07400',2.0],vd:['verde','#43a047','#1f6b24',2.0],az:['azul','#1e88e5','#0d4f91',3.0]};
const FIOS=['#e53935','#1b1f2a','#1e88e5','#43a047','#f2b705','#F78D33'];
const VAL_R=[10,47,100,150,220,270,330,470,680,1000,2200,4700,10000];
let nid=1;
// pernas por tipo (deslocamento de colunas)
const PERNAS={led:[0,1],res:[0,3],bot:[0,2],buz:[0,2],pot:[0,1,2]};
const P_LED=(cor,c,r,inv)=>({t:'led',cor,a:inv?[h(c+1,r),h(c,r)]:[h(c,r),h(c+1,r)]});
const P_R=(ohm,c,r)=>({t:'res',r:ohm,a:[h(c,r),h(c+3,r)]});
const P_B=(c,r)=>({t:'bot',a:[h(c,r),h(c+2,r)]});
const P_Z=(c,r)=>({t:'buz',a:[h(c,r),h(c+2,r)]});
const P_P=(c,r)=>({t:'pot',p:50,a:[h(c,r),h(c+1,r),h(c+2,r)]});
const P_F=(a,b,cor=0)=>({t:'fio',cor,a:[a,b]});
// um LED com resistor ligado a um pino (bloco de montagem usado nas missões prontas)
function kitLed(cor,pino,cb,ohm=220,inv=false){return [P_F(pn(pino),h(cb,'a'),{vm:0,am:4,vd:3,az:2}[cor]),P_R(ohm,cb,'c'),P_LED(cor,cb+3,'b',inv),P_F(h(cb+4,'a'),tr('T-',cb+4),1)]}
const GND_T=P_F(pn('GND'),tr('T-',0),1),GND_B=P_F(pn('GND'),tr('B-',0),1),V5_T=P_F(pn('5V'),tr('T+',0),0),V5_B=P_F(pn('5V'),tr('B+',0),0);
const SEMAFORO=()=>[GND_T,...kitLed('vm','8',1),...kitLed('am','9',7),...kitLed('vd','10',13)];
const BOTAO_A=()=>[GND_B,P_F(pn('2'),h(19,'f'),5),P_B(19,'g'),P_F(h(21,'h'),tr('B-',21),1)];

/* ---------- missões ---------- */
const fases=c=>{const ev=S.log.filter(e=>e.k==='led'&&e.c===c),f=[];for(let i=0;i<ev.length;i++)f.push({v:ev[i].v>0,t0:ev[i].t,t1:i+1<ev.length?ev[i+1].t:null});return f};
function segmentos(cs){const st={};cs.forEach(c=>st[c]=0);const seg=[];let ini=0,ch='';const k=()=>cs.filter(c=>st[c]>0).join('+');
  for(const e of S.log){if(e.k!=='led'||!cs.includes(e.c))continue;const a=k();st[e.c]=e.v;const b=k();if(a!==b){if(e.t>ini+5)seg.push({k:a,t0:ini,t1:e.t});ini=e.t}}return seg}
const perto=(a,b,tol)=>Math.abs(a-b)<=tol;
function pisca(c,ms,tol){const f=fases(c).filter(q=>q.t1!=null),i=f.findIndex(q=>q.v),g=i<0?[]:f.slice(i);const on=g.filter(q=>q.v),of=g.filter(q=>!q.v);return on.length>=2&&of.length>=2&&g.every(q=>perto(q.t1-q.t0,ms,tol))}
function ciclo(tv,ta,tm,tol=150){const s=segmentos(['vd','am','vm']);for(let i=0;i+2<s.length;i++)if(s[i].k==='vd'&&perto(s[i].t1-s[i].t0,tv,tol)&&s[i+1].k==='am'&&perto(s[i+1].t1-s[i+1].t0,ta,tol)&&s[i+2].k==='vm'&&perto(s[i+2].t1-s[i+2].t0,tm,tol))return true;return false}
const ledsOk=(cor,lo=5,hi=20)=>C.leds.filter(l=>l.cor===cor&&!l.queimado&&l.I*1000>=lo&&l.I*1000<=hi).length>0;
const algumQueimado=()=>circ.some(p=>p.t==='led'&&p.queimado);
function aceso(c,ms){const f=fases(c).filter(q=>q.v);return f.some(q=>(q.t1??S.t)-q.t0>=ms)}
function botaoLed(c){let on=0,off=0,depois=0,bad=0;for(const a of S.am){if(a.t<100)continue;const p=a.bt,l=a.luz[c]>0;if(p===l){if(p)on++;else{off++;if(on>=10)depois++}}else bad++}return on>=10&&off>=10&&depois>=10&&bad<=4}
const MISSOES=[
 {id:'oficina',g:'Módulo 1 · Uma oficina sem peças',nome:'Acender sem programa',circ:[],
  txt:'<strong>Missão:</strong> sem programa nenhum, acenda um <strong>LED vermelho</strong> usando o pino <strong>5V</strong>, um <strong>resistor de 220 Ω</strong> e o <strong>GND</strong>. A corrente precisa ficar entre 5 e 20 mA.',
  dica:'Caminho da corrente: 5V → resistor → perna longa do LED (+) → perna curta → GND. Peças na mesma coluna de 5 furos ficam ligadas.',
  ini:xmlIni(''),circOk:()=>ledsOk('vm')},
 {id:'acende',g:'Módulo 2 · O LED que acende e o que queima',nome:'O LED no pino 8',circ:[],
  txt:'<strong>Missão:</strong> monte o <strong>LED vermelho</strong> com resistor de 220 Ω no <strong>pino 8</strong> e execute o programa. O LED deve acender sem passar de 20 mA.',
  dica:'Fio do pino 8 até uma coluna; resistor dessa coluna até a perna longa do LED; perna curta até o trilho azul (−); trilho azul até o GND.',
  ini:xmlIni(led('ON','vm')),passo:()=>aceso('vm',250)&&ledsOk('vm')},
 {id:'queima',g:'Módulo 2 · O LED que acende e o que queima',nome:'Queime um LED (de mentira!)',circ:()=>[GND_T,...kitLed('vm','8',1)],
  txt:'<strong>Missão:</strong> aqui pode! <strong>Tire o resistor</strong>, ligue a coluna dele com um fio e execute. Veja o que acontece com o LED quando nada segura a corrente.',
  dica:'Use “Apagar” no resistor e depois um “Fio” entre as duas colunas. Depois clique no LED queimado (com “Mexer e medir”) para trocar por um novo.',
  ini:xmlIni(led('ON','vm')),circOk:algumQueimado},
 {id:'invertido',g:'Módulo 2 · O LED que acende e o que queima',nome:'O LED ao contrário',circ:()=>[GND_T,...kitLed('vm','8',1,220,true)],
  txt:'<strong>Missão:</strong> o circuito está quase certo, mas o LED não acende. <strong>Descubra o defeito</strong> e conserte. O LED tem que acender quando o programa rodar.',
  dica:'O LED só deixa a corrente passar num sentido: da perna longa (+) para a curta (−). A ferramenta “Girar” troca as pernas de lugar.',
  ini:xmlIni(led('ON','vm')),passo:()=>aceso('vm',250)},
 {id:'dezma',g:'Módulo 2 · O LED que acende e o que queima',nome:'Exatamente 10 mA',circ:()=>[V5_T,GND_T,P_F(tr('T+',2),h(2,'a'),0),P_R(1000,2,'c'),P_LED('vm',5,'b'),P_F(h(6,'a'),tr('T-',6),1)],
  txt:'<strong>Missão:</strong> o LED está fraquinho com 1000 Ω. Troque o valor do resistor para a corrente ficar em <strong>10 mA</strong> (entre 9,8 e 10,2 mA).',
  dica:'Sobram 5 − 2 = 3 V para o resistor. Corrente = tensão ÷ resistência, então resistência = 3 ÷ 0,010. Clique no resistor (com “Mexer e medir”) e use a barra.',
  ini:xmlIni(''),circOk:()=>ledsOk('vm',9.8,10.2)},
 {id:'dois',g:'Módulo 2 · O LED que acende e o que queima',nome:'Um forte e um fraco',circ:()=>[V5_T,GND_T],
  txt:'<strong>Missão:</strong> monte <strong>dois LEDs</strong> ligados no 5V, cada um com o seu resistor: um bem forte e outro fraquinho. A corrente do forte tem que ser <strong>pelo menos 3 vezes</strong> a do fraco.',
  dica:'Resistor maior = corrente menor = LED mais fraco. Compare 220 Ω com 1000 Ω e meça os dois.',
  ini:xmlIni(''),circOk:()=>{const I=C.leds.filter(l=>!l.queimado&&l.I>0.001).map(l=>l.I);return I.length>=2&&Math.max(...I)>=3*Math.min(...I)&&Math.max(...I)<=0.020}},
 {id:'pisca',g:'Módulo 3 · Piscar: o primeiro programa',nome:'O LED que pisca',circ:()=>[GND_T,...kitLed('vm','8',1)],
  txt:'<strong>Missão:</strong> o circuito já está pronto. Faça o <strong>LED vermelho piscar</strong>: 1 segundo aceso, 1 segundo apagado, para sempre. O programa acende, mas esqueceu de apagar.',
  dica:'1 segundo = 1000 milissegundos. Depois de esperar aceso, apague o LED e espere de novo.',
  ini:xmlIni(sempre(led('ON','vm',esp(1000)))),passo:()=>pisca('vm',1000,120)},
 {id:'rapido',g:'Módulo 3 · Piscar: o primeiro programa',nome:'Pisca rápido no pino 10',circ:()=>[GND_T],
  txt:'<strong>Missão:</strong> monte um <strong>LED verde no pino 10</strong> (com resistor) e faça ele piscar <strong>rápido</strong>: 200 ms aceso, 200 ms apagado.',
  dica:'Monte igual ao LED do pino 8, mas com o fio saindo do pino 10. No programa, falta o apagar e a segunda espera.',
  ini:xmlIni(sempre(led('ON','vd',esp(200)))),passo:()=>pisca('vd',200,40)},
 {id:'sos',g:'Módulo 3 · Piscar: o primeiro programa',nome:'SOS em código Morse',circ:()=>[GND_T,...kitLed('vm','8',1)],
  txt:'<strong>Missão:</strong> pisque <strong>SOS</strong>: 3 piscadas curtas (200 ms), 3 longas (600 ms) e 3 curtas. Entre uma piscada e outra, 200 ms apagado. O programa já faz o primeiro S.',
  dica:'Use “repetir 3 vezes” para cada letra. O O é igual ao S, só que com 600 ms aceso.',
  ini:xmlIni(rep(3,led('ON','vm',esp(200,led('OFF','vm',esp(200)))))),
  passo(){const on=fases('vm').filter(q=>q.v&&q.t1!=null).map(q=>q.t1-q.t0>400?'l':'s').join('');const d=fases('vm').filter(q=>q.v&&q.t1!=null).every(q=>perto(q.t1-q.t0,200,60)||perto(q.t1-q.t0,600,80));return d&&on.includes('ssslllsss')}},
 {id:'semaforo',g:'Módulo 4 · O semáforo',nome:'O semáforo',circ:()=>[GND_T],
  txt:'<strong>Missão:</strong> monte os três LEDs (vermelho no 8, amarelo no 9, verde no 10) e faça o semáforo: <strong>verde 3 s, amarelo 1 s, vermelho 3 s</strong>, e repete. O programa já faz o verde e o amarelo.',
  dica:'Cada LED com o seu resistor, e todas as pernas curtas no trilho azul. No programa, siga o modelo do verde: acender, esperar, apagar.',
  ini:xmlIni(sempre(led('ON','vd',esp(3000,led('OFF','vd',led('ON','am',esp(1000,led('OFF','am')))))))),passo:()=>ciclo(3000,1000,3000)},
 {id:'alerta',g:'Módulo 4 · O semáforo',nome:'Modo noturno',circ:SEMAFORO,
  txt:'<strong>Missão:</strong> de madrugada, o semáforo fica no <strong>amarelo piscando</strong>: 500 ms aceso, 500 ms apagado, com o vermelho e o verde apagados.',
  dica:'Só o amarelo muda. Comece apagando o vermelho e o verde, antes do “repetir para sempre”.',
  ini:xmlIni(sempre(led('ON','am',esp(500)))),passo:()=>pisca('am',500,80)&&!fases('vm').some(q=>q.v)&&!fases('vd').some(q=>q.v)},
 {id:'avenida',g:'Módulo 4 · O semáforo',nome:'O semáforo da avenida',circ:SEMAFORO,
  txt:'<strong>Missão:</strong> numa avenida larga, o ciclo é outro: <strong>verde 5 s, amarelo 2 s, vermelho 4 s</strong>. Quanto tempo dura uma volta inteira? Programe e confira.',
  dica:'5 + 2 + 4 = 11 segundos por volta. Em milissegundos: 5000, 2000 e 4000.',
  ini:xmlIni(sempre(led('ON','vd',esp(3000,led('OFF','vd',led('ON','am',esp(1000,led('OFF','am',led('ON','vm',esp(3000,led('OFF','vm'))))))))))),passo:()=>ciclo(5000,2000,4000,200)},
 {id:'botao',g:'Módulo 5 · O botão',nome:'O botão que acende',circ:()=>[GND_T,...kitLed('vd','10',13)],
  txt:'<strong>Missão:</strong> ligue um <strong>botão entre o pino 2 e o GND</strong>. O LED verde deve ficar aceso <strong>só enquanto</strong> o botão estiver apertado.',
  dica:'Uma perna do botão vai ao pino 2, a outra ao trilho azul (−) de baixo, e o trilho de baixo ao GND. No programa, use o “se … senão”. Segure o botão na tela (ou a tecla A).',
  ini:xmlIni(sempre(se(bot('A'),led('ON','vd')))),passo:()=>botaoLed('vd')},
 {id:'pedestre',g:'Módulo 5 · O botão',nome:'O semáforo de pedestre',circ:()=>[...SEMAFORO(),...BOTAO_A()],
  txt:'<strong>Missão:</strong> o sinal fica <strong>verde</strong> até o pedestre apertar o botão. Aí vem <strong>amarelo 1 s</strong>, <strong>vermelho 3 s</strong> (o pedestre atravessa) e volta o verde.',
  dica:'Dentro do “repetir para sempre”: acender verde, esperar até o botão ser apertado, apagar verde, amarelo 1 s, vermelho 3 s.',
  ini:xmlIni(sempre(led('ON','vd',ate(bot('A'),led('OFF','vd',led('ON','am',esp(1000,led('OFF','am')))))))),
  passo(){const s=segmentos(['vd','am','vm']);for(let i=0;i+2<s.length;i++)if(s[i].k==='vd'&&s[i+1].k==='am'&&perto(s[i+1].t1-s[i+1].t0,1000,150)&&s[i+2].k==='vm'&&perto(s[i+2].t1-s[i+2].t0,3000,150)&&s.slice(i+3).some(q=>q.k==='vd'))return true;return false}},
 {id:'campainha',g:'Módulo 5 · O botão',nome:'A campainha',circ:()=>[GND_T,...BOTAO_A()],
  txt:'<strong>Missão:</strong> ligue o <strong>buzzer</strong> com o + no <strong>pino 12</strong> e o − no GND. Ao apertar o botão, ele toca a nota <strong>dó</strong>. Toque 3 vezes.',
  dica:'Buzzer: perna + (marcada) numa coluna ligada ao pino 12, perna − no trilho azul. O programa já está pronto: o desafio é a montagem.',
  ini:xmlIni(sempre(se(bot('A'),nota('262',300)))),passo:()=>{const t=S.log.filter(e=>e.k==='tom'&&e.real);let n=0,ult=-1e9;for(const e of t){if(e.bt&&e.t-ult>350)n++;ult=e.t}return n>=3&&t.every(e=>e.bt)}},
 {id:'pot',g:'Módulo 5 · O botão',nome:'O botão de girar',circ:()=>[GND_T,...kitLed('vm','8',1)],
  txt:'<strong>Missão:</strong> monte o <strong>potenciômetro</strong>: pontas no 5V e no GND, perna do meio no <strong>A0</strong>. O LED acende quando o valor passa de 512. Gire o botão para os dois lados.',
  dica:'O A0 lê de 0 (0 V) a 1023 (5 V). Na metade do giro dá uns 512. Use a barra “Giro do potenciômetro” embaixo da bancada.',
  ini:xmlIni(sempre(se(cmp('GT',A0B,nb(512)),led('ON','vm'),led('OFF','vm')))),
  passo(){let hi=0,lo=0,bad=0;for(const a of S.am){if(a.t<100)continue;const q=a.a0>512,l=a.luz.vm>0;if(q===l){q?hi++:lo++}else bad++}return hi>=10&&lo>=10&&bad<=4}},
 {id:'def1',g:'Módulo 6 · Caça ao defeito',nome:'Defeito 1: o semáforo torto',circ:()=>{const s=[GND_T,...kitLed('vm','8',1),...kitLed('am','9',7,220,true),...kitLed('vd','10',13)];s[9].a[0]=pn('11');return s},
  txt:'<strong>Missão:</strong> o programa do semáforo está <strong>certo</strong>, mas a montagem tem <strong>dois defeitos</strong>. Ache e conserte para o ciclo verde 3 s, amarelo 1 s, vermelho 3 s funcionar.',
  dica:'Confira cada LED: o fio sai do pino certo (8, 9 e 10)? A perna longa está do lado do resistor?',
  ini:xmlIni(sempre(led('ON','vd',esp(3000,led('OFF','vd',led('ON','am',esp(1000,led('OFF','am',led('ON','vm',esp(3000,led('OFF','vm'))))))))))),passo:()=>ciclo(3000,1000,3000)},
 {id:'def2',g:'Módulo 6 · Caça ao defeito',nome:'Defeito 2: o tempo errado',circ:SEMAFORO,
  txt:'<strong>Missão:</strong> agora a montagem está <strong>certa</strong> e o defeito está no <strong>programa</strong>. O ciclo deveria ser verde 3 s, amarelo 1 s, vermelho 3 s. Ache os números errados.',
  dica:'Use o “Passo a passo” e olhe o tempo no painel. Quantos milissegundos tem 1 segundo?',
  ini:xmlIni(sempre(led('ON','vd',esp(3000,led('OFF','vd',led('ON','am',esp(100,led('OFF','am',led('ON','vm',esp(300,led('OFF','vm'))))))))))),passo:()=>ciclo(3000,1000,3000)},
 {id:'def3',g:'Módulo 6 · Caça ao defeito',nome:'Defeito 3: o botão que não obedece',circ:()=>[GND_T,...kitLed('vd','10',13),V5_B,P_F(pn('2'),h(19,'f'),5),P_B(19,'g'),P_F(h(21,'h'),tr('B+',21),0)],
  txt:'<strong>Missão:</strong> o LED verde deveria acender só com o botão apertado, mas o botão não faz nada. O programa está certo. <strong>Conserte a montagem.</strong>',
  dica:'Com INPUT_PULLUP, o pino 2 já fica em 5 V sozinho. O botão apertado precisa levar o pino para 0 V. Para onde vai a outra perna do botão?',
  ini:xmlIni(sempre(se(bot('A'),led('ON','vd'),led('OFF','vd')))),passo:()=>botaoLed('vd')},
 {id:'def4',g:'Módulo 6 · Caça ao defeito',nome:'Defeito 4: o LED que sempre queima',circ:()=>[GND_T,...kitLed('vm','8',1,10)],
  txt:'<strong>Missão:</strong> toda vez que o programa roda, o LED queima. <strong>Troque o resistor</strong> por um valor que deixe a corrente entre 5 e 20 mA e faça o LED acender sem queimar.',
  dica:'Com 10 Ω: 3 ÷ 10 = 0,3 A = 300 mA. Muito! Experimente 220 Ω: 3 ÷ 220 ≈ 0,0136 A = 13,6 mA. Troque também o LED queimado.',
  ini:xmlIni(led('ON','vm')),passo:()=>aceso('vm',250)&&ledsOk('vm')&&!algumQueimado()},
 {id:'livre',g:'Projeto livre',nome:'Projeto livre da equipe',circ:()=>[GND_T,GND_B,V5_T],
  txt:'<strong>Projeto livre:</strong> invente um projeto com LEDs, botão, buzzer e potenciômetro: um jogo de reflexo, um alarme, um semáforo diferente… Aqui não tem resposta certa.',
  dica:'Comece pelo circuito, teste cada peça com “Mexer e medir” e só depois escreva o programa.',
  ini:xmlIni('')},
];

/* ---------- estado ---------- */
let M=MISSOES[0],S={},rodando=false,parar=false,passoAPasso=false,libera=null,vel=1,venceu=false,vars={},prox=0,ops=0;
let circ=[],C={leds:[],nets:{},V:{},avisos:[],curto:false},sujo=true,modos={},ferr='mao',corLed='vm',valR=220,sel1=null,selP=null,corFio=0;
const ent={btn:{A:0,B:0,C:0,D:0,E:0}};
function novoS(){S={t:0,pin:{},luz:{vm:0,am:0,vd:0,az:0,pl:0},tom:null,som:null,log:[],am:[],nAm:0};}
function reset(){novoS();modos={};venceu=false;circ.forEach(p=>{if(p.t==='bot')p.ap=0});document.getElementById('ok').classList.remove('on');recalcula();somSync();desenha()}
const btApert=()=>circ.some(p=>p.t==='bot'&&p.ap);
function setLed(c,v){S.pin[LEDS[c][2]]=v>0?1:0;recalcula()}
function aperta(b,v){const bs=circ.filter(p=>p.t==='bot');if(!bs.length)return;if(b==='A'){bs[0].ap=v;}ent.btn[b]=v;if(rodando)S.log.push({t:S.t,k:'btn',b,v});recalcula();if(!rodando)desenha()}
function amostra(){if(S.t+1e-9<S.nAm)return;S.nAm+=50;if(S.am.length<20000)S.am.push({t:S.t,luz:{...S.luz},bt:btApert(),a0:C.a0??0,som:!!S.som})}
function vitoria(){if(venceu)return;venceu=true;S.tV=S.t;document.getElementById('ok').classList.add('on');st('Missão cumprida!')}

/* ---------- o circuito: nós e correntes ---------- */
function redes(){const pai={};const ach=x=>{while(pai[x]!==x){pai[x]=pai[pai[x]];x=pai[x]}return x};const add=x=>{if(!(x in pai))pai[x]=x};
  const une=(a,b)=>{add(a);add(b);a=ach(a);b=ach(b);if(a!==b)pai[a]=b};
  for(const p of circ){p.a.forEach(k=>add(grupo(k)));if(p.t==='fio')une(grupo(p.a[0]),grupo(p.a[1]))}
  ['pinoGND','pino5V','pinoA0'].concat(PINOS.map(n=>'pino'+n)).forEach(add);
  const net={};for(const g in pai)net[g]=ach(g);return net}
function resolve(net,ligada){
  const terra=net['pinoGND'];const nos=[...new Set(Object.values(net))].filter(n=>n!==terra);const ix={};nos.forEach((n,i)=>ix[n]=i);const n=nos.length;
  const I=k=>k===terra?-1:ix[k];
  const els=[];// {a,b,g,j} corrente j injetada em a (sai de b)
  const fonte=(no,V,g)=>els.push({a:no,b:terra,g,j:V*g});
  if(ligada){fonte(net['pino5V'],5,1e3);for(const p in modos){const k=net['pino'+p];if(modos[p]==='out')fonte(k,S.pin[p]?5:0,1e3);else if(modos[p]==='pull')fonte(k,5,1/35000)}}
  for(const p of circ){const N=p.a.map(k=>net[grupo(k)]);
    if(p.t==='res')els.push({a:N[0],b:N[1],g:1/Math.max(0.01,p.r),j:0,p});
    else if(p.t==='bot')els.push({a:N[0],b:N[1],g:p.ap?100:1e-9,j:0,p});
    else if(p.t==='buz')els.push({a:N[0],b:N[1],g:1/150,j:0,p});
    else if(p.t==='pot'){const q=Math.max(0.001,Math.min(0.999,p.p/100));els.push({a:N[0],b:N[1],g:1/(10000*q),j:0,p});els.push({a:N[1],b:N[2],g:1/(10000*(1-q)),j:0,p})}
    else if(p.t==='led'){const vf=CORES[p.cor][3];const e={a:N[0],b:N[1],g:1e-9,j:0,p,led:1,vf};if(p.queimado)e.g=1e-12;else if(p.on){e.g=1e3;e.j=vf*1e3}els.push(e)}}
  let V=new Array(n).fill(0);
  for(let it=0;it<40;it++){
    const A=Array.from({length:n},()=>new Array(n+1).fill(0));for(let i=0;i<n;i++)A[i][i]=1e-9;
    for(const e of els){const a=I(e.a),b=I(e.b);if(a>=0){A[a][a]+=e.g;A[a][n]+=e.j}if(b>=0){A[b][b]+=e.g;A[b][n]-=e.j}if(a>=0&&b>=0){A[a][b]-=e.g;A[b][a]-=e.g}}
    for(let c=0;c<n;c++){let m=c;for(let r=c+1;r<n;r++)if(Math.abs(A[r][c])>Math.abs(A[m][c]))m=r;[A[c],A[m]]=[A[m],A[c]];const d=A[c][c]||1e-15;for(let r=c+1;r<n;r++){const f=A[r][c]/d;if(f)for(let k=c;k<=n;k++)A[r][k]-=f*A[c][k]}}
    V=new Array(n).fill(0);for(let r=n-1;r>=0;r--){let s=A[r][n];for(let k=r+1;k<n;k++)s-=A[r][k]*V[k];V[r]=s/(A[r][r]||1e-15)}
    const vv=k=>k===terra?0:V[ix[k]];let muda=false;
    for(const e of els)if(e.led&&!e.p.queimado){const d=vv(e.a)-vv(e.b);if(!e.p.on&&d>e.vf+1e-6){e.p.on=1;e.g=1e3;e.j=e.vf*1e3;muda=true}else if(e.p.on&&d<e.vf-1e-6){e.p.on=0;e.g=1e-9;e.j=0;muda=true}}
    if(!muda){const out={};for(const k of nos)out[k]=V[ix[k]];out[terra]=0;return {V:out,els}}}
  const out={};for(const k of nos)out[k]=V[ix[k]];out[terra]=0;return {V:out,els}}
function recalcula(){sujo=false;const net=redes();const terra=net['pinoGND'];const av=[];let ligada=true;
  if(net['pino5V']===terra){ligada=false;av.push('Curto-circuito! O 5V está ligado direto no GND. A placa desligou para se proteger.')}
  for(const p in modos)if(modos[p]==='out'&&S.pin[p]&&net['pino'+p]===terra){ligada=false;av.push('Curto-circuito! O pino '+p+' ligado (5 V) está encostado no GND.')}
  for(const p in modos)if(modos[p]==='out'&&S.pin[p]&&net['pino'+p]===net['pino5V']){}
  let r=resolve(net,ligada);
  const corr=(e)=>e.g*((r.V[e.a]??0)-(r.V[e.b]??0))-e.j;
  // fonte do 5V: curto pela corrente
  let i5=0;if(ligada){for(const e of r.els){if(e.a===net['pino5V'])i5+=corr(e);if(e.b===net['pino5V'])i5-=corr(e)}}
  if(ligada&&i5>0.5){ligada=false;av.push('Curto-circuito! Passou corrente demais pelo 5V. A placa desligou para se proteger.');r=resolve(net,false)}
  // LEDs: corrente, brilho e queima
  let queimou=false;C.leds=[];const luz={vm:0,am:0,vd:0,az:0,pl:0};
  for(const e of r.els)if(e.led){const p=e.p;let i=p.on?corr(e):0;if(i>0.030&&!p.queimado){p.queimado=1;p.on=0;queimou=true;p.iq=i}
    const d=(r.V[e.a]??0)-(r.V[e.b]??0);C.leds.push({p,cor:p.cor,I:p.queimado?0:Math.max(0,i),V:d,queimado:!!p.queimado});if(!p.queimado&&i>0.0005)luz[p.cor]=Math.max(luz[p.cor],Math.min(1,i/0.015))}
  if(queimou){r=resolve(net,ligada);const q=circ.filter(p=>p.t==='led'&&p.queimado&&p.iq);q.forEach(p=>{av.push('O LED '+CORES[p.cor][0]+' queimou: passaram '+fmtI(p.iq)+'. Um LED aguenta uns 20 mA (no máximo 30 mA). Clique nele com “Mexer e medir” para trocar.');delete p.iq})}
  else circ.filter(p=>p.t==='led'&&p.queimado).forEach(p=>av.push('Tem um LED '+CORES[p.cor][0]+' queimado na bancada. Clique nele com “Mexer e medir” para trocar.'));
  if(ligada&&S.pin['13']&&modos['13']==='out')luz.pl=1;
  for(const p in modos)if(modos[p]==='out'&&ligada){let ip=0;const k=net['pino'+p];for(const e of r.els){if(e.a===k)ip+=corr(e);if(e.b===k)ip-=corr(e)}if(Math.abs(ip)>0.040)av.push('Cuidado: o pino '+p+' está fornecendo '+fmtI(Math.abs(ip))+'. Um pino do Arduino aguenta no máximo 40 mA.')}
  C.V=r.V;C.net=net;C.els=r.els;C.ligada=ligada;C.avisos=av;C.corr=corr;C.a0=Math.max(0,Math.min(1023,Math.round((r.V[net['pinoA0']]??0)/5*1023)));
  // buzzer: só toca com tone() no pino que alimenta o + dele
  let som=null;if(S.tom&&ligada)for(const e of r.els)if(e.p&&e.p.t==='buz'){const d=(r.V[e.a]??0)-(r.V[e.b]??0);if(d>2.5&&e.a===net['pino12']&&modos['12']==='out')som=S.tom.f}
  S.som=som;
  for(const c in luz){const v=luz[c]>0?Math.round(luz[c]*255):0;if((S.luz[c]>0)!==(v>0)){if(rodando)S.log.push({t:S.t,k:'led',c,v})}S.luz[c]=v}
  if(!rodando&&M.circOk&&!venceu&&M.circOk())vitoria();
  if(rodando&&M.circOk&&!venceu&&M.circOk())vitoria();
  if(selP)mostraMedida()}
const fmtN=(x,d=1)=>x.toLocaleString('pt-BR',{maximumFractionDigits:d,minimumFractionDigits:0});
const fmtI=i=>i>=1?'mais de 1 A':i>=0.0995?fmtN(i*1000,0)+' mA':fmtN(i*1000,1)+' mA';
const fmtR=r=>r>=1000?fmtN(r/1000,1)+' kΩ':fmtN(r,0)+' Ω';
