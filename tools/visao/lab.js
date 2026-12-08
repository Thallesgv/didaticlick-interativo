/* ===== lab.js · Laboratório da Visão: blocos, interpretador, missões, ferramentas ===== */
const $=id=>document.getElementById(id);
const cv=$('cv'),cx=cv.getContext('2d'),rb=$('rb'),rx=rb.getContext('2d');
const fmt=v=>typeof v==='number'?String(Math.round(v*100)/100).replace('.',','):String(v);
let T=0,DT=1/60,rodando=false,parar=false,pausa=false,M=null,venceu=false,vars={},PAL={txt:'',t:-9},POSE={L:null},MED=null,ROUPA={cima:null,baixo:null};
let fonte='ex',CENA=null,camStream=null,micStream=null,aud=null,poseLM=null,carregandoPose=false,ultimoVideoT=-1;

/* ---------- missões ---------- */
const XML_INI={blocks:{languageVersion:0,blocks:[{type:'vis_inicio',x:24,y:24,next:{block:{type:'vis_sempre'}}}]}};
function janela(meta,grace,minimo=.85){return {tipo:'janela',meta,grace,minimo}}
const MISSOES=[
 {id:'centro',modo:'cor',cena:'cartoes',t:'A cor do centro',txt:'Os cartões mudam a cada 3 segundos. Faça o LED do robô acender <strong>com a mesma cor do cartão</strong>, lendo o pixel do centro da imagem.',dica:'Use “nome da cor no centro” e compare: se for “vermelho”, LED vermelho… Vale 4 cartões seguidos.',
  chk:janela(4,.5),k:v=>v.k3,ok:v=>R.led===v.cor},
 {id:'semaforo',modo:'cor',cena:'semaforo',t:'O robô e o semáforo',txt:'O robô está na faixa. Ele deve <strong>andar no verde e parar no vermelho</strong>. No amarelo, você decide.',dica:'“vejo a cor vermelho” é verdadeiro quando há pixels vermelhos na imagem. Vale 5 trocas seguidas do semáforo.',
  chk:janela(5,.4),k:v=>v.luz+Math.floor(T/9.5),ok:v=>v.luz==='verde'?R.va>0:v.luz==='vermelho'?R.va===0:true},
 {id:'achar',modo:'cor',cena:'mesa',t:'Achou a laranja?',txt:'A laranja aparece e some da mesa. Acenda o <strong>LED laranja</strong> quando ela estiver na imagem e <strong>apague</strong> quando não estiver.',dica:'Atenção: o cubo azul e o copo verde estão sempre lá. Vale 4 mudanças seguidas.',
  chk:janela(4,.4),k:v=>v.seg,ok:v=>v.tem?R.led==='laranja':!R.led},
 {id:'segue',modo:'cor',cena:'bola',t:'O robô que segue a bola',txt:'A bola laranja passeia pela sala e o robô só gira. Faça o robô <strong>girar para manter a bola no meio da imagem</strong>.',dica:'O meio da imagem é x = 160. Se a bola está à esquerda (x menor), gire para a esquerda (velocidade negativa). Vale 10 segundos com a bola perto do meio.',
  chk:{tipo:'tempo',seg:10},ok:v=>v.vis&&Math.abs(v.x)<40},
 {id:'contar',modo:'cor',cena:'doces',t:'Contar os doces vermelhos',txt:'A cada 4 segundos os doces mudam. Faça o robô <strong>dizer quantos doces vermelhos</strong> há na mesa.',dica:'“número de objetos da cor” conta as manchas separadas. Vale 3 mesas seguidas.',
  chk:janela(3,1),k:v=>v.k,ok:v=>R.falaNum===v.n},
 {id:'livre_cor',modo:'cor',cena:'pixels',t:'Livre: explore as cores',txt:'Escolha a imagem (ou a câmera) e programe o que quiser. Passe o mouse na imagem para ver os números de cada pixel.',dica:'Clique num pixel para guardar a “cor escolhida”.',livre:true},
 {id:'treino',modo:'aprende',cena:'esteira',t:'Ensine a máquina',txt:'Mostre exemplos para a máquina: em cada item da esteira, aperte o botão da classe certa. Depois aperte <strong>“Testar com 20 itens novos”</strong> e chegue a <strong>70% de acerto</strong>.',dica:'Pelo menos 3 exemplos de cada classe. Use “Pausar a cena” e “Próximo item” para escolher com calma.',
  chk:{tipo:'treino'}},
 {id:'lixeira',modo:'aprende',cena:'esteira',t:'A lixeira da coleta seletiva',txt:'Para cada item da esteira, <strong>abra a tampa da classe que a máquina reconheceu</strong>.',dica:'Sem exemplos ainda? Aperte “Usar exemplos prontos”. Vale 5 itens certos.',
  chk:{tipo:'janelaSoma',meta:5,grace:1},k:v=>v.k,ok:v=>v.pronto?R.tampa===v.classe:true},
 {id:'duvida',modo:'aprende',cena:'duvida',t:'Na dúvida, peça ajuda',txt:'Agora passam itens difíceis, como a caixa de leite (papel, plástico e alumínio juntos). Quando a <strong>certeza</strong> ou a <strong>semelhança</strong> forem baixas, o robô deve <strong>pedir ajuda</strong> em vez de abrir uma tampa.',dica:'A caixa de leite engana: a máquina pode ter muita certeza e errar. Use também “semelhança com o exemplo mais parecido”. Vale 6 itens certos.',
  chk:{tipo:'janelaSoma',meta:6,grace:1},k:v=>v.k,ok:v=>v.classe==='mista'?(R.ajuda&&!R.tampa):R.tampa===v.classe},
 {id:'moda',modo:'moda',cena:'roupas',t:'O consultor de moda',txt:'Acenda o LED <strong>verde</strong> quando as roupas combinam e <strong>vermelho</strong> quando não combinam. A regra desta missão: combina se uma das cores é neutra, se a distância no círculo cromático é <strong>até 40°</strong> (cores vizinhas) ou <strong>150° ou mais</strong> (cores opostas).',dica:'“distância no círculo cromático” já faz a conta. Vale 5 roupas seguidas.',
  chk:janela(5,.8),k:v=>v.k,ok:v=>R.led===(v.combina?'verde':'vermelho')},
 {id:'livre_aprende',modo:'aprende',cena:'esteira',t:'Livre: ensine o que quiser',txt:'Troque os nomes das classes, use a câmera e ensine a máquina a separar os seus objetos.',dica:'Com a câmera, segure cada objeto no quadrado do meio.',livre:true},
 {id:'maoalto',modo:'pose',cena:'bracos',t:'A mão lá no alto',txt:'Acenda o LED <strong>verde</strong> quando o <strong>punho esquerdo</strong> estiver mais alto que o <strong>nariz</strong>. Senão, apague.',dica:'Na imagem, o y cresce para baixo: mais alto quer dizer y MENOR. Vale 12 segundos com 90% de acerto.',
  chk:{tipo:'taxa',seg:12,min:.9},ok:v=>v.maoE?R.led==='verde':R.led!=='verde'},
 {id:'angulo',modo:'pose',cena:'agacha',t:'Medir o joelho',txt:'Faça o robô <strong>dizer o ângulo do joelho esquerdo</strong> o tempo todo.',dica:'Use “ângulo em joelho esquerdo entre quadril esquerdo e tornozelo esquerdo” ou o atalho “ângulo do joelho esquerdo”. Vale 4 segundos dizendo o valor certo (erro de até 5°).',
  chk:{tipo:'tempo',seg:4},ok:v=>Math.abs(R.falaNum-v.K)<=5},
 {id:'agacha',modo:'pose',cena:'agacha',t:'O treinador de academia',txt:'Conte só os <strong>agachamentos bons</strong>: o joelho precisa chegar a <strong>100° ou menos</strong>. No fim, o robô deve dizer o total certo.',dica:'Cuidado para não contar o mesmo agachamento várias vezes: use uma variável “embaixo” que lembra se a pessoa já desceu.',
  chk:{tipo:'fim'},ok:v=>R.falaNum===v.bons},
 {id:'polichinelo',modo:'pose',cena:'polichinelo',t:'Contar polichinelos',txt:'Conte os <strong>polichinelos completos</strong>: os dois punhos acima do nariz. Um deles fica pela metade e não vale. No fim, diga o total.',dica:'Mesma ideia do agachamento: conte quando os punhos sobem e só volte a contar depois que eles descerem.',
  chk:{tipo:'fim'},ok:v=>R.falaNum===v.bons},
 {id:'imita',modo:'pose',cena:'bracos',t:'O robô que imita os braços',txt:'Faça os braços do robô <strong>copiarem os braços da pessoa</strong>.',dica:'O ângulo do ombro (entre quadril, ombro e cotovelo) é o ângulo do braço do robô. Vale 6 segundos com os dois braços certos (erro de até 15°).',
  chk:{tipo:'tempo',seg:6},ok:v=>Math.abs(R.bE-v.aE)<=15&&Math.abs(R.bD-v.aD)<=15},
 {id:'postura',modo:'pose',cena:'postura',t:'Alerta de postura',txt:'LED <strong>vermelho</strong> quando a pessoa está curvada e <strong>verde</strong> quando está reta.',dica:'Meça o ângulo do quadril (entre ombro e joelho): reto fica perto de 180°. Vale 20 segundos com 90% de acerto.',
  chk:{tipo:'taxa',seg:20,min:.9},ok:v=>R.led===(v.curvado?'vermelho':'verde')},
 {id:'livre_pose',modo:'pose',cena:'bracos',t:'Livre: o corpo em pontos',txt:'Use os exemplos ou a câmera e invente: um jogo de imitar, um contador de exercícios, um alerta…',dica:'Com a câmera, fique inteiro na imagem, de 2 a 3 metros de distância.',livre:true},
 {id:'volume',modo:'som',cena:'pulsos',t:'O LED que escuta',txt:'Acenda o LED (qualquer cor) quando o som estiver <strong>forte</strong> e apague quando estiver fraco.',dica:'Olhe o volume nos bipes fortes e nos fracos e escolha um limite no meio. Vale 6 mudanças seguidas.',
  chk:janela(6,.25),k:v=>v.seg,ok:v=>v.alto?!!R.led:!R.led},
 {id:'palmas',modo:'som',cena:'palmas',t:'Contar palmas',txt:'Conte as palmas e faça o robô <strong>dizer o total</strong> no fim.',dica:'Uma palma dura alguns quadros. Conte quando o volume PASSA do limite, não enquanto ele está alto.',
  chk:{tipo:'fim'},ok:v=>R.falaNum===v.total},
 {id:'tons',modo:'som',cena:'tons',t:'Grave para a esquerda, agudo para a direita',txt:'Som <strong>grave</strong>: gire para a esquerda. Som <strong>agudo</strong>: gire para a direita. <strong>Silêncio</strong>: pare.',dica:'Use a frequência (em hertz). Os graves daqui têm 300 Hz e os agudos 1200 Hz. Vale 8 trechos seguidos.',
  chk:janela(8,.4),k:v=>v.desde,ok:v=>v.tipo==='grave'?R.vg<0:v.tipo==='agudo'?R.vg>0:R.vg===0},
 {id:'comandos',modo:'som',cena:'comandos',t:'O robô que obedece',txt:'O robô ouve “frente”, “esquerda”, “direita” e “pare”. Faça ele <strong>obedecer cada comando</strong>.',dica:'“frente”: andar e não girar. “esquerda”/“direita”: girar. “pare”: parar tudo. Vale os 5 comandos.',
  chk:janela(5,1),k:v=>v.desde,ok:v=>!v.pal||(v.pal==='frente'?R.va>0&&R.vg===0:v.pal==='esquerda'?R.vg<0:v.pal==='direita'?R.vg>0:R.va===0&&R.vg===0)},
 {id:'assistente',modo:'som',cena:'assistente',t:'O assistente da turma',txt:'Responda: a “bom dia”, diga algo com <strong>bom dia</strong>; a “que horas são”, diga algo com <strong>horas</strong>; a “obrigado”, diga <strong>de nada</strong>.',dica:'Compare a palavra ouvida com um texto e use o bloco “dizer”. Vale os 3 pedidos.',
  chk:janela(3,1.6),k:v=>v.desde,ok:v=>!v.pal||(R.falaT>=v.desde&&R.fala.toLowerCase().includes(v.pal==='bom dia'?'bom dia':v.pal==='que horas são'?'hora':'de nada'))},
 {id:'livre_som',modo:'som',cena:'gerador',t:'Livre: o som em números',txt:'Use o gerador, o microfone ou digite palavras, e programe o robô para reagir.',dica:'Mude a frequência e veja o pico do espectro andar.',livre:true}
];
const ENTRA=MISSOES.filter(m=>LIVRO.ids.includes(m.id));
/* extras de cada cena */
CENAS.mesa.verdade=(f=>function(t){const v=f.call(this,t);v.seg=seg(this.segs(),t)[2];return v})(CENAS.mesa.verdade);
CENAS.pulsos.verdade=(f=>function(t){const v=f.call(this,t);v.seg=seg(this.segs(),t)[2];return v})(CENAS.pulsos.verdade);
CENAS.cartoes.verdade=(f=>function(t){const v=f.call(this,t);v.k3=Math.floor(t/3);return v})(CENAS.cartoes.verdade);
CENAS.palmas.verdade=(f=>function(t){const v=f.call(this,t);v.total=this.bat.length;return v})(CENAS.palmas.verdade);

