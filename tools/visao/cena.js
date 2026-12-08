/* ===== cena.js · Laboratório da Visão: imagens de exemplo, cores, aprender com exemplos, pontos do corpo e som =====
   Tudo roda no navegador. A imagem tem 320 colunas (x de 0 a 319, da esquerda para a direita)
   e 240 linhas (y de 0 a 239, de cima para baixo). */
const IW=320,IH=240;
const src=document.createElement('canvas');src.width=IW;src.height=IH;
const sx=src.getContext('2d',{willReadFrequently:true});
function rng(seed){let a=seed>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function hsv(r,g,b){const mx=Math.max(r,g,b),mn=Math.min(r,g,b),d=mx-mn;let h=0;if(d){if(mx===r)h=((g-b)/d)%6;else if(mx===g)h=(b-r)/d+2;else h=(r-g)/d+4;h*=60;if(h<0)h+=360}return [Math.round(h)%360,mx?Math.round(d/mx*100):0,Math.round(mx/2.55)]}
/* ajustes livres (painel "Ajustes da cor") */
const AJ={sat:35,bri:25,tol:20,hue:25,min:20};
const CORES=['vermelho','laranja','amarelo','verde','azul','roxo','rosa','branco','cinza','preto'];
const FAIXA=[[345,15,'vermelho'],[15,40,'laranja'],[40,70,'amarelo'],[70,165,'verde'],[165,255,'azul'],[255,295,'roxo'],[295,345,'rosa']];
const RGB={vermelho:[214,40,40],laranja:[247,141,51],amarelo:[245,205,40],verde:[52,160,70],azul:[35,110,210],roxo:[128,60,170],rosa:[236,100,170],branco:[245,245,245],cinza:[140,140,140],preto:[25,25,25]};
function nomeHSV(h,s,v){if(v<AJ.bri)return 'preto';if(s<AJ.sat)return v>75?'branco':'cinza';for(const [a,b,n] of FAIXA){if(a>b?(h>=a||h<b):(h>=a&&h<b))return n}return 'vermelho'}
function difH(a,b){const d=Math.abs(a-b)%360;return d>180?360-d:d}
const css=c=>'rgb('+c.join(',')+')';
const mist=(c,k)=>c.map(v=>Math.max(0,Math.min(255,Math.round(v*k))));

/* ---------- análise da imagem ---------- */
const NPX=IW*IH,IDX={};CORES.forEach((c,i)=>IDX[c]=i+1);
let IMG=null;const NOM=new Uint8Array(NPX),HH=new Uint16Array(NPX),SS=new Uint8Array(NPX),VV=new Uint8Array(NPX);let cache={};
function analisa(){IMG=sx.getImageData(0,0,IW,IH).data;
  for(let i=0,j=0;i<NPX;i++,j+=4){const r=IMG[j],g=IMG[j+1],b=IMG[j+2],mx=r>g?(r>b?r:b):(g>b?g:b),mn=r<g?(r<b?r:b):(g<b?g:b),d=mx-mn;let h=0;
    if(d){if(mx===r)h=((g-b)/d)%6;else if(mx===g)h=(b-r)/d+2;else h=(r-g)/d+4;h*=60;if(h<0)h+=360}
    const s=mx?Math.round(d/mx*100):0,v=Math.round(mx/2.55);HH[i]=Math.round(h)%360;SS[i]=s;VV[i]=v;NOM[i]=IDX[nomeHSV(HH[i],s,v)]}
  cache={}}
function ehCor(i,cor){if(cor==='escolhida')return SS[i]>=AJ.sat&&VV[i]>=AJ.bri&&difH(HH[i],AJ.hue)<=AJ.tol;return NOM[i]===IDX[cor]}
function pixel(x,y){x=Math.max(0,Math.min(IW-1,Math.round(x)));y=Math.max(0,Math.min(IH-1,Math.round(y)));const j=(y*IW+x)*4;return IMG?[IMG[j],IMG[j+1],IMG[j+2]]:[0,0,0]}
function stats(cor){if(cache[cor])return cache[cor];const m=new Uint8Array(NPX);let n=0,sx_=0,sy_=0;
  for(let i=0;i<NPX;i++)if(ehCor(i,cor)){m[i]=1;n++;sx_+=i%IW;sy_+=(i/IW)|0}
  const blobs=[],fila=new Int32Array(NPX);
  for(let i=0;i<NPX;i++){if(m[i]!==1)continue;let a=0,b=0,x0=IW,y0=IH,x1=0,y1=0,cnt=0;fila[b++]=i;m[i]=2;
    while(a<b){const k=fila[a++],x=k%IW,y=(k/IW)|0;cnt++;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;
      if(x>0&&m[k-1]===1){m[k-1]=2;fila[b++]=k-1}if(x<IW-1&&m[k+1]===1){m[k+1]=2;fila[b++]=k+1}
      if(y>0&&m[k-IW]===1){m[k-IW]=2;fila[b++]=k-IW}if(y<IH-1&&m[k+IW]===1){m[k+IW]=2;fila[b++]=k+IW}}
    if(cnt>=AJ.min)blobs.push({x:x0,y:y0,w:x1-x0+1,h:y1-y0+1,n:cnt})}
  return cache[cor]={n,pct:n/NPX*100,x:n?sx_/n:null,y:n?sy_/n:null,blobs}}

/* ---------- desenho ---------- */
function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
function mesaFundo(c,seed){c.fillStyle='#d9dde4';c.fillRect(0,0,IW,IH);const r=rng(seed);c.fillStyle='rgba(120,130,150,.08)';for(let i=0;i<60;i++)c.fillRect(r()*IW,r()*IH,30+r()*60,1.2)}
function bola(c,x,y,rad,cor){const g=c.createRadialGradient(x-rad*.35,y-rad*.35,rad*.1,x,y,rad);g.addColorStop(0,css(mist(cor,1.12)));g.addColorStop(1,css(mist(cor,.8)));c.fillStyle=g;c.beginPath();c.arc(x,y,rad,0,7);c.fill()}
function sombra(c,x,y,w){c.fillStyle='rgba(40,45,60,.25)';c.beginPath();c.ellipse(x,y,w,w*.25,0,0,7);c.fill()}

/* robô (estado mexido pelos blocos) */
const R={ang:0,vg:0,va:0,x:0,y:0,led:null,fala:'',falaT:-9,tampa:null,tampaT:-9,bE:0,bD:0,ajuda:false,ajudaT:-9};
function zeraRobo(){Object.assign(R,{ang:0,vg:0,va:0,x:0,y:0,led:null,fala:'',falaT:-9,tampa:null,tampaT:-9,bE:0,bD:0,ajuda:false,ajudaT:-9})}

/* ---------- cenas de imagem (Livro 1) ---------- */
function segmentos(seed,total,a,b){const r=rng(seed),out=[];let t=0,k=0;while(t<total){const d=a+r()*(b-a);out.push([t,t+d,k++,r()]);t+=d}return out}
const seg=(L,t)=>L.find(s=>t>=s[0]&&t<s[1])||L[L.length-1];
const CENAS={};
CENAS.cartoes={nome:'Cartões coloridos',tipo:'img',fim:24,seq:['vermelho','verde','azul','amarelo','vermelho','azul','laranja','verde'],
  verdade(t){const n=this.seq.length;return {cor:this.seq[((Math.floor(t/3)%n)+n)%n]}},
  desenha(c,t){mesaFundo(c,3);const cor=this.verdade(t).cor;c.save();c.translate(160,120);c.rotate(Math.sin(t*1.3)*.05);
    c.fillStyle='rgba(40,45,60,.2)';rr(c,-92,-62,190,134,10);c.fill();c.fillStyle='#fafafa';rr(c,-95,-67,190,134,10);c.fill();
    const g=c.createLinearGradient(-80,-55,80,55);g.addColorStop(0,css(mist(RGB[cor],1.05)));g.addColorStop(1,css(mist(RGB[cor],.9)));c.fillStyle=g;rr(c,-82,-54,164,108,6);c.fill();c.restore()}};
CENAS.semaforo={nome:'Semáforo da rua',tipo:'img',fim:28,
  verdade(t){const p=t%9.5;return {luz:p<4?'verde':p<5.5?'amarelo':'vermelho'}},
  desenha(c,t){const g=c.createLinearGradient(0,0,0,IH);g.addColorStop(0,'#aac9e6');g.addColorStop(1,'#dfe8f0');c.fillStyle=g;c.fillRect(0,0,IW,IH);
    c.fillStyle='#8d939c';c.fillRect(0,190,IW,50);c.fillStyle='#b9bec6';c.fillRect(0,182,IW,10);
    c.fillStyle='#c5cad1';for(let i=0;i<4;i++)c.fillRect(20+i*80,60+((i*37)%40),50,122-((i*37)%40));
    c.fillStyle='#4a4f57';c.fillRect(205,110,8,80);c.fillStyle='#1e1e1e';rr(c,186,20,46,100,8);c.fill();
    const L=this.verdade(t).luz;[['vermelho',40],['amarelo',70],['verde',100]].forEach(([n,y])=>{const on=n===L;
      c.fillStyle=on?css(n==='amarelo'?[250,200,30]:n==='verde'?[40,200,80]:[235,40,35]):(n==='vermelho'?'#3c1414':n==='amarelo'?'#3a3410':'#12331a');c.beginPath();c.arc(209,y,12,0,7);c.fill();
      if(on){c.fillStyle='rgba(255,255,255,.35)';c.beginPath();c.arc(205,y-4,4,0,7);c.fill()}})}};
CENAS.mesa={nome:'Mesa com a laranja',tipo:'img',fim:30,_s:null,
  segs(){return this._s||(this._s=segmentos(11,60,1.8,4))},
  verdade(t){const s=seg(this.segs(),t);return {tem:s[2]%2===1,x:40+s[3]*240}},
  desenha(c,t){mesaFundo(c,5);sombra(c,70,178,26);c.fillStyle=css(RGB.azul);c.fillRect(48,128,46,46);c.fillStyle=css(mist(RGB.azul,1.15));c.fillRect(48,128,46,8);
    sombra(c,250,190,20);c.fillStyle=css(RGB.verde);rr(c,234,140,34,48,6);c.fill();
    const v=this.verdade(t);if(v.tem){const x=Math.max(120,Math.min(200,v.x));sombra(c,x,152,18);bola(c,x,130,20,RGB.laranja);c.fillStyle='#2e7d32';c.beginPath();c.ellipse(x+4,110,6,3,-.5,0,7);c.fill()}}};
CENAS.bola={nome:'Bola laranja na sala (o robô gira a câmera)',tipo:'img',fim:40,PXG:5,
  phi(t){return 35*Math.sin(.4*t)+15*Math.sin(1.1*t+.7)},
  verdade(t){const x=160+(this.phi(t)-R.ang)*this.PXG;return {x:x-160,vis:x>-20&&x<IW+20}},
  desenha(c,t){c.fillStyle='#e3e5ea';c.fillRect(0,0,IW,170);c.fillStyle='#c9ccd3';c.fillRect(0,170,IW,70);
    c.fillStyle='#b4b8c1';for(let a=-180;a<=180;a+=15){const x=160+(a-R.ang)*this.PXG;if(x>-10&&x<IW+10)c.fillRect(x-1.5,0,3,170)}
    const xb=160+(60-R.ang)*this.PXG;if(xb>-40&&xb<IW+40){c.fillStyle=css(RGB.azul);c.fillRect(xb-20,135,40,40)}
    const x=160+(this.phi(t)-R.ang)*this.PXG;sombra(c,x,188,20);bola(c,x,165,22,RGB.laranja)}};
CENAS.doces={nome:'Doces na mesa (muda a cada 4 s)',tipo:'img',fim:24,
  rodada(k){const r=rng(100+k),n=2+Math.floor(r()*6),outros=3+Math.floor(r()*4),L=[],cores=['amarelo','azul','verde'];
    const tenta=(cor)=>{for(let q=0;q<200;q++){const x=20+r()*280,y=20+r()*200;if(L.every(o=>Math.hypot(o.x-x,o.y-y)>27)){L.push({x,y,cor});return}}};
    for(let i=0;i<n;i++)tenta('vermelho');for(let i=0;i<outros;i++)tenta(cores[i%3]);return {n:L.filter(o=>o.cor==='vermelho').length,L}},
  verdade(t){const k=Math.floor(t/4);return {k,n:this.rodada(k).n}},
  desenha(c,t){mesaFundo(c,7);const R_=this.rodada(Math.floor(t/4));for(const o of R_.L){sombra(c,o.x,o.y+10,10);bola(c,o.x,o.y,11,RGB[o.cor])}}};
CENAS.pixels={nome:'Imagem de 8 × 6 quadradinhos',tipo:'img',fim:9999,
  arte:['..oooo..','.o.oo.o.','.oooooo.','..o..o..','.bbbbbb.','bb.bb.bb'],
  verdade(){return {}},
  desenha(c){const P={'.':[245,245,245],o:RGB.laranja,b:[14,35,84]};this.arte.forEach((l,y)=>[...l].forEach((ch,x)=>{c.fillStyle=css(P[ch]);c.fillRect(x*40,y*40,40,40)}))}};

/* ---------- Livro 2: esteira de reciclagem e roupas ---------- */
const ITENS=[
 {n:'garrafa PET',c:'plástico',d(c,r){const g=c.createLinearGradient(-22,0,22,0);g.addColorStop(0,'rgb(140,190,228)');g.addColorStop(.5,'rgb(200,228,246)');g.addColorStop(1,'rgb(120,175,220)');c.fillStyle=g;rr(c,-20,-36,40,78,12);c.fill();c.fillRect(-9,-50,18,16);c.fillStyle='rgb(30,90,200)';c.fillRect(-10,-58,20,9);c.fillStyle='rgba(255,255,255,.7)';c.fillRect(-12,-28,5,52)}},
 {n:'copo descartável',c:'plástico',d(c){c.fillStyle='rgb(232,236,244)';c.beginPath();c.moveTo(-28,-36);c.lineTo(28,-36);c.lineTo(19,40);c.lineTo(-19,40);c.closePath();c.fill();c.strokeStyle='rgb(205,212,228)';c.lineWidth=2;for(let i=-20;i<=20;i+=10){c.beginPath();c.moveTo(i*1.2,-34);c.lineTo(i*.8,38);c.stroke()}}},
 {n:'frasco de xampu',c:'plástico',d(c){const g=c.createLinearGradient(-24,0,24,0);g.addColorStop(0,'rgb(214,86,150)');g.addColorStop(.45,'rgb(244,140,195)');g.addColorStop(1,'rgb(200,80,140)');c.fillStyle=g;rr(c,-24,-30,48,74,16);c.fill();c.fillStyle='rgb(250,250,250)';c.fillRect(-8,-46,16,17);c.fillStyle='rgba(255,255,255,.75)';c.fillRect(-15,-22,5,50)}},
 {n:'jornal',c:'papel',d(c){c.fillStyle='rgb(214,212,204)';c.fillRect(-46,-38,92,76);c.fillStyle='rgb(70,70,70)';c.fillRect(-40,-32,80,8);c.fillStyle='rgb(110,110,108)';for(let y=-18;y<34;y+=5){c.fillRect(-40,y,36,2);c.fillRect(4,y,36,2)}}},
 {n:'caixa de papelão',c:'papel',d(c){c.fillStyle='rgb(178,134,86)';c.fillRect(-44,-34,88,68);c.strokeStyle='rgb(140,100,60)';c.lineWidth=2;c.strokeRect(-44,-34,88,68);c.beginPath();c.moveTo(-44,-10);c.lineTo(44,-10);c.stroke();c.fillStyle='rgb(206,176,120)';c.fillRect(-8,-34,16,68)}},
 {n:'folha de caderno',c:'papel',d(c){c.fillStyle='rgb(246,246,240)';c.fillRect(-36,-46,72,92);c.strokeStyle='rgb(120,160,220)';c.lineWidth=1.5;for(let y=-34;y<44;y+=7){c.beginPath();c.moveTo(-36,y);c.lineTo(36,y);c.stroke()}c.strokeStyle='rgb(220,80,80)';c.beginPath();c.moveTo(-24,-46);c.lineTo(-24,46);c.stroke()}},
 {n:'lata de alumínio',c:'metal',d(c){const g=c.createLinearGradient(-24,0,24,0);[[0,'rgb(120,124,132)'],[.25,'rgb(240,242,246)'],[.4,'rgb(170,174,182)'],[.7,'rgb(225,228,234)'],[1,'rgb(110,114,122)']].forEach(([a,b])=>g.addColorStop(a,b));c.fillStyle=g;rr(c,-24,-40,48,80,6);c.fill();c.fillStyle='rgb(200,40,40)';c.fillRect(-24,-10,48,18)}},
 {n:'lata de conserva',c:'metal',d(c){const g=c.createLinearGradient(-30,0,30,0);[[0,'rgb(128,130,136)'],[.3,'rgb(246,246,248)'],[.55,'rgb(160,162,168)'],[.8,'rgb(230,231,235)'],[1,'rgb(120,122,128)']].forEach(([a,b])=>g.addColorStop(a,b));c.fillStyle=g;c.fillRect(-30,-30,60,62);c.strokeStyle='rgba(90,92,98,.6)';c.lineWidth=2;for(let y=-24;y<30;y+=9){c.beginPath();c.moveTo(-30,y);c.lineTo(30,y);c.stroke()}}},
 {n:'tampa de metal',c:'metal',d(c){const g=c.createRadialGradient(-8,-8,4,0,0,34);g.addColorStop(0,'rgb(250,248,240)');g.addColorStop(.5,'rgb(196,188,150)');g.addColorStop(1,'rgb(140,132,100)');c.fillStyle=g;c.beginPath();c.arc(0,0,34,0,7);c.fill();c.strokeStyle='rgb(240,236,220)';c.lineWidth=3;c.beginPath();c.arc(0,0,26,0,7);c.stroke()}},
 {n:'casca de banana',c:'orgânico',d(c){c.fillStyle='rgb(238,198,48)';c.beginPath();c.moveTo(-46,-6);c.quadraticCurveTo(0,40,46,-10);c.quadraticCurveTo(0,18,-46,-6);c.fill();c.beginPath();c.moveTo(-10,10);c.quadraticCurveTo(-30,40,-20,46);c.lineTo(-12,20);c.fill();c.fillStyle='rgb(120,80,30)';[[-20,6],[8,12],[24,2],[-34,-2]].forEach(([x,y])=>{c.beginPath();c.arc(x,y,3,0,7);c.fill()})}},
 {n:'maçã',c:'orgânico',d(c){bola(c,0,4,34,[200,36,40]);c.fillStyle='rgb(110,70,30)';c.fillRect(-2,-40,4,14);c.fillStyle='rgb(60,140,50)';c.beginPath();c.ellipse(10,-34,10,5,-.4,0,7);c.fill()}},
 {n:'folhas de alface',c:'orgânico',d(c){[[-14,-6,'rgb(90,170,60)'],[14,-4,'rgb(120,190,80)'],[0,10,'rgb(70,150,50)']].forEach(([x,y,f])=>{c.fillStyle=f;c.beginPath();c.ellipse(x,y,26,18,x/30,0,7);c.fill()});c.strokeStyle='rgb(190,230,160)';c.lineWidth=2;c.beginPath();c.moveTo(0,-10);c.lineTo(0,24);c.stroke()}},
 {n:'caixa de leite longa vida',c:'mista',d(c){c.fillStyle='rgb(244,244,246)';c.fillRect(-30,-44,60,88);c.fillStyle='rgb(40,100,200)';c.fillRect(-30,-8,60,24);c.fillStyle='rgb(200,202,208)';c.beginPath();c.moveTo(-30,-44);c.lineTo(0,-56);c.lineTo(30,-44);c.fill();c.fillStyle='rgb(235,236,240)';c.fillRect(-6,-36,12,8)}}
];
let CLASSES=['plástico','papel','metal','orgânico'];
function desenhaItem(c,item,r,x=160,y=120){c.save();c.translate(x,y);c.rotate((r()-.5)*.8);const k=.85+r()*.25;c.scale(k,k);sombra(c,0,44,34);item.d(c,r);c.restore()}
function esteiraFundo(c,t){c.fillStyle='#4a4d55';c.fillRect(0,0,IW,IH);c.fillStyle='#3b3e45';c.fillRect(0,30,IW,180);c.fillStyle='#55585f';for(let x=-40+((t*30)%40);x<IW;x+=40)c.fillRect(x,30,3,180);c.fillStyle='#2b2d33';c.fillRect(0,26,IW,6);c.fillRect(0,208,IW,6)}
const SLOT=4;
CENAS.esteira={nome:'Esteira da reciclagem (um item a cada 4 s)',tipo:'img',fim:44,semMista:true,seed:21,
  ordem(k){const r=rng(this.seed*1000+k),L=ITENS.filter(i=>this.semMista?i.c!=='mista':true);return L[Math.floor(r()*L.length)]},
  verdade(t){const k=Math.floor(t/SLOT),f=t-k*SLOT;const it=this.ordem(k);return {k,item:it.n,classe:it.c,pronto:f>.8}},
  desenha(c,t){esteiraFundo(c,t);const k=Math.floor(t/SLOT),f=t-k*SLOT,x=f<.6?-60+220*(f/.6):f>SLOT-.5?160+400*(f-(SLOT-.5)):160;desenhaItem(c,this.ordem(k),rng(7000+k+this.seed*13),x,120)}};
CENAS.duvida=Object.assign({},CENAS.esteira,{nome:'Esteira com itens difíceis',semMista:false,seed:33,
  ordem(k){const L=[8,12,0,9,12,4,6,12,10,1];return ITENS[L[k%L.length]]}});
/* roupas: as duas cores podem ser escolhidas livremente */
const LOOKS=[[[35,110,210],[230,120,40]],[[214,40,40],[52,160,70]],[[245,205,40],[128,60,170]],[[120,200,90],[30,110,60]],[[240,240,240],[50,80,140]],[[236,100,170],[230,120,40]],[[100,170,230],[20,40,100]],[[247,141,51],[35,80,170]]];
const MODA={auto:true,cima:[35,110,210],baixo:[230,120,40]};
function regraModa(a,b){const A=hsv(...a),B=hsv(...b);if(A[1]<AJ.sat||B[1]<AJ.sat||A[2]<AJ.bri||B[2]<AJ.bri)return true;const d=difH(A[0],B[0]);return d<=40||d>=150}
CENAS.roupas={nome:'Roupas para combinar',tipo:'img',fim:32,
  look(t){if(!MODA.auto)return [MODA.cima,MODA.baixo];return LOOKS[Math.floor(t/4)%LOOKS.length]},
  verdade(t){const [a,b]=this.look(t);return {k:Math.floor(t/4),combina:regraModa(a,b)}},
  desenha(c,t){c.fillStyle='#e6e3df';c.fillRect(0,0,IW,IH);c.fillStyle='#d2cdc6';c.fillRect(0,200,IW,40);const [a,b]=this.look(t);
    c.fillStyle='rgb(205,150,115)';c.beginPath();c.arc(160,34,20,0,7);c.fill();c.fillRect(153,50,14,10);
    c.fillStyle=css(a);rr(c,124,58,72,78,12);c.fill();c.save();c.translate(124,64);c.rotate(.25);rr(c,-16,0,18,64,8);c.fill();c.restore();c.save();c.translate(196,64);c.rotate(-.25);rr(c,-2,0,18,64,8);c.fill();c.restore();
    c.fillStyle='rgb(205,150,115)';c.beginPath();c.arc(106,128,7,0,7);c.arc(214,128,7,0,7);c.fill();
    c.fillStyle=css(b);c.fillRect(128,134,64,14);c.fillRect(128,140,29,62);c.fillRect(163,140,29,62);c.fillStyle='#2a2a2e';rr(c,124,200,36,12,5);c.fill();rr(c,160,200,36,12,5);c.fill()}};
/* medidas usadas pelo "aprender com exemplos": cor média, textura e reflexo do centro da imagem */
function medidas(){if(!IMG)return null;let n=0,r=0,g=0,b=0,tex=0,ref=0;for(let y=60;y<180;y+=2)for(let x=100;x<220;x+=2){const i=y*IW+x;if(SS[i]<18&&VV[i]<40)continue;
    const j=i*4;n++;r+=IMG[j];g+=IMG[j+1];b+=IMG[j+2];tex+=Math.abs(VV[i]-VV[i+2]);if(VV[i]>92&&SS[i]<12)ref++}
  if(n<40)return null;return {vermelho:Math.round(r/n),verde:Math.round(g/n),azul:Math.round(b/n),textura:Math.round(tex/n*10)/10,reflexo:Math.round(ref/n*1000)/10,tamanho:Math.round(n/3600*100)}}
function roupa(parte){let r=0,g=0,b=0,n=0;const [y0,y1]=parte==='cima'?[75,125]:[150,195];for(let y=y0;y<y1;y+=2)for(let x=135;x<186;x+=2){const j=(y*IW+x)*4;r+=IMG[j];g+=IMG[j+1];b+=IMG[j+2];n++}
  const c=[r/n,g/n,b/n].map(Math.round),q=hsv(...c);return {rgb:c,matiz:q[0],sat:q[1],bri:q[2]}}

/* ---------- Livro 3: pontos do corpo (numeração do MediaPipe Pose, 33 pontos) ---------- */
const PONTOS=['nariz','olho esq. (dentro)','olho esquerdo','olho esq. (fora)','olho dir. (dentro)','olho direito','olho dir. (fora)','orelha esquerda','orelha direita','boca (esq.)','boca (dir.)',
 'ombro esquerdo','ombro direito','cotovelo esquerdo','cotovelo direito','punho esquerdo','punho direito','mindinho esq.','mindinho dir.','indicador esq.','indicador dir.','polegar esq.','polegar dir.',
 'quadril esquerdo','quadril direito','joelho esquerdo','joelho direito','tornozelo esquerdo','tornozelo direito','calcanhar esq.','calcanhar dir.','ponta do pé esq.','ponta do pé dir.'];
const ANGS={'joelho esquerdo':[23,25,27],'joelho direito':[24,26,28],'cotovelo esquerdo':[11,13,15],'cotovelo direito':[12,14,16],'ombro esquerdo':[23,11,13],'ombro direito':[24,12,14],'quadril esquerdo':[11,23,25],'quadril direito':[12,24,26]};
const LIG=[[11,12],[11,13],[13,15],[12,14],[14,16],[11,23],[12,24],[23,24],[23,25],[25,27],[24,26],[26,28],[27,29],[29,31],[27,31],[28,30],[30,32],[28,32],[15,17],[15,19],[15,21],[16,18],[16,20],[16,22],[0,2],[0,5],[2,7],[5,8],[9,10]];
function angulo3(a,b,c){const v1=[a.x-b.x,a.y-b.y],v2=[c.x-b.x,c.y-b.y],n=Math.hypot(...v1)*Math.hypot(...v2);if(!n)return 0;return Math.acos(Math.max(-1,Math.min(1,(v1[0]*v2[0]+v1[1]*v2[1])/n)))*180/Math.PI}
const rad=g=>g*Math.PI/180,P=(x,y)=>({x,y,v:1});
function rostoMaos(L,nx,ny,dir){/* dir: 1 = de frente, 2 = de lado (olhando para a direita) */
  if(dir===1){L[0]=P(nx,ny);L[1]=P(nx-4,ny-6);L[2]=P(nx-7,ny-6);L[3]=P(nx-10,ny-6);L[4]=P(nx+4,ny-6);L[5]=P(nx+7,ny-6);L[6]=P(nx+10,ny-6);L[7]=P(nx-16,ny-3);L[8]=P(nx+16,ny-3);L[9]=P(nx-5,ny+8);L[10]=P(nx+5,ny+8)}
  else{L[0]=P(nx,ny);for(const i of [1,2,3,4,5,6])L[i]=P(nx-4-(i%3),ny-6);L[7]=P(nx-14,ny-3);L[8]=P(nx-12,ny-3);L[9]=P(nx-2,ny+8);L[10]=P(nx-1,ny+8)}
  for(const [w,a,b,c] of [[15,17,19,21],[16,18,20,22]]){const p=L[w],e=L[w-2],dx=p.x-e.x,dy=p.y-e.y,n=Math.hypot(dx,dy)||1;L[a]=P(p.x+dx/n*9-dy/n*3,p.y+dy/n*9+dx/n*3);L[b]=P(p.x+dx/n*11,p.y+dy/n*11);L[c]=P(p.x+dx/n*6+dy/n*5,p.y+dy/n*6-dx/n*5)}}
function corpoLado(K,lean,braco){/* de lado, olhando para a direita (+x); K = ângulo do joelho */
  const L=[],ank=P(150,218),a=rad((180-K)*.42),knee=P(ank.x+47*Math.sin(a),ank.y-47*Math.cos(a)),ua=Math.atan2(Math.cos(a),-Math.sin(a))+rad(K),hip=P(knee.x+49*Math.cos(ua),knee.y+49*Math.sin(ua)),
    ln=rad(lean),sh=P(hip.x+62*Math.sin(ln),hip.y-62*Math.cos(ln)),b=rad(braco),el=P(sh.x+30*Math.cos(b),sh.y+30*Math.sin(b)),wr=P(el.x+28*Math.cos(b-.15),el.y+28*Math.sin(b-.15));
  const o=1.5;[[11,sh],[13,el],[15,wr],[23,hip],[25,knee],[27,ank]].forEach(([i,p])=>{L[i]=P(p.x-o,p.y);L[i+1]=P(p.x+o,p.y)});
  L[29]=P(ank.x-9,ank.y+6);L[30]=P(ank.x-8,ank.y+6);L[31]=P(ank.x+19,ank.y+8);L[32]=P(ank.x+20,ank.y+8);
  rostoMaos(L,sh.x+Math.sin(ln)*22+9,sh.y-Math.cos(ln)*22-3,2);return L}
function corpoFrente(aE,aD,pE,pD){/* de frente, como num espelho: o lado esquerdo da pessoa aparece à esquerda da imagem */
  const L=[],sE=P(140,84),sD=P(180,84),hE=P(149,142),hD=P(171,142),A=[rad(aE),rad(aD)],B=[rad(pE),rad(pD)];
  L[11]=sE;L[12]=sD;L[23]=hE;L[24]=hD;
  L[13]=P(sE.x-36*Math.sin(A[0]),sE.y+36*Math.cos(A[0]));L[15]=P(L[13].x-33*Math.sin(A[0]*1.04),L[13].y+33*Math.cos(A[0]*1.04));
  L[14]=P(sD.x+36*Math.sin(A[1]),sD.y+36*Math.cos(A[1]));L[16]=P(L[14].x+33*Math.sin(A[1]*1.04),L[14].y+33*Math.cos(A[1]*1.04));
  L[25]=P(hE.x-34*Math.sin(B[0]),hE.y+34*Math.cos(B[0]));L[27]=P(L[25].x-34*Math.sin(B[0]),L[25].y+34*Math.cos(B[0]));
  L[26]=P(hD.x+34*Math.sin(B[1]),hD.y+34*Math.cos(B[1]));L[28]=P(L[26].x+34*Math.sin(B[1]),L[26].y+34*Math.cos(B[1]));
  L[29]=P(L[27].x+2,L[27].y+6);L[30]=P(L[28].x-2,L[28].y+6);L[31]=P(L[27].x-6,L[27].y+9);L[32]=P(L[28].x+6,L[28].y+9);
  rostoMaos(L,160,52,1);return L}
function desenhaPessoa(c,L,fundo){c.fillStyle=fundo||'#e7ebf0';c.fillRect(0,0,IW,IH);c.fillStyle='#cfd5de';c.fillRect(0,214,IW,26);c.fillStyle='#9aa6b8';rr(c,10,10,60,40,4);c.fill();
  const seg=(i,j,w,cor)=>{c.strokeStyle=cor;c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(L[i].x,L[i].y);c.lineTo(L[j].x,L[j].y);c.stroke()};
  const pele='rgb(205,150,115)',cal='rgb(40,52,90)',cam='rgb(60,130,190)';
  seg(24,26,15,cal);seg(26,28,13,cal);seg(23,25,15,cal);seg(25,27,13,cal);seg(28,32,8,'#222');seg(27,31,8,'#222');
  c.fillStyle=cam;c.beginPath();c.moveTo(L[11].x,L[11].y-4);c.lineTo(L[12].x,L[12].y-4);c.lineTo(L[24].x+4,L[24].y);c.lineTo(L[23].x-4,L[23].y);c.closePath();c.fill();
  c.strokeStyle=cam;c.lineWidth=18;c.lineJoin='round';c.beginPath();c.moveTo(L[11].x,L[11].y);c.lineTo(L[12].x,L[12].y);c.lineTo(L[24].x,L[24].y);c.lineTo(L[23].x,L[23].y);c.closePath();c.stroke();
  seg(12,14,11,cam);seg(14,16,9,pele);seg(11,13,11,cam);seg(13,15,9,pele);
  c.fillStyle=pele;c.beginPath();c.arc(L[15].x,L[15].y,6,0,7);c.arc(L[16].x,L[16].y,6,0,7);c.fill();
  const hx=(L[7].x+L[8].x)/2*.6+L[0].x*.4,hy=L[0].y-6;c.beginPath();c.arc(hx,hy,15,0,7);c.fill();c.fillStyle='#3a2a20';c.beginPath();c.arc(hx,hy-5,15,Math.PI,0);c.fill()}
const s2=x=>Math.sin(Math.PI*x)**2;
CENAS.agacha={nome:'Agachamentos de lado (bons e rasos)',tipo:'pose',reps:[88,96,135,85,140,92,125],dur:3.2,
  get fim(){return this.reps.length*this.dur+2},
  estado(t){const k=Math.floor(t/this.dur),f=(t-k*this.dur)/this.dur;if(k>=this.reps.length)return {K:176,k,bons:this.reps.filter(r=>r<=100).length};
    const K=176-(176-this.reps[k])*s2(Math.min(1,f/.85));return {K,k,bons:this.reps.slice(0,k+(f>.5?1:0)).filter(r=>r<=100).length}},
  verdade(t){return this.estado(t)},
  pontos(t){const e=this.estado(t),d=(176-e.K)/90;return corpoLado(e.K,6+(176-e.K)*.45,85-95*d)}};
CENAS.polichinelo={nome:'Polichinelos de frente',tipo:'pose',reps:[1,1,1,.55,1,1],dur:1.8,
  get fim(){return this.reps.length*this.dur+2},
  estado(t){const k=Math.floor(t/this.dur),f=(t-k*this.dur)/this.dur,m=k<this.reps.length?this.reps[k]:0,p=s2(f)*m;return {p,k,bons:this.reps.slice(0,Math.min(k+(f>.5?1:0),this.reps.length)).filter(r=>r===1).length}},
  verdade(t){return this.estado(t)},
  pontos(t){const p=this.estado(t).p;return corpoFrente(12+160*p,12+160*p,4+22*p,4+22*p)}};
CENAS.bracos={nome:'Braços mexendo de frente',tipo:'pose',fim:40,
  ang(t){return [90+78*Math.sin(.9*t),90+78*Math.sin(.65*t+1.3)]},
  verdade(t){const [a,b]=this.ang(t),L=this.pontos(t);return {aE:a,aD:b,maoE:L[15].y<L[0].y,maoD:L[16].y<L[0].y}},
  pontos(t){const [a,b]=this.ang(t);return corpoFrente(a,b,6,6)}};
CENAS.postura={nome:'Postura de lado (reta ou curvada)',tipo:'pose',fim:30,_s:null,
  segs(){return this._s||(this._s=segmentos(41,60,2,4))},
  lean(t){const s=seg(this.segs(),t);return s[2]%2?30:4},
  verdade(t){return {curvado:this.lean(t)>15}},
  pontos(t){const s=seg(this.segs(),t),alvo=s[2]%2?30:4,ant=s[2]%2?4:30,f=Math.min(1,(t-s[0])/.5);return corpoLado(176,ant+(alvo-ant)*f,88)}};

/* ---------- Livro 4: som ---------- */
const FS=16000,NS=1024;
function fft(re,im){const n=re.length;for(let i=1,j=0;i<n;i++){let b=n>>1;for(;j&b;b>>=1)j^=b;j^=b;if(i<j){[re[i],re[j]]=[re[j],re[i]];[im[i],im[j]]=[im[j],im[i]]}}
  for(let len=2;len<=n;len<<=1){const a=-2*Math.PI/len,wr=Math.cos(a),wi=Math.sin(a);for(let i=0;i<n;i+=len){let xr=1,xi=0;for(let j=0;j<len/2;j++){const u=i+j,v=u+len/2,tr=re[v]*xr-im[v]*xi,ti=re[v]*xi+im[v]*xr;re[v]=re[u]-tr;im[v]=im[u]-ti;re[u]+=tr;im[u]+=ti;const nx=xr*wr-xi*wi;xi=xr*wi+xi*wr;xr=nx}}}}
const SOM={onda:new Float32Array(NS),esp:new Float32Array(NS/2),vol:0,freq:0,fs:FS};
function analisaSom(buf,fs){const n=buf.length;let s=0;for(let i=0;i<n;i++)s+=buf[i]*buf[i];const rms=Math.sqrt(s/n);
  SOM.onda=buf;SOM.fs=fs;SOM.vol=Math.round(100*Math.min(1,Math.sqrt(rms/.5)));
  const re=new Float32Array(n),im=new Float32Array(n);for(let i=0;i<n;i++)re[i]=buf[i]*(.5-.5*Math.cos(2*Math.PI*i/(n-1)));fft(re,im);
  const esp=new Float32Array(n/2);let mx=0,k=0;for(let i=2;i<n/2;i++){esp[i]=Math.hypot(re[i],im[i]);if(esp[i]>mx){mx=esp[i];k=i}}SOM.esp=esp;
  if(SOM.vol<12||!k){SOM.freq=0;return}const a=esp[k-1],b=esp[k],c=esp[k+1]||0,d=(a-c)/(2*(a-2*b+c)||1);SOM.freq=Math.round((k+d)*fs/n)}
let semente=1;const ruido=()=>{semente=(semente*16807)%2147483647;return semente/1073741823.5-1};
function sinal(t,tons,ruidoA){const b=new Float32Array(NS);for(let i=0;i<NS;i++){const tt=t+i/FS;let v=0;for(const [f,a] of tons)v+=a*Math.sin(2*Math.PI*f*tt);b[i]=v+ruidoA*ruido()+.002*ruido()}return b}
CENAS.pulsos={nome:'Bipes fortes e fracos',tipo:'som',fim:24,_s:null,
  segs(){return this._s||(this._s=segmentos(51,60,.9,2.2))},
  verdade(t){const s=seg(this.segs(),t);return {alto:s[2]%2===0,tom:440,amp:s[2]%2===0?.45:.02}},
  quadro(t){const v=this.verdade(t);return sinal(t,[[440,v.amp]],0)}};
CENAS.palmas={nome:'Palmas (conte quantas)',tipo:'som',fim:12,bat:[1,1.6,2.2,4.5,5,5.5,6,6.5,9,9.5],
  verdade(t){return {n:this.bat.filter(b=>b<=t).length,ruido:this.bat.some(b=>t>=b&&t<b+.07)?.8:0}},
  quadro(t){let a=0;for(const b of this.bat)if(t>=b-.03&&t<b+.09)a=Math.max(a,.9*Math.exp(-Math.max(0,t-b)/.03));return sinal(t,[],a)}};
CENAS.tons={nome:'Assobios graves e agudos',tipo:'som',fim:24,L:[[0,2,300],[2,3,0],[3,5,1200],[5,6,0],[6,8,1200],[8,9,0],[9,11,300],[11,12,0],[12,14,300],[14,15,0],[15,17,1200],[17,18,0],[18,20,300],[20,24,0]],
  verdade(t){const s=this.L.find(q=>t>=q[0]&&t<q[1])||[0,0,0];return {tipo:s[2]===0?'silêncio':s[2]<700?'grave':'agudo',tom:s[2],amp:s[2]?.4:0,desde:s[0]}},
  quadro(t){const v=this.verdade(t);return sinal(t,v.tom?[[v.tom,.4],[v.tom*2,.05]]:[],0)}};
function fala(t,ini){const u=t-ini;if(u<0||u>.7)return null;const e=Math.sin(Math.PI*u/.7)*(0.6+0.4*Math.abs(Math.sin(2*Math.PI*4*u)));return [[220,.18*e],[520,.22*e],[1500,.12*e],[2500,.05*e]]}
CENAS.comandos={nome:'Comandos falados para o robô',tipo:'som',fim:20,pal:[[1,'frente'],[4.5,'esquerda'],[8,'frente'],[11.5,'direita'],[15,'pare']],
  verdade(t){let p=null;for(const q of this.pal)if(t>=q[0])p=q;return {pal:p?p[1]:'',desde:p?p[0]:0,ouvindo:this.pal.find(q=>t>=q[0]&&t<q[0]+.7)}},
  palavra(t){const q=this.pal.find(q=>t>=q[0]+.7&&t<q[0]+.7+1/60+1e-9);return q?q[1]:null},
  quadro(t){let tons=[];for(const q of this.pal){const f=fala(t,q[0]);if(f)tons=f}return sinal(t,tons,tons.length?.04:0)}};
CENAS.assistente={nome:'Pedidos ao assistente da turma',tipo:'som',fim:16,pal:[[1,'bom dia'],[6,'que horas são'],[11,'obrigado']],
  verdade(t){let p=null;for(const q of this.pal)if(t>=q[0])p=q;return {pal:p?p[1]:'',desde:p?p[0]:0}},
  palavra:CENAS.comandos.palavra,quadro:CENAS.comandos.quadro};
CENAS.gerador={nome:'Gerador de som (você escolhe)',tipo:'som',fim:9999,G:{f:440,v:40,forma:'seno'},
  verdade(){return {tom:this.G.f,amp:this.G.v/100*.5}},
  quadro(t){const G=this.G,a=G.v/100*.5,b=new Float32Array(NS);for(let i=0;i<NS;i++){const ph=(t+i/FS)*G.f%1;b[i]=G.forma==='seno'?a*Math.sin(2*Math.PI*ph):G.forma==='quadrada'?(ph<.5?a:-a):a*(2*ph-1)}return b}};
