"""Gera mao/lab_l0.html: a bancada virtual do livro "Arduino no Navegador" (livro de entrada do Arduino na Mão).

Parte do motor de blocos de mao/lab_base.html (Blockly, interpretador, código Arduino) e troca a placa
de circuito pronto por uma protoboard onde o aluno monta tudo: fios, LEDs, resistores, botão, buzzer e
potenciômetro, com cálculo de tensão e corrente (LED queima acima de 30 mA, curto desliga a placa).
Partes novas em tools/mao0/topo.js (peças, missões, circuito) e tools/mao0/bancada.js (desenho e ferramentas).
Rodar de novo sempre que lab_base.html ou os .js mudarem:
    python3 tools/gera_lab_mao0.py
"""
import pathlib
RAIZ = pathlib.Path(__file__).resolve().parent.parent
s = (RAIZ / 'mao/lab_base.html').read_text(encoding='utf-8')
topo = (RAIZ / 'tools/mao0/topo.js').read_text(encoding='utf-8')
banc = (RAIZ / 'tools/mao0/bancada.js').read_text(encoding='utf-8')


def troca(a, b, n=1):
    global s
    assert s.count(a) == n, (s.count(a), a[:80])
    s = s.replace(a, b)


def corta(ini, fim, novo):
    global s
    a = s.index(ini); b = s.index(fim, a)
    s = s[:a] + novo + s[b:]


troca('<title>Laboratório de Circuitos · DidatiClick</title>', '<title>Bancada Virtual · Arduino no Navegador · DidatiClick</title>')
troca('<h1>Laboratório de Circuitos · Arduino na Mão</h1>', '<h1>Bancada Virtual · Arduino no Navegador</h1>')
troca('.fig{position:relative;aspect-ratio:440/250;background:#fff}', '.fig{position:relative;aspect-ratio:440/262;background:#fff;touch-action:none}')
troca('main{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.05fr)', 'main{display:grid;grid-template-columns:minmax(0,.85fr) minmax(0,1.25fr)')
troca('footer{', '.ferr{display:flex;gap:6px;flex-wrap:wrap;padding:8px 12px;border-bottom:1px solid var(--line);background:#fbfcfe}\n'
      '.fe{min-height:36px;padding:0 11px;font-size:13px;border-width:1.5px}.fe.on{background:var(--nav);color:#fff}\n'
      '.mini{min-height:30px;padding:0 9px;font-size:12.5px;border-width:1.5px}.rap{display:flex;gap:5px;flex-wrap:wrap;flex-basis:100%}\n'
      '#med{padding:8px 12px;border-top:1px solid var(--line);font-size:13.5px;min-height:42px;background:#fff}#med b{color:var(--nav)}\n'
      '#avisos{display:none;padding:8px 12px;background:#fdecea;color:#8e1b1b;font-size:13.5px;font-weight:600;border-top:1px solid #f5c2bd}#avisos.on{display:block}\n'
      '.resn{display:flex;align-items:center;gap:6px;margin-top:4px}.resn input{width:90px;font:600 15px Poppins,sans-serif;min-height:36px;border-radius:9px;border:1.5px solid var(--nav);color:var(--nav);padding:0 8px;text-align:right}.resn span{font-weight:600;color:var(--nav)}\n'
      '.desl select{font:600 14px Poppins,sans-serif;min-height:38px;border-radius:9px;border:1.5px solid var(--nav);color:var(--nav);background:#fff;padding:0 8px}\n'
      'footer{')