/* ---------- blocos ---------- */
const CA='#F78D33',CS='#1E9E8F',CC='#E0A21B',CL='#8E5BB5',CB='#3D7BD9',CO='#C2185B';
const OP_COR=[...CORES,'escolhida'].map(c=>[c==='escolhida'?'escolhida (clique na imagem)':c,c]);
const OP_LED=[['apagado','apagado'],...['vermelho','laranja','amarelo','verde','azul','roxo','branco'].map(c=>[c,c])];
const OP_PT=PONTOS.map((n,i)=>[i+' · '+n,String(i)]);
// Vírgula decimal: no Brasil o aluno digita 1,5; o Blockly trataria a vírgula como separador de milhar (1,5 viraria 15).
{const _v=Blockly.FieldNumber.prototype.doClassValidation_;Blockly.FieldNumber.prototype.doClassValidation_=function(n){if(typeof n==="string")n=n.replace(/\s/g,"").replace(",",".");return _v.call(this,n)}}
Blockly.common.defineBlocksWithJsonArray([
 {type:'vis_inicio',message0:'quando iniciar',nextStatement:null,colour:'#0E2354',hat:'cap',tooltip:'O programa começa aqui.'},
 {type:'vis_sempre',message0:'repetir para sempre %1 %2',args0:[{type:'input_dummy'},{type:'input_statement',name:'DO'}],previousStatement:null,colour:CC,tooltip:'A cada volta o robô olha (ou escuta) de novo.'},
 {type:'vis_esperar',message0:'esperar %1 segundos',args0:[{type:'input_value',name:'N',check:'Number'}],inputsInline:true,previousStatement:null,nextStatement:null,colour:CC},
 {type:'vis_dizer',message0:'dizer %1',args0:[{type:'input_value',name:'V'}],inputsInline:true,previousStatement:null,nextStatement:null,colour:CA,tooltip:'O robô mostra um texto ou um número no balão.'},
 {type:'vis_led',message0:'LED %1',args0:[{type:'field_dropdown',name:'C',options:OP_LED}],previousStatement:null,nextStatement:null,colour:CA},
 {type:'vis_andar',message0:'andar com velocidade %1',args0:[{type:'input_value',name:'N',check:'Number'}],inputsInline:true,previousStatement:null,nextStatement:null,colour:CA,tooltip:'De -100 a 100. Zero = parado.'},
 {type:'vis_girar',message0:'girar com velocidade %1',args0:[{type:'input_value',name:'N',check:'Number'}],inputsInline:true,previousStatement:null,nextStatement:null,colour:CA,tooltip:'Negativo gira para a esquerda, positivo para a direita (100 = 60 graus por segundo).'},
 {type:'vis_parar',message0:'parar o robô',previousStatement:null,nextStatement:null,colour:CA},
 {type:'vis_pixel',message0:'%1 do pixel x %2 y %3',args0:[{type:'field_dropdown',name:'Q',options:[['vermelho (R)','R'],['verde (G)','G'],['azul (B)','B'],['matiz (0 a 359)','H'],['saturação (%)','S'],['brilho (%)','V']]},{type:'input_value',name:'X',check:'Number'},{type:'input_value',name:'Y',check:'Number'}],inputsInline:true,output:'Number',colour:CS,tooltip:'x vai de 0 a 319 (esquerda para a direita) e y de 0 a 239 (de cima para baixo).'},
 {type:'vis_centro',message0:'nome da cor no centro',output:'String',colour:CS,tooltip:'A cor do pixel (160, 120), com as regras do painel “Ajustes da cor”.'},
 {type:'vis_cor_tem',message0:'vejo a cor %1',args0:[{type:'field_dropdown',name:'C',options:OP_COR}],output:'Boolean',colour:CS,tooltip:'Verdadeiro se existe alguma mancha dessa cor do tamanho mínimo.'},
 {type:'vis_cor_pct',message0:'quanto da imagem é %1 (%%)',args0:[{type:'field_dropdown',name:'C',options:OP_COR}],output:'Number',colour:CS},
 {type:'vis_cor_pos',message0:'posição %1 da cor %2',args0:[{type:'field_dropdown',name:'E',options:[['x','X'],['y','Y']]},{type:'field_dropdown',name:'C',options:OP_COR}],output:'Number',colour:CS,tooltip:'O centro (média) dos pixels dessa cor. Dá -1 se a cor não aparece.'},
 {type:'vis_cor_obj',message0:'número de objetos da cor %1',args0:[{type:'field_dropdown',name:'C',options:OP_COR}],output:'Number',colour:CS,tooltip:'Conta as manchas separadas dessa cor (cada uma com pelo menos o tamanho mínimo).'},
 {type:'vis_classe',message0:'o que a máquina reconheceu',output:'String',colour:CL},
 {type:'vis_classe_eh',message0:'a máquina reconheceu %1',args0:[{type:'field_dropdown',name:'C',options:()=>CLASSES.map(c=>[c,c])}],output:'Boolean',colour:CL},
 {type:'vis_conf',message0:'certeza da máquina (%%)',output:'Number',colour:CL,tooltip:'Quantos dos vizinhos mais parecidos são da classe escolhida.'},
 {type:'vis_sem',message0:'semelhança com o exemplo mais parecido (%%)',output:'Number',colour:CL,tooltip:'100% = igual a um exemplo guardado. Perto de 0 = a máquina nunca viu nada parecido.'},
 {type:'vis_medida',message0:'medida %1 do item',args0:[{type:'field_dropdown',name:'Q',options:[['vermelho médio','vermelho'],['verde médio','verde'],['azul médio','azul'],['textura','textura'],['reflexo','reflexo'],['tamanho','tamanho']]}],output:'Number',colour:CL},
 {type:'vis_tampa',message0:'abrir a tampa %1',args0:[{type:'field_dropdown',name:'C',options:()=>CLASSES.map(c=>[c,c])}],previousStatement:null,nextStatement:null,colour:CL},
 {type:'vis_tampa_classe',message0:'abrir a tampa da classe reconhecida',previousStatement:null,nextStatement:null,colour:CL},
 {type:'vis_fechar',message0:'fechar as tampas',previousStatement:null,nextStatement:null,colour:CL},
 {type:'vis_ajuda',message0:'pedir ajuda a uma pessoa',previousStatement:null,nextStatement:null,colour:CL},
 {type:'vis_roupa',message0:'%1 da roupa de %2',args0:[{type:'field_dropdown',name:'Q',options:[['matiz (0 a 359)','matiz'],['saturação (%)','sat'],['brilho (%)','bri']]},{type:'field_dropdown',name:'P',options:[['cima','cima'],['baixo','baixo']]}],output:'Number',colour:CL},
 {type:'vis_difmatiz',message0:'distância no círculo cromático (graus)',output:'Number',colour:CL,tooltip:'O menor caminho entre as duas matizes no círculo: de 0 a 180.'},
 {type:'vis_neutra',message0:'roupa de %1 é neutra',args0:[{type:'field_dropdown',name:'P',options:[['cima','cima'],['baixo','baixo']]}],output:'Boolean',colour:CL,tooltip:'Neutra = branco, cinza ou preto (saturação ou brilho abaixo dos ajustes).'},
 {type:'vis_pessoa',message0:'vejo uma pessoa',output:'Boolean',colour:CB},
 {type:'vis_ponto',message0:'%1 do ponto %2',args0:[{type:'field_dropdown',name:'E',options:[['x','X'],['y','Y']]},{type:'field_dropdown',name:'P',options:OP_PT}],output:'Number',colour:CB,tooltip:'Em pixels: x de 0 a 319, y de 0 a 239 (de cima para baixo).'},
 {type:'vis_dist',message0:'distância entre %1 e %2',args0:[{type:'field_dropdown',name:'A',options:OP_PT},{type:'field_dropdown',name:'B',options:OP_PT}],output:'Number',colour:CB},
 {type:'vis_ang3',message0:'ângulo em %1 entre %2 e %3',args0:[{type:'field_dropdown',name:'B',options:OP_PT},{type:'field_dropdown',name:'A',options:OP_PT},{type:'field_dropdown',name:'C',options:OP_PT}],output:'Number',colour:CB},
 {type:'vis_ang',message0:'ângulo do %1',args0:[{type:'field_dropdown',name:'J',options:Object.keys(ANGS).map(k=>[k,k])}],output:'Number',colour:CB,tooltip:'Atalho para o ângulo de 3 pontos mais usado em cada junta.'},
 {type:'vis_braco',message0:'braço %1 do robô em %2 graus',args0:[{type:'field_dropdown',name:'L',options:[['esquerdo','E'],['direito','D']]},{type:'input_value',name:'N',check:'Number'}],inputsInline:true,previousStatement:null,nextStatement:null,colour:CB,tooltip:'0 = braço para baixo, 90 = na horizontal, 180 = para cima.'},
 {type:'vis_volume',message0:'volume (0 a 100)',output:'Number',colour:CO},
 {type:'vis_freq',message0:'frequência (Hz)',output:'Number',colour:CO,tooltip:'A frequência mais forte do som agora. Dá 0 no silêncio.'},
 {type:'vis_palavra',message0:'palavra ouvida',output:'String',colour:CO,tooltip:'A última palavra reconhecida (fica 2,5 segundos e depois volta a ser vazia).'},
 {type:'vis_esquece',message0:'esquecer a palavra ouvida',previousStatement:null,nextStatement:null,colour:CO},
 {type:'vis_tempo',message0:'tempo (s)',output:'Number',colour:CC}
]);
const sh=n=>({shadow:{type:'math_number',fields:{NUM:n}}}),tx=s=>({shadow:{type:'text',fields:{TEXT:s}}});
const CAT={
 robo:{kind:'category',name:'Robô',colour:CA,contents:[{kind:'block',type:'vis_dizer',inputs:{V:tx('Olá!')}},{kind:'block',type:'vis_led'},{kind:'block',type:'vis_andar',inputs:{N:sh(50)}},{kind:'block',type:'vis_girar',inputs:{N:sh(30)}},{kind:'block',type:'vis_parar'}]},
 cor:{kind:'category',name:'Visão',colour:CS,contents:[{kind:'block',type:'vis_centro'},{kind:'block',type:'vis_cor_tem'},{kind:'block',type:'vis_cor_pct'},{kind:'block',type:'vis_cor_pos'},{kind:'block',type:'vis_cor_obj'},{kind:'block',type:'vis_pixel',inputs:{X:sh(160),Y:sh(120)}}]},
 aprende:{kind:'category',name:'Aprender',colour:CL,contents:[{kind:'block',type:'vis_classe'},{kind:'block',type:'vis_classe_eh'},{kind:'block',type:'vis_conf'},{kind:'block',type:'vis_sem'},{kind:'block',type:'vis_tampa_classe'},{kind:'block',type:'vis_tampa'},{kind:'block',type:'vis_fechar'},{kind:'block',type:'vis_ajuda'},{kind:'block',type:'vis_medida'}]},
 moda:{kind:'category',name:'Moda',colour:CL,contents:[{kind:'block',type:'vis_difmatiz'},{kind:'block',type:'vis_neutra'},{kind:'block',type:'vis_roupa'}]},
 pose:{kind:'category',name:'Corpo',colour:CB,contents:[{kind:'block',type:'vis_pessoa'},{kind:'block',type:'vis_ang'},{kind:'block',type:'vis_ang3',fields:{B:'25',A:'23',C:'27'}},{kind:'block',type:'vis_ponto',fields:{P:'15'}},{kind:'block',type:'vis_ponto',fields:{E:'Y',P:'0'}},{kind:'block',type:'vis_dist',fields:{A:'15',B:'16'}},{kind:'block',type:'vis_braco',inputs:{N:sh(90)}}]},
 som:{kind:'category',name:'Som',colour:CO,contents:[{kind:'block',type:'vis_volume'},{kind:'block',type:'vis_freq'},{kind:'block',type:'vis_palavra'},{kind:'block',type:'vis_esquece'}]},
 ctl:{kind:'category',name:'Controle',colour:CC,contents:[{kind:'block',type:'vis_sempre'},{kind:'block',type:'controls_if'},{kind:'block',type:'controls_if',extraState:{hasElse:true}},{kind:'block',type:'controls_repeat_ext',inputs:{TIMES:sh(3)}},{kind:'block',type:'controls_whileUntil'},{kind:'block',type:'vis_esperar',inputs:{N:sh(1)}},{kind:'block',type:'vis_tempo'}]},
 log:{kind:'category',name:'Lógica',colour:'#5B80A5',contents:[{kind:'block',type:'logic_compare'},{kind:'block',type:'logic_operation'},{kind:'block',type:'logic_negate'},{kind:'block',type:'logic_boolean'}]},
 mat:{kind:'category',name:'Matemática',colour:'#5B67A5',contents:[{kind:'block',type:'math_number'},{kind:'block',type:'math_arithmetic',inputs:{A:sh(1),B:sh(1)}},{kind:'block',type:'math_single',fields:{OP:'ABS'},inputs:{NUM:sh(-5)}},{kind:'block',type:'math_round',inputs:{NUM:sh(3.1)}}]},
 txt:{kind:'category',name:'Texto',colour:'#5BA58C',contents:[{kind:'block',type:'text'},{kind:'block',type:'text_join'}]},
 var:{kind:'category',name:'Variáveis',colour:'#A55B80',custom:'VARIABLE'}
};
function toolbox(modo){const m=modo==='moda'?['moda']:[modo];return {kind:'categoryToolbox',contents:[CAT.robo,...m.map(k=>CAT[k]),CAT.ctl,CAT.log,CAT.mat,CAT.txt,CAT['var']]}}
const tema=Blockly.Theme.defineTheme('dcv',{base:Blockly.Themes.Classic,fontStyle:{family:'Poppins, sans-serif',weight:'500',size:11},componentStyles:{workspaceBackgroundColour:'#fbfcfe',toolboxBackgroundColour:'#0E2354',toolboxForegroundColour:'#ffffff',flyoutBackgroundColour:'#eef1f7',flyoutOpacity:1,scrollbarColour:'#c4cbda'}});
const ws=Blockly.inject('blk',{toolbox:toolbox(ENTRA[0].modo),renderer:'zelos',theme:tema,sounds:false,media:'../robotica/lib/media/',trashcan:true,zoom:{controls:true,wheel:true,startScale:.8},move:{scrollbars:true,drag:true,wheel:false},grid:{spacing:24,length:2,colour:'#e3e8f1',snap:true}});

