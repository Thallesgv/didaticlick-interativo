
/* ---------- som ---------- */
let somOn=true,ac=null,osc=null,oscF=0;
function somSync(){const quer=somOn&&rodando&&S.som&&vel===1?S.som:0;
  if(!quer){if(osc){try{osc.stop()}catch(e){}osc=null;oscF=0}return}
  try{if(!ac)ac=new (window.AudioContext||window.webkitAudioContext)();if(!osc){const g=ac.createGain();g.gain.value=0.05;osc=ac.createOscillator();osc.type='square';osc.connect(g).connect(ac.destination);osc.start()}if(oscF!==quer){osc.frequency.value=quer;oscF=quer}}catch(e){}}
document.getElementById('bSom').onclick=e=>{somOn=!somOn;e.target.textContent=somOn?'Som ligado':'Som desligado';e.target.setAttribute('aria-pressed',somOn);somSync()};

/* ---------- desenho ---------- */
const cv=document.getElementById('cv'),cx=cv.getContext('2d');
function rr(x,y,w,h,r){cx.beginPath();cx.roundRect(x,y,w,h,r)}
function txt(t,x,y,tam=8,cor='#0E2354',al='center',p=600){cx.font=`${p} ${tam}px Poppins, sans-serif`;cx.fillStyle=cor;cx.textAlign=al;cx.fillText(t,x,y)}
let hover=null;
function placaArd(){cx.fillStyle='#0B6E79';rr(6,8,78,H-16,7);cx.fill();cx.fillStyle='#09595F';rr(10,12,30,24,3);cx.fill();txt('UNO',25,28,7,'#ffffff');
  txt('Arduino',30,H-22,8,'#ffffff');cx.fillStyle='#1b1f2a';cx.fillRect(18,H-62,22,30);txt('USB',29,H-12,6,'#cfe8ea',600);
  // LED da placa (pino 13)
  const b=S.luz.pl/255;cx.fillStyle=b?'#ff9800':'#7a4a10';cx.fillRect(46,18,6,4);if(b){cx.globalAlpha=.35;cx.fillStyle='#ffb74d';cx.beginPath();cx.arc(49,20,6,0,7);cx.fill();cx.globalAlpha=1}txt('L',49,30,6,'#cfe8ea');
  // ligada
  cx.fillStyle=C.ligada?'#7CFC9A':'#5a6b6d';cx.fillRect(46,38,6,4);txt('ON',49,50,6,'#cfe8ea');
  PINOS.forEach((n,i)=>{const y=pinY(i);cx.fillStyle='#1b1f2a';rr(PINX-5,y-5,10,10,2);cx.fill();cx.fillStyle='#3d4455';cx.fillRect(PINX-2,y-2,4,4);
    txt(n,PINX-9,y+3,n.length>2?6.5:7.5,n==='5V'?'#ffd0cc':n==='GND'?'#d4e3ff':'#ffffff','right',700)})}
function protoboard(){cx.fillStyle='#d9d3c3';rr(92,14,H>0?344:0,226,6);cx.fill();cx.fillStyle='#F4F1E8';rr(90,12,344,226,6);cx.fill();
  cx.fillStyle='#e6e1d3';cx.fillRect(94,124,336,8);
  for(const t in RAILY){const y=RAILY[t];cx.strokeStyle=t[1]==='+'?'#e53935':'#1e5fb4';cx.lineWidth=1;cx.beginPath();cx.moveTo(98,y+(t[0]==='T'?(t[1]==='+'?-6:6):(t[1]==='+'?-6:6)),);cx.lineTo(428,y+(t[1]==='+'?-6:6));cx.stroke();txt(t[1]==='+'?'+':'−',96,y+3,8,t[1]==='+'?'#e53935':'#1e5fb4','center',700)}
  for(let c=0;c<NC;c++){const x=colX(c);if(c%5===0||c===NC-1)txt(String(c+1),x,ROWY[0]-7,5.5,'#9a927f',600);
    for(let r=0;r<10;r++){cx.fillStyle='#8f887a';cx.fillRect(x-1.8,ROWY[r]-1.8,3.6,3.6)}for(const t in RAILY){cx.fillStyle='#8f887a';cx.fillRect(x-1.8,RAILY[t]-1.8,3.6,3.6)}}
  for(let r=0;r<10;r++)txt(LIN[r],97,ROWY[r]+2.5,5.5,'#9a927f',600)}
