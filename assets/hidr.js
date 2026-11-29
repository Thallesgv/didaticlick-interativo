// DidatiClick · A Matemática na Geologia T2 (Hidrogeologia): utilidades extras da pasta hidr/.
const AGUA_E='#2F5FA8',AREIA='#EBCB93';
function GOTA(x,y,s,c){c=c||AGUA;return `<path d="M${x} ${y-s} C${x+s*0.15} ${y-s*0.55} ${x+s*0.55} ${y-s*0.25} ${x+s*0.55} ${y+s*0.1} C${x+s*0.55} ${y+s*0.45} ${x+s*0.28} ${y+s*0.65} ${x} ${y+s*0.65} C${x-s*0.28} ${y+s*0.65} ${x-s*0.55} ${y+s*0.45} ${x-s*0.55} ${y+s*0.1} C${x-s*0.55} ${y-s*0.25} ${x-s*0.15} ${y-s*0.55} ${x} ${y-s}Z" fill="${c}"/>`;}
