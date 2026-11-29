// DidatiClick · A Matemática na Geologia T4 (Mineralogia): utilidades extras da pasta mine/.
const GEMA='#2EC4C6',GEMA_C='#BDF1F2',GEMA_E='#12808A',GEMA_M='#7FDCDD',APA='#C9E3A5',APA_E='#5E8A2E';
// Seção da pedra: triângulo equilátero de lado s com os cantos cortados a c (c = 0: triângulo; c = s/3: hexágono regular). Pontos [x, z] centrados.
function SECAO(s,c){const R=s/Math.sqrt(3),V=[210,330,90].map(a=>[R*Math.cos(a*Math.PI/180),R*Math.sin(a*Math.PI/180)]);
 if(c<1e-6)return V;const p=[];for(let i=0;i<3;i++){const a=V[i],b=V[(i+1)%3],dx=(b[0]-a[0])/s,dy=(b[1]-a[1])/s;p.push([a[0]+dx*c,a[1]+dy*c]);if(Math.abs(s-2*c)>1e-6)p.push([b[0]-dx*c,b[1]-dy*c]);}return p;}
function NGON(n,r){return Array.from({length:n},(_,k)=>{const a=2*Math.PI*k/n-Math.PI/2-Math.PI/n;return [r*Math.cos(a),r*Math.sin(a)];});}
// Cristal em 3D: prisma de seção sec (pontos [x, z]), altura H, ponta piramidal hp (0 = topo plano). o: {cx, cy, sc, incl, giro, cor, corE, estrias, marcas}.
function CRISTAL(sec,H,hp,o){const g0=(o.giro||0)*Math.PI/180,e=(o.incl==null?25:o.incl)*Math.PI/180,sc=o.sc||40;
 const P=([x,y,z])=>{const X=x*Math.cos(g0)-z*Math.sin(g0),Z=x*Math.sin(g0)+z*Math.cos(g0);return {p:[o.cx+X*sc,o.cy-y*sc*Math.cos(e)+Z*sc*Math.sin(e)],d:Z*Math.cos(e)+y*Math.sin(e)};};
 const n=sec.length,B=sec.map(([x,z])=>[x,0,z]),T=sec.map(([x,z])=>[x,H,z]),F=[];
 for(let i=0;i<n;i++){const j=(i+1)%n;F.push({v:[B[i],B[j],T[j],T[i]],c:i%2?o.cor:o.corM||o.cor,lat:1});}
 F.push({v:B.slice().reverse(),c:o.corM||o.cor});
 if(hp>0.001){const A=[0,H+hp,0];for(let i=0;i<n;i++)F.push({v:[T[i],T[(i+1)%n],A],c:i%2?o.corC||o.cor:o.cor});}else F.push({v:T,c:o.corC||o.cor});
 const pr=F.map(f=>{const q=f.v.map(P);return {...f,q:q.map(t=>t.p),d:q.reduce((s,t)=>s+t.d,0)/q.length};});
 pr.sort((a,b)=>a.d-b.d);let g='';
 for(const f of pr){g+=PG(f.q.map(p=>[p[0].toFixed(1),p[1].toFixed(1)]),f.c,'stroke="'+(o.corE||NAVY)+'" stroke-width="1" stroke-linejoin="round"');
  if(f.lat&&o.estrias){const [a,b,c2,d2]=f.q;for(const t of [0.25,0.5,0.75])g+=LN(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t-2,d2[0]+(c2[0]-d2[0])*t,d2[1]+(c2[1]-d2[1])*t+2,'#ffffff',0.8);}}
 if(o.marcas)for(const m of o.marcas){const t=P(m);g+=CIR(t.p[0],t.p[1],4,ORANGE,'stroke="#fff" stroke-width="1.5"');}
 return g;}