function cortaFio(i){return FIOS[i%FIOS.length]}
function desFio(p,destaque){const [x1,y1]=ptXY(p.a[0]),[x2,y2]=ptXY(p.a[1]);const mx=(x1+x2)/2,my=(y1+y2)/2-Math.min(26,Math.hypot(x2-x1,y2-y1)*.18);
  cx.lineCap='round';if(destaque){cx.strokeStyle='#7fb2ff';cx.lineWidth=6;cx.beginPath();cx.moveTo(x1,y1);cx.quadraticCurveTo(mx,my,x2,y2);cx.stroke()}
  cx.strokeStyle=cortaFio(p.cor);cx.lineWidth=2.6;cx.beginPath();cx.moveTo(x1,y1);cx.quadraticCurveTo(mx,my,x2,y2);cx.stroke();
  cx.fillStyle='#9aa1ad';for(const [x,y] of [[x1,y1],[x2,y2]]){cx.beginPath();cx.arc(x,y,2.2,0,7);cx.fill()}}
function cores(r){const d=['#1b1f2a','#6B3A1E','#e53935','#F78D33','#f2d10a','#43a047','#1e88e5','#8E5BD9','#8a8f9c','#ffffff'];let e=0,v=Math.round(r);if(v<10)return null;while(v>=100){v=Math.round(v/10);e++}const s=String(v).padStart(2,'0');return [d[+s[0]],d[+s[1]],d[e]]}
function desPeca(p,destaque){const xy=p.a.map(ptXY);const [x1,y1]=xy[0],[x2,y2]=xy[xy.length-1],xm=(x1+x2)/2,ym=(y1+y2)/2;
  if(destaque){cx.fillStyle='#7fb2ff55';rr(Math.min(x1,x2)-7,Math.min(y1,y2)-22,Math.abs(x2-x1)+14,30,5);cx.fill()}
  cx.strokeStyle='#9aa1ad';cx.lineWidth=1.6;cx.lineCap='round';
  if(p.t==='res'){cx.beginPath();cx.moveTo(x1,y1);cx.lineTo(x1,y1-5);cx.lineTo(x2,y2-5);cx.lineTo(x2,y2);cx.stroke();cx.fillStyle='#D9B98A';rr(xm-11,ym-9,22,8,3);cx.fill();
    const k=cores(p.r);if(k)k.forEach((c,i)=>{cx.fillStyle=c;cx.fillRect(xm-7+i*4.5,ym-9,2.2,8)});cx.fillStyle='#C9A227';cx.fillRect(xm+6,ym-9,2,8);txt(fmtR(p.r),xm,ym-12,6,'#0E2354',700)}
  else if(p.t==='led'){const [ax,ay]=xy[0],[kx,ky]=xy[1];const cc=CORES[p.cor];const lc=C.leds.find(l=>l.p===p),b=lc&&!p.queimado?Math.min(1,lc.I/0.015):0;
    cx.beginPath();cx.moveTo(ax,ay);cx.lineTo(ax,ay-4);cx.lineTo(xm-2,ym-9);cx.stroke();cx.beginPath();cx.moveTo(kx,ky);cx.lineTo(xm+2,ym-9);cx.stroke();
    if(b>0.02){const g=cx.createRadialGradient(xm,ym-15,2,xm,ym-15,16);g.addColorStop(0,cc[1]);g.addColorStop(1,cc[1]+'00');cx.globalAlpha=Math.min(1,.25+b*.75);cx.fillStyle=g;cx.beginPath();cx.arc(xm,ym-15,16,0,7);cx.fill();cx.globalAlpha=1}
    const corpo=p.queimado?'#6b6f78':cc[1];cx.fillStyle=p.queimado?'#45484f':cc[2];cx.fillRect(xm-6,ym-10,12,2.5);cx.fillStyle=corpo;cx.globalAlpha=p.queimado?1:.55+.45*b;rr(xm-5,ym-20,10,10,[5,5,0,0]);cx.fill();cx.globalAlpha=1;
    if(b>0.02){cx.fillStyle='#ffffffcc';cx.beginPath();cx.arc(xm-1.5,ym-16,1.6+b*1.4,0,7);cx.fill()}
    txt('+',ax-5,ay-3,6.5,'#c62828',800);
    if(p.queimado){cx.fillStyle='#b9bdc7cc';for(const [dx,dy,r] of [[0,-25,3],[3,-30,4],[-1,-36,4.6],[4,-42,3.6]]){cx.beginPath();cx.arc(xm+dx+Math.sin(S.t/300+dy)*1.2,ym+dy,r,0,7);cx.fill()}}}
  else if(p.t==='bot'){cx.beginPath();cx.moveTo(x1,y1);cx.lineTo(x1,y1-4);cx.moveTo(x2,y2);cx.lineTo(x2,y2-4);cx.stroke();cx.fillStyle='#1b1f2a';rr(xm-9,ym-15,18,13,2);cx.fill();cx.fillStyle=p.ap?'#8e1b1b':'#e53935';cx.beginPath();cx.arc(xm,ym-8.5,p.ap?4:5,0,7);cx.fill();if(p.ap)txt('apertado',xm,ym-19,5.5,'#0E2354',700)}
  else if(p.t==='buz'){cx.beginPath();cx.moveTo(x1,y1);cx.lineTo(xm-4,ym-6);cx.moveTo(x2,y2);cx.lineTo(xm+4,ym-6);cx.stroke();cx.fillStyle='#1b1f2a';cx.beginPath();cx.arc(xm,ym-12,9,0,7);cx.fill();cx.fillStyle='#3a4152';cx.beginPath();cx.arc(xm,ym-12,2.5,0,7);cx.fill();txt('+',x1-5,y1-3,6.5,'#c62828',800);
    if(S.som){cx.strokeStyle='#F78D33';cx.lineWidth=1.4;for(let i=1;i<=3;i++){cx.globalAlpha=1-i*.25;cx.beginPath();cx.arc(xm+6,ym-12,5+i*4,-.7,.7);cx.stroke()}cx.globalAlpha=1}}
  else if(p.t==='pot'){xy.forEach(([x,y])=>{cx.beginPath();cx.moveTo(x,y);cx.lineTo(x,y-5);cx.stroke()});cx.fillStyle='#1e5fb4';rr(xm-12,ym-21,24,16,3);cx.fill();cx.fillStyle='#e9eef7';cx.beginPath();cx.arc(xm,ym-13,5.5,0,7);cx.fill();
    const a=(-135+p.p*2.7)*Math.PI/180;cx.strokeStyle='#0E2354';cx.lineWidth=1.6;cx.beginPath();cx.moveTo(xm,ym-13);cx.lineTo(xm+Math.sin(a)*5,ym-13-Math.cos(a)*5);cx.stroke()}}
