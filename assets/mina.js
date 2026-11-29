// DidatiClick · A Matemática na Geologia T6 (Mineração): utilidades extras da pasta mina/.
const XISTO='#6E7480',PEG='#F4F1E8',ESPO='#9CCB9A',CAIXA='#B07A45',CAIXA_E='#7E5326';
const AM=[[96.0,96.6,0.45],[96.6,97.6,1.32],[97.6,98.6,1.88],[98.6,99.6,2.05],[99.6,101.6,0.38],[101.6,103.6,0.30],[103.6,104.6,1.64],[104.6,105.6,2.21],[105.6,106.6,1.97],[106.6,108.0,1.51],[108.0,110.0,1.12],[110.0,112.0,0.95],[112.0,113.0,1.78],[113.0,114.0,2.34],[114.0,115.0,2.12],[115.0,116.0,1.86],[116.0,118.0,1.20],[118.0,120.0,1.45],[120.0,121.0,1.90],[121.0,122.0,1.66],[122.0,124.0,0.82],[124.0,126.0,0.26],[126.0,127.0,1.38],[127.0,128.0,1.74],[128.0,130.0,1.10],[130.0,131.4,0.92],[131.4,132.0,0.48]];
const SEC3={nome:['PEQ-010','PEQ-011','PEQ-012','PEQ-013','PEQ-014'],topo:[152.9,124.5,96.0,67.5,39.1],
 boca:i=>[50*i,420-4*i],ponto:(i,L)=>[50*i+0.5*L,420-4*i-0.866025*L],esp:h=>h,
 vista(W,H,s0,s1,z0,z1){const ox=34,oy=8,M=W-ox-8,HH=H-oy-26;const X=s=>ox+(s-s0)/(s1-s0)*M,Y=z=>oy+HH-(z-z0)/(z1-z0)*HH;
  return {X,Y,fundo(faixa){let g=RC(0,0,W,H,'#fff','rx="10"')+RC(ox,oy,M,HH,'#C9CDD4');
   g+=PG([[X(s0),Y(420-0.08*s0)],[X(s1),Y(420-0.08*s1)],[X(s1),Y(z1)],[X(s0),Y(z1)]].map(p=>[p[0].toFixed(1),p[1].toFixed(1)]),'#fff');
   if(faixa!==false){const tz=s=>Math.min(243.4+0.57735*s,420-0.08*s),bz=s=>Math.min(201.8+0.57735*s,420-0.08*s);
    g+=PG([[X(s0),Y(tz(s0))],[X(s1),Y(tz(s1))],[X(s1),Y(bz(s1))],[X(s0),Y(bz(s0))]].map(p=>[p[0].toFixed(1),Math.max(oy,p[1]).toFixed(1)]),PEG);}
   g+=LN(X(s0),Y(420-0.08*s0),X(s1),Y(420-0.08*s1),'#7A5A3A',2);
   for(let z=Math.ceil(z0/50)*50;z<=z1;z+=50)g+=TX(ox-4,Y(z)+3,z,{fs:9,a:'end',c:'#6B7280',w:400});
   for(let s=Math.ceil(s0/50)*50;s<=s1;s+=50)g+=TX(X(s),oy+HH+13,s,{fs:9,c:'#6B7280',w:400});
   return g;},
  furo(i,on){const b=[50*i,420-4*i],L=Math.min(200,(b[1]-z0)/0.866025,(s1-b[0])/0.5),e=[b[0]+0.5*L,b[1]-0.866025*L];
   return LN(X(b[0]),Y(b[1]),X(e[0]),Y(e[1]),on?NAVY:'#8A93A3',on?2.5:1.2)+(on?TX(X(b[0]),Y(b[1])-4,SEC3.nome[i],{fs:10}):'');}};}};
const BLK={topo:(x,y)=>219.5+0.408*(x-y),prop(x,y,z0,h){const t=219.5+0.408*(x-y),b=t-41.6;return Math.max(0,Math.min(z0+h,t)-Math.max(z0,b))/h;}};
const FUR=[[1,0,0,0.86],[2,0,50,1.02],[3,0,100,1.08],[4,0,150,1.12],[5,0,200,0.9],[6,50,0,0.95],[7,50,50,1.18],[8,50,100,1.21],[9,50,150,1.3],[10,100,0,1.1],[11,100,50,1.32],[12,100,100,1.25],[13,100,150,1.41],[14,100,200,0.98],[15,150,0,1.15],[16,150,50,1.38],[17,150,100,1.52],[18,150,150,1.47],[19,150,200,1.05],[20,200,0,1.08],[21,200,50,1.29],[22,200,100,1.44],[23,200,150,1.36],[24,200,200,1.02],[25,250,0,0.97],[26,250,50,1.2],[27,250,100,1.31],[28,250,150,1.24],[29,250,200,0.93],[30,300,50,1.06],[31,300,100,1.15],[32,300,150,1.09],[33,300,200,0.88],[34,350,0,0.72],[35,350,50,0.85],[36,350,100,0.94],[37,350,150,0.9],[38,350,200,0.76]];
const EST=(px,py,p,R=1e9,nmax=99,excl=0)=>{let v=FUR.filter(f=>f[0]!=excl).map(f=>({n:f[0],x:f[1],y:f[2],t:f[3],d:Math.hypot(px-f[1],py-f[2])})).sort((a,b)=>a.d-b.d||a.n-b.n).filter(a=>a.d<=R+1e-9).slice(0,nmax);
 if(!v.length)return{v:null,viz:[]};if(v[0].d<1e-9||p=='nn'){v.forEach((a,i)=>a.w=i?0:1);return{v:v[0].t,viz:v};}
 const w=v.map(a=>1/Math.pow(a.d,p)),s=w.reduce((a,b)=>a+b,0);v.forEach((a,i)=>a.w=w[i]/s);return{v:v.reduce((a,b)=>a+b.w*b.t,0),viz:v};};
