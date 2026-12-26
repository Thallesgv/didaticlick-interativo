// DidatiClick · Geografia, anos iniciais: interativos que completam assets/ai-w.js (W.<nome>(el, parâmetros)).
const EMJ = (x, y, s, fs) => `<text x="${x}" y="${y}" font-size="${fs || 44}" text-anchor="middle" dominant-baseline="central">${s}</text>`;
// Perguntas de uma lista, sem repetir até acabar. p.itens: [[pergunta, [opções], índice certo, explicação, emoji opcional]]
const _fila = [];
W.gen.lista = p => {
  if (!_fila.length) _fila.push(...shuffle(p.itens.map((_, k) => k)));
  const [q, o, a, e, em] = p.itens[_fila.pop()], op = shuffle(o.slice());
  return { q, o: op, a: op.indexOf(o[a]), e, fig: em ? `<span style="font-size:64px;line-height:1.2">${em}</span>` : '' };
};
// Caminho em passos. p.caminhos: [{n, passos: [[emoji, título, texto]]}]
W.passos = function (el, p) {
  let c = 0, k = 0;
  H(el, '<div class="w-row" id="pc"></div><div class="fig" id="pf" style="display:block;text-align:center"></div><div class="w-row"><button class="alt" id="pa">Voltar</button><button class="or" id="pp">Próximo passo</button></div><div class="fig" id="pl" style="font-size:26px;flex-wrap:wrap;gap:4px"></div>');
  function go() {
    const L = p.caminhos[c].passos, s = L[k];
    $('pc').innerHTML = p.caminhos.length > 1 ? p.caminhos.map((x, j) => `<button class="${j == c ? 'or' : 'alt'}" data-j="${j}" style="font-size:16px">${x.n}</button>`).join('') : '';
    $('pc').querySelectorAll('button').forEach(b => b.onclick = () => { c = +b.dataset.j; k = 0; go(); });
    $('pf').innerHTML = `<div style="font-size:84px;line-height:1.25">${s[0]}</div><div class="big">${k + 1}. ${s[1]}</div><div style="font-size:17px">${s[2]}</div>`;
    $('pl').innerHTML = L.map((x, j) => `<span style="opacity:${j <= k ? 1 : .25}">${x[0]}</span>`).join('<span style="color:#F7821F;font-weight:700">→</span>');
    $('pa').disabled = k == 0; $('pp').disabled = k == L.length - 1;
  }
  $('pa').onclick = () => { k--; go(); }; $('pp').onclick = () => { k++; go(); }; go();
};
// Pôr em ordem: toque nos cartões na ordem certa. p.listas: [{n, passos: [[emoji, texto]]}]
W.ordena = function (el, p) {
  let c = 0, esc = [], mix = [];
  H(el, '<div class="w-row" id="oc"></div><div class="nota" id="oe"></div><div id="om" style="text-align:center;margin-top:8px"></div><div class="row"><button class="or" id="ook">OK</button><button class="alt" id="onv">Recomeçar</button></div><div id="omg"></div>');
  const P = () => p.listas[c].passos;
  function novo() { esc = []; do mix = shuffle(P().map((_, k) => k)); while (mix.every((v, k) => v == k)); msg('omg', ''); draw(); }
  function draw() {
    $('oc').innerHTML = p.listas.length > 1 ? p.listas.map((x, j) => `<button class="${j == c ? 'or' : 'alt'}" data-j="${j}" style="font-size:16px">${x.n}</button>`).join('') : '';
    $('oc').querySelectorAll('button').forEach(b => b.onclick = () => { c = +b.dataset.j; novo(); });
    $('oe').innerHTML = esc.length ? esc.map((v, k) => `<b>${k + 1}.</b> ${P()[v].join(' ')}`).join('<br>') : 'Toque no que vem primeiro.';
    $('om').innerHTML = mix.filter(v => !esc.includes(v)).map(v => `<span class="w-item" data-v="${v}">${P()[v].join(' ')}</span>`).join('');
    $('om').querySelectorAll('.w-item').forEach(e => e.onclick = () => { esc.push(+e.dataset.v); draw(); });
  }
  $('ook').onclick = () => { if (esc.length < P().length) { msg('omg', 'Coloque todos os cartões em ordem primeiro.', 'info'); return; } const f = esc.findIndex((v, k) => v != k); msg('omg', f < 0 ? 'Certo! A ordem é essa mesma.' : `Ainda não. Olhe de novo o número ${f + 1} da sua lista e toque em Recomeçar.`, f < 0 ? 'ok' : 'bad'); };
  $('onv').onclick = novo; novo();
};
// E se fosse de outro material? p.objs: [{n, em, m: {material: [serve (0, 1 ou 2), comentário]}}]
W.troca = function (el, p) {
  let a = 0, b = null;
  H(el, `<div class="nota"><b>1.</b> ${(p.rot || ['Escolha o objeto'])[0]}</div><div id="ta" style="text-align:center"></div><div class="nota"><b>2.</b> ${(p.rot || [0, 'Escolha o material'])[1]}</div><div id="tb" style="text-align:center"></div><div class="fig" id="tg" style="display:block;text-align:center"></div><div id="tn"></div>`);
  function go() {
    const o = p.objs[a]; $('ta').innerHTML = p.objs.map((x, k) => `<span class="w-item${k == a ? ' on' : ''}" data-k="${k}">${x.em} ${x.n}</span>`).join('');
    $('tb').innerHTML = Object.keys(o.m).map(m => `<span class="w-item${m == b ? ' on' : ''}" data-m="${m}">${m}</span>`).join('');
    $('ta').querySelectorAll('span').forEach(e => e.onclick = () => { a = +e.dataset.k; b = null; go(); }); $('tb').querySelectorAll('span').forEach(e => e.onclick = () => { b = e.dataset.m; go(); });
    const r = b && o.m[b]; $('tg').innerHTML = `<div style="font-size:80px;line-height:1.2">${o.em}${r ? ['💥', '🤔', '👍'][r[0]] : '❓'}</div><div class="big">${o.n}${p.rot ? ':' : ' de'} <span class="r">${b || '...'}</span></div>`;
    msg('tn', r ? ['Não funciona. ', 'Mais ou menos. ', 'Boa escolha! '][r[0]] + r[1] : p.rot ? 'Escolha e veja o que acontece.' : 'Escolha um material para ver o que acontece.', r ? ['bad', 'info', 'ok'][r[0]] : 'info');
  }
  go();
};
// Antes e agora. p.objs: [{n, em, antes: [título, texto], agora: [título, texto]}]
W.epocas = function (el, p) {
  let a = 0, h = 0;
  H(el, '<div id="ea" style="text-align:center"></div><div class="w-row"><button id="e0"></button><button id="e1"></button></div><div class="fig" id="ef" style="display:block;text-align:center"></div>');
  $('e0').textContent = (p.rot || ['Antes'])[0]; $('e1').textContent = (p.rot || [0, 'Agora'])[1];
  function go() { const o = p.objs[a], x = h ? o.agora : o.antes;
    $('ea').innerHTML = p.objs.map((x, k) => `<span class="w-item${k == a ? ' on' : ''}" data-k="${k}">${x.n}</span>`).join(''); $('ea').querySelectorAll('span').forEach(e => e.onclick = () => { a = +e.dataset.k; go(); });
    $('e0').className = h ? 'alt' : 'or'; $('e1').className = h ? 'or' : 'alt';
    $('ef').innerHTML = `<div style="padding:12px;border-radius:12px;background:${h ? '#EEF3FF' : '#F6E9D2'}"><div style="font-size:76px;line-height:1.2">${x[0]}</div><div class="big">${x[1]}</div><div>${x[2]}</div></div>`; }
  $('e0').onclick = () => { h = 0; go(); }; $('e1').onclick = () => { h = 1; go(); }; go();
};
// Ache na cena: toque em tudo o que é resposta. p: {pede, cenas: [{n, parede, chao, extra, itens: [[emoji, x, y, tamanho, 1 = é resposta, frase]]}]}
W.acha = function (el, p) {
  let c = 0, on = {}, fim = 0;
  H(el, '<div class="w-row" id="ac"></div><div class="fig" id="af" style="display:block"></div><div class="nota" id="an" style="text-align:center"></div><div class="row"><button class="or" id="aok">OK</button><button class="alt" id="az">Recomeçar</button></div><div id="am"></div>');
  function go() {
    const s = p.cenas[c]; $('ac').innerHTML = p.cenas.length > 1 ? p.cenas.map((x, j) => `<button class="${j == c ? 'or' : 'alt'}" data-j="${j}" style="font-size:16px">${x.n}</button>`).join('') : '';
    $('ac').querySelectorAll('button').forEach(b => b.onclick = () => { c = +b.dataset.j; novo(); });
    let g = `<rect width="480" height="320" rx="12" fill="${s.parede}"/><path d="M0 210 H480 V308 Q480 320 468 320 H12 Q0 320 0 308Z" fill="${s.chao}"/>${s.extra || ''}`;
    s.itens.forEach((t, k) => { const cor = fim ? (t[4] ? GR : on[k] ? RD : 'none') : on[k] ? OR : 'none', R = t[3] * .72;
      g += `<g data-k="${k}" style="cursor:pointer"><circle cx="${t[1]}" cy="${t[2]}" r="${R}" fill="${on[k] || cor != 'none' ? '#fff' : 'transparent'}" fill-opacity=".75" stroke="${cor}" stroke-width="5"/>${EMJ(t[1], t[2], t[0], t[3])}</g>`; });
    $('af').innerHTML = `<svg viewBox="0 0 480 320" style="width:100%;max-width:480px;display:block;margin:auto">${g}</svg>`;
    $('af').querySelectorAll('g[data-k]').forEach(e => e.onclick = () => { if (fim) return; const k = +e.dataset.k; on[k] = !on[k]; go(); });
    const n = s.itens.filter(t => t[4]).length; $('an').innerHTML = `${p.pede} Há <b>${n}</b> nesta cena. Você marcou <b>${Object.values(on).filter(Boolean).length}</b>.`;
  }
  function novo() { on = {}; fim = 0; msg('am', ''); go(); }
  $('aok').onclick = () => { if (!Object.values(on).some(Boolean)) { msg('am', 'Toque em alguma coisa da cena primeiro.', 'info'); return; }
    const L = p.cenas[c].itens, ok = L.every((t, k) => !!on[k] == !!t[4]); fim = 1; go();
    msg('am', (ok ? 'Certo! Você achou tudo.' : 'Quase! Veja o que está circulado de verde.') + '<br>' + L.filter((t, k) => t[4] || on[k]).map(t => `${t[0]} ${t[5]}`).join('<br>'), ok ? 'ok' : 'info'); };
  $('az').onclick = novo; go();
};
// Cena para tocar. p: {svg, w, h, pts: [[nome, x, y, raio, texto]], pede}. Dois modos: descobrir e jogar (com OK).
W.toca = function (el, p) {
  let jogo = 0, vis = new Set(), sel = -1, alvo = -1, ac = 0, tt = 0, fila = [], feito = 0; const R = p.pts, ROT = p.rot || ['🔎 Descobrir', '🎯 Jogar'];
  H(el, `<div class="w-row"><button id="ka">${ROT[0]}</button><button id="kb">${ROT[1]}</button></div><div class="big" id="kq" style="font-size:21px"></div><div class="fig" id="kf" style="display:block"></div><div class="row" id="kr"><button class="or" id="kok">OK</button><button class="alt" id="kn">Outra</button></div><div id="km"></div>`);
  function draw() {
    $('ka').className = jogo ? 'alt' : 'or'; $('kb').className = jogo ? 'or' : 'alt'; $('kr').style.display = jogo ? '' : 'none';
    let g = p.svg; R.forEach(([n, x, y, r], k) => { const c = jogo ? (feito && k == alvo ? GR : k == sel ? (feito ? RD : OR) : 'none') : k == sel ? OR : vis.has(k) ? GR : '#fff';
      g += `<circle data-k="${k}" cx="${x}" cy="${y}" r="${r}" fill="${k == sel ? '#fff' : 'transparent'}" fill-opacity=".35" stroke="${c}" stroke-width="${k == sel ? 6 : 4}" ${jogo ? '' : 'stroke-dasharray="9 6"'} style="cursor:pointer"/>`; });
    $('kf').innerHTML = `<svg viewBox="0 0 ${p.w || 480} ${p.h || 320}" style="width:100%;max-width:520px;display:block;margin:auto">${g}</svg>`;
    $('kf').querySelectorAll('circle[data-k]').forEach(e => e.onclick = () => { if (jogo && feito) return; sel = +e.dataset.k; if (!jogo) vis.add(sel); draw(); });
    if (!jogo) { $('kq').innerHTML = sel < 0 ? 'Toque num círculo.' : `<span class="r">${R[sel][0]}</span>`; msg('km', sel < 0 ? '' : R[sel][4] + (vis.size == R.length ? '<br><b>Você descobriu tudo!</b>' : ''), 'info'); }
    else $('kq').innerHTML = `${p.pede || 'Onde fica:'} <span class="r">${R[alvo][5] || R[alvo][0]}</span>?`;
  }
  function novo() { if (!fila.length) fila = shuffle(R.map((_, k) => k)); alvo = fila.pop(); sel = -1; feito = 0; msg('km', ''); draw(); }
  $('ka').onclick = () => { jogo = 0; sel = -1; draw(); }; $('kb').onclick = () => { jogo = 1; novo(); }; $('kn').onclick = novo;
  $('kok').onclick = () => { if (feito) return; if (sel < 0) { msg('km', 'Toque num lugar da cena e depois em OK.', 'info'); return; } feito = 1; tt++; const ok = sel == alvo; if (ok) ac++; draw(); msg('km', `${ok ? 'Certo!' : 'Ainda não. O certo está de verde.'} ${R[alvo][4]}<br>Acertos: ${ac} de ${tt}`, ok ? 'ok' : 'bad'); };
  draw();
};
// Situações com escolha e consequência. p.casos: [{em, t, op: [[texto, nota 0 a 2, o que acontece]]}]
W.decide = function (el, p) {
  let c = 0, s = -1; const F = ['😟', '😐', '😄'];
  H(el, '<div class="placar" id="dn"></div><div class="fig" id="df" style="display:block;text-align:center"></div><div class="nota" id="dt"></div><div id="do" style="text-align:center;margin-top:8px"></div><div id="dg"></div><div class="w-row"><button class="alt" id="da">Voltar</button><button class="or" id="dp">Próxima</button></div>');
  function go() { const o = p.casos[c]; $('dn').textContent = `Situação ${c + 1} de ${p.casos.length}`; $('df').innerHTML = `<div style="font-size:78px;line-height:1.25">${o.em}${s < 0 ? '' : ' ' + F[o.op[s][1]]}</div>`; $('dt').innerHTML = o.t;
    $('do').innerHTML = o.op.map((x, k) => `<span class="w-item${k == s ? ' on' : ''}" data-k="${k}">${x[0]}</span>`).join(''); $('do').querySelectorAll('span').forEach(e => e.onclick = () => { s = +e.dataset.k; go(); });
    msg('dg', s < 0 ? 'Escolha e veja o que acontece.' : o.op[s][2], s < 0 ? 'info' : ['bad', 'info', 'ok'][o.op[s][1]]); $('da').disabled = c == 0; $('dp').disabled = c == p.casos.length - 1; }
  $('da').onclick = () => { c--; s = -1; go(); }; $('dp').onclick = () => { c++; s = -1; go(); }; go();
};
// Construir uma casa. p: {lugares: [{n, em, t, bom: {base, par, tel}}], partes: {base: [[nome, comentário]], ...}}
W.constroi = function (el, p) {
  let L = 0; const esc = { base: 0, par: 0, tel: 0 }, RT = { base: 'Base', par: 'Parede', tel: 'Telhado' };
  H(el, '<div class="w-row" id="ba"></div><div class="nota" id="bt"></div><div class="fig" id="bf" style="display:block"></div><div id="bp"></div><div class="row"><button class="or" id="bok">Testar a casa</button></div><div id="bm"></div>');
  const PAR = ['#D9A766', '#D98B6A', '#C68B59', '#EAF2FA'], TEL = ['#CDAE62', '#D9633A', '#9AA8C7'], FU = ['#7CC4F2', '#F3D9A4', '#DCEBFA', '#A8C8E8'];
  function draw() { const l = p.lugares[L];
    $('ba').innerHTML = p.lugares.map((x, k) => `<button class="${k == L ? 'or' : 'alt'}" data-k="${k}" style="font-size:16px">${x.em} ${x.n}</button>`).join(''); $('ba').querySelectorAll('button').forEach(b => b.onclick = () => { L = +b.dataset.k; msg('bm', ''); draw(); });
    $('bt').innerHTML = l.t; const alto = esc.base == 1, y = alto ? -44 : 0;
    let g = `<rect width="480" height="280" rx="12" fill="${FU[L]}"/><path d="M0 214 H480 V280 H0Z" fill="${['#5FA8E8', '#D9A95B', '#9BD08A', '#EDF3F9'][L]}"/>` + EMJ(66, 64, l.em, 56);
    if (alto) g += '<path d="M168 180 V244 M216 180 V248 M264 180 V248 M312 180 V244" stroke="#8B5A2B" stroke-width="11"/>'; else g += `<rect x="146" y="222" width="188" height="14" fill="#8A94A6" stroke="${NV}" stroke-width="2"/>`;
    g += `<g transform="translate(0 ${y})"><rect x="156" y="136" width="168" height="88" fill="${PAR[esc.par]}" stroke="${NV}" stroke-width="4"/>`;
    if (esc.par == 0) g += '<path d="M158 158 H322 M158 180 H322 M158 202 H322" stroke="#A0652B" stroke-width="3"/>'; if (esc.par == 1) for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) g += `<rect x="${158 + c * 28 - (r % 2 ? 10 : 0) + (c == 0 && r % 2 ? 10 : 0)}" y="${138 + r * 21}" width="${c == 0 && r % 2 ? 16 : 26}" height="19" fill="none" stroke="#fff" stroke-width="1.5"/>`;
    if (esc.par == 3) g += '<path d="M158 166 H322 M158 194 H322 M200 138 V166 M270 138 V166 M230 166 V194 M300 166 V194" stroke="#9DB7D1" stroke-width="3"/>';
    g += `<rect x="222" y="164" width="36" height="60" fill="#6B4423" stroke="${NV}" stroke-width="3"/><path d="M138 138 L240 62 L342 138Z" fill="${TEL[esc.tel]}" stroke="${NV}" stroke-width="4"/></g>`;
    $('bf').innerHTML = `<svg viewBox="0 0 480 280" style="width:100%;max-width:480px;display:block;margin:auto">${g}</svg>`;
    $('bp').innerHTML = Object.keys(RT).map(k => `<div class="w-cat"><h3>${RT[k]}</h3>${p.partes[k].map((x, i) => `<span class="w-item${esc[k] == i ? ' on' : ''}" data-p="${k}" data-i="${i}">${x}</span>`).join('')}</div>`).join('');
    $('bp').querySelectorAll('.w-item').forEach(e => e.onclick = () => { esc[e.dataset.p] = +e.dataset.i; msg('bm', ''); draw(); }); }
  $('bok').onclick = () => { const l = p.lugares[L], ruim = Object.keys(RT).filter(k => !l.bom[k].includes(esc[k])); msg('bm', ruim.length ? 'Quase! ' + ruim.map(k => l.dica[k]).join(' ') : '<b>Boa casa para este lugar!</b> ' + l.ok, ruim.length ? 'info' : 'ok'); };
  draw();
};
// Amarelinha: a pedra cai numa casa; toque nas outras em ordem. p: {nomes: [[país, nome]]}
W.amarelinha = function (el, p) {
  const C = [[150, 330], [150, 275], [150, 220], [122, 165], [178, 165], [150, 110], [122, 55], [178, 55]]; let nm = 0, pedra = 1, i = 0, rod = 0, fim = 0;
  H(el, '<div id="mn" style="text-align:center"></div><div class="big" id="mq" style="font-size:20px"></div><div class="fig" id="mf"></div><div class="row"><button class="or" id="mj">Jogar a pedra</button></div><div id="mm"></div>');
  function draw() {
    $('mn').innerHTML = p.nomes.map((x, k) => `<span class="w-item${k == nm ? ' on' : ''}" data-k="${k}">${x[0]}</span>`).join(''); $('mn').querySelectorAll('span').forEach(e => e.onclick = () => { nm = +e.dataset.k; draw(); });
    $('mq').innerHTML = `Nome: <span class="r">${p.nomes[nm][1]}</span>`;
    let g = `<path d="M95 55 Q95 6 150 6 Q205 6 205 55Z" fill="${fim ? '#FDE68A' : '#DCEBFA'}" stroke="${NV}" stroke-width="3"/>` + T(150, 40, 'céu', { fs: 18, c: BL });
    C.forEach(([x, y], k) => { const on = k < i && k != pedra; g += `<g data-c="${k}" style="cursor:pointer"><rect x="${x - 28}" y="${y}" width="56" height="55" fill="${on ? '#DCFCE7' : '#fff'}" stroke="${NV}" stroke-width="3"/>${T(x, y + 37, k + 1, { fs: 26, c: on ? GR : NV })}${k == pedra ? EMJ(x + 14, y + 42, '🪨', 24) : ''}</g>`; });
    $('mf').innerHTML = SVG(300, 392, g, 300);
    $('mf').querySelectorAll('g[data-c]').forEach(e => e.onclick = () => { if (fim) return; const k = +e.dataset.c; if (i == pedra) i++; if (k == pedra) { msg('mm', 'Opa! Nessa está a pedra. Pule para a próxima.', 'bad'); return; }
      if (k != i) { msg('mm', `Agora é a vez do ${i + 1}.`, 'info'); return; } i++; if (i == pedra) i++; if (i >= 8) { fim = 1; rod++; msg('mm', `Chegou ao céu! Rodadas completas: ${rod}. Toque em Jogar a pedra.`, 'ok'); } else msg('mm', '', 'info'); draw(); }); }
  $('mj').onclick = () => { let n; do n = rnd(0, 7); while (n == pedra); pedra = n; i = 0; fim = 0; msg('mm', `A pedra caiu no ${pedra + 1}. Toque nas casas em ordem e pule essa.`, 'info'); draw(); };
  draw(); msg('mm', 'A pedra está no 2. Toque nas casas em ordem e pule essa.', 'info');
};
// Repetir o ritmo: escute a sequência e toque igual. p: {sons: [[emoji, nome, frequência]]}
W.ritmo = function (el, p) {
  let seq = [], i = 0, tocando = 0, rec = 0, ac;
  H(el, '<div class="placar" id="rp"></div><div class="fig" id="rf" style="display:block;text-align:center;font-size:64px;line-height:1.3">🎻</div><div class="w-row" id="rb"></div><div class="row"><button class="or" id="ri">Começar</button><button class="alt" id="rr">Ouvir de novo</button></div><div id="rm"></div>');
  function som(k) { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); const o = ac.createOscillator(), g = ac.createGain(); o.type = 'triangle'; o.frequency.value = p.sons[k][2]; g.gain.setValueAtTime(.4, ac.currentTime); g.gain.exponentialRampToValueAtTime(.001, ac.currentTime + .22); o.connect(g).connect(ac.destination); o.start(); o.stop(ac.currentTime + .24); } catch (e) { }
    $('rf').textContent = p.sons[k][0]; el.querySelectorAll('[data-s]').forEach(b => b.classList.toggle('or', +b.dataset.s == k)); setTimeout(() => el.querySelectorAll('[data-s]').forEach(b => b.classList.remove('or')), 260); }
  function mostra() { tocando = 1; i = 0; msg('rm', 'Escute e olhe...', 'info'); seq.forEach((k, j) => setTimeout(() => som(k), 500 + j * 560)); setTimeout(() => { tocando = 0; $('rf').textContent = '🫵'; msg('rm', 'Agora é a sua vez!', 'info'); }, 600 + seq.length * 560); }
  function placar() { $('rp').textContent = `Batidas: ${seq.length} · Melhor: ${rec}`; }
  $('rb').innerHTML = p.sons.map((s, k) => `<button class="alt" data-s="${k}">${s[0]} ${s[1]}</button>`).join('');
  el.querySelectorAll('[data-s]').forEach(b => b.onclick = () => { const k = +b.dataset.s; if (tocando) return; som(k); if (!seq.length) return;
    if (k == seq[i]) { i++; if (i == seq.length) { rec = Math.max(rec, seq.length); seq.push(rnd(0, p.sons.length - 1)); placar(); tocando = 1; msg('rm', 'Certo! Agora com mais uma batida.', 'ok'); setTimeout(mostra, 1100); } } else { i = 0; msg('rm', 'Quase! Toque em Ouvir de novo e tente outra vez.', 'bad'); } });
  $('ri').onclick = () => { if (tocando) return; seq = [rnd(0, p.sons.length - 1), rnd(0, p.sons.length - 1)]; placar(); mostra(); }; $('rr').onclick = () => { if (!tocando && seq.length) mostra(); }; placar(); msg('rm', 'Toque nos botões para conhecer os sons. Depois, em Começar.', 'info');
};
// Um dia inteiro: mude a hora e veja o céu. p: {lugares: [{n, t (0 = dia e noite, 1 = sempre dia, 2 = sempre noite), x, soma}]}
W.dia24 = function (el, p) {
  let h = 8, L = 0;
  H(el, '<div class="w-row" id="dl"></div><div class="fig" id="df"></div><div class="big" id="dh"></div><div class="row"><button class="alt" id="dm1">− 1 hora</button><button class="or" id="dp1">+ 1 hora</button></div><div id="dt"></div>');
  function go() { const l = p.lugares[L], a = (h + (l.soma || 0)) % 24, dia = l.t == 1 || (!l.t && a >= 6 && a < 18), k = l.t == 1 ? a / 24 : ((a - 6 + 24) % 24) / 12, kn = ((a - 18 + 24) % 24) / 12, cor = !dia ? '#1B2545' : (!l.t && (a < 7 || a >= 17) ? '#F9B37A' : '#AEDCFB');
    $('dl').innerHTML = p.lugares.map((x, j) => `<button class="${j == L ? 'or' : 'alt'}" data-j="${j}" style="font-size:16px">${x.n}</button>`).join(''); $('dl').querySelectorAll('button').forEach(b => b.onclick = () => { L = +b.dataset.j; go(); });
    let g = `<rect width="320" height="190" rx="12" fill="${cor}"/>`;
    if (dia) { const x = l.t == 1 ? 30 + 260 * k : 290 - 260 * k, y = l.t == 1 ? 80 - 22 * Math.sin(Math.PI * k) : 130 - 100 * Math.sin(Math.PI * k); g += `<circle cx="${x}" cy="${y}" r="20" fill="#FACC15" stroke="${OR}" stroke-width="3"/>`; }
    else { for (let i = 0; i < 26; i++) g += `<circle cx="${(i * 47) % 312 + 4}" cy="${(i * 29) % 118 + 6}" r="1.7" fill="#fff"/>`; if (!l.t) g += `<circle cx="${290 - 260 * kn}" cy="${130 - 100 * Math.sin(Math.PI * kn)}" r="16" fill="#F3F4F6"/>`; }
    g += `<path d="M0 145 Q160 122 320 145 V178 Q320 190 308 190 H12 Q0 190 0 178Z" fill="${l.t ? '#EAF2FA' : dia ? '#22A34A' : '#14402A'}"/><path d="M130 158 V118 L160 94 L190 118 V158Z" fill="#fff" stroke="${NV}" stroke-width="2"/><path d="M122 122 L160 90 L198 122" fill="none" stroke="${RD}" stroke-width="7"/><rect x="149" y="126" width="22" height="20" fill="${dia ? '#93C5FD' : '#FDE047'}" stroke="${NV}"/>`;
    $('df').innerHTML = SVG(320, 190, g, 320);
    const parte = a < 6 ? 'madrugada' : a < 12 ? 'manhã' : a < 18 ? 'tarde' : 'noite', faz = a < 5 ? '😴 Quase todos dormem. Médicos, porteiros e padeiros trabalham.' : a < 7 ? '🥖 O padeiro já tem pão quente. Muita gente acorda.' : a < 12 ? '🏫 Escolas e lojas abertas.' : a < 14 ? '🍽️ Hora do almoço.' : a < 18 ? '⚽ Aulas, trabalho e brincadeira.' : a < 21 ? '🚌 Volta para casa e jantar.' : '🛏️ Hora de ir para a cama.';
    $('dh').innerHTML = `${a} h <span class="r">${parte}</span>`; msg('dt', faz + (l.x ? '<br>' + l.x : ''), 'info'); }
  $('dm1').onclick = () => { h = (h + 23) % 24; go(); }; $('dp1').onclick = () => { h = (h + 1) % 24; go(); }; go();
};
// Vista a criança para o tempo. p: {pecas: [[emoji, nome]], dias: [{n, t, quer: [k], nao: {k: frase}}]}
W.veste = function (el, p) {
  let d = 0, on = {};
  H(el, '<div class="w-row" id="vd"></div><div class="nota" id="vt" style="font-size:17px"></div><div class="fig" id="vf" style="display:block;text-align:center"></div><div id="vp" style="text-align:center"></div><div class="row"><button class="or" id="vok">OK</button><button class="alt" id="vz">Recomeçar</button></div><div id="vm"></div>');
  function go() { const D = p.dias[d];
    $('vd').innerHTML = p.dias.map((x, k) => `<button class="${k == d ? 'or' : 'alt'}" data-k="${k}" style="font-size:16px">${x.n}</button>`).join(''); $('vd').querySelectorAll('button').forEach(b => b.onclick = () => { d = +b.dataset.k; on = {}; msg('vm', 'Escolha as peças e toque em OK.', 'info'); go(); });
    $('vt').innerHTML = D.t; $('vf').innerHTML = `<div style="font-size:66px;line-height:1.3">🧒</div><div style="font-size:44px;min-height:60px">${p.pecas.map((x, k) => on[k] ? x[0] : '').join(' ')}</div>`;
    $('vp').innerHTML = p.pecas.map((x, k) => `<span class="w-item${on[k] ? ' on' : ''}" data-k="${k}">${x[0]} ${x[1]}</span>`).join(''); $('vp').querySelectorAll('span').forEach(e => e.onclick = () => { const k = +e.dataset.k; on[k] = !on[k]; go(); }); }
  $('vok').onclick = () => { const D = p.dias[d], r = Object.keys(D.nao).find(k => on[k]), f = D.quer.find(k => !on[k]);
    if (r !== undefined) msg('vm', D.nao[r], 'bad'); else if (f !== undefined) msg('vm', `Ainda falta uma peça. Pense: ${D.dica}`, 'info'); else msg('vm', 'Pronto para sair! ' + D.fim, 'ok'); };
  $('vz').onclick = () => { on = {}; msg('vm', 'Escolha as peças e toque em OK.', 'info'); go(); }; go(); msg('vm', 'Escolha as peças e toque em OK.', 'info');
};
// O ano de uma cidade: toque no mês. p: {cid: [{n, t: [12], p: [12], x}]}
W.ano = function (el, p) {
  let c = 0, m = 0; const M = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'], N = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
  H(el, '<div class="w-row" id="yc"></div><div class="fig" id="yf"></div><div class="big" id="yh" style="font-size:22px"></div><div id="ym"></div>');
  function go() { const C = p.cid[c];
    $('yc').innerHTML = p.cid.map((x, k) => `<button class="${k == c ? 'or' : 'alt'}" data-k="${k}" style="font-size:16px">${x.n}</button>`).join(''); $('yc').querySelectorAll('button').forEach(b => b.onclick = () => { c = +b.dataset.k; go(); });
    $('yf').innerHTML = SVG(340, 200, T(4, 14, 'chuva de cada mês', { fs: 13, a: 'start' }) + M.map((n, k) => { const h = Math.max(2, C.p[k] / 335 * 145); return `<g data-m="${k}" style="cursor:pointer"><rect x="${4 + k * 28}" y="20" width="26" height="176" fill="${k == m ? '#FEEBDC' : '#fff'}"/><rect x="${8 + k * 28}" y="${172 - h}" width="18" height="${h}" rx="3" fill="${k == m ? OR : BL}"/>${T(17 + k * 28, 190, n, { fs: 11.5 })}</g>`; }).join(''), 340);
    $('yf').querySelectorAll('g[data-m]').forEach(g => g.onclick = () => { m = +g.dataset.m; go(); });
    const q = C.p[m], t = C.t[m]; $('yh').innerHTML = `${N[m]}: <span class="r">${q < 30 ? '☀️ quase sem chuva' : q < 100 ? '🌦️ pouca chuva' : q < 200 ? '🌧️ chuva' : '⛈️ muita chuva'}</span>`;
    msg('ym', `${t < 16 ? '🧥 Faz frio' : t < 22 ? '👕 Nem frio nem calor' : t < 25.5 ? '😎 Faz calor' : '🥵 Faz muito calor'}: cerca de ${Math.round(t)} °C em média. ${C.x}`, 'info'); }
  go();
};
// O mesmo objeto visto de lugares diferentes, e jogo de adivinhar. p: {vb, rot: [nomes das vistas], objs: [{n, v: [svg]}]}
W.vistas = function (el, p) {
  let o = 0, v = 0, jogo = 0, alvo = 0, ops = [], fim = 0, ac = 0, tt = 0; const U = p.rot.length - 1;
  H(el, '<div class="w-row"><button id="ja">🔎 Olhar</button><button id="jb">🎯 Jogar</button></div><div id="jo" style="text-align:center"></div><div class="fig" id="jf"></div><div class="w-row" id="jv"></div><div id="jm"></div>');
  const fig = s => `<svg viewBox="0 0 ${p.vb}" style="width:100%;max-width:330px">${s}</svg>`;
  function novo() { alvo = rnd(0, p.objs.length - 1); ops = shuffle([alvo, ...shuffle(p.objs.map((_, k) => k).filter(k => k != alvo)).slice(0, 2)]); fim = 0; msg('jm', 'Que coisa é esta, vista bem do alto?', 'info'); }
  function go() { $('ja').className = jogo ? 'alt' : 'or'; $('jb').className = jogo ? 'or' : 'alt'; if (p.objs.length < 3) $('jb').style.display = $('ja').style.display = 'none';
    if (!jogo) { $('jo').innerHTML = p.objs.length < 2 ? '' : p.objs.map((x, k) => `<span class="w-item${k == o ? ' on' : ''}" data-k="${k}">${x.n}</span>`).join(''); $('jo').querySelectorAll('span').forEach(e => e.onclick = () => { o = +e.dataset.k; go(); });
      $('jf').innerHTML = fig(p.objs[o].v[v]); $('jv').innerHTML = p.rot.map((r, k) => `<button class="${k == v ? 'or' : 'alt'}" data-k="${k}" style="font-size:16px">${r}</button>`).join(''); $('jv').querySelectorAll('button').forEach(b => b.onclick = () => { v = +b.dataset.k; go(); }); msg('jm', (p.leg || [])[v] || 'Troque a vista e compare.', 'info'); }
    else { $('jo').innerHTML = `Acertos: ${ac} de ${tt}`; $('jf').innerHTML = fig(p.objs[alvo].v[fim ? 0 : U]); $('jv').innerHTML = ops.map(k => `<button class="alt" data-k="${k}" style="font-size:17px">${p.objs[k].n}</button>`).join('') + (fim ? '<button class="or" data-k="-1">Outra</button>' : '');
      $('jv').querySelectorAll('button').forEach(b => b.onclick = () => { const k = +b.dataset.k; if (k < 0) { novo(); go(); return; } if (fim) return; fim = 1; tt++; const ok = k == alvo; if (ok) ac++; go(); msg('jm', (ok ? 'Certo! ' : 'Ainda não. ') + `É: ${p.objs[alvo].n}. Agora veja de frente.`, ok ? 'ok' : 'bad'); }); } }
  $('ja').onclick = () => { jogo = 0; go(); }; $('jb').onclick = () => { jogo = 1; novo(); go(); }; go();
};
// Direita ou esquerda da criança, de costas ou de frente. p: {costas: svg, frente: svg}
W.lados = function (el, p) {
  const O = ['⚽', '🐶', '🎒', '🌳', '🚲', '🐱', '🪁', '🧸']; let c = 1, a, b, per, sel = -1, fim = 0, ac = 0, tt = 0;
  H(el, '<div class="placar" id="lp"></div><div class="big" id="lq" style="font-size:21px"></div><div class="fig" id="lf"></div><div class="row"><button class="or" id="lok">OK</button><button class="alt" id="ln">Outra</button></div><div id="lm"></div>');
  function novo() { c = rnd(0, 1); [a, b] = shuffle(O.slice()); per = rnd(0, 1); sel = -1; fim = 0; msg('lm', c ? 'A criança está de costas: os lados dela são iguais aos seus.' : 'A criança está de frente: os lados dela ficam trocados!', 'info'); draw(); }
  const certo = () => c ? per : 1 - per; // 0 = lado esquerdo da tela
  function draw() { $('lp').textContent = `Acertos: ${ac} de ${tt}`; $('lq').innerHTML = `O que está à <span class="r">${per ? 'direita' : 'esquerda'}</span> da criança?`;
    const cx = [62, 298]; $('lf').innerHTML = SVG(360, 200, `<rect width="360" height="200" rx="12" fill="#EAF6E6"/>${c ? p.costas : p.frente}` + [a, b].map((e, k) => `<g data-k="${k}" style="cursor:pointer"><circle cx="${cx[k]}" cy="110" r="42" fill="#fff" stroke="${fim && k == certo() ? GR : k == sel ? (fim ? RD : OR) : '#C9D3E6'}" stroke-width="5"/>${EMJ(cx[k], 110, e, 50)}</g>`).join(''), 380);
    $('lf').querySelectorAll('g[data-k]').forEach(g => g.onclick = () => { if (fim) return; sel = +g.dataset.k; draw(); }); }
  $('lok').onclick = () => { if (fim) return; if (sel < 0) { msg('lm', 'Toque num dos dois círculos.', 'info'); return; } fim = 1; tt++; const ok = sel == certo(); if (ok) ac++; draw(); msg('lm', (ok ? 'Certo! ' : 'Ainda não. ') + (c ? 'De costas, os lados dela são iguais aos seus.' : 'De frente, a direita dela fica à sua esquerda.'), ok ? 'ok' : 'bad'); };
  $('ln').onclick = novo; novo();
};
// Passeio pelo mapa do bairro: em frente e viradas. p: {svg, lug: [[emoji, nome, x, y, px, py]], ruas x e y, ini: [x, y, dir]}
W.passeio = function (el, p) {
  const D = [[0, -1], [1, 0], [0, 1], [-1, 0]], C = 44; let x, y, d, alvo = -1, tr, n;
  H(el, '<div class="big" id="pq" style="font-size:20px"></div><div class="fig" id="pf"></div><div class="w-row"><button class="alt" id="pe">↰ virar à esquerda</button><button class="or" id="pa">⬆ em frente</button><button class="alt" id="pd">↱ virar à direita</button></div><div class="row"><button class="or" id="pok">Cheguei!</button><button class="alt" id="pz">Voltar para casa</button><button class="alt" id="pn">Outro lugar</button></div><div id="pm"></div>');
  const rua = (a, b) => a >= 0 && b >= 0 && a < 7 && b < 7 && (p.rx.includes(a) || p.ry.includes(b));
  function casa() { [x, y, d] = p.ini; tr = [[x, y]]; n = 0; msg('pm', 'Você saiu de casa. A seta mostra para onde está olhando.', 'info'); draw(); }
  function novo() { let k; do k = rnd(1, p.lug.length - 1); while (k == alvo); alvo = k; casa(); }
  function draw() { const L = p.lug[alvo]; $('pq').innerHTML = `Vá até: ${L[0]} <span class="r">${L[1]}</span>`;
    $('pf').innerHTML = SVG(308, 308, p.svg + `<polyline points="${tr.map(([a, b]) => `${(a + .5) * C},${(b + .5) * C}`).join(' ')}" fill="none" stroke="${OR}" stroke-width="5" stroke-linejoin="round"/><g transform="translate(${(x + .5) * C} ${(y + .5) * C}) rotate(${d * 90})"><circle r="17" fill="${BL}" stroke="#fff" stroke-width="2"/><path d="M0 -14 L9 5 L0 0 L-9 5Z" fill="#fff"/></g>`, 340); }
  $('pa').onclick = () => { const a = x + D[d][0], b = y + D[d][1]; if (!rua(a, b)) { msg('pm', 'Não há rua em frente. Vire para um lado.', 'info'); return; } x = a; y = b; n++; tr.push([x, y]); msg('pm', `${n} ${n == 1 ? 'quadrado andado' : 'quadrados andados'}.`, 'info'); draw(); };
  $('pe').onclick = () => { d = (d + 3) % 4; msg('pm', 'Virou à esquerda.', 'info'); draw(); }; $('pd').onclick = () => { d = (d + 1) % 4; msg('pm', 'Virou à direita.', 'info'); draw(); };
  $('pok').onclick = () => { const L = p.lug[alvo], ok = Math.abs(L[2] - x) + Math.abs(L[3] - y) == 1; const r = [L[2] - x, L[3] - y], k = D.findIndex(q => q[0] == r[0] && q[1] == r[1]), q = (k - d + 4) % 4; msg('pm', ok ? `Chegou! ${L[1][0].toUpperCase() + L[1].slice(1)}: ${['em frente', 'à sua direita', 'atrás de você', 'à sua esquerda'][q]}.` : 'Ainda não. Pare num quadrado de rua ao lado do lugar.', ok ? 'ok' : 'bad'); };
  $('pz').onclick = casa; $('pn').onclick = novo; novo();
};
// Monte o mapa: escolha a figura e toque no quadro. p: {cols, rows, fundo, itens: [[emoji, nome]], fixo: [[emoji, nome, x, y]], pistas: [[a, rel, b, texto]]} rel: esq, dir, cima, baixo
W.mapinha = function (el, p) {
  const C = 48, cols = p.cols || 6, rows = p.rows || 5; let s = 0, pos = {};
  H(el, '<div id="ni" style="text-align:center"></div><div class="fig" id="nf"></div><div class="nota" id="np"></div><div class="row"><button class="or" id="nok">OK</button><button class="alt" id="nz">Limpar</button></div><div id="nm"></div>');
  const onde = n => { const f = (p.fixo || []).find(x => x[1] == n); if (f) return [f[2], f[3]]; const k = p.itens.findIndex(x => x[1] == n); return pos[k]; };
  const vale = ([a, r, b]) => { const A = onde(a), B = onde(b); return A && B && { esq: A[1] == B[1] && A[0] < B[0], dir: A[1] == B[1] && A[0] > B[0], cima: A[0] == B[0] && A[1] < B[1], baixo: A[0] == B[0] && A[1] > B[1] }[r]; };
  function go() { $('ni').innerHTML = p.itens.map((x, k) => `<span class="w-item${k == s ? ' on' : ''}" data-k="${k}">${x[0]} ${x[1]}${pos[k] ? ' ✓' : ''}</span>`).join(''); $('ni').querySelectorAll('span').forEach(e => e.onclick = () => { s = +e.dataset.k; go(); });
    let g = ''; for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) g += `<rect data-c="${i},${j}" x="${i * C + 2}" y="${j * C + 2}" width="${C}" height="${C}" fill="${p.fundo || '#EAF6E6'}" stroke="#B9C6DA" style="cursor:pointer"/>`;
    const em = (e, x, y) => `<g pointer-events="none">${EMJ(x * C + 26, y * C + 27, e, 34)}</g>`; (p.fixo || []).forEach(f => g += em(f[0], f[2], f[3])); Object.keys(pos).forEach(k => g += em(p.itens[k][0], ...pos[k]));
    $('nf').innerHTML = SVG(cols * C + 4, rows * C + 4, g, 340); $('nf').querySelectorAll('rect[data-c]').forEach(r => r.onclick = () => { const q = r.dataset.c.split(',').map(Number); if ((p.fixo || []).some(f => f[2] == q[0] && f[3] == q[1]) || Object.keys(pos).some(k => k != s && pos[k][0] == q[0] && pos[k][1] == q[1])) { msg('nm', 'Esse quadrado já está ocupado.', 'info'); return; } pos[s] = q; const f = p.itens.findIndex((_, k) => !pos[k]); if (f >= 0) s = f; msg('nm', ''); go(); });
    $('np').innerHTML = '<b>Pistas</b><br>' + p.pistas.map(q => '• ' + q[3]).join('<br>'); }
  $('nok').onclick = () => { if (p.itens.some((_, k) => !pos[k])) { msg('nm', 'Ponha todas as figuras no mapa.', 'info'); return; } const e = p.pistas.find(q => !vale(q)); msg('nm', e ? 'Confira esta pista: ' + e[3] : 'Certo! O seu mapa combina com todas as pistas.', e ? 'bad' : 'ok'); };
  $('nz').onclick = () => { pos = {}; s = 0; msg('nm', ''); go(); }; go();
};
// Barco pelos pontos cardeais. p: {n, ini: [x, y], pedras: [[x, y]], ilhas: [[emoji, nome, x, y]]}
W.rumo = function (el, p) {
  const C = 44, n = p.n || 7, D = { N: [0, -1, 'norte'], S: [0, 1, 'sul'], L: [1, 0, 'leste'], O: [-1, 0, 'oeste'] }; let x, y, tr, alvo = -1, cmd;
  H(el, '<div class="big" id="uq" style="font-size:20px"></div><div class="fig" id="uf"></div><div class="nota" id="un" style="text-align:center"></div><div class="w-row">' + ['N', 'S', 'L', 'O'].map(k => `<button class="alt" data-d="${k}">${D[k][2]}</button>`).join('') + '</div><div class="row"><button class="or" id="uok">Cheguei!</button><button class="alt" id="uz">Recomeçar</button><button class="alt" id="uo">Outra ilha</button></div><div id="um"></div>');
  function casa() { [x, y] = p.ini; tr = [[x, y]]; cmd = []; msg('um', ''); draw(); }
  function novo() { let k; do k = rnd(0, p.ilhas.length - 1); while (k == alvo); alvo = k; casa(); }
  function draw() { const L = p.ilhas[alvo], q = v => (v + .5) * C + 4; $('uq').innerHTML = `Leve o barco até: ${L[0]} <span class="r">${L[1]}</span>`;
    let g = `<rect x="4" y="4" width="${n * C}" height="${n * C}" rx="6" fill="#BFE0F7"/>`; for (let i = 1; i < n; i++) g += `<path d="M${i * C + 4} 4 V${n * C + 4} M4 ${i * C + 4} H${n * C + 4}" stroke="#fff" stroke-width="1.5"/>`;
    p.pedras.forEach(r => g += EMJ(q(r[0]), q(r[1]), '🪨', 28)); p.ilhas.forEach((r, k) => g += (k == alvo ? `<circle cx="${q(r[2])}" cy="${q(r[3])}" r="21" fill="#FFF1E4" stroke="${OR}" stroke-width="3"/>` : '') + EMJ(q(r[2]), q(r[3]), r[0], 28));
    g += `<polyline points="${tr.map(([a, b]) => q(a) + ',' + q(b)).join(' ')}" fill="none" stroke="${OR}" stroke-width="4" stroke-dasharray="7 5"/>` + EMJ(q(x), q(y), '⛵', 32);
    const w = n * C + 8; g += `<g transform="translate(${w + 34} ${w / 2})"><path d="M0 -26 L8 0 L0 26 L-8 0Z" fill="${NV}"/><path d="M-26 0 L0 8 L26 0 L0 -8Z" fill="#9AA8C7"/>` + T(0, -32, 'N', { fs: 17 }) + T(0, 46, 'S', { fs: 17 }) + T(-31, 24, 'O', { fs: 17 }) + T(31, 24, 'L', { fs: 17 }) + '</g>';
    $('uf').innerHTML = SVG(w + 74, w, g, 420); $('un').innerHTML = cmd.length ? 'Você foi para: ' + cmd.join(', ') : 'O norte está em cima, como na rosa dos ventos.'; }
  el.querySelectorAll('[data-d]').forEach(b => b.onclick = () => { const d = D[b.dataset.d], a = x + d[0], e = y + d[1]; if (a < 0 || e < 0 || a >= n || e >= n) { msg('um', 'Aí o mapa acaba. Escolha outra direção.', 'info'); return; }
    if (p.pedras.some(r => r[0] == a && r[1] == e)) { msg('um', `Cuidado! Há uma pedra a ${d[2]}. Desvie.`, 'info'); return; } x = a; y = e; tr.push([x, y]); cmd.push(d[2]); msg('um', ''); draw(); });
  $('uok').onclick = () => { const L = p.ilhas[alvo], dx = L[2] - x, dy = L[3] - y, f = []; if (dy) f.push(`${Math.abs(dy)} para o ${dy < 0 ? 'norte' : 'sul'}`); if (dx) f.push(`${Math.abs(dx)} para o ${dx > 0 ? 'leste' : 'oeste'}`); msg('um', f.length ? `Ainda não. Faltam ${f.join(' e ')}.` : `Certo! Você chegou em ${cmd.length} movimentos.`, f.length ? 'bad' : 'ok'); };
  $('uz').onclick = casa; $('uo').onclick = novo; novo();
};
// Giz de cera tons de pele: pinte os rostos da turma. p.tons: cores
W.tons = function (el, p) {
  let c = 5, q = -1; const F = [0, 1, 2, 3].map(() => ({ p: '#fff', k: 0 })), CAB = ['#1F1410', '#5B3A1C', '#8A4B1F', '#1F1410'];
  H(el, '<div class="nota"><b>1.</b> Escolha um giz. <b>2.</b> Toque num rosto.</div><div class="row" id="tg" style="flex-wrap:wrap;gap:6px"></div><div class="fig" id="tf"></div><div class="row"><button class="alt" id="tz">Folha nova</button></div><div id="tm"></div>');
  function go() {
    $('tg').innerHTML = p.tons.map((x, k) => `<span data-k="${k}" style="width:36px;height:46px;border-radius:9px 9px 4px 4px;background:${x};border:${k == c ? '4px solid ' + OR : '2px solid ' + NV};display:inline-block;cursor:pointer"></span>`).join('');
    $('tg').querySelectorAll('span').forEach(e => e.onclick = () => { c = +e.dataset.k; go(); });
    let g = ''; F.forEach((f, i) => { const x = 85 + (i % 2) * 170, y = 80 + (i > 1 ? 160 : 0); g += `<g data-f="${i}" style="cursor:pointer"><circle cx="${x}" cy="${y - 10}" r="58" fill="${CAB[i]}"/>${i % 2 ? `<circle cx="${x - 50}" cy="${y - 34}" r="24" fill="${CAB[i]}"/><circle cx="${x + 50}" cy="${y - 34}" r="24" fill="${CAB[i]}"/>` : ''}<circle cx="${x}" cy="${y + 6}" r="50" fill="${f.p}" stroke="${NV}" stroke-width="3"/><circle cx="${x - 17}" cy="${y}" r="5" fill="${NV}"/><circle cx="${x + 17}" cy="${y}" r="5" fill="${NV}"/><path d="M${x - 17} ${y + 22} Q${x} ${y + 38} ${x + 17} ${y + 22}" fill="none" stroke="${NV}" stroke-width="4" stroke-linecap="round"/></g>`; });
    $('tf').innerHTML = SVG(340, 310, g, 340); $('tf').querySelectorAll('g[data-f]').forEach(e => e.onclick = () => { const f = F[+e.dataset.f]; f.p = p.tons[c]; f.k = 1; go(); });
    const n = F.filter(f => f.k).length, d = new Set(F.filter(f => f.k).map(f => f.p)).size;
    msg('tm', n < 4 ? `Rostos pintados: ${n} de 4.` : d == 1 ? 'Todos iguais? Olhe em volta: na sua turma é assim? Experimente outros tons.' : `Você usou ${d} tons. Qual deles é a “cor de pele”? <b>Todos!</b>`, n < 4 ? 'info' : d == 1 ? 'info' : 'ok');
  }
  $('tz').onclick = () => { F.forEach(f => { f.p = '#fff'; f.k = 0; }); go(); }; go();
};