function desenha(){const r=cv.getBoundingClientRect(),dp=window.devicePixelRatio||1;if(!r.width)return;
  if(cv.width!==Math.round(r.width*dp)){cv.width=Math.round(r.width*dp);cv.height=Math.round(r.height*dp)}
  if(sujo)recalcula();
  const k=cv.width/W;cx.setTransform(k,0,0,k,0,0);cx.clearRect(0,0,W,H);placaArd();protoboard();
  for(const p of circ)if(p.t!=='fio')desPeca(p,p===selP);
  for(const p of circ)if(p.t==='fio')desFio(p,p===selP);
  if(sel1){const [x,y]=ptXY(sel1);cx.strokeStyle='#F78D33';cx.lineWidth=2;cx.beginPath();cx.arc(x,y,5,0,7);cx.stroke()}
  if(hover){const [x,y]=ptXY(hover);cx.strokeStyle='#1e88e5';cx.lineWidth=1.4;cx.beginPath();cx.arc(x,y,4.5,0,7);cx.stroke();txt(nomePonto(hover),Math.min(W-30,Math.max(30,x)),y>H-30?y-8:y+13,6.5,'#0E2354',700)}
  if(!C.ligada){cx.fillStyle='#c62828e0';rr(120,H/2-13,290,22,6);cx.fill();txt('CURTO-CIRCUITO · placa desligada',265,H/2+2,9,'#fff',700)}
  painel()}