corta('  <section class="painel placa">', '</main>', '''  <section class="painel placa">
    <div class="tit">Bancada virtual <span class="st" id="st">Parado</span></div>
    <div class="ferr" id="ferr" role="toolbar" aria-label="Ferramentas da bancada"></div>
    <div class="fig"><canvas id="cv" aria-label="Placa Arduino e protoboard: toque nos furos para montar o circuito"></canvas><div id="ok">Missão cumprida!</div></div>
    <div id="avisos" role="alert"></div>
    <div id="med" aria-live="polite"></div>
    <div class="ent" id="ent"></div>
    <div class="ctr">
      <button class="pri" id="bRun">▶ Executar</button>
      <button id="bStep">Passo a passo</button>
      <button id="bStop" disabled>■ Parar</button>
      <button id="bReset">↺ Recomeçar</button>
      <select id="vel" aria-label="Velocidade da simulação"><option value="0.25">Velocidade 0,25×</option><option value="0.5">0,5×</option><option value="1" selected>1×</option><option value="2">2×</option><option value="4">4×</option><option value="8">8×</option></select>
      <button id="bSom" aria-pressed="true">Som ligado</button>
    </div>
    <div class="sens">
      <div><small>Tempo desde o início</small><span id="sT">0 ms</span></div>
      <div><small>Botão</small><span id="sBt">solto</span></div>
      <div><small>Pino A0</small><span id="sA0">–</span></div>
      <div><small>Som</small><span id="sSom">silêncio</span></div>
      <div style="grid-column:span 2"><small>Variáveis</small><span id="sVar" style="white-space:normal;font-size:15px">–</span></div>
    </div>
    <div class="mon"><div class="tit">Monitor serial <button id="bLimpa" style="min-height:30px;padding:0 10px;font-size:13px">Limpar</button></div><pre id="serial" aria-live="polite"></pre></div>
  </section>
''')
troca('Dica: as teclas A, B, C, D e E também apertam os botões.', 'Dica: a tecla A também aperta o botão da bancada. Os cálculos usam LED com 2 V (vermelho, amarelo e verde) e 3 V (azul).')
corta('const ESCONDE=[];', '/* ---------- blocos ---------- */', topo + banc + '\n')
# bloco novo: leitura do A0
troca(" {type:'ard_luz',", " {type:'ard_a0',message0:'valor lido no pino A0 (0 a 1023)',output:'Number',colour:CI,tooltip:'0 = 0 V, 1023 = 5 V. É o analogRead(A0).'},\n {type:'ard_luz',")
troca("contents:[{type:'ard_botao'},{type:'ard_luz'}", "contents:[{type:'ard_botao'},{type:'ard_a0'},{type:'ard_luz'}")
troca("{type:'ard_botao',message0:'botão %1 apertado',args0:[{type:'field_dropdown',name:'B',options:Object.keys(BOT).map(b=>[b+' (pino '+BOT[b]+')',b])}]",
      "{type:'ard_botao',message0:'botão %1 apertado',args0:[{type:'field_dropdown',name:'B',options:[['A (pino 2)','A']]}]")
# interpretador
troca(" case 'ard_botao':return !!ent.btn[b.getFieldValue('B')];", " case 'ard_botao':{if(sujo)recalcula();return C.ligada&&(C.V[C.net['pino2']]??5)<1.5}\n case 'ard_a0':if(sujo)recalcula();return C.a0;")
troca(" case 'ard_led':setLed(b.getFieldValue('L'),b.getFieldValue('O')==='ON'?255:0);await tick(.01);break;",
      " case 'ard_led':setLed(b.getFieldValue('L'),b.getFieldValue('O')==='ON'?255:0);await tick(.01);break;")
troca("async function toca(f,ms){S.tom={f,ate:S.t+ms};S.log.push({t:S.t,k:'tom',f,bt:btTxt(),pA:S.pA,soltouA:S.soltouA,luz:ent.luz});await esperaMs(ms)}",
      "async function toca(f,ms){S.tom={f,ate:S.t+ms};S.pin['12']=1;recalcula();S.log.push({t:S.t,k:'tom',f,bt:btApert(),real:!!S.som});await esperaMs(ms)}")
troca(" case 'ard_silencio':S.tom=null;break;", " case 'ard_silencio':S.tom=null;S.pin['12']=0;recalcula();break;")
troca("do{const p=Math.min(resto,1);S.t+=p;resto-=p;avancaServo(p);if(S.tom&&S.t>=S.tom.ate)S.tom=null;amostra()}while(resto>1e-9);",
      "do{const p=Math.min(resto,1);S.t+=p;resto-=p;if(S.tom&&S.t>=S.tom.ate){S.tom=null;S.pin['12']=0;recalcula()}amostra()}while(resto>1e-9);")
troca("case 'ard_mostrar':{let v=await val(b,'V','');if(typeof v==='boolean')v=v?1:0;if(typeof v==='number'&&!inteiro(v))v=Math.round(v*100)/100;S.log.push({t:S.t,k:'print',v});\n   if(M.cena==='dado'&&typeof v==='number')S.dado=v;",
      "case 'ard_mostrar':{let v=await val(b,'V','');if(typeof v==='boolean')v=v?1:0;if(typeof v==='number'&&!inteiro(v))v=Math.round(v*100)/100;S.log.push({t:S.t,k:'print',v});")