/* ---------- leituras ---------- */
const ptos=()=>POSE.L;
const pto=i=>{const L=ptos();return L&&L[i]?L[i]:{x:-1,y:-1}};
function knn(){if(!MED||!EX.length)return {classe:'?',conf:0,viz:[],sem:0};const f=vetor(MED),d=EX.map(e=>({e,d:Math.hypot(...vetor(e.m).map((v,i)=>v-f[i]))})).sort((a,b)=>a.d-b.d),k=Math.min(APR.k,d.length),viz=d.slice(0,k),cont={};
  viz.forEach(v=>cont[v.e.c]=(cont[v.e.c]||0)+1);let best=null;for(const c in cont)if(!best||cont[c]>cont[best]||(cont[c]===cont[best]&&viz.find(v=>v.e.c===c).d<viz.find(v=>v.e.c===best).d))best=c;return {classe:best,conf:Math.round(cont[best]/k*100),viz,sem:Math.max(0,Math.round(100*(1-d[0].d/.3)))}}
const vetor=m=>[m.vermelho/255,m.verde/255,m.azul/255,Math.min(m.textura,40)/40,Math.min(m.reflexo,30)/30];
let KNN={classe:'?',conf:0,viz:[],sem:0};
function leSensores(){if(!CENA)return;if(CENA.tipo==='img'||CENA.tipo==='pose')analisa();
  if(M.modo==='aprende'){MED=medidas();KNN=knn()}
  if(M.modo==='moda'){ROUPA.cima=roupa('cima');ROUPA.baixo=roupa('baixo')}}

/* ---------- aprender com exemplos ---------- */
const APR={k:3,classeAtiva:0,teste:null};let EX=[];
try{const g=JSON.parse(localStorage.getItem('dc-visao-exemplos')||'null');if(g&&g.ex){EX=g.ex;if(g.classes)CLASSES=g.classes}}catch(e){}
const guardaEx=()=>{try{localStorage.setItem('dc-visao-exemplos',JSON.stringify({ex:EX,classes:CLASSES}))}catch(e){}};
function medidasDe(item,seed){sx.setTransform(1,0,0,1,0,0);sx.clearRect(0,0,IW,IH);esteiraFundo(sx,0);desenhaItem(sx,item,rng(seed),160,120);analisa();return medidas()}
function exemplosProntos(){EX=[];const L=ITENS.filter(i=>i.c!=='mista');let s=500;CLASSES=['plástico','papel','metal','orgânico'];for(const it of L)for(let q=0;q<3;q++){const m=medidasDe(it,s++);if(m)EX.push({m,c:it.c})}guardaEx();desenhaFonte();analisa()}
function testa20(){const L=ITENS.filter(i=>i.c!=='mista'&&CLASSES.includes(i.c)),r=rng(9090),erros=[];let ok=0,n=0;const salvaMED=MED;
  for(let q=0;q<20;q++){const it=L[Math.floor(r()*L.length)];MED=medidasDe(it,8000+q);const p=knn();n++;if(p.classe===it.c)ok++;else erros.push(it.n+' → '+p.classe)}
  MED=salvaMED;APR.teste={ok,n,pct:Math.round(ok/n*100),erros};desenhaFonte();leSensores();montaFerr()}

/* ---------- câmera, microfone, pose ---------- */
async function ligaCamera(){if(camStream)return true;try{camStream=await navigator.mediaDevices.getUserMedia({video:{width:640,height:480,facingMode:'user'},audio:false});$('vid').srcObject=camStream;await $('vid').play();return true}catch(e){st('Não consegui abrir a câmera: '+e.name+'. Use as imagens de exemplo.');return false}}
function desligaCamera(){if(camStream){camStream.getTracks().forEach(t=>t.stop());camStream=null}}
async function ligaMic(){if(micStream)return true;try{micStream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}});const a=pegaAudio();const s=a.createMediaStreamSource(micStream);aud.an=a.createAnalyser();aud.an.fftSize=1024;s.connect(aud.an);return true}catch(e){st('Não consegui abrir o microfone: '+e.name+'. Use os sons de exemplo.');return false}}
function desligaMic(){if(micStream){micStream.getTracks().forEach(t=>t.stop());micStream=null}}
function pegaAudio(){if(!aud){const C=window.AudioContext||window.webkitAudioContext;aud={ctx:new C()}}if(aud.ctx.state==='suspended')aud.ctx.resume();return aud.ctx}
async function carregaPose(){if(poseLM||carregandoPose)return;carregandoPose=true;st('Carregando o detector de pontos do corpo (uns 6 MB, só na primeira vez)…');
  try{const base=new URL('lib/mediapipe/',location.href).href,m=await import(base+'vision_bundle.mjs'),fs=await m.FilesetResolver.forVisionTasks(base.replace(/\/$/,''));
    poseLM=await m.PoseLandmarker.createFromOptions(fs,{baseOptions:{modelAssetPath:base+'pose_landmarker_lite.task',delegate:'CPU'},runningMode:'VIDEO',numPoses:1});st('Detector de pontos pronto.')}
  catch(e){st('Não consegui carregar o detector de pontos: '+e.message)}carregandoPose=false}
/* som de verdade para os exemplos (opcional) */
let ouvir=false;
function somExemplo(v){if(!ouvir||fonte!=='ex'||!CENA||CENA.tipo!=='som'){if(aud&&aud.g)aud.g.gain.value=0;if(aud&&aud.gn)aud.gn.gain.value=0;return}
  const a=pegaAudio();if(!aud.o){aud.o=a.createOscillator();aud.g=a.createGain();aud.g.gain.value=0;aud.o.connect(aud.g).connect(a.destination);aud.o.start();
    const b=a.createBuffer(1,a.sampleRate,a.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;aud.n=a.createBufferSource();aud.n.buffer=b;aud.n.loop=true;aud.gn=a.createGain();aud.gn.gain.value=0;aud.n.connect(aud.gn).connect(a.destination);aud.n.start()}
  if(CENA===CENAS.gerador)aud.o.type=CENAS.gerador.G.forma==='seno'?'sine':CENAS.gerador.G.forma==='quadrada'?'square':'sawtooth';else aud.o.type='sine';
  const f=v.tom||SOM.freq||0,amp=(v.amp!=null?v.amp:SOM.vol/100*.4);aud.o.frequency.value=f||200;aud.g.gain.value=f?Math.min(.3,amp*.5):0;aud.gn.gain.value=(v.ruido||(CENA.pal&&v.pal&&T-v.desde<.7?.04:0))*.3}
/* reconhecimento de fala do navegador: só com o aviso aceito */
let rec=null;
function ligaFala(on){if(!on){if(rec){rec.onend=null;rec.stop();rec=null}return}
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR){st('Este navegador não reconhece fala. Digite as palavras na caixa.');return false}
  rec=new SR();rec.lang='pt-BR';rec.continuous=true;rec.interimResults=false;rec.onresult=e=>{const r=e.results[e.results.length-1];ouviu(r[0].transcript)};rec.onend=()=>{if(rec)try{rec.start()}catch(e){}};try{rec.start()}catch(e){}return true}
function ouviu(w){PAL.txt=String(w).toLowerCase().trim().replace(/[.!?]+$/,'');PAL.t=T}