function painel(){const $=(i,v)=>document.getElementById(i).textContent=v;
  $('sT',Math.round(S.t).toLocaleString('pt-BR')+' ms');$('sSom',S.som?NOMENOTA(S.som):S.tom?'tone() sem buzzer ligado':'silêncio');$('sBt',btApert()?'apertado':'solto');$('sA0',C.a0+' ('+fmtN(C.a0*5/1023,2)+' V)');
  $('sVar',Object.keys(vars).length?Object.entries(vars).map(([k,v])=>`${(ws.getVariableMap?ws.getVariableMap().getVariableById(k):null)?.name||k} = ${typeof v==='number'?String(Math.round(v*100)/100).replace('.',','):v}`).join('  ·  '):'–');
  const av=document.getElementById('avisos');const t=C.avisos.join(' ');if(av.textContent!==t){av.textContent=t;av.classList.toggle('on',!!t)}}
new ResizeObserver(()=>{desenha();if(window.ws)Blockly.svgResize(ws)}).observe(cv);

/* ---------- multímetro (peça selecionada) ---------- */
function medida(p){if(!p)return '';const N=p.a.map(k=>C.net[grupo(k)]);const v=k=>C.V[k]??0;
  if(p.t==='fio')return `<b>Fio</b> de ${nomePonto(p.a[0])} até ${nomePonto(p.a[1])}. Os dois pontos ficam na mesma tensão: ${fmtN(v(N[0]),2)} V.`;
  const e=C.els.find(q=>q.p===p);const I=e?Math.abs(C.corr(e)):0;
  if(p.t==='led'){const l=C.leds.find(q=>q.p===p);if(p.queimado)return `<b>LED ${CORES[p.cor][0]} queimado.</b> Não passa mais corrente. <button id="troca" class="mini">Trocar por um LED novo</button>`;
    return `<b>LED ${CORES[p.cor][0]}</b> · tensão nas pernas: ${fmtN(l.V,2)} V · corrente: ${fmtI(l.I)} · ${l.I>0.0005?'aceso':l.V<0?'apagado: está ao contrário (perna longa no −)':'apagado'}${l.I>0.020?' · <b style="color:#c62828">acima de 20 mA!</b>':''}`}
  if(p.t==='res')return `<b>Resistor de ${fmtR(p.r)}</b> · tensão: ${fmtN(Math.abs(v(N[0])-v(N[1])),2)} V · corrente: ${fmtI(Math.abs((v(N[0])-v(N[1]))/Math.max(.01,p.r)))}`;
  if(p.t==='bot')return `<b>Botão</b> ${p.ap?'apertado (passa corrente)':'solto (não passa corrente)'}. Segure o botão na bancada (ou a tecla A) para apertar.`;
  if(p.t==='buz')return `<b>Buzzer</b> · tensão: ${fmtN(v(N[0])-v(N[1]),2)} V · ${S.som?'tocando '+NOMENOTA(S.som):'em silêncio (ele só toca com tone() no pino ligado ao +)'}`;
  if(p.t==='pot')return `<b>Potenciômetro de 10 kΩ</b> · giro ${p.p}% · tensão no meio: ${fmtN(v(N[1]),2)} V`;return ''}