# código Arduino
troca(" case 'ard_luz':usa.luz=1;return 'analogRead(SENSOR_LUZ)';", " case 'ard_a0':usa.a0=1;return 'analogRead(POT)';\n case 'ard_luz':usa.luz=1;return 'analogRead(SENSOR_LUZ)';")
troca("if(usa.bz)L.push('const int BUZZER = 12;');", "if(usa.bz)L.push('const int BUZZER = 12;   // buzzer passivo: + no pino 12, − no GND');if(usa.a0)L.push('const int POT = A0;   // perna do meio do potenciômetro');")
troca("'// Gerado pelo Laboratório de Circuitos DidatiClick · Arduino na Mão'", "'// Gerado pela Bancada Virtual DidatiClick · Arduino no Navegador'")
troca("for(const k in BOT)if(usa['b'+k])L.push(`const int BOTAO_${k} = ${BOT[k]};   // botão ligado ao GND`);", "for(const k in BOT)if(usa['b'+k])L.push(`const int BOTAO_${k} = ${BOT[k]};   // botão entre o pino ${BOT[k]} e o GND`);")
# execução: modos dos pinos (como o pinMode do setup)
troca("  reset();S.chk=0;rodando=true;", "  sel1=null;reset();defineModos();recalcula();S.chk=0;rodando=true;")
troca("  for(const c in S.led)S.log.push({t:0,k:'led',c,v:0,luz:ent.luz,ja:1});", "  for(const c in S.luz)S.log.push({t:0,k:'led',c,v:S.luz[c],ja:1});")
troca("ws.highlightBlock(null);if(!venceu&&M.passo&&M.passo())vitoria();rodando=false;libera=null;S.tom=null;somSync();",
      "ws.highlightBlock(null);if(!venceu&&M.passo&&M.passo())vitoria();rodando=false;libera=null;S.tom=null;S.som=null;S.pin['12']=0;recalcula();somSync();")
troca("async function executa(passo){", """function defineModos(){modos={};for(const b of ws.getAllBlocks(false)){if(!b.isEnabled())continue;
  if(b.type==='ard_led')modos[String(LEDS[b.getFieldValue('L')][2])]='out';if(b.type==='ard_nota'||b.type==='ard_som'||b.type==='ard_silencio')modos['12']='out';if(b.type==='ard_botao')modos['2']='pull'}}
async function executa(passo){""")
troca("st(venceu?'Missão cumprida!':msg==='Programa terminou'&&!/^livre/.test(M.id)?", "st(venceu?'Missão cumprida!':M.circOk&&!M.passo?msg+'. Esta missão é de montagem: ela é conferida sozinha quando o circuito fica certo.':msg==='Programa terminou'&&!/^livre/.test(M.id)?")
troca("document.getElementById('vel').onchange=e=>vel=+e.target.value;", "document.getElementById('vel').onchange=e=>vel=+e.target.value;")
troca("const chave=id=>'dc-mao-'+id;", "const chave=id=>'dc-mao0-'+id;")
troca("for(const k in ent.btn)ent.btn[k]=0;montaEntradas();serial.textContent='';reset();st('Parado');atualizaArd();",
      "for(const k in ent.btn)ent.btn[k]=0;modos={};carregaCirc();montaFerr();serial.textContent='';reset();mostraMedida();st('Parado');atualizaArd();")
troca("abre(location.hash.slice(1)||'pisca');", "abre(location.hash.slice(1)||'oficina');")
troca("window.__dc={S:()=>S,abre,executa,ws,MISSOES,vel:v=>vel=v,venceu:()=>venceu,ard:ardCodigo,aperta,luz:v=>ent.luz=v,dist:v=>ent.dist=v,",
      "window.__dc={kit:{kitLed,P_LED,P_R,P_B,P_Z,P_P,P_F,h,tr,pn,GND_T,GND_B,V5_T,V5_B,SEMAFORO,BOTAO_A},S:()=>S,C:()=>C,circ:()=>circ,desenha,forca:o=>{for(const k in o){modos[k]='out';S.pin[k]=o[k]}recalcula()},setCirc:c=>{circ=c;recalcula();desenha()},recalcula,abre,executa,ws,MISSOES,vel:v=>vel=v,venceu:()=>venceu,ard:ardCodigo,aperta,")
# vel com frações: tick usa FR*vel
(RAIZ / 'mao/lab_l0.html').write_text(s, encoding='utf-8')
print('mao/lab_l0.html', len(s))