const MAPA=(ox,oy,k,cel,op)=>{op=op||{};let g='';if(cel)for(let x=0;x<350;x+=10)for(let y=0;y<200;y+=10){const t=cel(x+5,y+5);if(t!=null){const f=Math.max(0,Math.min(1,(t-0.7)/0.85));g+=RC((ox+x*k).toFixed(1),(oy+(200-y-10)*k).toFixed(1),(10*k+0.3).toFixed(1),(10*k+0.3).toFixed(1),'rgb('+Math.round(237-145*f)+','+Math.round(245-87*f)+','+Math.round(237-130*f)+')');}}
 g+=RC(ox,oy,350*k,200*k,'none','stroke="#C7CCD4"');for(let i=0;i<8;i++)g+=TX(ox+50*i*k,oy-5,'S'+(i+1),{fs:9,c:'#F28C28'});
 FUR.forEach(f=>{const X=ox+f[1]*k,Y=oy+(200-f[2])*k;if(op.fora==f[0])g+=CIR(X,Y,4.5,'#fff','stroke="#D9452F" stroke-width="2"');else g+=CIR(X,Y,(op.hl||[]).includes(f[0])?4.5:3,(op.hl||[]).includes(f[0])?'#F28C28':NAVY,'stroke="#fff" stroke-width="1"');if(op.rot)g+=TX(X+3,Y+10,f[3].toFixed(2).replace('.',','),{fs:8,a:'start'});});return g;};
// Livro 6: variograma (teores em centésimos) e krigagem ordinária.
const CT=f=>Math.round(f[3]*100),SPH=(h,c0,c,a)=>h<=0?0:c0+(h<a?c*(1.5*h/a-0.5*Math.pow(h/a,3)):c);
const PARES=(()=>{const r=[];for(let i=0;i<FUR.length;i++)for(let j=i+1;j<FUR.length;j++){const a=FUR[i],b=FUR[j];r.push({a,b,dx:b[1]-a[1],dy:b[2]-a[2],d:Math.hypot(b[1]-a[1],b[2]-a[2]),q:Math.pow(CT(a)-CT(b),2)});}return r;})();
const GAM=ps=>ps.length?ps.reduce((s,p)=>s+p.q,0)/(2*ps.length):null;
const RESOLVE=(M,b)=>{const n=b.length,A=M.map((r,i)=>r.concat([b[i]]));for(let c=0;c<n;c++){let p=c;for(let r=c+1;r<n;r++)if(Math.abs(A[r][c])>Math.abs(A[p][c]))p=r;[A[c],A[p]]=[A[p],A[c]];
 for(let r=0;r<n;r++)if(r!=c){const f=A[r][c]/A[c][c];for(let k=c;k<=n;k++)A[r][k]-=f*A[c][k];}}return A.map((r,i)=>r[n]/r[i]);};
const KRIG=(px,py,c0,c,a,n=4)=>{const v=FUR.map(f=>({n:f[0],x:f[1],y:f[2],t:f[3],d:Math.hypot(px-f[1],py-f[2])})).sort((p,q)=>p.d-q.d||p.n-q.n).slice(0,n);
 const g=(h)=>SPH(h,c0,c,a),M=v.map(p=>v.map(q=>g(Math.hypot(p.x-q.x,p.y-q.y))).concat([1])).concat([v.map(()=>1).concat([0])]),b=v.map(p=>g(p.d)).concat([1]);
 const s=RESOLVE(M,b);v.forEach((p,i)=>p.w=s[i]);return {viz:v,v:v.reduce((t,p)=>t+p.w*p.t,0),s2:s.reduce((t,x,i)=>t+x*b[i],0)};};
// Livro 7: as 700 colunas do modelo (krigagem), curvas de corte e mapa colorido.
let _CEL=null;const CELS=()=>{if(!_CEL){_CEL=[];for(let x=0;x<350;x+=10)for(let y=0;y<200;y+=10){const k=KRIG(x+5,y+5,0,540,200,4);_CEL.push({x,y,t:k.v,s:k.s2});}}return _CEL;};
const TCOL=4617000/700,CORT=t=>{const f=Math.max(0,Math.min(1,(t-0.7)/0.85));return 'rgb('+Math.round(237-145*f)+','+Math.round(245-87*f)+','+Math.round(237-130*f)+')';};
const CURVA_C=c=>{const a=CELS().filter(k=>k.t>=c-1e-9),n=a.length,T=n*TCOL,m=n?a.reduce((s,k)=>s+k.t,0)/n:0;return {n,T,m,Q:T*m/100};};
const MAPAC=(ox,oy,k,cor)=>{let g='';CELS().forEach(e=>{g+=RC((ox+e.x*k).toFixed(1),(oy+(200-e.y-10)*k).toFixed(1),(10*k+0.3).toFixed(1),(10*k+0.3).toFixed(1),cor(e));});return g+MAPA(ox,oy,k,null,{rot:false});};