function mostraMedida(){const m=document.getElementById('med');m.innerHTML=selP?medida(selP):'Escolha <b>Mexer e medir</b> e toque numa peça para ver a tensão e a corrente dela.';
  const t=document.getElementById('troca');if(t)t.onclick=()=>{delete selP.queimado;selP.on=0;salvaCirc();recalcula();desenha()};
  montaEntradas()}

/* ---------- ferramentas ---------- */
const FERR=[['mao','Mexer e medir'],['fio','Fio'],['led','LED'],['res','Resistor'],['bot','Botão'],['buz','Buzzer'],['pot','Potenciômetro'],['mov','Mover'],['gir','Girar'],['apa','Apagar']];
function montaFerr(){const f=document.getElementById('ferr');f.innerHTML='';
  for(const [k,n] of FERR){const b=document.createElement('button');b.className='fe'+(ferr===k?' on':'');b.textContent=n;b.setAttribute('aria-pressed',ferr===k);b.onclick=()=>{ferr=k;sel1=null;montaFerr();montaEntradas();desenha()};f.appendChild(b)}
  const vt=document.createElement('button');vt.className='fe';vt.id='bVolta';vt.textContent='↶ Voltar';vt.title='Desfaz a última ação (Ctrl+Z)';vt.disabled=!hist.length;vt.onclick=voltar;f.insertBefore(vt,f.firstChild);
  const lim=document.createElement('button');lim.className='fe';lim.textContent='Limpar tudo';lim.onclick=()=>{if(rodando)return;circ=[];selP=null;salvaCirc();recalcula();mostraMedida();desenha()};f.appendChild(lim);
  const ori=document.createElement('button');ori.className='fe';ori.textContent='Circuito original';ori.onclick=()=>{if(rodando)return;const h0=hist.slice(),u0=ultimo;try{localStorage.removeItem(chaveC(M.id))}catch(e){}carregaCirc();hist=h0;ultimo=u0;salvaCirc();recalcula();mostraMedida();desenha()};f.appendChild(ori)}