/* ---------- fonte da imagem/som ---------- */
function desenhaFonte(){if(!CENA)return;sx.setTransform(1,0,0,1,0,0);sx.globalAlpha=1;try{desenhaFonte_()}catch(e){console.error(e)}finally{sx.setTransform(1,0,0,1,0,0)}}
function desenhaFonte_(){if(fonte==='cam'&&camStream){const v=$('vid');if(v.readyState>=2){sx.save();sx.translate(IW,0);sx.scale(-1,1);const k=Math.max(IW/v.videoWidth,IH/v.videoHeight),w=v.videoWidth*k,h=v.videoHeight*k;sx.drawImage(v,(IW-w)/2,(IH-h)/2,w,h);sx.restore()}
    if(CENA.tipo==='pose'){if(poseLM&&v.readyState>=2&&v.currentTime!==ultimoVideoT){ultimoVideoT=v.currentTime;try{const r=poseLM.detectForVideo(v,performance.now());const l=r.landmarks&&r.landmarks[0];
      POSE.L=l?l.map(p=>({x:Math.round((1-((p.x-.5)*v.videoWidth*k/IW+.5))*IW*10)/10,y:Math.round(((p.y-.5)*v.videoHeight*k/IH+.5)*IH*10)/10,v:p.visibility??1})):null}catch(e){}}}
    return}
  if(CENA.tipo==='img')CENA.desenha(sx,T);
  else if(CENA.tipo==='pose'){POSE.L=CENA.pontos(T);desenhaPessoa(sx,POSE.L)}
  else if(CENA.tipo==='som'){if(fonte==='mic'&&aud&&aud.an){const b=new Float32Array(aud.an.fftSize);aud.an.getFloatTimeDomainData(b);analisaSom(b,aud.ctx.sampleRate)}
    else{analisaSom(CENA.quadro(T),FS);if(CENA.palavra){const w=CENA.palavra(T);if(w)ouviu(w)}}}}
function opcoesFonte(){const s=$('fonte'),t=CENA.tipo;const L=[['ex','Exemplo: '+CENA.nome]];
  for(const k in CENAS)if(CENAS[k].tipo===t&&CENAS[k]!==CENA&&(M.livre||false))L.push(['cena:'+k,'Exemplo: '+CENAS[k].nome]);
  if(t==='som')L.push(['mic','Microfone do computador']);else L.push(['cam','Câmera do computador']);
  s.innerHTML=L.map(([v,n])=>`<option value="${v}">${n}</option>`).join('');s.value=fonte==='ex'?'ex':fonte}
$('fonte').onchange=async e=>{const v=e.target.value;if(v.startsWith('cena:')){CENA=CENAS[v.slice(5)];fonte='ex';T=0;opcoesFonte();montaFerr();return}
  if(v==='cam'){if(await ligaCamera()){fonte='cam';if(CENA.tipo==='pose')carregaPose()}else e.target.value='ex'}
  else if(v==='mic'){if(await ligaMic())fonte='mic';else e.target.value='ex'}
  else{fonte='ex';desligaCamera();desligaMic();CENA=CENAS[M.cena];T=0}
  montaFerr()};

/* ---------- interpretador ---------- */
const PARE={};let vel=1,tk=0;
const quadro=()=>new Promise(r=>requestAnimationFrame(()=>{desenha();r()}));
function passo(){T+=DT;R.ang+=R.vg*.6*DT;const a=R.ang*Math.PI/180;R.x+=R.va*.3*Math.sin(a)*DT;R.y+=R.va*.3*Math.cos(a)*DT;
  if(R.ajuda&&T-R.ajudaT>1.5)R.ajuda=false;desenhaFonte();leSensores();confere()}
async function tick(){if(parar)throw PARE;passo();tk++;if(tk%vel===0)await quadro()}
const val=async(b,n,def=0)=>{const t=b.getInputTargetBlock(n);return t?await avalia(t):def};
const num=v=>{const n=Number(v);return isFinite(n)?n:0};
async function avalia(b){switch(b.type){
 case 'math_number':return Number(b.getFieldValue('NUM'));
 case 'text':return b.getFieldValue('TEXT');
 case 'text_join':{let s='';for(let i=0;b.getInput('ADD'+i);i++)s+=fmtTexto(await val(b,'ADD'+i,''));return s}
 case 'math_arithmetic':{const a=num(await val(b,'A')),c=num(await val(b,'B'));return {ADD:a+c,MINUS:a-c,MULTIPLY:a*c,DIVIDE:c?a/c:0,POWER:a**c}[b.getFieldValue('OP')]}
 case 'math_single':{const a=num(await val(b,'NUM'));return {ROOT:Math.sqrt(a),ABS:Math.abs(a),NEG:-a,LN:Math.log(a),LOG10:Math.log10(a),EXP:Math.exp(a),POW10:10**a}[b.getFieldValue('OP')]}
 case 'math_round':{const a=num(await val(b,'NUM'));return {ROUND:Math.round(a),ROUNDUP:Math.ceil(a),ROUNDDOWN:Math.floor(a)}[b.getFieldValue('OP')]}
 case 'logic_compare':{const a=await val(b,'A'),c=await val(b,'B'),o=b.getFieldValue('OP');if(o==='EQ')return igual(a,c);if(o==='NEQ')return !igual(a,c);return {LT:a<c,LTE:a<=c,GT:a>c,GTE:a>=c}[o]}
 case 'logic_operation':{const a=await val(b,'A',false);if(b.getFieldValue('OP')==='AND')return !!a&&!!await val(b,'B',false);return !!a||!!await val(b,'B',false)}
 case 'logic_negate':return !await val(b,'BOOL',false);
 case 'logic_boolean':return b.getFieldValue('BOOL')==='TRUE';
 case 'variables_get':return vars[b.getFieldValue('VAR')]??0;
 case 'vis_tempo':return Math.round(T*10)/10;
 case 'vis_pixel':{const x=num(await val(b,'X')),y=num(await val(b,'Y')),p=pixel(x,y),q=b.getFieldValue('Q');if(q==='R')return p[0];if(q==='G')return p[1];if(q==='B')return p[2];const h=hsv(...p);return h['HSV'.indexOf(q)]}
 case 'vis_centro':{const p=pixel(160,120),h=hsv(...p);return nomeHSV(...h)}
 case 'vis_cor_tem':return stats(b.getFieldValue('C')).blobs.length>0;
 case 'vis_cor_pct':return Math.round(stats(b.getFieldValue('C')).pct*10)/10;
 case 'vis_cor_pos':{const s=stats(b.getFieldValue('C'));if(!s.blobs.length)return -1;return Math.round(b.getFieldValue('E')==='X'?s.x:s.y)}
 case 'vis_cor_obj':return stats(b.getFieldValue('C')).blobs.length;
 case 'vis_classe':return KNN.classe;
 case 'vis_classe_eh':return KNN.classe===b.getFieldValue('C');
 case 'vis_conf':return KNN.conf;
 case 'vis_sem':return KNN.sem;
 case 'vis_medida':return MED?MED[b.getFieldValue('Q')]:0;
 case 'vis_roupa':{const r=ROUPA[b.getFieldValue('P')];return r?r[b.getFieldValue('Q')]:0}
 case 'vis_difmatiz':return ROUPA.cima?difH(ROUPA.cima.matiz,ROUPA.baixo.matiz):0;
 case 'vis_neutra':{const r=ROUPA[b.getFieldValue('P')];return !!r&&(r.sat<AJ.sat||r.bri<AJ.bri)}
 case 'vis_pessoa':return !!ptos();
 case 'vis_ponto':{const p=pto(+b.getFieldValue('P'));return Math.round(b.getFieldValue('E')==='X'?p.x:p.y)}
 case 'vis_dist':{if(!ptos())return 0;const a=pto(+b.getFieldValue('A')),c=pto(+b.getFieldValue('B'));return Math.round(Math.hypot(a.x-c.x,a.y-c.y)*10)/10}
 case 'vis_ang3':{if(!ptos())return 0;return Math.round(angulo3(pto(+b.getFieldValue('A')),pto(+b.getFieldValue('B')),pto(+b.getFieldValue('C'))))}
 case 'vis_ang':{if(!ptos())return 0;const [a,c,d]=ANGS[b.getFieldValue('J')];return Math.round(angulo3(pto(a),pto(c),pto(d)))}
 case 'vis_volume':return SOM.vol;
 case 'vis_freq':return SOM.freq;
 case 'vis_palavra':return T-PAL.t<2.5?PAL.txt:'';
 default:return 0}}
const igual=(a,b)=>typeof a==='string'||typeof b==='string'?String(a).trim().toLowerCase()===String(b).trim().toLowerCase():a==b;
const fmtTexto=v=>typeof v==='number'?fmt(v):typeof v==='boolean'?(v?'verdadeiro':'falso'):String(v);
async function seq(b){while(b){if(b.isEnabled())await exec(b);b=b.getNextBlock()}}
async function exec(b){ws.highlightBlock(b.id);if(parar)throw PARE;switch(b.type){
 case 'vis_sempre':for(;;){await seq(b.getInputTargetBlock('DO'));await tick()}
 case 'vis_esperar':{let n=Math.max(0,num(await val(b,'N')))/DT;while(n-->.5)await tick();break}
 case 'controls_repeat_ext':{const n=Math.round(num(await val(b,'TIMES')));for(let i=0;i<n;i++){await seq(b.getInputTargetBlock('DO'));await tick()}break}
 case 'controls_whileUntil':{const ate=b.getFieldValue('MODE')==='UNTIL';while(!!(await val(b,'BOOL',false))!==ate){await seq(b.getInputTargetBlock('DO'));await tick()}break}
 case 'controls_if':{let i=0,feito=false;while(b.getInput('IF'+i)){if(await val(b,'IF'+i,false)){await seq(b.getInputTargetBlock('DO'+i));feito=true;break}i++}if(!feito&&b.getInput('ELSE'))await seq(b.getInputTargetBlock('ELSE'));break}
 case 'variables_set':vars[b.getFieldValue('VAR')]=await val(b,'VALUE');break;
 case 'math_change':{const k=b.getFieldValue('VAR');vars[k]=num(vars[k])+num(await val(b,'DELTA'));break}
 case 'vis_dizer':{const v=await val(b,'V','');R.fala=fmtTexto(v);R.falaNum=typeof v==='number'?v:(isFinite(Number(String(v).replace(',','.')))&&String(v).trim()!==''?Number(String(v).replace(',','.')):NaN);R.falaT=T;break}
 case 'vis_led':{const c=b.getFieldValue('C');R.led=c==='apagado'?null:c;break}
 case 'vis_andar':R.va=Math.max(-100,Math.min(100,num(await val(b,'N'))));break;
 case 'vis_girar':R.vg=Math.max(-100,Math.min(100,num(await val(b,'N'))));break;
 case 'vis_parar':R.va=R.vg=0;break;
 case 'vis_tampa':R.tampa=b.getFieldValue('C');R.tampaT=T;R.ajuda=false;break;
 case 'vis_tampa_classe':R.tampa=KNN.classe==='?'?null:KNN.classe;R.tampaT=T;R.ajuda=false;break;
 case 'vis_fechar':R.tampa=null;break;
 case 'vis_ajuda':R.ajuda=true;R.ajudaT=T;R.tampa=null;break;
 case 'vis_braco':{const n=Math.max(0,Math.min(180,num(await val(b,'N'))));if(b.getFieldValue('L')==='E')R.bE=n;else R.bD=n;break}
 case 'vis_esquece':PAL.txt='';break;
}}

