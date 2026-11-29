// DidatiClick · A Matemática na Geologia T7 (Geotecnia: uma contenção): utilidades extras da pasta muro/.
const COLU='#C9935E',COLU_C='#E3BC8E',RESI='#E8D27A',RESI_C='#F3E5A8',ROCHA_M='#9AA0AA',CONC='#C7C3BB',CONC_E='#97928A';
// Livro 1: os três furos SPT (N a cada metro, de 1 m em diante; golpes dos três trechos; contato, impenetrável e nível d'água, em m).
const FUROS={"SP-01":{"N":[3,4,6,7,13,16,20,23,28],"tr":[[1,1,2],[1,2,2],[2,3,3],[2,3,4],[4,6,7],[5,7,9],[6,9,11],[7,11,12],[9,13,15]],"contato":4.5,"imp":9.45,"na":3.2},"SP-02":{"N":[3,5,19,7,12,15,18,22,26,27],"tr":[[1,1,2],[2,2,3],[14,9,10],[2,3,4],[4,6,6],[5,7,8],[7,9,9],[8,11,11],[10,13,13],[10,13,14]],"contato":4.8,"imp":10.3,"na":3.0},"SP-03":{"N":[4,5,5,6,14,18,22,26],"tr":[[2,2,2],[2,2,3],[2,2,3],[2,3,3],[5,7,7],[7,9,9],[8,11,11],[10,13,13]],"contato":4.2,"imp":8.6,"na":3.4}};
const FNOME=['SP-01','SP-02','SP-03'],FX=[0,15,30];
const SOLO=(f,p)=>p<=FUROS[f].contato?'argila arenosa (colúvio)':'silte arenoso (residual)';
const ESTADO=(n,arg)=>arg?(n<=2?'muito mole':n<=5?'mole':n<=10?'média':n<=19?'rija':n<=30?'muito rija':'dura'):(n<=4?'fofo':n<=8?'pouco compacto':n<=18?'medianamente compacto':n<=40?'compacto':'muito compacto');
const INTERP=(xs,ps,x)=>{for(let i=0;i<xs.length-1;i++)if(x>=xs[i]-1e-9&&x<=xs[i+1]+1e-9)return ps[i]+(ps[i+1]-ps[i])*(x-xs[i])/(xs[i+1]-xs[i]);return null;};