function montaEntradas(){const e=document.getElementById('ent');e.innerHTML='';
  const barra=(rot,min,max,v,step,fmt,fn)=>{const l=document.createElement('label');l.className='desl';l.innerHTML=`<span>${rot}: <b>${fmt(v)}</b></span><input type="range" min="${min}" max="${max}" step="${step}" value="${v}">`;e.appendChild(l);const i=l.querySelector('input'),o=l.querySelector('b');i.oninput=()=>{fn(+i.value);o.textContent=fmt(+i.value);recalcula();if(!rodando)desenha()};i.onchange=salvaCirc};
  const resVal=(rot,get,set)=>{const l=document.createElement('div');l.className='desl resv';l.innerHTML=`<span>${rot}: <b>${fmtR(get())}</b></span><input type="range" min="0" max="10000" step="10" value="${get()}"><span class="resn"><button class="mini" data-d="-10">−10 Ω</button><input type="number" min="1" max="10000" step="1" value="${get()}" aria-label="Digite o valor em ohms"><span>Ω</span><button class="mini" data-d="10">+10 Ω</button></span>`;e.appendChild(l);
    const r=l.querySelector('input[type=range]'),n=l.querySelector('input[type=number]'),o=l.querySelector('b');
    const poe=(v,salva)=>{v=Math.round(Math.min(10000,Math.max(1,+v||1)));set(v);r.value=v;n.value=v;o.textContent=fmtR(v);recalcula();if(!rodando)desenha();if(salva)salvaCirc()};
    r.oninput=()=>poe(r.value,0);r.onchange=salvaCirc;n.onchange=()=>poe(n.value,1);n.onkeydown=ev=>{if(ev.key==='Enter')poe(n.value,1)};
    l.querySelectorAll('button[data-d]').forEach(b=>b.onclick=()=>poe(get()+ +b.dataset.d,1))};
  const escolha=(rot,ops,v,fn)=>{const l=document.createElement('label');l.className='desl';l.innerHTML=`<span>${rot}</span>`;const s=document.createElement('select');s.innerHTML=ops.map(([a,b])=>`<option value="${a}"${a==v?' selected':''}>${b}</option>`).join('');s.onchange=()=>{fn(s.value);recalcula();salvaCirc();desenha()};l.appendChild(s);e.appendChild(l)};
  if(ferr==='led')escolha('Cor do próximo LED',Object.entries(CORES).map(([k,v])=>[k,v[0]]),corLed,v=>corLed=v);
  if(ferr==='res')resVal('Valor do próximo resistor',()=>valR,v=>valR=v);
  if(ferr==='fio')escolha('Cor do próximo fio',FIOS.map((c,i)=>[i,['vermelho','preto','azul','verde','amarelo','laranja'][i]]),corFio,v=>corFio=+v);
  if(ferr==='mao'&&selP&&selP.t==='res'){const pr=selP;resVal('Valor deste resistor',()=>pr.r,v=>pr.r=v);const l=document.createElement('div');l.className='rap';VAL_R.forEach(v=>{const b=document.createElement('button');b.className='mini';b.textContent=fmtR(v);b.onclick=()=>{selP.r=v;salvaCirc();recalcula();mostraMedida();desenha()};l.appendChild(b)});e.appendChild(l)}
  if(ferr==='mao'&&selP&&selP.t==='led'&&!selP.queimado)escolha('Cor deste LED',Object.entries(CORES).map(([k,v])=>[k,v[0]]),selP.cor,v=>{selP.cor=v;selP.on=0});
  circ.filter(p=>p.t==='pot').forEach((p,i)=>barra('Giro do potenciômetro'+(i?' '+(i+1):''),0,100,p.p,1,v=>v+'%',v=>p.p=v));}
const ocupado=k=>k[0]!=='p'&&circ.some(p=>p.a.includes(k));
function pontoPerto(x,y){let m=null,d=9;for(const k of PONTOS){const [px,py]=ptXY(k);const q=Math.hypot(px-x,py-y);if(q<d){d=q;m=k}}return m}
function pecaPerto(x,y){let m=null,d=11;for(const p of circ){if(p.t==='fio'){const [x1,y1]=ptXY(p.a[0]),[x2,y2]=ptXY(p.a[1]);const mx=(x1+x2)/2,my=(y1+y2)/2-Math.min(26,Math.hypot(x2-x1,y2-y1)*.18);
      for(let s=0;s<=20;s++){const t=s/20,qx=(1-t)**2*x1+2*(1-t)*t*mx+t*t*x2,qy=(1-t)**2*y1+2*(1-t)*t*my+t*t*y2;const q=Math.hypot(qx-x,qy-y);if(q<d*.6){d=q/.6;m=p}}}
    else{const xy=p.a.map(ptXY);const xm=xy.reduce((s,q)=>s+q[0],0)/xy.length,ym=xy.reduce((s,q)=>s+q[1],0)/xy.length;const q=Math.hypot(xm-x,ym-10-y);if(q<d){d=q;m=p}}}return m}
