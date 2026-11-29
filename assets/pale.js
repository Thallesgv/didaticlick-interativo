// DidatiClick · A Matemática na Geologia T5 (Paleontologia): utilidades extras da pasta pale/.
const CARIRI='#E8D6A8',CARIRI_E='#C9AE74',CARIRI_C='#F4E9CC',OSSO='#7A4E2A',OSSO_C='#A9754A';
// Esqueleto do fóssil visto de cima, centro do corpo em (cx, cy), e = pixels por unidade (1 unidade ≈ 4 cm), cor dos ossos.
function PTERO(cx,cy,e,cor,w){cor=cor||OSSO;w=w||1.6;const P=(x,y)=>[cx+x*e,cy-y*e];const s=(a,b,ww)=>LN(...P(...a),...P(...b),cor,ww||w);let g='';
 g+=s([0,0.4],[0.6,2.2],w*1.3);g+=PG([P(0.6,2.2),P(5.1,2.9),P(0.9,2.8)].map(p=>p.map(v=>v.toFixed(1))),cor);g+=PG([P(0.9,2.75),P(0.5,4.0),P(2.2,3.0)].map(p=>p.map(v=>v.toFixed(1))),OSSO_C);
 g+=s([0,0.4],[0,-1.0],w*1.6);for(let k=0;k<4;k++){const y=0.2-0.3*k;g+=s([-0.35,y],[0.35,y-0.1],w*0.6);}
 for(const sx of [-1,1]){const a=[sx*0.2,0.2],b=[sx*1.8,0.6],c=[sx*3.9,-0.4],d=[sx*5.9,0.4],f1=[sx*3.0,-2.6],f2=[sx*1.2,-3.6],f3=[sx*-0.2,-4.1];
  g+=s(a,b,w*1.3)+s(b,c)+s(c,d)+s(d,f1)+s(f1,f2,w*0.8)+s(f2,f3,w*0.6)+s([0,-1.0],[sx*0.9,-2.2])+s([sx*0.9,-2.2],[sx*0.8,-3.3],w*0.8);}
 return g;}
// Trena amarela de comprimento L (px) com n divisões.
function TRENA(x,y,L,n,alt){alt=alt||10;let g=RC(x,y,L,alt,'#FFE066','stroke="'+NAVY+'" stroke-width="0.8"');for(let k=0;k<=n;k++){const xx=x+L*k/n;g+=LN(xx,y+alt,xx,y+alt-(k%5==0?alt*0.6:alt*0.35),NAVY,0.8);}return g;}