/* ---------- conferência das missões ---------- */
let CK={};
function zeraCK(){CK={kAt:null,bom:0,tot:0,seguidos:0,soma:0,tempo:0,taxaB:0,taxaT:0,feito:false}}
function confere(){if(!M||M.livre||venceu||fonte!=='ex'||!rodando)return;const v=CENA.verdade(T),c=M.chk;let txt='';
  if(c.tipo==='janela'||c.tipo==='janelaSoma'){const k=M.k(v);if(CK.kAt!==k){if(CK.kAt!==null&&CK.tot>0){const passou=CK.bom/CK.tot>=(c.minimo||.85);if(c.tipo==='janela')CK.seguidos=passou?CK.seguidos+1:0;else if(passou)CK.soma++}CK.kAt=k;CK.k0=T;CK.bom=0;CK.tot=0}
    if(T-CK.k0>=c.grace){CK.tot++;if(M.ok(v))CK.bom++}
    const agora=CK.tot>=60&&CK.bom/CK.tot>=(c.minimo||.85)?1:0,n=(c.tipo==='janela'?CK.seguidos:CK.soma)+agora;txt=(c.tipo==='janela'?'Seguidos: ':'Certos: ')+n+' de '+c.meta;if(n>=c.meta)return vitoria()}
  else if(c.tipo==='tempo'){if(M.ok(v))CK.tempo+=DT;txt='Tempo certo: '+fmt(Math.floor(CK.tempo*10)/10)+' de '+c.seg+' s';if(CK.tempo>=c.seg)return vitoria()}
  else if(c.tipo==='taxa'){CK.taxaT++;if(M.ok(v))CK.taxaB++;const p=CK.taxaB/CK.taxaT;txt='Acerto: '+Math.round(p*100)+'% · '+fmt(Math.floor(T))+' de '+c.seg+' s';if(T>=c.seg){if(p>=c.min)return vitoria();txt+=' (faltou acerto: tente de novo)';parar=true}}
  else if(c.tipo==='fim'){const fim=CENA.fim;txt='O robô disse: '+(isNaN(R.falaNum)?'nada':fmt(R.falaNum))+' · '+fmt(Math.max(0,Math.ceil(fim-T)))+' s para acabar';if(T>=fim){if(M.ok(v))return vitoria();txt='O certo era '+(v.bons??v.total)+'. O robô disse '+(isNaN(R.falaNum)?'nada':fmt(R.falaNum))+'.';parar=true}}
  else if(c.tipo==='treino'){return}
  if(CENA.fim&&CENA.fim<9999&&T>CENA.fim+1&&c.tipo!=='fim'&&c.tipo!=='taxa'){txt+=' · a cena acabou: ajuste o programa e tente de novo';parar=true}
  $('prog').textContent=txt;$('prog').classList.add('on')}
function confereTreino(){if(!M||M.chk.tipo!=='treino'||venceu)return;const cont=CLASSES.map(c=>EX.filter(e=>e.c===c).length),ok=cont.every(n=>n>=3)&&APR.teste&&APR.teste.pct>=70;
  $('prog').textContent='Exemplos: '+CLASSES.map((c,i)=>c+' '+cont[i]).join(' · ')+(APR.teste?' · teste: '+APR.teste.pct+'%':'');$('prog').classList.add('on');if(ok)vitoria()}
function vitoria(){venceu=true;if(rodando)parar=true;$('ok').classList.add('on');$('prog').textContent='Missão cumprida!';try{localStorage.setItem('dc-visao-ok-'+M.id,'1')}catch(e){}opcoesMissao()}

/* ---------- desenho ---------- */
let mostra={mascara:'laranja',verMasc:false,numeros:false},lupa=null,fix=null;
function ajusta(c){const r=c.getBoundingClientRect(),d=window.devicePixelRatio||1;if(!r.width)return null;const w=Math.round(r.width*d),h=Math.round(r.height*d);if(c.width!==w||c.height!==h){c.width=w;c.height=h}return {w:r.width,h:r.height,d}}
function desenha(){desenhaOlho();desenhaRobo();atualizaSens()}
function desenhaOlho(){const A=ajusta(cv);if(!A)return;const k=A.w/IW;cx.setTransform(A.d,0,0,A.d,0,0);
  if(CENA.tipo==='som'){desenhaSom(cx,A.w,A.h);return}
  cx.imageSmoothingEnabled=CENA===CENAS.pixels?false:true;cx.drawImage(src,0,0,A.w,A.h);cx.save();cx.scale(k,k);
  if(M.modo==='cor'){if(mostra.verMasc){const s=stats(mostra.mascara),id=cx.createImageData(IW,IH);for(let i=0;i<NPX;i++)if(ehCor(i,mostra.mascara)){id.data[i*4]=255;id.data[i*4+1]=0;id.data[i*4+2]=200;id.data[i*4+3]=150}
      const t=document.createElement('canvas');t.width=IW;t.height=IH;t.getContext('2d').putImageData(id,0,0);cx.drawImage(t,0,0)}
    const s=stats(mostra.mascara);cx.lineWidth=1.5/k*1.4;s.blobs.forEach((o,i)=>{cx.strokeStyle='#ff00c8';cx.strokeRect(o.x-1,o.y-1,o.w+2,o.h+2);cx.fillStyle='#ff00c8';cx.font=`700 ${11}px Poppins`;cx.fillText(i+1,o.x,o.y-3)});
    if(s.blobs.length){cx.strokeStyle='#fff';cx.lineWidth=2.5;cx.beginPath();cx.moveTo(s.x-7,s.y);cx.lineTo(s.x+7,s.y);cx.moveTo(s.x,s.y-7);cx.lineTo(s.x,s.y+7);cx.stroke();cx.strokeStyle='#ff00c8';cx.lineWidth=1.2;cx.stroke()}
    cx.strokeStyle='rgba(255,255,255,.9)';cx.lineWidth=1;cx.beginPath();cx.arc(160,120,5,0,7);cx.moveTo(150,120);cx.lineTo(155,120);cx.moveTo(165,120);cx.lineTo(170,120);cx.stroke()}
  if(M.modo==='aprende'){cx.setLineDash([5,4]);cx.strokeStyle='#F78D33';cx.lineWidth=2;cx.strokeRect(100,60,120,120);cx.setLineDash([]);
    cx.fillStyle='rgba(14,35,84,.85)';rr(cx,100,186,120,24,6);cx.fill();cx.fillStyle='#fff';cx.font='600 11px Poppins';cx.textAlign='center';cx.fillText(EX.length?KNN.classe+' · '+KNN.conf+'%':'sem exemplos',160,202);cx.textAlign='left'}
  if(M.modo==='moda'){cx.setLineDash([4,3]);cx.strokeStyle='#fff';cx.lineWidth=1.5;cx.strokeRect(135,75,51,50);cx.strokeRect(135,150,51,45);cx.setLineDash([])}
  if(CENA.tipo==='pose'&&POSE.L){const L=POSE.L;cx.strokeStyle='rgba(255,255,255,.95)';cx.lineWidth=2.2;for(const [a,b] of LIG){if(!L[a]||!L[b])continue;cx.beginPath();cx.moveTo(L[a].x,L[a].y);cx.lineTo(L[b].x,L[b].y);cx.stroke()}
    cx.strokeStyle='#F78D33';cx.lineWidth=1.3;for(const [a,b] of LIG){if(!L[a]||!L[b])continue;cx.beginPath();cx.moveTo(L[a].x,L[a].y);cx.lineTo(L[b].x,L[b].y);cx.stroke()}
    L.forEach((p,i)=>{if(!p)return;cx.fillStyle=i<11?'#ffd54f':i%2?'#29b6f6':'#ef5350';cx.beginPath();cx.arc(p.x,p.y,2.6,0,7);cx.fill();if(mostra.numeros&&(i===0||i>10)){cx.fillStyle='#0E2354';cx.font='700 8px Poppins';cx.fillText(i,p.x+3,p.y-3)}});
    const [a,b,c]=ANGS['joelho esquerdo'];if(L[a]&&L[b]&&L[c]){const g=Math.round(angulo3(L[a],L[b],L[c]));cx.fillStyle='rgba(14,35,84,.85)';rr(cx,L[b].x+8,L[b].y-9,40,16,5);cx.fill();cx.fillStyle='#fff';cx.font='700 10px Poppins';cx.fillText(g+'°',L[b].x+13,L[b].y+3)}}
  cx.restore();
  const q=fix||lupa;if(q&&CENA.tipo!=='som'){const p=pixel(q.x,q.y),h=hsv(...p),z=9,cel=11,X=A.w-160,Y=10;cx.fillStyle='rgba(255,255,255,.95)';cx.fillRect(X-6,Y-6,158,z*cel+64);
    for(let i=0;i<z;i++)for(let j=0;j<z;j++){const pp=pixel(q.x+i-4,q.y+j-4);cx.fillStyle=css(pp);cx.fillRect(X+i*cel,Y+j*cel,cel,cel)}cx.strokeStyle='#0E2354';cx.lineWidth=2;cx.strokeRect(X+4*cel,Y+4*cel,cel,cel);
    cx.fillStyle='#0E2354';cx.font='600 12px Poppins';cx.fillText(`x ${q.x}  y ${q.y}`,X,Y+z*cel+16);cx.fillText(`R ${p[0]}  G ${p[1]}  B ${p[2]}`,X,Y+z*cel+32);cx.fillText(nomeHSV(...h)+` · matiz ${h[0]}°`,X,Y+z*cel+48)}}
function desenhaSom(c,w,h){c.fillStyle='#0E2354';c.fillRect(0,0,w,h);const o=SOM.onda,n=o.length,hm=h*.42;
  c.strokeStyle='rgba(255,255,255,.15)';c.beginPath();c.moveTo(0,hm/2+8);c.lineTo(w,hm/2+8);c.stroke();c.strokeStyle='#F78D33';c.lineWidth=1.6;c.beginPath();
  const ms=n/SOM.fs*1000;for(let i=0;i<n;i++){const x=i/n*w,y=hm/2+8-o[i]*hm*.9;i?c.lineTo(x,y):c.moveTo(x,y)}c.stroke();
  c.fillStyle='#fde9d8';c.font='600 12px Poppins';c.fillText('Onda (os últimos '+fmt(Math.round(ms))+' milésimos de segundo)',10,18);
  const y0=h-22,eh=h*.42,fmax=4000,e=SOM.esp,k=SOM.fs/(e.length*2);let mx=1e-6;for(let i=2;i<e.length;i++)if(e[i]>mx)mx=e[i];const esc=Math.max(mx,40);
  c.fillStyle='#fde9d8';c.fillText('Espectro: quanto de cada frequência',10,y0-eh-6);c.strokeStyle='rgba(255,255,255,.25)';c.beginPath();c.moveTo(0,y0);c.lineTo(w,y0);c.stroke();
  c.font='500 10px Poppins';for(let f=0;f<=fmax;f+=500){const x=f/fmax*w;c.fillStyle='rgba(255,255,255,.55)';c.fillText(f+' Hz',Math.min(x+2,w-40),y0+14);c.fillRect(x,y0,1,4)}
  c.fillStyle='#1E9E8F';for(let i=1;i<e.length&&i*k<=fmax;i++){const x=i*k/fmax*w,bh=e[i]/esc*eh;c.fillRect(x,y0-bh,Math.max(1.5,k/fmax*w),bh)}
  if(SOM.freq){const x=SOM.freq/fmax*w;c.strokeStyle='#fff';c.setLineDash([4,3]);c.beginPath();c.moveTo(x,y0);c.lineTo(x,y0-eh);c.stroke();c.setLineDash([]);c.fillStyle='#fff';c.font='700 12px Poppins';c.fillText(SOM.freq+' Hz',Math.min(x+4,w-70),y0-eh+12)}
  c.fillStyle='rgba(255,255,255,.15)';c.fillRect(w-26,30,14,h*.4);c.fillStyle=SOM.vol>70?'#ef5350':'#F78D33';const vh=SOM.vol/100*h*.4;c.fillRect(w-26,30+h*.4-vh,14,vh);c.fillStyle='#fff';c.font='600 10px Poppins';c.fillText(SOM.vol,w-28,24);
  const pw=T-PAL.t<2.5?PAL.txt:'';if(pw){c.fillStyle='#F78D33';rr(c,w/2-90,h/2-18,180,32,10);c.fill();c.fillStyle='#fff';c.font='700 15px Poppins';c.textAlign='center';c.fillText('“'+pw+'”',w/2,h/2+4);c.textAlign='left'}}