function coloca(t,k){const p=k.split(',');if(p[0]!=='h'){st('Peças vão nos furos do meio da protoboard. Use um fio para chegar aos trilhos e aos pinos.');return}
  const c=+p[1],r=LIN[+p[2]],pe=PERNAS[t];if(c+pe[pe.length-1]>=NC){st('Não cabe aqui: as pernas sairiam da protoboard.');return}
  const nova=t==='led'?P_LED(corLed,c,r):t==='res'?P_R(valR,c,r):t==='bot'?P_B(c,r):t==='buz'?P_Z(c,r):P_P(c,r);
  if(nova.a.some(ocupado)){st('Algum desses furos já está ocupado.');return}
  circ.push(nova);selP=nova;salvaCirc();recalcula();mostraMedida();st('Peça colocada. Dica: "Mexer e medir" mostra a corrente dela.')}
const lpos=ev=>{const r=cv.getBoundingClientRect();return [(ev.clientX-r.left)/r.width*W,(ev.clientY-r.top)/r.height*H]};
let segura=null;
cv.addEventListener('pointerdown',ev=>{ev.preventDefault();const [x,y]=lpos(ev);const k=pontoPerto(x,y),p=pecaPerto(x,y);
  if(ferr==='mao'){if(p&&p.t==='bot'){p.ap=1;segura=p;ent.btn.A=1;if(rodando)S.log.push({t:S.t,k:'btn',b:'A',v:1});recalcula()}selP=p;mostraMedida();desenha();return}
  if(rodando&&ferr!=='mao'){st('Pare o programa para mudar a montagem.');return}
  if(ferr==='fio'){if(!k)return;if(!sel1){if(ocupado(k)){st('Esse furo já está ocupado.');return}sel1=k;st('Agora toque no outro ponto do fio.')}else if(sel1===k)sel1=null;else{if(ocupado(k)){st('Esse furo já está ocupado.');return}const f=P_F(sel1,k,corFio);circ.push(f);sel1=null;selP=f;salvaCirc();recalcula();mostraMedida();st('Fio ligado.')}desenha();return}
  if(ferr==='mov'){let pf=null,ip=-1,dm=8;for(const q of circ)if(q.t==='fio')q.a.forEach((k,i)=>{const [px,py]=ptXY(k);const d=Math.hypot(px-x,py-y);if(d<dm){dm=d;pf=q;ip=i}});
    if(pf){arr={p:pf,i:ip,orig:pf.a.slice()};selP=pf;st('Arraste a ponta do fio até outro furo e solte.')}else if(p){arr={p,i:-1,orig:p.a.slice(),x0:x,y0:y};selP=p;st('Arraste a peça até outro lugar da protoboard e solte.')}
    try{cv.setPointerCapture(ev.pointerId)}catch(e){}desenha();return}
  if(ferr==='apa'){if(p){circ=circ.filter(q=>q!==p);if(selP===p)selP=null;salvaCirc();recalcula();mostraMedida()}desenha();return}
  if(ferr==='gir'){if(p&&p.t!=='fio'){p.a.reverse();p.on=0;salvaCirc();recalcula();selP=p;mostraMedida()}desenha();return}
  if(k)coloca(ferr,k);desenha()});
let arr=null;
const livre=(k,p)=>k[0]==='p'||!circ.some(q=>q!==p&&q.a.includes(k));
function arrasta(x,y){if(!arr)return;const p=arr.p;
  if(arr.i>=0){const k=pontoPerto(x,y);if(k&&k!==p.a[1-arr.i]){p.a[arr.i]=k;hover=k}}
  else{const [ax,ay]=ptXY(arr.orig[0]);let m=null,d=1e9;for(let c=0;c<NC;c++)for(let r=0;r<10;r++){const q=Math.hypot(colX(c)-(ax+x-arr.x0),ROWY[r]-(ay+y-arr.y0));if(q<d){d=q;m=[c,r]}}
    const o=arr.orig[0].split(','),dc=m[0]-(+o[1]),dr=m[1]-(+o[2]);
    p.a=arr.orig.map(k=>{const q=k.split(',');return 'h,'+(+q[1]+dc)+','+(+q[2]+dr)})}
  desenha()}
