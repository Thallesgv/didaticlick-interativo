// DidatiClick · A Matemática na Eletromecânica: utilidades extras da pasta eletro/.
const VERDE_M='#3F7F6A',VERDE_C='#5FA08A',METAL='#AEB6BF',METAL_E='#7D8792',METAL_C='#D5DBE1',AMAR='#F2C14E',PRETO='#2B2B2B',COBRE='#C7783A',PISO='#E4E1DA';
// engrenagem simples: centro (x,y), raio r, z dentes, ângulo a (graus)
function GEAR(x,y,r,z,a,cor){let p='';const h=Math.max(3,r*0.12);for(let i=0;i<2*z;i++){const t=(a+i*180/z)*Math.PI/180,R=i%2?r-h:r+h*0.4,t2=(a+(i+1)*180/z)*Math.PI/180;p+=`${x+R*Math.cos(t)},${y+R*Math.sin(t)} ${x+R*Math.cos(t2)},${y+R*Math.sin(t2)} `;}
 return `<polygon points="${p}" fill="${cor||METAL}" stroke="${METAL_E}" stroke-width="1"/><circle cx="${x}" cy="${y}" r="${r*0.22}" fill="#fff" stroke="${METAL_E}"/>`;}
// polia: círculo com raios girando
function POLIA(x,y,r,a,cor){let s=`<circle cx="${x}" cy="${y}" r="${r}" fill="${cor||METAL_C}" stroke="${METAL_E}" stroke-width="2"/>`;for(let k=0;k<4;k++){const t=(a+k*90)*Math.PI/180;s+=`<line x1="${x}" y1="${y}" x2="${x+r*0.85*Math.cos(t)}" y2="${y+r*0.85*Math.sin(t)}" stroke="${METAL_E}" stroke-width="3"/>`;}
 return s+`<circle cx="${x}" cy="${y}" r="${Math.max(3,r*0.15)}" fill="${NAVY}"/>`;}