const LEDC={vermelho:'#e53935',laranja:'#F78D33',amarelo:'#fdd835',verde:'#43a047',azul:'#1e88e5',roxo:'#8e24aa',branco:'#ffffff'};
function desenhaRobo(){const A=ajusta(rb);if(!A)return;const c=rx,k=A.w/480;c.setTransform(A.d*k,0,0,A.d*k,0,0);c.fillStyle='#fff';c.fillRect(0,0,480,190);
  /* robô de frente */
  const X=95,Y=100,g=Math.max(-1,Math.min(1,R.vg/60));c.fillStyle='#dfe4ee';c.fillRect(30,168,130,4);
  c.fillStyle='#0E2354';rr(c,X-36,Y-12,72,62,12);c.fill();
  const braco=(lado,ang)=>{const sxp=X+lado*36,sy=Y-2,a=ang*Math.PI/180,ex=sxp+lado*44*Math.sin(a),ey=sy+44*Math.cos(a);c.strokeStyle='#5b6785';c.lineWidth=9;c.lineCap='round';c.beginPath();c.moveTo(sxp,sy);c.lineTo(ex,ey);c.stroke();c.fillStyle='#F78D33';c.beginPath();c.arc(ex,ey,6,0,7);c.fill()};
  braco(-1,R.bE);braco(1,R.bD);
  c.fillStyle='#0E2354';rr(c,X-30,Y-62,60,44,12);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(X-12,Y-41,9,0,7);c.arc(X+12,Y-41,9,0,7);c.fill();
  c.fillStyle='#0E2354';c.beginPath();c.arc(X-12+g*4,Y-41,4,0,7);c.arc(X+12+g*4,Y-41,4,0,7);c.fill();c.strokeStyle='#F78D33';c.lineWidth=3;c.beginPath();c.moveTo(X,Y-62);c.lineTo(X,Y-72);c.stroke();c.fillStyle='#F78D33';c.beginPath();c.arc(X,Y-74,4,0,7);c.fill();
  c.fillStyle=R.led?LEDC[R.led]:'#39466b';c.beginPath();c.arc(X,Y+10,9,0,7);c.fill();if(R.led){c.strokeStyle='rgba(255,255,255,.7)';c.lineWidth=1.5;c.stroke()}
  c.fillStyle='#14213d';rr(c,X-34,Y+48,20,18,5);c.fill();rr(c,X+14,Y+48,20,18,5);c.fill();
  c.fillStyle='#5b6785';c.font='600 10px Poppins';c.textAlign='center';c.fillText(R.va?'andando '+Math.round(R.va):(R.vg?'girando':'parado'),X,183);c.textAlign='left';
  const fala=R.ajuda?'Não tenho certeza. Alguém me ajuda?':R.fala;if(fala){c.font='600 12px Poppins';const lin=quebra(c,fala,128).slice(0,3),tw=Math.max(...lin.map(l=>c.measureText(l).width))+18,th=10+lin.length*15;c.fillStyle='#FDE9D8';rr(c,X+36,4,tw,th,9);c.fill();c.beginPath();c.moveTo(X+44,th+3);c.lineTo(X+30,th+14);c.lineTo(X+58,th+3);c.fill();c.fillStyle='#0E2354';lin.forEach((l,i)=>c.fillText(l,X+45,19+i*15))}
  /* painel da direita */
  const P=250;c.save();c.translate(P,0);
  if(M.modo==='aprende'){const n=CLASSES.length,w=Math.min(56,214/n);CLASSES.forEach((nome,i)=>{const x=i*(w+4)+4,ab=R.tampa===nome;c.fillStyle=['#e53935','#1e88e5','#fdd835','#8d6e63','#43a047','#8e24aa'][i%6];rr(c,x,70,w,90,6);c.fill();
      c.save();c.translate(x,ab?64:68);if(ab)c.rotate(-.5);c.fillStyle='#0E2354';rr(c,-2,0,w+4,8,3);c.fill();c.restore();c.fillStyle='#fff';c.font=`700 ${n>4?8.5:10}px Poppins`;c.textAlign='center';c.fillText(nome,x+w/2,120);c.textAlign='left'});
    c.fillStyle='#0E2354';c.font='600 12px Poppins';c.fillText('Lixeira da coleta seletiva',4,20);c.font='500 11px Poppins';c.fillStyle='#5b6785';c.fillText(R.tampa?'tampa aberta: '+R.tampa:R.ajuda?'esperando ajuda':'tampas fechadas',4,38);c.fillText(EX.length+' exemplos guardados',4,182)}
  else if(M.modo==='moda'){const cxr=110,cyr=100,ra=70;for(let a=0;a<360;a+=3){c.fillStyle=`hsl(${a},85%,52%)`;c.beginPath();c.moveTo(cxr,cyr);c.arc(cxr,cyr,ra,(a-90)*Math.PI/180,(a-87)*Math.PI/180);c.fill()}c.fillStyle='#fff';c.beginPath();c.arc(cxr,cyr,ra*.55,0,7);c.fill();
    const mk=(r,nome)=>{if(!r)return;const a=(r.matiz-90)*Math.PI/180;c.fillStyle=css(r.rgb);c.strokeStyle='#0E2354';c.lineWidth=2;c.beginPath();c.arc(cxr+ra*.78*Math.cos(a),cyr+ra*.78*Math.sin(a),9,0,7);c.fill();c.stroke();c.fillStyle='#0E2354';c.font='600 9px Poppins';c.fillText(nome,cxr+ra*1.04*Math.cos(a)-8,cyr+ra*1.04*Math.sin(a)+3)};
    mk(ROUPA.cima,'cima');mk(ROUPA.baixo,'baixo');c.fillStyle='#0E2354';c.font='700 13px Poppins';c.textAlign='center';c.fillText(ROUPA.cima?difH(ROUPA.cima.matiz,ROUPA.baixo.matiz)+'°':'',cxr,cyr+5);c.textAlign='left';c.font='600 11px Poppins';c.fillText('Círculo cromático',4,14)}
  else if(M.modo==='pose'){c.fillStyle='#0E2354';c.font='600 12px Poppins';c.fillText('Ângulos agora',4,20);let y=40;for(const k of ['joelho esquerdo','quadril esquerdo','ombro esquerdo','ombro direito','cotovelo esquerdo']){const [a,b,d]=ANGS[k],L=ptos();const g=L?Math.round(angulo3(L[a],L[b],L[d])):null;c.font='500 11px Poppins';c.fillStyle='#5b6785';c.fillText(k,4,y);c.fillStyle='#0E2354';c.font='700 12px Poppins';c.fillText(g==null?'–':g+'°',120,y);c.fillStyle='#eef1f7';c.fillRect(160,y-9,60,8);c.fillStyle='#F78D33';if(g!=null)c.fillRect(160,y-9,60*g/180,8);y+=26}}
  else if(CENA===CENAS.bola){const ox=110,oy=100;c.strokeStyle='#dfe4ee';c.lineWidth=1;c.beginPath();c.arc(ox,oy,70,0,7);c.stroke();const pa=(CENAS.bola.phi(T)-90)*Math.PI/180,ra_=(R.ang-90)*Math.PI/180;
    c.fillStyle='rgba(247,141,51,.15)';c.beginPath();c.moveTo(ox,oy);c.arc(ox,oy,70,ra_-.56,ra_+.56);c.fill();c.strokeStyle='#0E2354';c.lineWidth=3;c.beginPath();c.moveTo(ox,oy);c.lineTo(ox+60*Math.cos(ra_),oy+60*Math.sin(ra_));c.stroke();bola(c,ox+70*Math.cos(pa),oy+70*Math.sin(pa),7,RGB.laranja);
    c.fillStyle='#0E2354';c.font='600 11px Poppins';c.fillText('Vista de cima: para onde o robô olha',4,14);c.fillText('robô '+Math.round(R.ang)+'°',4,182)}
  else if(CENA===CENAS.comandos||CENA===CENAS.assistente||(M.modo==='som'&&(R.va||R.x||R.y))){c.strokeStyle='#eef1f7';for(let i=0;i<=220;i+=20){c.beginPath();c.moveTo(i,10);c.lineTo(i,180);c.stroke()}for(let j=10;j<=180;j+=20){c.beginPath();c.moveTo(0,j);c.lineTo(220,j);c.stroke()}
    const px=110+R.x*2,py=110-R.y*2,a=R.ang*Math.PI/180;c.fillStyle='#0E2354';c.save();c.translate(px,py);c.rotate(a);c.beginPath();c.moveTo(0,-11);c.lineTo(8,8);c.lineTo(-8,8);c.closePath();c.fill();c.restore();c.fillStyle='#0E2354';c.font='600 11px Poppins';c.fillText('Mapa do robô (vista de cima)',4,8+186-6)}
  else if(M.modo==='cor'){const N=['vermelho','laranja','amarelo','verde','azul','roxo','rosa','branco','cinza','preto'];c.fillStyle='#0E2354';c.font='600 11px Poppins';c.fillText('Quanto da imagem é de cada cor',4,14);
    N.forEach((n,i)=>{const p=stats(n).pct,y=26+i*15.5;c.fillStyle='#5b6785';c.font='500 10px Poppins';c.fillText(n,4,y+9);c.fillStyle=n==='branco'?'#e5e8ef':LEDC[n]||css(RGB[n]);c.fillRect(64,y,Math.max(1,p*1.4),10);c.fillStyle='#0E2354';c.fillText(fmt(Math.round(p*10)/10)+'%',70+Math.min(140,p*1.4),y+9)})}
  c.restore()}
function quebra(c,s,w){const ps=String(s).split(' '),o=[];let l='';for(const p of ps){const t=l?l+' '+p:p;if(c.measureText(t).width>w&&l){o.push(l);l=p}else l=t}if(l)o.push(l);return o.map(x=>corta(c,x,w))}
function corta(c,s,w){if(c.measureText(s).width<=w)return s;while(s.length>1&&c.measureText(s+'…').width>w)s=s.slice(0,-1);return s+'…'}
let ultSens=0;
function atualizaSens(){if(performance.now()-ultSens<120)return;ultSens=performance.now();const L=[['Tempo',fmt(Math.floor(T*10)/10)+' s']];
  if(M.modo==='cor'){const p=pixel(160,120),h=hsv(...p);L.push(['Centro (R, G, B)',p.join(', ')],['Nome da cor no centro',nomeHSV(...h)]);const s=stats(mostra.mascara);L.push(['Objetos '+mostra.mascara,s.blobs.length],['Posição x do '+mostra.mascara,s.blobs.length?Math.round(s.x):'–'],['Giro do robô',Math.round(R.ang)+'°'])}
  if(M.modo==='aprende')L.push(['Reconheceu',EX.length?KNN.classe:'–'],['Certeza',EX.length?KNN.conf+'%':'–'],['Semelhança',EX.length?KNN.sem+'%':'–'],['Cor média',MED?MED.vermelho+', '+MED.verde+', '+MED.azul:'–'],['Textura',MED?fmt(MED.textura):'–'],['Reflexo',MED?fmt(MED.reflexo):'–']);
  if(M.modo==='moda'&&ROUPA.cima)L.push(['Cima: matiz · sat · brilho',ROUPA.cima.matiz+'° · '+ROUPA.cima.sat+'% · '+ROUPA.cima.bri+'%'],['Baixo: matiz · sat · brilho',ROUPA.baixo.matiz+'° · '+ROUPA.baixo.sat+'% · '+ROUPA.baixo.bri+'%'],['Distância no círculo',difH(ROUPA.cima.matiz,ROUPA.baixo.matiz)+'°']);
  if(M.modo==='pose'){const Lp=ptos();L.push(['Pessoa',Lp?'sim':'não'],['Nariz (x, y)',Lp?Math.round(Lp[0].x)+', '+Math.round(Lp[0].y):'–'],['Punho esq. (x, y)',Lp?Math.round(Lp[15].x)+', '+Math.round(Lp[15].y):'–'],['Braços do robô',Math.round(R.bE)+'° e '+Math.round(R.bD)+'°'])}
  if(M.modo==='som')L.push(['Volume',SOM.vol],['Frequência',SOM.freq?SOM.freq+' Hz':'–'],['Palavra ouvida',T-PAL.t<2.5&&PAL.txt?'“'+PAL.txt+'”':'–'],['Robô',R.va?'andando':R.vg<0?'girando à esquerda':R.vg>0?'girando à direita':'parado']);
  L.push(['O robô disse',R.fala||'–']);
  const vs=Object.keys(vars).length?Object.entries(vars).map(([k,v])=>`${(ws.getVariableMap().getVariableById(k)||{}).name||k} = ${fmtTexto(v)}`).join('  ·  '):'–';
  $('sens').innerHTML=L.map(([a,b])=>`<div><small>${a}</small><span>${b}</span></div>`).join('')+`<div style="grid-column:1/-1"><small>Variáveis</small><span style="white-space:normal;font-size:14px">${vs}</span></div>`}

