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