function largaArr(){if(!arr)return;const p=arr.p,ok=p.a.every(k=>{const q=k.split(',');return q[0]==='p'||q[0]!=='h'||(+q[1]>=0&&+q[1]<NC&&+q[2]>=0&&+q[2]<10)})&&p.a.every(k=>livre(k,p));
  const mudou=p.a.join()!==arr.orig.join();
  if(!ok){p.a=arr.orig;st('Não dá para soltar aí: algum furo já está ocupado ou a peça sairia da protoboard.')}
  else if(mudou){p.on=0;st(p.t==='fio'?'Fio mudado de lugar.':'Peça mudada de lugar.')}
  arr=null;hover=null;if(ok&&mudou)salvaCirc();recalcula();mostraMedida();desenha()}
const solta=()=>{largaArr();if(segura){segura.ap=0;segura=null;ent.btn.A=0;if(rodando)S.log.push({t:S.t,k:'btn',b:'A',v:0});recalcula();if(selP)mostraMedida();if(!rodando)desenha()}};
cv.addEventListener('pointerup',solta);cv.addEventListener('pointerleave',()=>{solta();hover=null;if(!rodando)desenha()});cv.addEventListener('pointercancel',solta);
cv.addEventListener('pointermove',ev=>{const [x,y]=lpos(ev);if(arr){arrasta(x,y);return}const k=ferr==='mao'||ferr==='apa'||ferr==='gir'||ferr==='mov'?null:pontoPerto(x,y);if(k!==hover){hover=k;if(!rodando)desenha()}});
document.addEventListener('keydown',ev=>{const t=document.activeElement;if(ev.repeat||ev.ctrlKey||ev.metaKey||ev.altKey||(t&&/INPUT|TEXTAREA|SELECT/.test(t.tagName))||document.querySelector('.blocklyWidgetDiv input'))return;if(ev.key.toUpperCase()==='A')aperta('A',1)});
document.addEventListener('keyup',ev=>{if(ev.key.toUpperCase()==='A')aperta('A',0)});

/* ---------- guardar o circuito ---------- */
const chaveC=id=>'dc-mao0-circ-'+id;
let hist=[],ultimo='[]';
const fotoCirc=()=>JSON.stringify(circ.map(p=>{const q={...p};delete q.on;delete q.ap;delete q.iq;return q}));
function salvaCirc(){const j=fotoCirc();if(j!==ultimo){hist.push(ultimo);if(hist.length>100)hist.shift();ultimo=j}try{localStorage.setItem(chaveC(M.id),j)}catch(e){}const b=document.getElementById('bVolta');if(b)b.disabled=!hist.length}
function voltar(){if(rodando||!hist.length){if(rodando)st('Pare o programa para mudar a montagem.');return}ultimo=hist.pop();circ=JSON.parse(ultimo);selP=null;sel1=null;try{localStorage.setItem(chaveC(M.id),ultimo)}catch(e){}
  const b=document.getElementById('bVolta');if(b)b.disabled=!hist.length;recalcula();mostraMedida();desenha();st('Última ação desfeita.')}
document.addEventListener('keydown',ev=>{if((ev.ctrlKey||ev.metaKey)&&!ev.shiftKey&&ev.key.toLowerCase()==='z'&&!document.querySelector('.blocklyWidgetDiv input')){const t=document.activeElement;if(t&&/INPUT|TEXTAREA/.test(t.tagName))return;if(t&&t.closest&&t.closest('#blk'))return;ev.preventDefault();voltar()}});
function carregaCirc(){let x=null;try{x=localStorage.getItem(chaveC(M.id))}catch(e){}
  if(x){try{circ=JSON.parse(x)}catch(e){x=null}}if(!x){const c=typeof M.circ==='function'?M.circ():(M.circ||[]);circ=JSON.parse(JSON.stringify(c))}selP=null;sel1=null;hist=[];ultimo=fotoCirc()}