/* ---------- ferramentas de cada modo ---------- */
function rg(id,rot,min,max,v,fn,suf=''){return {html:`<label>${rot} <input type="range" id="${id}" min="${min}" max="${max}" value="${v}"> <b id="${id}v">${v}${suf}</b></label>`,id,fn,suf}}
function montaFerr(){const f=$('ferr'),liga=[];let h='';
  if(M.modo==='cor'){const r=[rg('aSat','Saturação mínima',0,100,AJ.sat,v=>AJ.sat=v,'%'),rg('aBri','Brilho mínimo',0,100,AJ.bri,v=>AJ.bri=v,'%'),rg('aMin','Tamanho mínimo da mancha',1,400,AJ.min,v=>AJ.min=v,' px'),rg('aHue','Cor escolhida: matiz',0,359,AJ.hue,v=>AJ.hue=v,'°'),rg('aTol','tolerância',1,90,AJ.tol,v=>AJ.tol=v,'°')];
    h+=`<div class="lin"><b>Ajustes da cor</b> ${r.slice(0,3).map(x=>x.html).join('')}</div><div class="lin">${r.slice(3).map(x=>x.html).join('')}<span id="aAmostra" style="width:26px;height:20px;border-radius:5px;border:1px solid #0E2354;background:hsl(${AJ.hue},85%,50%)"></span></div>
      <div class="lin"><label>Marcar na imagem a cor <select id="aMasc" class="mini">${OP_COR.map(([n,v])=>`<option value="${v}">${n}</option>`).join('')}</select></label><label><input type="checkbox" id="aVer"> pintar os pixels dessa cor</label></div>`;liga.push(...r)}
  if(M.modo==='aprende'){const cont=CLASSES.map(c=>EX.filter(e=>e.c===c).length);
    h+=`<div class="lin"><b>Exemplos:</b> ${CLASSES.map((c,i)=>`<span class="chip"><input type="text" value="${c}" data-i="${i}" class="nomeCl" aria-label="Nome da classe ${i+1}"><button class="mini cap" data-i="${i}">+ exemplo (${cont[i]})</button></span>`).join('')}
      <button class="mini" id="maisCl">+ classe</button>${CLASSES.length>2?'<button class="mini" id="menosCl">− classe</button>':''}</div>
      <div class="lin"><button class="mini" id="prox">Próximo item ▶</button><button class="mini" id="t20">Testar com 20 itens novos</button><button class="mini" id="prontos">Usar exemplos prontos</button><button class="mini" id="apaga">Apagar exemplos</button>${rg('kk','Vizinhos (k)',1,9,APR.k,v=>APR.k=v).html}</div>
      ${APR.teste?`<div class="lin"><b>Teste: acertou ${APR.teste.ok} de ${APR.teste.n} = ${APR.teste.pct}%</b>${APR.teste.erros.length?' · errou: '+APR.teste.erros.slice(0,5).join('; '):''}</div>`:''}
      <div class="lin"><label>Gráfico: eixo x <select id="ex" class="mini">${['vermelho','verde','azul','textura','reflexo'].map(q=>`<option ${q===APR.ex?'selected':''}>${q}</option>`).join('')}</select></label><label>eixo y <select id="ey" class="mini">${['vermelho','verde','azul','textura','reflexo'].map(q=>`<option ${q===APR.ey?'selected':''}>${q}</option>`).join('')}</select></label></div><canvas id="sc"></canvas>`;
    liga.push(rg('kk','',1,9,APR.k,v=>{APR.k=v}))}
  if(M.modo==='moda')h+=`<div class="lin"><label><input type="checkbox" id="mAuto" ${MODA.auto?'checked':''}> trocar de roupa sozinho</label><label>roupa de cima <input type="color" id="mC" value="${hex(MODA.cima)}"></label><label>roupa de baixo <input type="color" id="mB" value="${hex(MODA.baixo)}"></label></div><div class="lin">${rg('aSat','Saturação mínima (abaixo dela a cor é neutra)',0,100,AJ.sat,v=>AJ.sat=v,'%').html}</div>`,liga.push(rg('aSat','',0,100,AJ.sat,v=>AJ.sat=v,'%'));
  if(M.modo==='pose')h+=`<div class="lin"><label><input type="checkbox" id="pNum" ${mostra.numeros?'checked':''}> mostrar os números dos pontos</label>${fonte==='cam'?'<span class="aviso">Fique inteiro na imagem. A primeira vez demora um pouco para carregar o detector.</span>':''}</div>`;
  if(M.modo==='som'){const G=CENAS.gerador.G;h+=`<div class="lin"><button class="mini" id="sOuvir" aria-pressed="${ouvir}">${ouvir?'🔊 Som ligado':'🔈 Ouvir o exemplo'}</button><label>Falar uma palavra: <input type="text" id="sPal" placeholder="ex.: frente"></label><button class="mini" id="sFalar">Falar</button></div>`;
    if(CENA===CENAS.gerador)h+=`<div class="lin">${rg('gF','Frequência',50,4000,G.f,v=>G.f=v,' Hz').html}${rg('gV','Volume',0,100,G.v,v=>G.v=v).html}<label>Forma <select id="gForma" class="mini">${['seno','quadrada','dente de serra'].map(q=>`<option ${q===G.forma?'selected':''}>${q}</option>`).join('')}</select></label></div>`,liga.push(rg('gF','',50,4000,G.f,v=>G.f=v,' Hz'),rg('gV','',0,100,G.v,v=>G.v=v));
    h+=`<div class="lin"><label><input type="checkbox" id="sRec" ${rec?'checked':''}> reconhecer palavras faladas no microfone</label><span class="aviso">Atenção: o reconhecimento de palavras do navegador envia o som para um servidor na internet (no Chrome, do Google). Volume, frequência e espectro ficam só no seu computador.</span></div>`}
  f.innerHTML=h;f.style.display=h?'':'none';
  liga.forEach(r=>{const e=$(r.id);if(!e)return;e.oninput=()=>{r.fn(+e.value);$(r.id+'v').textContent=e.value+r.suf;if(r.id==='aHue'&&$('aAmostra'))$('aAmostra').style.background=`hsl(${AJ.hue},85%,50%)`;cache={};leSensores()}});
  if($('aMasc')){$('aMasc').value=mostra.mascara;$('aMasc').onchange=e=>mostra.mascara=e.target.value;$('aVer').checked=mostra.verMasc;$('aVer').onchange=e=>mostra.verMasc=e.target.checked}
  document.querySelectorAll('.cap').forEach(b=>b.onclick=()=>{if(!MED){st('Não há nada no quadrado do meio para guardar.');return}EX.push({m:{...MED},c:CLASSES[+b.dataset.i]});guardaEx();APR.teste=null;montaFerr();confereTreino()});
  document.querySelectorAll('.nomeCl').forEach(e=>e.onchange=()=>{const i=+e.dataset.i,ant=CLASSES[i],novo=e.value.trim()||ant;EX.forEach(x=>{if(x.c===ant)x.c=novo});CLASSES[i]=novo;guardaEx();montaFerr()});
  if($('maisCl'))$('maisCl').onclick=()=>{if(CLASSES.length<6){CLASSES.push('classe '+(CLASSES.length+1));guardaEx();montaFerr()}};
  if($('menosCl'))$('menosCl').onclick=()=>{const c=CLASSES.pop();EX=EX.filter(e=>e.c!==c);guardaEx();montaFerr()};
  if($('prox'))$('prox').onclick=()=>{T=(Math.floor(T/SLOT)+1)*SLOT+1;desenhaFonte();leSensores();desenha()};
  if($('t20'))$('t20').onclick=()=>{if(!EX.length){st('Guarde alguns exemplos primeiro.');return}testa20();confereTreino()};
  if($('prontos'))$('prontos').onclick=()=>{exemplosProntos();APR.teste=null;montaFerr();leSensores()};
  if($('apaga'))$('apaga').onclick=()=>{EX=[];APR.teste=null;guardaEx();montaFerr();leSensores()};
  if($('ex')){$('ex').onchange=e=>{APR.ex=e.target.value;desenhaSc()};$('ey').onchange=e=>{APR.ey=e.target.value;desenhaSc()};desenhaSc()}
  if($('mAuto')){$('mAuto').onchange=e=>MODA.auto=e.target.checked;$('mC').oninput=e=>{MODA.cima=unhex(e.target.value);MODA.auto=false;$('mAuto').checked=false};$('mB').oninput=e=>{MODA.baixo=unhex(e.target.value);MODA.auto=false;$('mAuto').checked=false}}
  if($('pNum'))$('pNum').onchange=e=>mostra.numeros=e.target.checked;
  if($('sOuvir'))$('sOuvir').onclick=()=>{ouvir=!ouvir;pegaAudio();montaFerr()};
  if($('sFalar')){const fa=()=>{const w=$('sPal').value.trim();if(w){ouviu(w);$('sPal').value=''}};$('sFalar').onclick=fa;$('sPal').onkeydown=e=>{if(e.key==='Enter')fa()}}
  if($('gForma'))$('gForma').onchange=e=>CENAS.gerador.G.forma=e.target.value;
  if($('sRec'))$('sRec').onchange=e=>{if(e.target.checked){if(!confirm('O reconhecimento de palavras do navegador envia o som do microfone para um servidor na internet. Quer ligar mesmo assim?')){e.target.checked=false;return}if(!ligaFala(true))e.target.checked=false}else ligaFala(false)}}
APR.ex='vermelho';APR.ey='reflexo';
function desenhaSc(){const c=$('sc');if(!c)return;const A=ajusta(c);if(!A)return;const g=c.getContext('2d');g.setTransform(A.d,0,0,A.d,0,0);g.clearRect(0,0,A.w,A.h);
  const mx={vermelho:255,verde:255,azul:255,textura:40,reflexo:30},px=v=>30+Math.min(1,v/mx[APR.ex])*(A.w-40),py=v=>A.h-22-Math.min(1,v/mx[APR.ey])*(A.h-34);
  g.strokeStyle='#c4cbda';g.beginPath();g.moveTo(30,6);g.lineTo(30,A.h-22);g.lineTo(A.w-6,A.h-22);g.stroke();g.fillStyle='#5b6785';g.font='500 10px Poppins';g.fillText(APR.ex+' →',A.w-80,A.h-8);g.save();g.translate(12,A.h-26);g.rotate(-Math.PI/2);g.fillText(APR.ey+' →',0,0);g.restore();
  const COR=['#e53935','#1e88e5','#c9a400','#8d6e63','#43a047','#8e24aa'];EX.forEach(e=>{g.fillStyle=COR[CLASSES.indexOf(e.c)%6]||'#999';g.beginPath();g.arc(px(e.m[APR.ex]),py(e.m[APR.ey]),4,0,7);g.fill()});
  if(MED){g.strokeStyle='#0E2354';g.lineWidth=2;const x=px(MED[APR.ex]),y=py(MED[APR.ey]);g.beginPath();g.moveTo(x-6,y-6);g.lineTo(x+6,y+6);g.moveTo(x+6,y-6);g.lineTo(x-6,y+6);g.stroke();
    KNN.viz.forEach(v=>{g.strokeStyle='rgba(14,35,84,.35)';g.lineWidth=1;g.beginPath();g.moveTo(x,y);g.lineTo(px(v.e.m[APR.ex]),py(v.e.m[APR.ey]));g.stroke()})}
  let lx=36;CLASSES.forEach((n,i)=>{g.fillStyle=COR[i%6];g.beginPath();g.arc(lx,10,4,0,7);g.fill();g.fillStyle='#0E2354';g.fillText(n,lx+7,14);lx+=g.measureText(n).width+22});g.fillText('✕ = item de agora',lx,14)}
const hex=c=>'#'+c.map(v=>v.toString(16).padStart(2,'0')).join(''),unhex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));

/* lupa */
function posImg(e){const r=cv.getBoundingClientRect();return {x:Math.max(0,Math.min(IW-1,Math.floor((e.clientX-r.left)/r.width*IW))),y:Math.max(0,Math.min(IH-1,Math.floor((e.clientY-r.top)/r.height*IH)))}}
cv.addEventListener('pointermove',e=>{lupa=posImg(e);if(!rodando)desenha()});
cv.addEventListener('pointerleave',()=>{lupa=null;if(!rodando)desenha()});
cv.addEventListener('click',e=>{if(CENA.tipo==='som')return;const q=posImg(e);fix=fix&&fix.x===q.x&&fix.y===q.y?null:q;if(fix){const h=hsv(...pixel(q.x,q.y));AJ.hue=h[0];cache={};if($('aHue')){$('aHue').value=h[0];$('aHuev').textContent=h[0]+'°';$('aAmostra').style.background=`hsl(${h[0]},85%,50%)`}}desenha()});

/* ---------- texto (pseudocódigo) ---------- */
function tV(b){if(!b)return '?';const v=n=>tV(b.getInputTargetBlock(n)),F=n=>b.getFieldValue(n),ft=n=>{const f=b.getField(n);return f?f.getText():''};switch(b.type){
 case 'math_number':return fmt(+F('NUM'));case 'text':return '"'+F('TEXT')+'"';case 'logic_boolean':return F('BOOL')==='TRUE'?'verdadeiro':'falso';
 case 'text_join':{const p=[];for(let i=0;b.getInput('ADD'+i);i++)p.push(v('ADD'+i));return 'juntar('+p.join(', ')+')'}
 case 'math_arithmetic':return `(${v('A')} ${{ADD:'+',MINUS:'−',MULTIPLY:'×',DIVIDE:'÷',POWER:'^'}[F('OP')]} ${v('B')})`;
 case 'math_single':return (F('OP')==='ABS'?'valor absoluto':F('OP').toLowerCase())+'('+v('NUM')+')';case 'math_round':return 'arredondar('+v('NUM')+')';
 case 'logic_compare':return `${v('A')} ${{EQ:'=',NEQ:'≠',LT:'<',LTE:'≤',GT:'>',GTE:'≥'}[F('OP')]} ${v('B')}`;case 'logic_operation':return `(${v('A')} ${F('OP')==='AND'?'e':'ou'} ${v('B')})`;case 'logic_negate':return 'não ('+v('BOOL')+')';
 case 'variables_get':return ft('VAR');
 case 'vis_pixel':return `${ft('Q').split(' (')[0]} do pixel (${v('X')}, ${v('Y')})`;
 case 'vis_braco':case 'vis_andar':case 'vis_girar':return '';
 default:{let s=b.toString();return s}}}
function tS(b,i){let o='';while(b){o+=tB(b,i);b=b.getNextBlock()}return o}
function tB(b,i){const p='  '.repeat(i),v=n=>tV(b.getInputTargetBlock(n)),s=n=>tS(b.getInputTargetBlock(n),i+1)||p+'  (vazio)\n',F=n=>b.getFieldValue(n),ft=n=>{const f=b.getField(n);return f?f.getText():''};switch(b.type){
 case 'vis_sempre':return p+'repita para sempre:\n'+s('DO');
 case 'controls_repeat_ext':return p+`repita ${v('TIMES')} vezes:\n`+s('DO');
 case 'controls_whileUntil':return p+(F('MODE')==='UNTIL'?'repita até ':'enquanto ')+v('BOOL')+':\n'+s('DO');
 case 'controls_if':{let o='',k=0;while(b.getInput('IF'+k)){o+=p+(k?'senão, se ':'se ')+tV(b.getInputTargetBlock('IF'+k))+' então:\n'+s('DO'+k);k++}if(b.getInput('ELSE'))o+=p+'senão:\n'+s('ELSE');return o}
 case 'variables_set':return p+`${ft('VAR')} ← ${v('VALUE')}\n`;case 'math_change':return p+`${ft('VAR')} ← ${ft('VAR')} + ${v('DELTA')}\n`;
 case 'vis_esperar':return p+`espere ${v('N')} s\n`;case 'vis_dizer':return p+`diga ${v('V')}\n`;case 'vis_led':return p+`LED ${F('C')}\n`;
 case 'vis_andar':return p+`ande com velocidade ${v('N')}\n`;case 'vis_girar':return p+`gire com velocidade ${v('N')}\n`;case 'vis_parar':return p+'pare o robô\n';
 case 'vis_braco':return p+`braço ${ft('L')} do robô ← ${v('N')}°\n`;
 default:return p+b.toString()+'\n'}}
function atualizaTexto(){if(!$('cod').classList.contains('on'))return;const tops=ws.getTopBlocks(true),h=tops.find(b=>b.type==='vis_inicio');$('cod').textContent=h?'quando iniciar:\n'+tS(h.getNextBlock(),1):'(coloque os blocos embaixo de “quando iniciar”)'}
$('vt').onclick=()=>{$('cod').classList.toggle('on');$('vt').textContent=$('cod').classList.contains('on')?'Esconder o texto':'Ver como texto';atualizaTexto()};

/* ---------- execução ---------- */
const st=s=>$('st').textContent=s;
async function executa(){if(rodando)return;reinicia(false);rodando=true;parar=false;$('bRun').disabled=true;$('bStop').disabled=false;st('Executando…');vel=+$('vel').value;
  const h=ws.getTopBlocks(true).find(b=>b.type==='vis_inicio');
  try{if(!h)throw new Error('Falta o bloco “quando iniciar”.');await seq(h.getNextBlock());
    if(M.chk&&(M.chk.tipo==='fim'||M.chk.tipo==='taxa'||M.chk.tipo==='tempo'||M.chk.tipo.startsWith('janela'))&&!venceu&&fonte==='ex'){const fim=M.chk.tipo==='taxa'?M.chk.seg:CENA.fim||60;while(!venceu&&!parar&&T<fim+.1)await tick()}
    st(venceu?'Missão cumprida!':'Programa terminou')}
  catch(e){if(e===PARE)st(venceu?'Missão cumprida!':'Parado');else{st('Erro: '+(e.message||e));console.error(e)}}
  ws.highlightBlock(null);rodando=false;$('bRun').disabled=false;$('bStop').disabled=true}
function reinicia(tudo=true){parar=true;T=0;zeraRobo();vars={};PAL={txt:'',t:-9};venceu=false;$('ok').classList.remove('on');$('prog').classList.remove('on');zeraCK();
  if(tudo){rodando=false;$('bRun').disabled=false;$('bStop').disabled=true;st('Parado')}desenhaFonte();leSensores();desenha()}
$('bRun').onclick=()=>{parar=false;executa()};
$('bStop').onclick=()=>{parar=true};
$('bReset').onclick=()=>{reinicia(true)};
$('bPausa').onclick=()=>{pausa=!pausa;$('bPausa').textContent=pausa?'▶ Continuar a cena':'⏸ Pausar a cena'};
$('vel').onchange=e=>vel=+e.target.value;
/* cena viva quando o programa não está rodando */
let antes=performance.now();
function vivo(agora){const dt=Math.min(.1,(agora-antes)/1000);antes=agora;if(!rodando&&M){if(!pausa){T+=dt;if(CENA&&CENA.fim&&CENA.fim<9999&&T>CENA.fim+1&&fonte==='ex')T=0}desenhaFonte();leSensores();if(M.modo==='aprende')desenhaSc();desenha();somExemplo(CENA&&CENA.verdade?CENA.verdade(T):{})}
  else if(rodando)somExemplo(CENA&&CENA.verdade?CENA.verdade(T):{});requestAnimationFrame(vivo)}

/* ---------- missões: abrir e guardar ---------- */
const chave=id=>'dc-visao-'+id;
function guarda(){try{localStorage.setItem(chave(M.id),JSON.stringify(Blockly.serialization.workspaces.save(ws)))}catch(e){}}
function opcoesMissao(){const s=$('sel'),at=s.value;let h='',g=null;ENTRA.forEach(m=>{const ok=(()=>{try{return localStorage.getItem('dc-visao-ok-'+m.id)}catch(e){}})();h+=`<option value="${m.id}">${ok?'✓ ':''}${m.t}</option>`});s.innerHTML=h;if(at)s.value=at}
function abre(id){if(rodando){parar=true}const m=ENTRA.find(x=>x.id===id)||ENTRA[0];M=m;CENA=CENAS[m.cena];fonte='ex';desligaCamera();desligaMic();if(rec)ligaFala(false);
  $('txt').innerHTML='<strong>'+m.t+'.</strong> '+m.txt;$('dica').textContent=m.dica||'';$('titOlho').textContent=m.modo==='som'?'O que o robô ouve':'O que o robô vê';
  ws.updateToolbox(toolbox(m.modo));ws.clear();let j=null;try{j=JSON.parse(localStorage.getItem(chave(m.id))||'null')}catch(e){}
  try{Blockly.serialization.workspaces.load(j||XML_INI,ws)}catch(e){Blockly.serialization.workspaces.load(XML_INI,ws)}
  history.replaceState(null,'','#'+m.id);$('sel').value=m.id;opcoesFonte();montaFerr();reinicia(true);if(m.chk&&m.chk.tipo==='treino')confereTreino()}
ws.addChangeListener(e=>{if(e.isUiEvent)return;guarda();atualizaTexto()});
$('sel').onchange=e=>abre(e.target.value);
const bOrig=document.createElement('button');bOrig.className='mini';bOrig.textContent='Começar do zero';bOrig.onclick=()=>{try{localStorage.removeItem(chave(M.id))}catch(e){}abre(M.id)};document.querySelector('.tit span').appendChild(bOrig);
new ResizeObserver(()=>{if(M)desenha();Blockly.svgResize(ws)}).observe(cv);
opcoesMissao();const ini=location.hash.slice(1);$('sel').value=ENTRA.some(m=>m.id===ini)?ini:ENTRA[0].id;abre($('sel').value);requestAnimationFrame(vivo);
window.__lab={setT:t=>{T=t;desenhaFonte();leSensores();desenha()},mostra,setFix:(x,y)=>{fix=x==null?null:{x,y}},setPausa:v=>{pausa=v},ws,R,CENAS,MISSOES,get M(){return M},get T(){return T},get venceu(){return venceu},abre,executa,SOM,POSE,EX:()=>EX,exemplosProntos:()=>{exemplosProntos();APR.teste=null;montaFerr()},testa20,APR,KNN:()=>KNN};
