// DidatiClick · Computação (volumes 01 a 13): interativos próprios. Carregado depois de assets/ai-w.js (W, SVG, T, H, CT, msg, rnd, pick, shuffle).
// ---------------------------------------------------------------- CO01: organizar e classificar
// Peça: {f:'c'|'q'|'t', c:0..2, g:0|1}  (forma, cor, tamanho)
const PF = { c: 'círculo', q: 'quadrado', t: 'triângulo' }, PC = [BL, YE, RD], PCN = [['azul', 'azuis'], ['amarelo', 'amarelos'], ['vermelho', 'vermelhos']], PG = [['pequeno', 'pequenos'], ['grande', 'grandes']];
const PCF = ['c', 'q', 't'], TODAS = [0, 1].flatMap(g => [0, 1, 2].flatMap(c => PCF.map(f => ({ f, c, g }))));
const pnome = p => `${PF[p.f]} ${PCN[p.c][0]} ${PG[p.g][0]}`;
const pval = (p, a) => a == 'forma' ? PF[p.f] : a == 'cor' ? PCN[p.c][0] : PG[p.g][0];
function PDES(p, x, y, r) {   // desenha a peça com centro em (x, y); r é o raio da peça grande
  const s = p.g ? r : r * .58, st = `fill="${PC[p.c]}" stroke="${NV}" stroke-width="2.5" stroke-linejoin="round"`;
  return p.f == 'c' ? `<circle cx="${x}" cy="${y}" r="${s}" ${st}/>` : p.f == 'q' ? `<rect x="${x - s * .9}" y="${y - s * .9}" width="${s * 1.8}" height="${s * 1.8}" rx="3" ${st}/>` : `<path d="M${x} ${y - s} L${x + s} ${y + s * .82} L${x - s} ${y + s * .82}Z" ${st}/>`;
}
const PSVG = (p, w) => `<svg viewBox="0 0 60 60" width="${w || 56}" height="${w || 56}">${PDES(p, 30, 30, 24)}</svg>`;
const PFILA = (L, w) => `<div class="w-row">${L.map(p => PSVG(p, w)).join('')}</div>`;

// Arrumar: as peças andam até o grupo do critério escolhido
W.arrumar = function (el, p) {
  const L = shuffle(TODAS).slice(0, p.n || 12); let crit = null;
  H(el, `<div class="w-row"><b>Arrumar por:</b>${['cor', 'forma', 'tamanho'].map(c => `<button class="alt" data-c="${c}">${c}</button>`).join('')}<button class="alt" data-c="">misturar</button></div><div class="fig" id="af"></div><div class="nota" id="an"></div>`);
  const mist = L.map((_, i) => [50 + (i % 6) * 92, 50 + Math.floor(i / 6) * 90 + (i % 2) * 14]);
  $('af').innerHTML = SVG(560, 300, '<g id="ag"></g>' + L.map((q, i) => `<g class="pc" style="transition:transform .7s">${PDES(q, 0, 0, 22)}</g>`).join(''));
  function go() {
    let pos = mist, g = '';
    if (crit) { const vs = [...new Set(TODAS.map(q => pval(q, crit)))], w = 560 / vs.length, n = vs.map(() => 0); 
      pos = L.map(q => { const k = vs.indexOf(pval(q, crit)), j = n[k]++, cols = vs.length == 2 ? 4 : 3; return [k * w + w / (cols + 1) * (j % cols + 1), 80 + Math.floor(j / cols) * 62]; });
      g = vs.map((v, k) => `<rect x="${k * w + 5}" y="6" width="${w - 10}" height="286" rx="14" fill="#F5F7FC" stroke="#C9D2E6" stroke-width="2"/>` + T(k * w + w / 2, 34, v, { fs: 18, w: 700 })).join('');
      $('an').innerHTML = `Critério: <b>${crit}</b>. Grupos: ${vs.map((v, k) => `${v} (${n[k]})`).join(', ')}. As peças são as mesmas; só a arrumação mudou.`;
    } else $('an').innerHTML = 'Peças misturadas. Escolha um critério para arrumar.';
    $('ag').innerHTML = g; el.querySelectorAll('.pc').forEach((e, i) => e.style.transform = `translate(${pos[i][0]}px,${pos[i][1]}px)`);
    el.querySelectorAll('[data-c]').forEach(b => b.className = (b.dataset.c || null) === crit ? 'or' : 'alt');
  }
  el.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { crit = b.dataset.c || null; go(); }); go();
};
// Regra secreta: toque numa peça para ver se ela entra na caixa; depois diga a regra
W.regra = function (el) {
  const RS = [...PCN.map((c, k) => [`é ${c[0]}`, q => q.c == k]), ...PCF.map(f => [`é ${PF[f]}`, q => q.f == f]), ['é grande', q => q.g == 1], ['é pequeno', q => q.g == 0]]; let r, test, sel, fim;
  H(el, '<div class="fig" id="gf" style="flex-wrap:wrap;gap:4px"></div><div class="w-cat"><h3>Entraram na caixa</h3><div id="gs"></div></div><div class="w-cat"><h3>Ficaram de fora</h3><div id="gn"></div></div><p style="margin:8px 0 4px"><b>Qual é a regra?</b></p><div class="chips" id="go"></div><div class="row" style="margin-top:8px"><button class="or" id="gok">OK</button><button class="alt" id="gnv">Outra regra</button></div><div id="gm"></div>');
  function draw() {
    $('gf').innerHTML = TODAS.map((q, i) => test.includes(i) ? '' : `<span data-i="${i}" style="cursor:pointer" role="button" aria-label="${pnome(q)}">${PSVG(q, 46)}</span>`).join('');
    $('gs').innerHTML = test.filter(i => RS[r][1](TODAS[i])).map(i => PSVG(TODAS[i], 40)).join('') || '<span class="muted">nenhuma ainda</span>';
    $('gn').innerHTML = test.filter(i => !RS[r][1](TODAS[i])).map(i => PSVG(TODAS[i], 40)).join('') || '<span class="muted">nenhuma ainda</span>';
    $('go').innerHTML = RS.map((x, k) => `<button data-k="${k}" class="${sel == k ? 'on' : ''}">${x[0]}</button>`).join('');
    $('gf').querySelectorAll('[data-i]').forEach(s => s.onclick = () => { if (fim) return; test.push(+s.dataset.i); draw(); });
    $('go').querySelectorAll('button').forEach(b => b.onclick = () => { if (fim) return; sel = +b.dataset.k; draw(); });
  }
  function novo() { r = rnd(0, RS.length - 1); test = []; sel = -1; fim = false; msg('gm', 'Toque nas peças para testar. Cada uma entra ou fica de fora.', 'info'); draw(); }
  $('gok').onclick = () => { if (fim) return; if (sel < 0) { msg('gm', 'Escolha uma regra e toque em OK.', 'info'); return; }
    if (sel == r) { fim = true; msg('gm', `Certo! A regra era “${RS[r][0]}”. Você testou ${test.length} peça${test.length == 1 ? '' : 's'}.`, 'ok'); return; }
    const c = test.map(i => TODAS[i]).find(q => RS[sel][1](q) != RS[r][1](q)); msg('gm', c ? `Ainda não. Olhe de novo o ${pnome(c)}.` : 'Ainda não. Teste mais peças para descobrir.', 'bad'); };
  $('gnv').onclick = novo; novo();
};
// Adivinhe a peça com perguntas de sim ou não
W.adivinha = function (el) {
  const PS = [...PCF.map(f => [`É ${PF[f]}?`, q => q.f == f]), ...PCN.map((c, k) => [`É ${c[0]}?`, q => q.c == k]), ['É grande?', q => q.g == 1]]; let s, vivos, feitas;
  H(el, '<div class="fig" id="vf" style="flex-wrap:wrap;gap:4px"></div><div class="chips" id="vp" style="justify-content:center"></div><div class="nota" id="vn"></div><div class="row" style="margin-top:8px"><button class="alt" id="vz">Outra peça</button></div>');
  function draw(t) {
    $('vf').innerHTML = TODAS.map((q, i) => `<span style="opacity:${vivos.includes(i) ? 1 : .12};transition:opacity .4s">${PSVG(q, 50)}</span>`).join('');
    $('vp').innerHTML = PS.map((x, k) => `<button data-k="${k}" ${feitas.includes(k) || vivos.length == 1 ? 'disabled' : ''}>${x[0]}</button>`).join('');
    $('vp').querySelectorAll('button').forEach(b => b.onclick = () => { const k = +b.dataset.k, a = vivos.length, sim = PS[k][1](TODAS[s]); feitas.push(k); vivos = vivos.filter(i => PS[k][1](TODAS[i]) == sim); draw(`${PS[k][0]} <b>${sim ? 'Sim' : 'Não'}</b>. Sobraram ${vivos.length} de ${a}.`); });
    $('vn').innerHTML = (t || 'Pensei numa peça. Faça perguntas até sobrar só uma.') + (vivos.length == 1 ? ` É o <b>${pnome(TODAS[s])}</b>! Você usou ${feitas.length} perguntas.` : '');
  }
  function novo() { s = rnd(0, TODAS.length - 1); vivos = TODAS.map((_, i) => i); feitas = []; draw(); }
  $('vz').onclick = novo; novo();
};
// Dois critérios ao mesmo tempo: coloque a peça na casa certa da tabela (linha = forma, coluna = cor)
W.duas = function (el) {
  let L, k, on, err;
  H(el, '<div class="big" id="uq"></div><div class="fig" id="uf"></div><div class="row" style="margin-top:8px"><button class="or" id="uok">OK</button><button class="alt" id="unv">Recomeçar</button></div><div id="um"></div>');
  let sel;
  function draw() {
    const X = 120, w = 130, h = 84; let g = [0, 1, 2].map(c => T(X + c * w + w / 2, 24, PCN[c][1], { fs: 17, w: 700 })).join('') + PCF.map((f, r) => T(56, 40 + r * h + h / 2 + 6, PF[f] + 's', { fs: 17, w: 700 })).join('');
    PCF.forEach((f, r) => [0, 1, 2].forEach(c => { const id = r + '-' + c; g += `<rect data-id="${id}" x="${X + c * w + 3}" y="${36 + r * h + 3}" width="${w - 6}" height="${h - 6}" rx="10" fill="${sel == id ? '#FFF1E4' : '#fff'}" stroke="${sel == id ? OR : '#9AA8C7'}" stroke-width="${sel == id ? 4 : 2}" style="cursor:pointer"/>`; (on[id] || []).forEach((q, j) => g += `<g pointer-events="none">${PDES(q, X + c * w + 36 + j * 56, 36 + r * h + h / 2, 24)}</g>`); }));
    $('uf').innerHTML = SVG(520, 296, g); $('uf').querySelectorAll('[data-id]').forEach(e => e.onclick = () => { sel = e.dataset.id; draw(); });
    $('uq').innerHTML = k < L.length ? `Onde fica esta peça? ${PSVG(L[k], 54)}` : 'Tabela pronta!';
  }
  function novo() { L = shuffle(TODAS).slice(0, 8); k = 0; on = {}; sel = null; err = 0; msg('um', ''); draw(); }
  $('uok').onclick = () => { if (k >= L.length) return; if (!sel) { msg('um', 'Toque numa casa da tabela e depois em OK.', 'info'); return; } const q = L[k], id = PCF.indexOf(q.f) + '-' + q.c;
    if (sel == id) { (on[id] = on[id] || []).push(q); k++; sel = null; msg('um', k == L.length ? `Terminou, com ${err} erro${err == 1 ? '' : 's'}!` : `Certo: ${PF[q.f]} e ${PCN[q.c][0]}.`, 'ok'); } else { err++; msg('um', `Ainda não. A linha é a forma (${PF[q.f]}) e a coluna é a cor (${PCN[q.c][0]}).`, 'bad'); } draw(); };
  $('unv').onclick = novo; novo();
};
// A mesma informação em texto, lista, tabela ou desenho de ligações
W.formas = function (el) {
  const D = [['Miguel', 'futebol', 9], ['Sophia', 'xadrez', 10], ['Bernardo', 'futebol', 10], ['Duda', 'natação', 8]]; let m = 'texto';
  const V = {
    texto: () => `<p style="font-size:18px;line-height:1.7">Miguel tem 9 anos e gosta de futebol, que é o esporte de Bernardo também. Duda nada e tem 8. Sophia, que joga xadrez, tem 10 anos, a mesma idade de Bernardo.</p>`,
    lista: () => `<ol style="font-size:19px;line-height:1.7">${D.map(d => d[0]).sort().map(x => `<li>${x}</li>`).join('')}</ol>`,
    tabela: () => `<table style="margin:auto;border-collapse:collapse;font-size:18px">${[['Nome', 'Idade', 'Esporte'], ...D.map(d => [d[0], d[2], d[1]])].map((l, i) => `<tr>${l.map(c => `<td style="border:2px solid #C9D2E6;padding:6px 14px;${i ? '' : `background:${NV};color:#fff;font-weight:600`}">${c}</td>`).join('')}</tr>`).join('')}</table>`,
    ligações: () => { const E = [...new Set(D.map(d => d[1]))]; return SVG(480, 240, D.map((d, i) => `<path d="M150 ${36 + i * 56} L330 ${64 + E.indexOf(d[1]) * 56}" stroke="${OR}" stroke-width="4"/>`).join('') + D.map((d, i) => `<rect x="40" y="${16 + i * 56}" width="120" height="40" rx="20" fill="${BL}"/>` + T(100, 42 + i * 56, d[0], { c: '#fff', fs: 17 })).join('') + E.map((e, i) => `<rect x="320" y="${44 + i * 56}" width="120" height="40" rx="20" fill="${GR}"/>` + T(380, 70 + i * 56, e, { c: '#fff', fs: 17 })).join('')); } };
  const N = { texto: 'Tudo está aí, mas é preciso ler inteiro para achar a idade de Duda.', lista: 'Boa para ver quem são, em ordem. Mas a idade e o esporte sumiram.', tabela: 'Cada linha é uma pessoa; cada coluna é um atributo. Achar a idade de Duda ficou rápido.', ligações: 'Mostra quem está ligado a quê. Veja: dois traços chegam ao futebol.' };
  H(el, `<div class="w-row">${Object.keys(V).map(k => `<button data-k="${k}">${k}</button>`).join('')}</div><div class="fig" id="ff" style="min-height:220px"></div><div class="nota" id="fn"></div>`);
  const go = () => { $('ff').innerHTML = V[m](); $('fn').innerHTML = N[m]; el.querySelectorAll('[data-k]').forEach(b => b.className = b.dataset.k == m ? 'or' : 'alt'); };
  el.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { m = b.dataset.k; go(); }); go();
};
// Achar um nome: misturado ou em ordem alfabética; conta o tempo
W.acharnome = function (el) {
  const NM = ['Ângela', 'Bernardo', 'Duda', 'Fernando', 'Gaby', 'Guilherme', 'Gustavo', 'Ícaro', 'Isabelle', 'Luís Otávio', 'Manu', 'Maria Antônia', 'Miguel', 'Mikaela', 'Nicole', 'Nikolas', 'Paulo Henrique', 'Pietra', 'Priscila', 'Rhaquel', 'Richard', 'Samuel', 'Sophia', 'Teodoro']; let ord = false, alvo, t0, rec = {};
  H(el, '<div class="w-row"><button data-o="0">misturado</button><button data-o="1">em ordem</button></div><div class="big" id="nq"></div><div id="nf" style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px"></div><div class="nota" id="nn"></div>');
  function novo(t) { alvo = pick(NM); const L = ord ? NM : shuffle(NM); t0 = Date.now(); $('nq').innerHTML = `Ache: <span class="r">${alvo}</span>`; $('nf').innerHTML = L.map(n => `<button class="alt" style="font-size:14px;padding:8px 2px">${n}</button>`).join(''); $('nn').innerHTML = t || 'Toque no nome assim que achar.';
    $('nf').querySelectorAll('button').forEach(b => b.onclick = () => { if (b.textContent != alvo) { $('nn').textContent = `Esse é ${b.textContent}. Continue procurando ${alvo}.`; return; } const s = (Date.now() - t0) / 1000, k = ord ? 'em ordem' : 'misturado'; (rec[k] = rec[k] || []).push(s); novo('Achou! ' + Object.entries(rec).map(([k, v]) => `Média ${k}: <b>${(v.reduce((a, b) => a + b) / v.length).toFixed(1).replace('.', ',')} s</b> em ${v.length}`).join('. ') + '.'); });
    el.querySelectorAll('[data-o]').forEach(b => b.className = (b.dataset.o == '1') == ord ? 'or' : 'alt'); }
  el.querySelectorAll('[data-o]').forEach(b => b.onclick = () => { ord = b.dataset.o == '1'; novo(); }); novo();
};
// Mapa: ligue e desligue os detalhes. O que é essencial para o recado?
W.essencial = function (el) {
  const C = [['ruas', 1], ['escola', 1], ['parque', 1], ['caminho', 1], ['árvores', 0], ['carros', 0], ['nuvens', 0], ['cachorro', 0]]; let on = new Set(C.map(c => c[0]));
  H(el, '<div class="fig" id="ef"></div><div class="chips" id="ec" style="justify-content:center"></div><div class="row" style="margin-top:8px"><button class="or" id="eok">OK</button><button class="alt" id="ez">Mostrar tudo</button></div><div id="em"></div>');
  const E = (x, y, e, s) => `<text x="${x}" y="${y}" font-size="${s || 30}" text-anchor="middle">${e}</text>`;
  const D = { ruas: () => '<path d="M0 90 H480 M0 200 H480 M150 0 V280 M340 0 V280" stroke="#C9D2E6" stroke-width="26"/>', caminho: () => `<path d="M70 90 H340 V200 H420" fill="none" stroke="${OR}" stroke-width="7" stroke-dasharray="14 8"/>`, escola: () => E(60, 72, '🏫', 44) + T(60, 24, 'escola', { fs: 14 }), parque: () => E(420, 184, '🛝', 44) + T(420, 136, 'parque', { fs: 14 }), árvores: () => [[210, 50], [250, 150], [290, 260], [60, 160], [100, 262], [440, 60]].map(([x, y]) => E(x, y, '🌳')).join(''), carros: () => E(220, 100, '🚗') + E(400, 98, '🚙') + E(60, 210, '🚕') + E(250, 210, '🚚'), nuvens: () => E(120, 34, '☁️', 34) + E(300, 40, '☁️', 34), cachorro: () => E(200, 262, '🐕', 32) };
  function draw() { $('ef').innerHTML = SVG(480, 280, '<rect width="480" height="280" fill="#EAF6E8"/>' + ['ruas', 'caminho', 'escola', 'parque', 'árvores', 'carros', 'nuvens', 'cachorro'].filter(k => on.has(k)).map(k => D[k]()).join('')); $('ec').innerHTML = C.map(c => `<button data-k="${c[0]}" class="${on.has(c[0]) ? 'on' : ''}">${c[0]}</button>`).join(''); $('ec').querySelectorAll('button').forEach(b => b.onclick = () => { const k = b.dataset.k; on.has(k) ? on.delete(k) : on.add(k); msg('em', ''); draw(); }); }
  $('eok').onclick = () => { const f = C.filter(c => c[1] && !on.has(c[0])).map(c => c[0]), s = C.filter(c => !c[1] && on.has(c[0])).map(c => c[0]); msg('em', f.length ? `Faltou algo essencial para chegar ao parque: ${f.join(', ')}.` : s.length ? `Dá para chegar, mas sobra coisa: ${s.join(', ')}. Tire o que não ajuda.` : 'Muito bem! Ficou só o que ajuda a chegar: isso é um modelo.', f.length ? 'bad' : s.length ? 'info' : 'ok'); };
  $('ez').onclick = () => { on = new Set(C.map(c => c[0])); msg('em', ''); draw(); }; draw();
};
// Sorteios dos jogos de escolha
W.gen.comum = () => { const a = pick(['cor', 'forma', 'tamanho']); let L; do { const v = pval(pick(TODAS), a); L = shuffle(TODAS.filter(q => pval(q, a) == v)).slice(0, 4); } while (['cor', 'forma', 'tamanho'].filter(x => new Set(L.map(q => pval(q, x))).size == 1).length != 1); return { q: 'O que estas peças têm de igual?', fig: PFILA(L, 62), o: ['a cor', 'a forma', 'o tamanho'], a: ['cor', 'forma', 'tamanho'].indexOf(a), e: `Todas: ${pval(L[0], a)}.` }; };
function INTRUSO() { const at = ['cor', 'forma', 'tamanho']; for (;;) { const a = pick(at), v = pval(pick(TODAS), a), S = shuffle(TODAS.filter(q => pval(q, a) == v)).slice(0, 3), x = pick(TODAS.filter(q => pval(q, a) != v)), L = shuffle([...S, x]);
    // só serve se nenhum outro critério apontar outra peça como intrusa
    const ok = at.every(b => { const c = {}; L.forEach(q => c[pval(q, b)] = (c[pval(q, b)] || 0) + 1); return b == a || !Object.values(c).includes(3); }); if (ok) return { L, i: L.indexOf(x), a, v }; } }
W.gen.nomeia = () => { const q = pick(TODAS), O = shuffle([q, ...shuffle(TODAS.filter(x => x != q && ((x.f == q.f) + (x.c == q.c) + (x.g == q.g) >= 1))).slice(0, 3)]); return { q: 'Qual é o nome desta peça?', fig: PSVG(q, 90), o: O.map(pnome), a: O.indexOf(q), e: `Forma: ${PF[q.f]}. Cor: ${PCN[q.c][0]}. Tamanho: ${PG[q.g][0]}.` }; };
const MODELOS = [['Para saber se o sofá passa na porta, o que importa?', ['as medidas do sofá', 'a cor do sofá', 'o preço do sofá'], 'Cor e preço não mudam o espaço.'], ['Para achar o livro na estante em ordem alfabética, o que importa?', ['o título', 'o peso', 'a cor da capa'], 'A estante está em ordem de título.'], ['Para saber qual ônibus pegar, o que importa?', ['o número e o destino', 'a cor dos bancos', 'o nome do motorista'], 'O número e o destino dizem para onde ele vai.'], ['No desenho de um gato, o que mais ajuda a reconhecer?', ['orelhas pontudas e bigodes', 'o nome do gato', 'a comida dele'], 'Essas partes aparecem em quase todo gato.'], ['Para montar os times, o que importa?', ['quantas pessoas vieram', 'a cor das meias', 'o que comeram no almoço'], 'Com o número de pessoas, dá para dividir.'], ['Num mapa do metrô, o que importa?', ['a ordem das estações', 'as árvores da rua', 'a cor das casas'], 'Quem viaja quer saber onde descer e onde trocar.']];
W.gen.modelo = () => { const m = pick(MODELOS), O = shuffle(m[1]); return { q: m[0], o: O, a: O.indexOf(m[1][0]), e: m[2] }; };
const ESTRUT = [['Os nomes da turma em ordem alfabética', 0], ['Dia e sabor da merenda da semana inteira, com fruta e bebida', 1], ['Quem é amigo de quem', 2], ['As compras do mercado', 0], ['Os horários das aulas de segunda a sexta', 1], ['As cidades e as estradas entre elas', 2], ['As músicas de uma festa, uma depois da outra', 0], ['Nome, idade e altura de cada jogador', 1], ['As estações do metrô e as linhas que as ligam', 2]];
W.gen.estrutura = () => { const x = pick(ESTRUT); return { q: `Qual é o melhor jeito de guardar isto?<br><b>${x[0]}</b>`, o: ['lista', 'tabela', 'desenho de ligações'], a: x[1], e: ['Um item depois do outro: lista.', 'Várias coisas sobre cada um: tabela.', 'O que importa é quem se liga a quem: pontos e traços.'][x[1]] }; };
// Dados e figuras dos desafios
const SOBRA = [['Dá tempo de chegar a pé à escola?', ['a distância', 'a hora de entrar', 'a cor da mochila'], 'A cor da mochila não muda o tempo do caminho.'], ['O bolo cabe na caixa?', ['o tamanho do bolo', 'o tamanho da caixa', 'o sabor do bolo'], 'Qualquer sabor ocupa o mesmo espaço.'], ['Quem ganhou o jogo?', ['os gols de um time', 'os gols do outro time', 'a cor das camisas'], 'Quem ganha é quem fez mais gols.'], ['O dinheiro dá para o lanche?', ['o preço do lanche', 'quanto dinheiro tenho', 'o nome da lanchonete'], 'Basta comparar o dinheiro com o preço.'], ['Preciso levar guarda-chuva?', ['a previsão do tempo', 'se vou andar na rua', 'o dia do meu aniversário'], 'Importa se vai chover e se vou estar na rua.'], ['Quantos ônibus o passeio precisa?', ['quantas pessoas vão', 'quantos lugares há no ônibus', 'a marca do ônibus'], 'Importa o número de pessoas e de lugares.'], ['A planta precisa de água?', ['se a terra está seca', 'o tipo de planta', 'o preço do vaso'], 'O preço do vaso não muda a sede da planta.']];
const TABJ = (n, t) => `<table style="margin:auto;border-collapse:collapse;font-size:17px">${[['', 'Jogo 1', 'Jogo 2', 'Jogo 3'], ...t.map((l, i) => [n[i], ...l])].map((l, i) => `<tr>${l.map(c => `<td style="border:2px solid #C9D2E6;padding:6px 10px;text-align:center;${i ? '' : `background:${NV};color:#fff;font-weight:600`}">${c}</td>`).join('')}</tr>`).join('')}</table>`;
const TENIS = L => `<div style="display:grid;grid-template-columns:repeat(5,1fr);gap:6px;font-size:14px;text-align:center">${L.map(t => `<div style="border:2px solid #D7DEEA;border-radius:10px;padding:4px"><svg viewBox="0 0 60 34" width="52"><path d="M4 8 L18 8 Q24 18 40 18 Q56 20 56 28 H4Z" fill="${{ azul: BL, preto: '#1F2937', branco: '#fff' }[t[0]]}" stroke="${NV}" stroke-width="2"/></svg><br>${t[0]}<br><b>${t[1]}</b></div>`).join('')}</div>`;
// ---------------------------------------------------------------- CO02: passo a passo
// Pôr os passos em ordem. p:{listas:[[título, [passos na ordem certa], [i: os passos i e i+1 podem trocar]], ...]}
W.ordenar = function (el, p) {
  let k = -1, L, sel;
  H(el, '<div class="big" id="ot" style="font-size:21px"></div><div id="ol"></div><div class="row" style="margin-top:8px"><button class="or" id="ook">OK</button><button class="alt" id="onv">Outra tarefa</button></div><div id="om"></div>');
  function draw(cor) {
    $('ol').innerHTML = L.map((x, i) => `<div style="display:flex;gap:8px;align-items:center;border:2px solid ${cor ? (cor[i] ? '#15803D' : RD) : '#D7DEEA'};border-radius:12px;padding:6px 8px;margin:6px 0;background:#fff"><b style="color:${OR};min-width:20px">${i + 1}</b><span style="flex:1">${x}</span><button class="alt" data-i="${i}" data-d="-1" aria-label="subir" ${i ? '' : 'disabled'}>↑</button><button class="alt" data-i="${i}" data-d="1" aria-label="descer" ${i < L.length - 1 ? '' : 'disabled'}>↓</button></div>`).join('');
    $('ol').querySelectorAll('button').forEach(b => b.onclick = () => { const i = +b.dataset.i, j = i + +b.dataset.d; [L[i], L[j]] = [L[j], L[i]]; msg('om', ''); draw(); });
  }
  function novo() { k = (k + 1) % p.listas.length; const c = p.listas[k][1]; do L = shuffle(c.slice()); while (L.every((x, i) => x == c[i])); $('ot').textContent = p.listas[k][0]; msg('om', 'Use as setas para mudar o passo de lugar.', 'info'); draw(); }
  $('ook').onclick = () => { const c = p.listas[k][1], b = L.map((x, i) => x == c[i]); (p.listas[k][2] || []).forEach(i => { if (L[i] == c[i + 1] && L[i + 1] == c[i]) b[i] = b[i + 1] = true; }); draw(b); const n = b.filter(x => !x).length; msg('om', n ? `Ainda não: ${n} passos fora do lugar, em vermelho.` : 'Certo! O passo a passo funciona.', n ? 'bad' : 'ok'); };
  $('onv').onclick = novo; novo();
};
// Programar o robô: monta a fila de comandos e depois executa. fases: {n, m, ini:[x,y], d, alvo, pedras:[[x,y]], max}
const FASES = [{ ini: [0, 3], d: 0, alvo: [0, 0], pedras: [] }, { ini: [0, 3], d: 0, alvo: [2, 1], pedras: [] }, { ini: [0, 3], d: 1, alvo: [3, 1], pedras: [[2, 3]] }, { ini: [4, 3], d: 3, alvo: [0, 0], pedras: [[2, 3], [2, 2]] }, { ini: [2, 0], d: 2, alvo: [2, 3], pedras: [[2, 2], [1, 2]] }, { ini: [0, 0], d: 0, alvo: [4, 2], pedras: [[1, 0], [1, 1], [3, 2], [3, 3]] }];
const DIR4 = [[0, -1], [1, 0], [0, 1], [-1, 0]], CMDT = { F: '⬆ andar', E: '↰ esquerda', D: '↱ direita' };
W.programa = function (el, p) {
  const N = 5, M = 4, s = 76; let k = (p.fase || 1) - 1, f, prog, x, y, d, tr, tm = null, passo;
  H(el, `<div class="big" id="pt" style="font-size:19px"></div><div class="fig" id="pf"></div><div class="w-row">${['F', 'E', 'D'].map(c => `<button class="alt" data-c="${c}">${CMDT[c]}</button>`).join('')}</div><div class="nota" style="min-height:52px" id="pp"></div><div class="row" style="margin-top:8px"><button class="or" id="pok">▶ Executar</button><button class="alt" id="pap">Apagar o último</button><button class="alt" id="pz">Limpar</button><button class="alt" id="pn">Outra fase</button></div><div id="pm"></div>`);
  $('pf').innerHTML = SVG(N * s + 8, M * s + 8, '<g id="pg"></g><g id="pr" style="transition:transform .35s"><circle r="28" fill="' + BL + '"/><path d="M0 -23 L13 5 L-13 5Z" fill="#fff"/></g>', 400);
  const C = v => 4 + v * s + s / 2; let ang = 0;
  function malha() { let g = ''; for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) g += `<rect x="${4 + i * s}" y="${4 + j * s}" width="${s}" height="${s}" fill="#fff" stroke="#C9D3E6" stroke-width="2"/>`; f.pedras.forEach(q => g += `<rect x="${C(q[0]) - 28}" y="${C(q[1]) - 28}" width="56" height="56" rx="12" fill="#8B93A5"/>`); g += `<polyline points="${tr.map(q => C(q[0]) + ',' + C(q[1])).join(' ')}" fill="none" stroke="${OR}" stroke-width="6" stroke-linejoin="round"/><text x="${C(f.alvo[0])}" y="${C(f.alvo[1]) + 16}" font-size="46" text-anchor="middle">⭐</text>`; $('pg').innerHTML = g; $('pr').style.transform = `translate(${C(x)}px,${C(y)}px) rotate(${ang}deg)`; }
  function fila() { $('pp').innerHTML = prog.length ? prog.map((c, i) => `<span style="display:inline-block;margin:2px;padding:2px 8px;border-radius:8px;border:2px solid ${i === passo ? OR : '#D7DEEA'};background:${i === passo ? '#FFE3C8' : '#fff'}">${i + 1}. ${CMDT[c]}</span>`).join('') : 'Seu programa está vazio. Toque nos comandos.'; }
  function volta() { clearTimeout(tm); tm = null; [x, y] = f.ini; d = f.d; ang = d * 90; tr = [[x, y]]; passo = -1; malha(); fila(); }
  function fase() { f = FASES[k]; prog = []; msg('pm', ''); $('pt').textContent = `Fase ${k + 1} de ${FASES.length}: leve o robô até a estrela`; volta(); }
  function roda(i) { passo = i; fila();
    if (i >= prog.length) { tm = null; passo = -1; fila(); const ok = x == f.alvo[0] && y == f.alvo[1]; msg('pm', ok ? `Chegou! Seu programa tem ${prog.length} comandos.` : 'O programa acabou e o robô não chegou. Ache o comando que faltou ou sobrou.', ok ? 'ok' : 'bad'); return; }
    const c = prog[i];
    if (c == 'F') { const nx = x + DIR4[d][0], ny = y + DIR4[d][1]; if (nx < 0 || ny < 0 || nx >= N || ny >= M || f.pedras.some(q => q[0] == nx && q[1] == ny)) { tm = null; msg('pm', `Bateu! O erro está no comando ${i + 1}.`, 'bad'); return; } x = nx; y = ny; tr.push([x, y]); }
    else { d = (d + (c == 'D' ? 1 : 3)) % 4; ang += c == 'D' ? 90 : -90; } malha(); tm = setTimeout(() => roda(i + 1), 550); }
  el.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { if (prog.length >= 20) return; volta(); msg('pm', ''); prog.push(b.dataset.c); fila(); });
  $('pok').onclick = () => { if (!prog.length) { msg('pm', 'Monte o programa primeiro.', 'info'); return; } volta(); msg('pm', ''); tm = setTimeout(() => roda(0), 300); };
  $('pap').onclick = () => { volta(); prog.pop(); fila(); }; $('pz').onclick = () => { volta(); prog = []; fila(); msg('pm', ''); }; $('pn').onclick = () => { k = (k + 1) % FASES.length; fase(); }; fase();
};
// Tartaruga: comandos desenham na hora; metas de figuras
W.tartaruga = function (el) {
  const M = [['um quadrado de lado 2', 'FFDFFDFFDFF'], ['um degrau de escada', 'FDFEFDF'], ['a letra L', 'DDFFFEFF'], ['um retângulo de 3 por 1', 'FFFDFDFFFDF']]; let k = 0, prog;
  H(el, `<div class="big" id="tt" style="font-size:19px"></div><div class="w-row"><span>modelo</span><span id="tm"></span></div><div class="fig" id="tf"></div><div class="w-row">${['F', 'E', 'D'].map(c => `<button class="alt" data-c="${c}">${CMDT[c]}</button>`).join('')}</div><div class="nota" id="tn"></div><div class="row" style="margin-top:8px"><button class="or" id="tok">OK</button><button class="alt" id="tap">Voltar um</button><button class="alt" id="tz">Limpar</button><button class="alt" id="tnv">Outro desenho</button></div><div id="tg"></div>`);
  const cam = P => { let x = 0, y = 0, d = 0, S = []; for (const c of P) { if (c == 'F') { const nx = x + DIR4[d][0], ny = y + DIR4[d][1]; S.push([[x, y], [nx, ny]]); x = nx; y = ny; } else d = (d + (c == 'D' ? 1 : 3)) % 4; } return { S, x, y, d }; };
  // compara a figura sem ligar para a posição
  const chave = S => { const xs = S.flat().map(q => q[0]), ys = S.flat().map(q => q[1]), a = Math.min(...xs), b = Math.min(...ys); return [...new Set(S.map(s => s.map(q => (q[0] - a) + ',' + (q[1] - b)).sort().join('|')))].sort().join(' '); };
  function des(P, s, tart) { const { S, x, y, d } = cam(P), W0 = 9 * s, H0 = 8 * s, X = v => W0 / 2 + v * s, Y = v => s * 4.5 + v * s; let g = ''; for (let i = -4; i <= 4; i++) for (let j = -4; j <= 3; j++) g += `<circle cx="${X(i)}" cy="${Y(j)}" r="${s / 18}" fill="#C9D3E6"/>`; g += S.map(([a, b]) => `<path d="M${X(a[0])} ${Y(a[1])} L${X(b[0])} ${Y(b[1])}" stroke="${tart ? OR : BL}" stroke-width="${s / 7}" stroke-linecap="round"/>`).join(''); if (tart) g += `<g transform="translate(${X(x)} ${Y(y)}) rotate(${d * 90})"><ellipse rx="${s * .26}" ry="${s * .32}" fill="${GR}" stroke="${NV}" stroke-width="2"/><circle cy="${-s * .42}" r="${s * .13}" fill="#7CC68D" stroke="${NV}" stroke-width="2"/></g>`; return `<svg viewBox="0 0 ${W0} ${H0}" width="${tart ? Math.min(420, W0) : W0}">${g}</svg>`; }
  function draw() { $('tf').innerHTML = des(prog, 48, true); $('tn').innerHTML = prog.length ? [...prog].map(c => CMDT[c]).join(' · ') : 'A tartaruga está olhando para cima. Cada “andar” risca um traço.'; }
  function novo() { prog = ''; $('tt').textContent = 'Desenhe ' + M[k][0]; $('tm').innerHTML = des(M[k][1], 14, false); msg('tg', ''); draw(); }
  el.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { const n = prog + b.dataset.c, r = cam(n); if (Math.abs(r.x) > 4 || r.y < -4 || r.y > 3 || n.length > 40) { msg('tg', 'Aí acaba o papel. Gire a tartaruga.', 'info'); return; } prog = n; msg('tg', ''); draw(); });
  $('tok').onclick = () => { const r = cam(prog).S; msg('tg', r.length && chave(r) == chave(cam(M[k][1]).S) ? `Igual ao modelo! Você usou ${prog.length} comandos.` : 'Ainda não ficou igual ao modelo. Compare traço por traço.', r.length && chave(r) == chave(cam(M[k][1]).S) ? 'ok' : 'bad'); };
  $('tap').onclick = () => { prog = prog.slice(0, -1); draw(); }; $('tz').onclick = () => { prog = ''; msg('tg', ''); draw(); }; $('tnv').onclick = () => { k = (k + 1) % M.length; novo(); }; novo();
};
// O robô que obedece ao pé da letra: escolha a frase de cada passo e veja o resultado
W.literal = function (el) {
  const P = [['Pão', [['Pegue o pão.', 'O robô pegou o saco inteiro.', 0], ['Pegue 2 fatias de pão do saco e ponha no prato.', 'Duas fatias no prato.', 1]]], ['Manteiga', [['Passe a manteiga.', 'O robô esfregou o pote fechado no pão.', 0], ['Abra o pote. Com a faca sem ponta, espalhe manteiga em um lado de cada fatia.', 'Um lado de cada fatia ficou com manteiga.', 1]]], ['Queijo', [['Ponha uma fatia de queijo em cima do lado com manteiga de uma das fatias de pão.', 'Queijo no lugar.', 1], ['Ponha queijo.', 'O robô pôs o queijo na mesa.', 0]]], ['Fechar', [['Feche.', 'O robô fechou a porta da cozinha.', 0], ['Ponha a outra fatia de pão por cima, com a manteiga para baixo.', 'Sanduíche fechado.', 1]]]]; let e = P.map(() => -1);
  H(el, '<div id="lf"></div><div class="row" style="margin-top:8px"><button class="or" id="lok">▶ Mandar o robô fazer</button><button class="alt" id="lz">Recomeçar</button></div><div id="lr"></div><div id="lm"></div>');
  function draw() { $('lf').innerHTML = P.map((q, i) => `<p style="margin:8px 0 2px"><b>${i + 1}. ${q[0]}</b></p><div class="chips">${q[1].map((o, k) => `<button data-i="${i}" data-k="${k}" class="${e[i] == k ? 'on' : ''}" style="text-align:left">${o[0]}</button>`).join('')}</div>`).join(''); $('lf').querySelectorAll('button').forEach(b => b.onclick = () => { e[+b.dataset.i] = +b.dataset.k; $('lr').innerHTML = ''; msg('lm', ''); draw(); }); }
  $('lok').onclick = () => { if (e.includes(-1)) { msg('lm', 'Escolha uma frase para cada passo.', 'info'); return; } const r = P.map((q, i) => q[1][e[i]]), n = r.filter(o => !o[2]).length; $('lr').innerHTML = `<ol style="padding-left:22px">${r.map(o => `<li style="margin:4px 0;color:${o[2] ? 'inherit' : RD}">${o[2] ? '✅' : '🤖❓'} ${o[1]}</li>`).join('')}</ol>`; msg('lm', n ? `${n} passo${n > 1 ? 's' : ''} sem clareza. O robô não errou: ele fez o que a frase dizia.` : 'Sanduíche pronto! Todas as frases estavam claras.', n ? 'bad' : 'ok'); };
  $('lz').onclick = () => { e = P.map(() => -1); $('lr').innerHTML = ''; msg('lm', ''); draw(); }; draw();
};
// Três máquinas, cada uma com seus botões. A tarefa pede uma sequência.
const MAQ = [{ n: 'Elevador', e: '🛗', b: ['1', '2', '3', '4', 'fechar porta'], t: [['Vá até o andar 3.', ['fechar porta', '3'], ['3', 'fechar porta']], ['Vá ao 4 e depois ao 2.', ['4', 'fechar porta', '2', 'fechar porta'], ['fechar porta', '4', 'fechar porta', '2'], ['4', 'fechar porta', 'fechar porta', '2'], ['fechar porta', '4', '2', 'fechar porta']]] }, { n: 'Micro-ondas', e: '📟', b: ['abrir', 'pôr o prato', 'fechar', '+30 s', 'iniciar'], t: [['Aqueça o prato por 1 minuto.', ['abrir', 'pôr o prato', 'fechar', '+30 s', '+30 s', 'iniciar']], ['Aqueça o prato por 30 segundos.', ['abrir', 'pôr o prato', 'fechar', '+30 s', 'iniciar']]] }, { n: 'Máquina de lavar', e: '🧺', b: ['pôr a roupa', 'pôr o sabão', 'fechar a tampa', 'ligar'], t: [['Lave a roupa.', ['pôr a roupa', 'pôr o sabão', 'fechar a tampa', 'ligar'], ['pôr o sabão', 'pôr a roupa', 'fechar a tampa', 'ligar']]] }];
W.maquinas = function (el) {
  let m = 0, t = 0, s = [];
  H(el, `<div class="w-row">${MAQ.map((q, i) => `<button data-m="${i}">${q.e} ${q.n}</button>`).join('')}</div><div class="big" id="mt" style="font-size:20px"></div><div class="w-row" id="mb"></div><div class="nota" id="ms"></div><div class="row" style="margin-top:8px"><button class="or" id="mok">OK</button><button class="alt" id="mz">Limpar</button><button class="alt" id="mn">Outra tarefa</button></div><div id="mm"></div>`);
  const lista = () => { $('ms').innerHTML = s.length ? s.map((x, i) => `${i + 1}. ${x}`).join('<br>') : 'Toque nos botões na ordem certa.'; };
  function draw() { el.querySelectorAll('[data-m]').forEach(b => b.className = +b.dataset.m == m ? 'or' : 'alt'); $('mt').textContent = MAQ[m].t[t][0]; $('mb').innerHTML = MAQ[m].b.map(x => `<button class="alt">${x}</button>`).join(''); $('mb').querySelectorAll('button').forEach(b => b.onclick = () => { if (s.length < 10) s.push(b.textContent); msg('mm', ''); lista(); }); s = []; msg('mm', ''); lista(); }
  el.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { m = +b.dataset.m; t = 0; draw(); });
  $('mok').onclick = () => { if (!s.length) { msg('mm', 'Toque nos botões primeiro.', 'info'); return; } const ok = MAQ[m].t[t].slice(1).some(c => c.join() == s.join()); msg('mm', ok ? 'Funcionou! A máquina entendeu cada instrução.' : 'A máquina não fez a tarefa. Confira a ordem e veja se faltou algum botão.', ok ? 'ok' : 'bad'); };
  $('mz').onclick = () => { s = []; msg('mm', ''); lista(); }; $('mn').onclick = () => { t = (t + 1) % MAQ[m].t.length; draw(); }; draw();
};
const ROTINA = [['Lavar as mãos', ['Molhar as mãos', 'Passar sabão', 'Esfregar bem', 'Enxaguar', 'Secar']], ['Plantar um feijão', ['Pôr terra no copo', 'Fazer um buraquinho', 'Pôr o feijão', 'Cobrir com terra', 'Regar']], ['Mandar uma carta', ['Escrever a carta', 'Pôr no envelope', 'Fechar o envelope', 'Colar o selo', 'Levar ao correio']], ['Calçar o tênis', ['Pôr a meia', 'Abrir o cadarço', 'Enfiar o pé', 'Amarrar o cadarço']], ['Tomar leite com chocolate', ['Pegar o copo', 'Pôr o leite no copo', 'Pôr o chocolate', 'Mexer', 'Beber']], ['Escovar os dentes', ['Pôr pasta na escova', 'Escovar', 'Cuspir', 'Enxaguar a boca', 'Lavar a escova']]];
const SEQ = (L, bur) => `<ol style="font-size:18px;line-height:1.7;margin:0;padding-left:28px;text-align:left">${L.map((x, i) => `<li>${i === bur ? '<b style="color:#C2560C">?</b>' : x}</li>`).join('')}</ol>`;
W.gen.falta = () => { const o = FALTA(); return { q: `${ROTINA[o.r][0]}: que passo falta?`, fig: SEQ(ROTINA[o.r][1], o.k), o: o.op, a: o.op.indexOf(ROTINA[o.r][1][o.k]), e: `O passo ${o.k + 1} é “${ROTINA[o.r][1][o.k]}”.` }; };
function FALTA() { const r = rnd(0, ROTINA.length - 1), k = rnd(1, ROTINA[r][1].length - 2), v = ROTINA[r][1][k], out = shuffle(ROTINA.filter((_, i) => i != r).flatMap(x => x[1])).slice(0, 2); return { r, k, op: shuffle([v, ...out]) }; }
const TANTOFAZ = ['0-0', '2-2', '3-0', '4-1', '5-2', '5-3'];   // trocas que não estragam a tarefa: não servem para o desafio
function TROCA() { let r, k; do { r = rnd(0, ROTINA.length - 1); k = rnd(0, ROTINA[r][1].length - 2); } while (TANTOFAZ.includes(r + '-' + k)); const L = ROTINA[r][1].slice(); [L[k], L[k + 1]] = [L[k + 1], L[k]]; return { r, k, L }; }
const CLARA = [['Encha o copo com água até a metade.', 'Ponha um pouco de água.', 'Água no copo.', 'Diz quanto: a metade.'], ['Ande 3 quadras em frente e vire à direita.', 'Ande um tanto e vire.', 'É logo ali.', 'Diz quanto andar e para que lado virar.'], ['Pinte de azul o círculo maior.', 'Pinte aquele ali.', 'Pinte bonito.', 'Diz a cor e qual figura.'], ['Dê 5 pulos no mesmo lugar.', 'Pule bastante.', 'Pule.', 'Diz quantos pulos e onde.'], ['Guarde os lápis no estojo verde.', 'Guarde isso.', 'Arrume direito.', 'Diz o que guardar e onde.'], ['Espere 10 segundos e bata a porta 2 vezes.', 'Espere e bata.', 'Bata depois.', 'Diz quanto tempo e quantas batidas.']];
W.gen.clara = () => { const c = pick(CLARA), O = shuffle(c.slice(0, 3)); return { q: 'Qual instrução o robô entende sem dúvida?', o: O, a: O.indexOf(c[0]), e: c[3] }; };
const MQC = [['girar 90 graus', ['robô da malha', 'geladeira', 'lâmpada']], ['ir ao andar 5', ['elevador', 'fogão', 'rádio']], ['centrifugar', ['máquina de lavar', 'semáforo', 'calculadora']], ['somar', ['calculadora', 'ventilador', 'torneira']], ['aumentar o volume', ['televisão', 'geladeira', 'escada']], ['abrir o sinal verde', ['semáforo', 'televisão', 'liquidificador']], ['imprimir a página 2', ['impressora', 'micro-ondas', 'elevador']], ['desenhar uma linha', ['robô com caneta', 'chuveiro', 'secador']]];
W.gen.maquina = () => { const c = pick(MQC), O = shuffle(c[1]); return { q: `Que máquina obedece à instrução <b>“${c[0]}”</b>?`, o: O, a: O.indexOf(c[1][0]), e: `É a instrução certa para: ${c[1][0]}.` }; };
// robô no papel: sorteia programa curto que não sai da malha 5 × 4
function ROBOP(n) { for (;;) { const ini = [rnd(0, 4), rnd(0, 3)], d0 = rnd(0, 3), P = [...Array(n)].map(() => pick('FFFDE')); let [x, y] = ini, d = d0, ok = !P.join('').match(/DE|ED|DD|EE/) && P[n - 1] == 'F'; for (const c of P) { if (c == 'F') { x += DIR4[d][0]; y += DIR4[d][1]; if (x < 0 || y < 0 || x > 4 || y > 3) { ok = false; break; } } else d = (d + (c == 'D' ? 1 : 3)) % 4; } if (ok && P.some(c => c != 'F')) return { ini, d: d0, P: P.join(''), f: [x, y] }; } }
const MALHA = o => { const s = 60, C = v => 34 + v * s + s / 2; let g = [0, 1, 2, 3, 4].map(i => T(C(i), 22, 'ABCDE'[i], { fs: 18 })).join('') + [0, 1, 2, 3].map(j => T(14, C(j) + 6, j + 1, { fs: 18 })).join(''); for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) g += `<rect x="${34 + i * s}" y="${34 + j * s}" width="${s}" height="${s}" fill="#fff" stroke="#B9C4DA" stroke-width="2"/>`; return SVG(340, 280, g + `<g transform="translate(${C(o.ini[0])} ${C(o.ini[1])}) rotate(${o.d * 90})"><circle r="23" fill="${BL}"/><path d="M0 -19 L11 4 L-11 4Z" fill="#fff"/></g>`, 340); };
const casaR = q => 'ABCDE'[q[0]] + (q[1] + 1);
function CASAS(o) { const v = casaR(o.f), O = [v]; while (O.length < 4) { const c = casaR([rnd(0, 4), rnd(0, 3)]); if (!O.includes(c)) O.push(c); } return O; }
W.gen.chega = () => { const o = ROBOP(5), O = shuffle(CASAS(o)); return { q: `Em que casa o robô para?<br>${[...o.P].map(c => CMDT[c]).join(' · ')}`, fig: MALHA(o), o: O, a: O.indexOf(casaR(o.f)), e: `Ele para em ${casaR(o.f)}. Girar não muda de casa; só vira o robô.` }; };
const PREDIO = a => SVG(150, 260, [...Array(12)].map((_, i) => { const n = 12 - i, on = n == a; return `<rect x="40" y="${6 + i * 20.5}" width="70" height="20.5" fill="${on ? OR : '#F5F7FC'}" stroke="#9AA8C7" stroke-width="1.5"/>` + T(75, 21 + i * 20.5, n, { fs: 14, c: on ? '#fff' : NV }); }).join(''), 150);
const CAMIN = o => { const L = o.b ? [o.a, o.b] : [o.a], y0 = [52, 150], C = [OR, BL]; return SVG(460, o.b ? 200 : 104, L.map((v, k) => `<path d="M40 ${o.b ? 100 : 52} L130 ${y0[k]} H330 L420 ${o.b ? 100 : 52}" fill="none" stroke="${C[k]}" stroke-width="7" stroke-linejoin="round"/>` + v.map((m, i) => { const x = [85, 230, 375][i], y = i == 1 ? y0[k] : (y0[k] + (o.b ? 100 : 52)) / 2; return `<rect x="${x - 34}" y="${y - 15}" width="68" height="30" rx="15" fill="#fff" stroke="${C[k]}" stroke-width="3"/>` + T(x, y + 6, m + ' min', { fs: 16 }); }).join('')).join('') + `<circle cx="28" cy="${o.b ? 100 : 52}" r="14" fill="${NV}"/><circle cx="432" cy="${o.b ? 100 : 52}" r="14" fill="${GR}"/>`); };

// ---------------------------------------------------------------- CO03: repetições e decisões
// Programa em blocos: linha = texto; ['rep','3 vezes',[...]]; ['ate','condição',[...]]; ['sempre','',[...]]; ['se','condição',[...],[senão]]
const COD = (L, dentro) => { const h = L.map(i => { if (typeof i == 'string') return `<div style="background:#fff;border:1.5px solid #B9C4DA;border-radius:8px;padding:3px 10px;margin:3px 0;width:fit-content">${i}</div>`;
    const c = { rep: '#C2560C', sempre: '#C2560C', ate: GR, se: PU }[i[0]], t = { rep: 'repita ' + i[1], sempre: 'repita para sempre', ate: 'repita até ' + i[1], se: 'se ' + i[1] }[i[0]], cab = s => `<div style="background:${c};color:#fff;font-weight:600;border-radius:8px;padding:3px 10px;width:fit-content">${s}</div>`, cor = x => `<div style="border-left:8px solid ${c};padding-left:10px">${COD(x, 1)}</div>`;
    return `<div style="margin:3px 0">${cab(t)}${cor(i[2])}${i[3] ? cab('senão') + cor(i[3]) : ''}</div>`; }).join(''); return dentro ? h : `<div style="display:inline-block;text-align:left;font-size:17px;background:#F5F7FC;border-radius:12px;padding:8px 12px">${h}</div>`; };
// Botões de menos e mais. V: objeto; k: chave
const PASSO = (V, k, rot) => `<span style="display:inline-flex;align-items:center;gap:6px;margin:4px 8px"><b>${rot}</b><button class="alt" data-p="${k}" data-d="-1" aria-label="menos">−</button><b style="min-width:26px;text-align:center;font-size:20px">${V[k]}</b><button class="alt" data-p="${k}" data-d="1" aria-label="mais">+</button></span>`;
const VEZ = n => n + (n == 1 ? ' vez' : ' vezes');
const PASSOS = (el, V, lim, cb) => el.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { const k = b.dataset.p, [lo, hi, st] = lim[k]; V[k] = Math.max(lo, Math.min(hi, V[k] + b.dataset.d * (st || 1))); cb(); });
const RISCO = P => { let x = 0, y = 0, d = 0; const S = []; for (const c of P) { if (c == 'F') { const n = [x + DIR4[d][0], y + DIR4[d][1]]; S.push([[x, y], n]); [x, y] = n; } else d = (d + (c == 'D' ? 1 : 3)) % 4; } return S; };
const RCHAVE = S => { const xs = S.flat().map(q => q[0]), ys = S.flat().map(q => q[1]), a = Math.min(...xs), b = Math.min(...ys); return [...new Set(S.map(s => s.map(q => (q[0] - a) + ',' + (q[1] - b)).sort().join('|')))].sort().join(' '); };
const RFIG = (S, cor, w) => { if (!S.length) return `<div class="muted" style="height:${w * .6}px;display:grid;place-items:center">nada ainda</div>`; const xs = S.flat().map(q => q[0]), ys = S.flat().map(q => q[1]), a = Math.min(...xs), b = Math.min(...ys), n = Math.max(Math.max(...xs) - a, Math.max(...ys) - b, 3), s = (w - 30) / n, X = v => 15 + (v - a) * s, Y = v => 15 + (v - b) * s, h = 30 + (Math.max(...ys) - b) * s; return `<svg viewBox="0 0 ${w} ${h}" width="${w}">${S.map(([p, q]) => `<path d="M${X(p[0])} ${Y(p[1])} L${X(q[0])} ${Y(q[1])}" stroke="${cor}" stroke-width="6" stroke-linecap="round"/>`).join('')}<circle cx="${X(S[0][0][0])}" cy="${Y(S[0][0][1])}" r="9" fill="${GR}"/></svg>`; };
const LACOS = [['um quadrado', 4, 'FD'], ['uma linha de 5 traços', 5, 'F'], ['uma escada de 3 degraus', 3, 'FDFE'], ['um retângulo de 2 por 1', 2, 'FFDFD'], ['um muro de castelo', 3, 'FDFDFEFE']];
W.laco = function (el) {
  let k = 0, V = { n: 1 }, P;
  H(el, `<div class="big" id="qt" style="font-size:20px"></div><div class="w-row"><span>modelo</span><span id="qm"></span></div><div id="qc" style="text-align:center"></div><div class="w-row">${['F', 'E', 'D'].map(c => `<button class="alt" data-c="${c}">${CMDT[c]}</button>`).join('')}<button class="alt" id="qa">Apagar o último</button></div><div class="w-row"><span>seu desenho</span><span id="qf"></span></div><div class="row" style="margin-top:8px"><button class="or" id="qok">OK</button><button class="alt" id="qn">Outro desenho</button></div><div id="qg"></div>`);
  const S = () => RISCO(P.repeat(V.n));
  function draw() { $('qc').innerHTML = PASSO(V, 'n', 'vezes') + '<br>' + COD([['rep', VEZ(V.n), P ? [...P].map(c => CMDT[c]) : ['…']]]); PASSOS($('qc'), V, { n: [1, 8] }, () => { msg('qg', ''); draw(); }); $('qf').innerHTML = RFIG(S(), OR, 190); }
  function novo() { P = ''; V.n = 1; $('qt').textContent = 'Desenhe ' + LACOS[k][0]; $('qm').innerHTML = RFIG(RISCO(LACOS[k][2].repeat(LACOS[k][1])), BL, 110); msg('qg', 'Monte só o pedaço que se repete e escolha quantas vezes.', 'info'); draw(); }
  el.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { if (P.length >= 8) { msg('qg', 'Cabem só 8 comandos dentro da repetição. Procure um pedaço menor.', 'info'); return; } P += b.dataset.c; msg('qg', ''); draw(); });
  $('qa').onclick = () => { P = P.slice(0, -1); msg('qg', ''); draw(); };
  $('qok').onclick = () => { const s = S(); if (!s.length || RCHAVE(s) != RCHAVE(RISCO(LACOS[k][2].repeat(LACOS[k][1])))) { msg('qg', 'Ainda não ficou igual ao modelo. O começo é o ponto verde.', 'bad'); return; } msg('qg', V.n == 1 ? 'O desenho está certo, mas sem repetir. Dá para escrever menos?' : `Igual! Você escreveu ${P.length} comando${P.length > 1 ? 's' : ''}, e o programa fez ${P.length * V.n}.`, V.n == 1 ? 'info' : 'ok'); };
  $('qn').onclick = () => { k = (k + 1) % LACOS.length; novo(); }; novo();
};
// Repetição dentro de repetição: fileiras e colunas
W.ninho = function (el) {
  let V, A; const des = v => `<div style="font-size:24px;line-height:1.25;letter-spacing:2px;white-space:pre">${Array(v.f).fill((v.b ? '🔵' : '') + '⭐'.repeat(v.c)).join('<br>')}</div>`;
  H(el, '<div class="w-row" style="align-items:flex-start"><div><b>modelo</b><div id="hm"></div></div><div><b>seu programa fez</b><div id="hs"></div></div></div><div id="hc" style="text-align:center"></div><div class="row" style="margin-top:8px"><button class="or" id="hok">OK</button><button class="alt" id="hn">Outro modelo</button></div><div id="hg"></div>');
  function draw() { $('hs').innerHTML = des(V); $('hc').innerHTML = PASSO(V, 'f', 'de fora') + PASSO(V, 'c', 'de dentro') + `<button class="alt" id="hb">${V.b ? 'tirar' : 'pôr'} 🔵 no começo</button><br>` + COD([['rep', VEZ(V.f), [...(V.b ? ['desenhar 🔵'] : []), ['rep', VEZ(V.c), ['desenhar ⭐']], 'pular para a linha de baixo']]]); PASSOS($('hc'), V, { f: [1, 6], c: [1, 6] }, () => { msg('hg', ''); draw(); }); $('hb').onclick = () => { V.b = !V.b; msg('hg', ''); draw(); }; }
  function novo() { do A = { f: rnd(2, 5), c: rnd(2, 6), b: Math.random() < .5 }; while (A.f == A.c); V = { f: 1, c: 1, b: false }; $('hm').innerHTML = des(A); msg('hg', 'Uma repetição faz a fileira. A outra repete a fileira.', 'info'); draw(); }
  $('hok').onclick = () => { const ok = V.f == A.f && V.c == A.c && V.b == A.b; msg('hg', ok ? `Igual! ${V.f} fileiras de ${V.c}: a estrela foi desenhada ${V.f} × ${V.c} = ${V.f * V.c} vezes.` : V.f == A.c && V.c == A.f ? 'Você trocou as duas: a de fora conta as fileiras.' : 'Ainda não. Conte as fileiras e depois as estrelas de uma fileira.', ok ? 'ok' : 'bad'); }; $('hn').onclick = novo; novo();
};
// Repetir um número certo de vezes × repetir até a parede
W.ate = function (el) {
  let L, x, tm = null, V = { n: 5 }, R = { n: [0, 0], a: [0, 0] };
  H(el, '<div class="fig" id="jf"></div><div class="w-row" id="jp"></div><div class="nota" id="jn"></div><div id="jg"></div>');
  const fig = () => { $('jf').innerHTML = SVG(520, 90, [...Array(10)].map((_, i) => `<rect x="${6 + i * 50}" y="16" width="50" height="50" fill="${i > L ? '#E5E9F2' : '#fff'}" stroke="#B9C4DA" stroke-width="2"/>`).join('') + `<rect x="${2 + (L + 1) * 50}" y="6" width="12" height="70" fill="${NV}"/><circle cx="${31 + x * 50}" cy="41" r="18" fill="${BL}"/><path d="M${47 + x * 50} 41 l-12 -8 v16Z" fill="#fff"/>`); };
  const placar = () => { $('jn').innerHTML = `“Ande um número certo de casas” acertou <b>${R.n[0]}</b> de ${R.n[1]}.<br>“Ande até a parede” acertou <b>${R.a[0]}</b> de ${R.a[1]}.`; };
  function bot() { $('jp').innerHTML = PASSO(V, 'n', 'casas') + `<button class="or" data-r="n">▶ repita ${VEZ(V.n)}: andar</button><button class="or" data-r="a">▶ repita até a parede: andar</button>`; PASSOS($('jp'), V, { n: [1, 9] }, bot); $('jp').querySelectorAll('[data-r]').forEach(b => b.onclick = () => roda(b.dataset.r)); }
  function roda(t) { if (tm) return; L = rnd(2, 8); x = 0; fig(); let i = 0; msg('jg', 'A parede mudou de lugar. O programa não sabia!', 'info');
    const fim = (ok, m) => { tm = null; R[t][1]++; if (ok) R[t][0]++; placar(); msg('jg', m, ok ? 'ok' : 'bad'); };
    const go = () => { if (t == 'a' ? x == L : i == V.n) return fim(x == L, x == L ? `Encostou na parede depois de ${x} casas.` : `Parou a ${L - x} casa${L - x > 1 ? 's' : ''} da parede.`); if (x == L) return fim(false, `Bateu na parede: ela estava a ${L} casas.`); x++; i++; fig(); tm = setTimeout(go, 260); }; tm = setTimeout(go, 500); }
  L = 6; x = 0; fig(); bot(); placar();
};
// Porteiro: aplique a regra “se … senão …” a cada número
const PREG = [['o número é maior que 10', n => n > 10], ['o número é par', n => n % 2 == 0], ['o número tem dois algarismos', n => n > 9 && n < 100], ['o número é menor que 8', n => n < 8]];
W.porteiro = function (el) {
  let r = 0, n, k, ac, sel, trava;
  H(el, '<div id="zc" style="text-align:center"></div><div class="big" id="zn"></div><div class="w-row"><button data-s="1">🟢 porta verde</button><button data-s="0">🔵 porta azul</button></div><div class="row" style="margin-top:8px"><button class="or" id="zok">OK</button><button class="alt" id="zr">Outra regra</button></div><div id="zg"></div>');
  const pinta = () => el.querySelectorAll('[data-s]').forEach(b => b.className = sel === +b.dataset.s ? 'or' : 'alt');
  function prox() { sel = null; trava = false; n = rnd(1, 24); $('zn').innerHTML = `Chegou o número <span class="r">${n}</span>`; $('zok').textContent = 'OK'; pinta(); }
  function regra() { $('zc').innerHTML = COD([['sempre', '', ['receber um número', ['se', PREG[r][0], ['abrir a porta verde'], ['abrir a porta azul']]]]]); k = ac = 0; msg('zg', ''); prox(); }
  el.querySelectorAll('[data-s]').forEach(b => b.onclick = () => { if (trava) return; sel = +b.dataset.s; pinta(); });
  $('zok').onclick = () => { if (trava) { msg('zg', ''); return prox(); } if (sel === null) { msg('zg', 'Escolha uma porta e toque em OK.', 'info'); return; } const v = PREG[r][1](n), ok = v == !!sel; k++; if (ok) ac++; trava = true; $('zok').textContent = 'Próximo'; msg('zg', `${ok ? 'Certo' : 'Ainda não'}: “${PREG[r][0]}”? ${v ? 'Sim, porta verde' : 'Não, porta azul'}. Você acertou ${ac} de ${k}.`, ok ? 'ok' : 'bad'); };
  $('zr').onclick = () => { r = (r + 1) % PREG.length; regra(); }; regra();
};
// Robô com sensor: uma regra só, repetida
const SENS = [{ ini: [0, 3], d: 0, alvo: [4, 2], pedras: [] }, { ini: [4, 3], d: 0, alvo: [3, 2], pedras: [[2, 0]] }, { ini: [0, 3], d: 1, alvo: [2, 1], pedras: [[3, 3]] }, { ini: [0, 0], d: 1, alvo: [2, 2], pedras: [[3, 0]] }];
function SENSA(f, lado) { let [x, y] = f.ini, d = f.d; const L = [[x, y, d]]; for (let i = 0; i < 40; i++) { if (x == f.alvo[0] && y == f.alvo[1]) return { L, ok: true }; const nx = x + DIR4[d][0], ny = y + DIR4[d][1]; if (nx < 0 || ny < 0 || nx > 4 || ny > 3 || f.pedras.some(q => q[0] == nx && q[1] == ny)) d = (d + (lado == 'D' ? 1 : 3)) % 4; else { x = nx; y = ny; } L.push([x, y, d]); } return { L, ok: false }; }
W.sensor = function (el) {
  let k = 0, lado = 'D', tm = null, ang;
  H(el, '<div class="big" id="xt" style="font-size:20px"></div><div class="fig" id="xf"></div><div class="w-row"><span>Ao achar parede:</span><button data-l="D">↱ girar à direita</button><button data-l="E">↰ girar à esquerda</button></div><div id="xc" style="text-align:center"></div><div class="row" style="margin-top:8px"><button class="or" id="xok">▶ Executar</button><button class="alt" id="xn">Outra sala</button></div><div id="xg"></div>');
  const C = v => 4 + v * 70 + 35, pos = (x, y) => `translate(${C(x)}px,${C(y)}px) rotate(${ang}deg)`;
  function cod(p) { $('xc').innerHTML = COD([['ate', 'chegar à estrela', [['se', 'tem parede na frente', [lado == 'D' ? 'girar à direita' : 'girar à esquerda'], ['andar']]]]]); el.querySelectorAll('[data-l]').forEach(b => b.className = b.dataset.l == lado ? 'or' : 'alt'); }
  function sala() { clearTimeout(tm); tm = null; const f = SENS[k]; ang = f.d * 90; $('xt').textContent = `Sala ${k + 1} de ${SENS.length}`; let g = ''; for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) g += `<rect x="${4 + i * 70}" y="${4 + j * 70}" width="70" height="70" fill="#fff" stroke="#C9D3E6" stroke-width="2"/>`; g += f.pedras.map(q => `<rect x="${C(q[0]) - 26}" y="${C(q[1]) - 26}" width="52" height="52" rx="10" fill="#8B93A5"/>`).join('') + `<text x="${C(f.alvo[0])}" y="${C(f.alvo[1]) + 15}" font-size="42" text-anchor="middle">⭐</text>`; $('xf').innerHTML = SVG(358, 288, g + `<g id="xr" style="transition:transform .22s;transform:${pos(...f.ini)}"><circle r="25" fill="${BL}"/><path d="M0 -21 L12 4 L-12 4Z" fill="#fff"/></g>`, 380); cod(); }
  el.querySelectorAll('[data-l]').forEach(b => b.onclick = () => { lado = b.dataset.l; msg('xg', ''); sala(); });
  $('xok').onclick = () => { sala(); const r = SENSA(SENS[k], lado); let i = 0; msg('xg', ''); const go = () => { i++; if (i >= r.L.length) { tm = null; msg('xg', r.ok ? `Chegou! A mesma regra foi usada ${r.L.length - 1} vezes.` : 'O robô ficou dando voltas e nunca chega: a condição “até” não acontece. Mude a regra.', r.ok ? 'ok' : 'bad'); return; } if (r.L[i][2] != r.L[i - 1][2]) ang += lado == 'D' ? 90 : -90; $('xr').style.transform = pos(r.L[i][0], r.L[i][1]); tm = setTimeout(go, r.ok ? 260 : 130); }; tm = setTimeout(go, 300); };
  $('xn').onclick = () => { k = (k + 1) % SENS.length; msg('xg', ''); sala(); }; sala();
};
// Semáforo: repetição para sempre com uma decisão (o botão do pedestre)
W.semaforo = function (el) {
  const V = { v: 30, a: 5, r: 20 }; let f = 0, t = 0, ped = false, c = 0; const N = ['verde', 'amarelo', 'vermelho'], K = ['v', 'a', 'r'], CR = { 2: RD, 1: YE, 0: '#16A34A' };
  H(el, '<div class="w-row" style="align-items:center"><div id="wf"></div><div id="wc"></div></div><div id="wp" style="text-align:center"></div><div class="row"><button class="or" id="wb">🚶 Apertar o botão do pedestre</button></div><div class="nota" id="wn"></div>');
  const cod = () => { $('wc').innerHTML = COD([['sempre', '', [`verde por ${V.v} s`, ['se', 'apertaram o botão', ['encurtar o verde']], `amarelo por ${V.a} s`, `vermelho por ${V.r} s`]]]); $('wp').innerHTML = PASSO(V, 'v', 'verde') + PASSO(V, 'a', 'amarelo') + PASSO(V, 'r', 'vermelho'); PASSOS($('wp'), V, { v: [10, 60, 5], a: [3, 6], r: [10, 60, 5] }, cod); };
  const draw = () => { $('wf').innerHTML = SVG(110, 250, `<rect x="20" y="4" width="70" height="200" rx="18" fill="${NV}"/>` + [2, 1, 0].map((k, i) => `<circle cx="55" cy="${38 + i * 64}" r="25" fill="${f == k ? CR[k] : '#33456F'}"/>`).join('') + T(55, 236, Math.max(0, V[K[f]] - t) + ' s', { fs: 20, w: 700 }), 110); $('wn').innerHTML = `Agora: <b>${N[f]}</b>. Voltas completas: <b>${c}</b>. Uma volta inteira dura ${V.v} + ${V.a} + ${V.r} = <b>${V.v + V.a + V.r} s</b>.${ped ? ' Botão apertado: o verde vai acabar antes.' : ''}<br><span class="muted">O tempo aqui corre 5 vezes mais rápido.</span>`; };
  $('wb').onclick = () => { ped = true; draw(); }; cod(); draw();
  const id = setInterval(() => { if (!el.isConnected) return clearInterval(id); t++; const lim = f == 0 && ped ? Math.min(V.v, Math.max(t, 5)) : V[K[f]]; if (t >= lim) { t = 0; if (f == 0) ped = false; f = (f + 1) % 3; if (f == 0) c++; } draw(); }, 200);
};
const OP4 = (r, ...o) => shuffle([...new Set([r, ...o, r + 1, r + 2, r + 3])].filter(x => x >= 0).slice(0, 4));
W.gen.laco = () => { const n = rnd(2, 6), a = rnd(2, 5), o = OP4(n * a, n + a, n * a + n); return { q: 'Quantas palmas?', fig: COD([['rep', n + ' vezes', [`bater ${a} palmas`, 'dar 1 pulo']]]), o, a: o.indexOf(n * a), e: `${n} vezes ${a}: ${n * a} palmas.` }; };
W.gen.ninho = () => { const n = rnd(2, 4), a = rnd(2, 5), r = n * (a + 1), o = OP4(r, n * a, n * a + 1); return { q: 'Quantos desenhos aparecem ao todo?', fig: COD([['rep', n + ' vezes', [['rep', a + ' vezes', ['desenhar ⭐']], 'desenhar 🔵']]]), o, a: o.indexOf(r), e: `Cada volta de fora faz ${a} + 1 = ${a + 1} desenhos. São ${n} voltas: ${r}.` }; };
function ATEL() { const x = rnd(1, 9), s = rnd(3, 8), m = pick([20, 25, 30, 40]), L = [x]; while (L[L.length - 1] <= m) L.push(L[L.length - 1] + s); return { x, s, m, L }; }
const ATEC = o => COD([`começar com ${o.x}`, ['ate', `passar de ${o.m}`, [`somar ${o.s}`]]]);
W.gen.ate = () => { const q = ATEL(), r = q.L[q.L.length - 1], o = OP4(r, r - q.s, q.m, r + q.s); return { q: 'Em que número para?', fig: ATEC(q), o, a: o.indexOf(r), e: q.L.join(', ') + '. Só parou quando passou.' }; };
function SENAO() { const m = pick([10, 15, 20]), t = rnd(3, 8); let n; do n = rnd(m - 8, m + 9); while (n < 3); return { m, t, n, r: n > m ? n - t : n * 2 }; }
const SENC = o => COD([`o número é ${o.n}`, ['se', `é maior que ${o.m}`, [`tirar ${o.t}`], ['dobrar']]]);
W.gen.se = () => { const q = SENAO(), o = OP4(q.r, q.n > q.m ? q.n * 2 : Math.abs(q.n - q.t), q.n); return { q: 'Qual é o resultado?', fig: SENC(q), o, a: o.indexOf(q.r), e: q.n > q.m ? `${q.n} é maior que ${q.m}: ${q.n} − ${q.t} = ${q.r}.` : `${q.n} não é maior que ${q.m}: vai para o senão. ${q.n} + ${q.n} = ${q.r}.` }; };
function PARES4(n) { let L; do L = shuffle([2, 3, 4, 5, 6, 7, 8, 9, 11, 12]).slice(0, n || 4); while (!L.some(x => x % 2) || L.filter(x => x % 2 == 0).length < 2); return L; }
const PARC = o => COD([`cartas: ${o.L.join(', ')}`, 'total: 0', ['rep', 'com cada carta', [['se', 'é par', ['somar ao total'], ['pular a carta']]]]]);
const PARR = o => o.L.filter(x => x % 2 == 0).reduce((a, b) => a + b, 0);
W.gen.junto = () => { const q = { L: PARES4() }, r = PARR(q), o = OP4(r, q.L.reduce((a, b) => a + b, 0), q.L.filter(x => x % 2 == 0).length); return { q: 'Qual é o total no fim?', fig: PARC(q), o, a: o.indexOf(r), e: `Só as pares entram: ${q.L.filter(x => x % 2 == 0).join(' + ')} = ${r}.` }; };
const SEMA = o => SVG(420, 80, [['#16A34A', o.v], [YE, o.a], [RD, o.r]].map(([c, s], i) => `<circle cx="${60 + i * 140}" cy="36" r="26" fill="${c}"/>` + T(112 + i * 140, 43, s + ' s', { fs: 20 })).join(''));

// ---------------------------------------------------------------- CO04: dividir para resolver
const PROJ = [['Festa de aniversário', [['Comida', ['fazer o bolo', 'comprar o suco', 'enrolar os docinhos']], ['Convites', ['listar as pessoas', 'escrever', 'entregar']], ['Enfeites', ['encher os balões', 'pendurar as bandeirinhas']]]], ['Horta da escola', [['Terra', ['tirar o mato', 'afofar', 'pôr o adubo']], ['Plantio', ['escolher as sementes', 'plantar', 'pôr as plaquinhas']], ['Cuidado', ['regar', 'tirar as pragas']]]], ['Peça de teatro', [['Texto', ['criar a história', 'escrever as falas']], ['Palco', ['pintar o cenário', 'separar os objetos', 'testar a luz']], ['Elenco', ['escolher os papéis', 'ensaiar', 'provar as roupas']]]]];
const ARV = (r, P, aberto) => { let y = 0, g = '', cy = []; const W0 = 480, cx = (x, yy, w, t, c, cor, id) => `<g ${id !== undefined ? `data-i="${id}" style="cursor:pointer"` : ''}><rect x="${x}" y="${yy - 16}" width="${w}" height="32" rx="8" fill="${c}" stroke="#9AA8C7" stroke-width="${cor ? 1.5 : 0}"/>${T(x + w / 2, yy + 6, t, { fs: 15, c: cor || '#fff' })}</g>`;
  P.forEach(([p, F], i) => { const ab = !aberto || aberto.includes(i), k = ab ? F.length : 1, ym = y + k * 19; cy.push(ym); if (ab) F.forEach((f, j) => { const yf = y + j * 38 + 19; g += `<path d="M268 ${ym} H278 V${yf} H288" fill="none" stroke="${OR}" stroke-width="3"/>` + cx(288, yf, 190, f, '#F5F7FC', NV); }); g += cx(142, ym, 126, p + (ab ? '' : '  +'), BL, null, i); y += k * 38 + 12; });
  const yr = (cy[0] + cy[cy.length - 1]) / 2; return SVG(W0, y - 8, cy.map(c => `<path d="M118 ${yr} H130 V${c} H142" fill="none" stroke="${OR}" stroke-width="3"/>`).join('') + g + cx(0, yr, 118, r, NV), 560); };
// Abrir a árvore de tarefas e contar as folhas
W.abrir = function (el) {
  let k = 0, ab;
  H(el, '<div class="big" id="bt" style="font-size:21px"></div><div class="fig" id="bf"></div><p><b>Quantas tarefas pequenas há ao todo?</b></p><div class="row"><input class="n" id="bi" inputmode="numeric" aria-label="resposta" style="width:90px"><button class="or" id="bok">OK</button><button class="alt" id="bn">Outro projeto</button></div><div id="bm"></div>');
  const curto = ['Festa', 'Horta', 'Peça'];
  function draw() { $('bt').textContent = PROJ[k][0]; $('bf').innerHTML = ARV(curto[k], PROJ[k][1], ab); $('bf').querySelectorAll('[data-i]').forEach(g => g.onclick = () => { const i = +g.dataset.i; ab = ab.includes(i) ? ab.filter(x => x != i) : [...ab, i]; draw(); }); }
  function novo() { ab = []; $('bi').value = ''; msg('bm', 'Toque em cada parte azul para abrir.', 'info'); draw(); }
  $('bok').onclick = () => { const n = PROJ[k][1].map(p => p[1].length), t = n.reduce((a, b) => a + b), v = parseInt($('bi').value); if (isNaN(v)) { msg('bm', 'Escreva um número e toque em OK.', 'info'); return; } msg('bm', v == t ? `Certo! ${n.join(' + ')} = ${t}. Cada uma é pequena o bastante para alguém fazer.` : ab.length < 3 ? 'Ainda não. Falta abrir alguma parte.' : 'Ainda não. Conte só as caixas claras, da direita.', v == t ? 'ok' : 'bad'); };
  $('bn').onclick = () => { k = (k + 1) % PROJ.length; novo(); }; novo();
};
// Cortar um retângulo em dois para multiplicar
W.corte = function (el) {
  let a, b, c;
  H(el, '<div class="big" id="kt"></div><div class="fig" id="kf"></div><input type="range" id="kr" style="width:100%" aria-label="lugar do corte"><div class="nota" id="kn"></div><div class="row" style="margin-top:8px"><span>Total:</span><input class="n" id="ki" inputmode="numeric" aria-label="total" style="width:90px"><button class="or" id="kok">OK</button><button class="alt" id="kv">Outro</button></div><div id="km"></div>');
  function draw() { const s = 26; let g = ''; for (let i = 0; i < b; i++) for (let j = 0; j < a; j++) g += `<rect x="${2 + i * s}" y="${2 + j * s}" width="${s}" height="${s}" fill="${i < c ? '#CFDDFB' : '#FFD9B5'}" stroke="${NV}" stroke-width="1"/>`; $('kf').innerHTML = SVG(b * s + 4, a * s + 4, g + `<path d="M${2 + c * s} 0 V${a * s + 4}" stroke="#C2560C" stroke-width="5"/>`); $('kn').innerHTML = `Azul: ${a} × ${c}. Laranja: ${a} × ${b - c}.<br>${c == 10 || b - c == 10 ? 'Boa escolha: multiplicar por 10 é fácil.' : 'Existe um corte que deixa a conta mais fácil?'}`; }
  function novo() { a = rnd(3, 8); b = rnd(12, 18); c = rnd(2, 6); $('kt').innerHTML = `Quanto é <span class="r">${a} × ${b}</span>?`; $('kr').min = 1; $('kr').max = b - 1; $('kr').value = c; $('ki').value = ''; msg('km', 'Arraste o corte. Resolva cada pedaço e depois junte.', 'info'); draw(); }
  $('kr').oninput = () => { c = +$('kr').value; draw(); };
  $('kok').onclick = () => { const v = parseInt($('ki').value); if (isNaN(v)) { msg('km', 'Escreva o total e toque em OK.', 'info'); return; } msg('km', v == a * b ? `Certo! ${a * c} + ${a * (b - c)} = ${a * b}. Em qualquer lugar que você corte, o total é o mesmo.` : `Ainda não. Faça ${a} × ${c} e ${a} × ${b - c}; depois some.`, v == a * b ? 'ok' : 'bad'); };
  $('kv').onclick = novo; novo();
};
const LFIG = o => { const s = 26, hh = Math.max(o.b, o.d); let g = ''; for (const [x, L, A] of [[0, o.a, o.b], [o.a, o.c, o.d]]) for (let i = 0; i < L; i++) for (let j = 0; j < A; j++) g += `<rect x="${2 + (x + i) * s}" y="${2 + (hh - j - 1) * s}" width="${s}" height="${s}" fill="#CFDDFB" stroke="${NV}" stroke-width="1.2"/>`; return SVG((o.a + o.c) * s + 4, hh * s + 4, g); };
const LSORT = () => { let o; do o = { a: rnd(2, 5), b: rnd(3, 7), c: rnd(3, 6), d: rnd(2, 5) }; while (o.b == o.d); return o; };
W.gen.junta = () => { const q = LSORT(), x = q.a * q.b, y = q.c * q.d, o = OP4(x + y, x + y + q.b, Math.abs(x - y), x + y - q.d); return { q: 'Quantos quadradinhos tem a figura?', fig: LFIG(q), o, a: o.indexOf(x + y), e: `Corte em pé: ${q.a} × ${q.b} = ${x} e ${q.c} × ${q.d} = ${y}. Juntos: ${x + y}.` }; };
const PARTE = [['Preparar a mochila', 'separar os cadernos', ['escovar o cachorro', 'pintar a parede']], ['Fazer uma pizza', 'ralar o queijo', ['regar as plantas', 'trocar a lâmpada']], ['Escrever um livro', 'criar os personagens', ['encher o pneu', 'lavar a louça']], ['Organizar um campeonato', 'fazer a tabela dos jogos', ['ferver a água', 'arrumar a cama']], ['Mudar de casa', 'pôr as coisas em caixas', ['decorar a tabuada', 'tocar violão']], ['Montar uma peça de teatro', 'ensaiar as falas', ['consertar a bicicleta', 'plantar alface']], ['Fazer uma excursão', 'alugar o ônibus', ['cortar o cabelo', 'pintar um quadro']]];
W.gen.parte = () => { const c = pick(PARTE), O = shuffle([c[1], ...c[2]]); return { q: `Tarefa grande: <b>${c[0]}</b>. Qual destas é uma parte dela?`, o: O, a: O.indexOf(c[1]), e: `“${c[1]}” ajuda a terminar a tarefa; as outras não.` }; };
function FOLHAS() { const p = PICKPROJ(), P = p[1].map(([n, F]) => [n, F.slice(0, rnd(1, F.length))]); return { r: p[2], P }; }
const PICKPROJ = () => { const i = rnd(0, PROJ.length - 1); return [PROJ[i][0], PROJ[i][1], ['Festa', 'Horta', 'Peça'][i]]; };
W.gen.folhas = () => { const f = FOLHAS(), n = f.P.map(p => p[1].length), t = n.reduce((a, b) => a + b), o = OP4(t, t + 3, t + 4, n.length); return { q: 'Quantas tarefas pequenas há nesta árvore?', fig: ARV(f.r, f.P), o, a: o.indexOf(t), e: `${n.join(' + ')} = ${t}. As partes azuis não são tarefas prontas: elas foram divididas.` }; };
// Equipe: distribuir as tarefas; menor tempo por força bruta
function MELHOR(ts, k) { let m = Infinity; const c = Array(k).fill(0), go = i => { if (Math.max(...c) >= m) return; if (i == ts.length) { m = Math.max(...c); return; } for (let j = 0; j < k; j++) { c[j] += ts[i]; go(i + 1); c[j] -= ts[i]; if (!c[j]) break; } }; go(0); return m; }
W.equipe = function (el, p) {
  const k = p.k || 2, NM = (p.nomes || ['Gaby', 'Samuel', 'Pietra']).slice(0, k), TF = p.tarefas || ['varrer', 'lavar', 'secar', 'guardar', 'pôr o lixo fora', 'limpar a mesa']; let ts, onde, sel;
  H(el, `<div class="chips" id="et" style="justify-content:center"></div><div id="eq"></div><div class="row" style="margin-top:8px"><button class="or" id="eok">OK</button><button class="alt" id="ez">Recomeçar</button><button class="alt" id="en">Outras tarefas</button></div><div id="em"></div>`);
  const C = [BL, '#C2560C', GR, PU, '#0E7F8A', PK];
  function draw() { $('et').innerHTML = ts.map((m, i) => onde[i] < 0 ? `<button data-t="${i}" class="${sel == i ? 'on' : ''}">${TF[i]}: ${m} min</button>` : '').join('') || '<span class="muted">Tudo distribuído. Toque numa barra para tirar.</span>';
    const mx = Math.max(12, ts.reduce((a, b) => a + b) * .75); $('eq').innerHTML = NM.map((n, j) => `<div class="w-cat" data-j="${j}" style="cursor:pointer"><h3>${n}: ${ts.reduce((a, m, i) => a + (onde[i] == j ? m : 0), 0)} min</h3><div style="display:flex;flex-wrap:wrap;gap:3px;min-height:36px">${ts.map((m, i) => onde[i] == j ? `<span data-b="${i}" style="background:${C[i]};color:#fff;border-radius:7px;padding:5px 2px;text-align:center;font-size:13px;width:${Math.max(14, m / mx * 100)}%;min-width:max-content;padding:5px 6px">${TF[i]} ${m}</span>` : '').join('')}</div></div>`).join('');
    $('et').querySelectorAll('[data-t]').forEach(b => b.onclick = () => { sel = +b.dataset.t; msg('em', `Agora toque em quem vai ${TF[sel]}.`, 'info'); draw(); });
    $('eq').querySelectorAll('[data-j]').forEach(b => b.onclick = () => { if (sel == null) return; onde[sel] = +b.dataset.j; sel = null; msg('em', ''); draw(); }); $('eq').querySelectorAll('[data-b]').forEach(b => b.onclick = e => { if (sel != null) return; e.stopPropagation(); onde[+b.dataset.b] = -1; msg('em', ''); draw(); }); }
  function zera() { onde = ts.map(() => -1); sel = null; msg('em', 'Toque numa tarefa e depois em quem vai fazer.', 'info'); draw(); }
  function novo() { ts = TF.slice(0, p.n || 5).map(() => rnd(2, 9)); zera(); }
  $('eok').onclick = () => { if (onde.includes(-1)) { msg('em', 'Ainda há tarefa sem ninguém.', 'info'); return; } const t = NM.map((_, j) => ts.reduce((a, m, i) => a + (onde[i] == j ? m : 0), 0)), f = Math.max(...t), b = MELHOR(ts, k), s = ts.reduce((a, c) => a + c); msg('em', f == b ? `Ótimo! Tudo pronto em ${f} minutos, o menor tempo possível. Uma pessoa só levaria ${s}.` : `Tudo pronto em ${f} minutos. Dá para terminar em ${b}. Quem está com tempo sobrando?`, f == b ? 'ok' : 'bad'); };
  $('ez').onclick = zera; $('en').onclick = novo; novo();
};
W.gen.equipe = () => { const k = rnd(2, 4), q = rnd(2, 4), m = pick([5, 10, 3, 4]), n = k * q, r = q * m, o = OP4(r, n * m, m, k * m); return { q: `São <b>${n}</b> tarefas iguais, de <b>${m}</b> minutos cada. <b>${k}</b> pessoas dividem o trabalho por igual. Em quantos minutos acaba?`, o, a: o.indexOf(r), e: `Cada pessoa faz ${n} ÷ ${k} = ${q} tarefas. ${q} × ${m} = ${r} minutos.` }; };
// Adivinhar um número cortando ao meio
W.metade = function (el) {
  let s, a, b, n, H0;
  H(el, '<div class="big" id="yt" style="font-size:21px"></div><div class="fig" id="yf"></div><div class="row"><span>Palpite:</span><input class="n" id="yi" inputmode="numeric" aria-label="palpite" style="width:90px"><button class="or" id="yok">OK</button><button class="alt" id="ym">Usar o do meio</button><button class="alt" id="yn">Outro número</button></div><div id="yg"></div><div class="nota" id="yh"></div>');
  const meio = () => Math.floor((a + b) / 2);
  function draw() { $('yt').textContent = `Pensei num número de 1 a 100. Ele está entre ${a} e ${b}.`; $('yf').innerHTML = SVG(510, 54, `<rect x="5" y="8" width="500" height="26" rx="6" fill="#E5E9F2"/><rect x="${5 + (a - 1) * 5}" y="8" width="${(b - a + 1) * 5}" height="26" rx="4" fill="${BL}"/>` + [1, 25, 50, 75, 100].map(v => T(Math.max(12, Math.min(492, 2.5 + v * 5)), 51, v, { fs: 14 })).join('')); $('yh').innerHTML = H0.length ? H0.join('<br>') : 'Corte o pedaço azul ao meio a cada palpite.'; }
  function novo() { s = rnd(1, 100); a = 1; b = 100; n = 0; H0 = []; $('yi').value = ''; msg('yg', ''); draw(); }
  $('ym').onclick = () => { if (a <= b) $('yi').value = meio(); };
  $('yok').onclick = () => { const v = parseInt($('yi').value); if (isNaN(v) || v < a || v > b) { msg('yg', `Escolha um número entre ${a} e ${b}.`, 'info'); return; } if (a == b && H0[H0.length - 1]?.includes('Achou')) return; n++; const q = b - a + 1; if (v == s) { a = b = s; H0.push(`${n}. ${v}: <b>Achou!</b>`); msg('yg', `Achou o ${s} com ${n} palpite${n > 1 ? 's' : ''}. Cortando sempre ao meio, 7 palpites bastam para qualquer número de 1 a 100.`, 'ok'); } else { if (v < s) a = v + 1; else b = v - 1; H0.push(`${n}. ${v}: é ${v < s ? 'maior' : 'menor'}. De ${q}, sobraram ${b - a + 1}.`); msg('yg', `É ${v < s ? 'maior' : 'menor'} que ${v}.`, 'info'); } $('yi').value = ''; draw(); };
  $('yn').onclick = novo; novo();
};
const CORTES = n => { const L = [n]; while (n > 1) L.push(n /= 2); return L; };
W.gen.metades = () => { const e = rnd(2, 6), n = 2 ** e, o = OP4(e, n / 2, e + 1, e - 1); return { q: `O prêmio está numa de <b>${n}</b> caixas numeradas. Cada pergunta elimina metade. Quantas perguntas até sobrar 1?`, o, a: o.indexOf(e), e: CORTES(n).join(' → ') + `. São ${e} cortes.` }; };
const TAB2 = (T0, V0) => `<table style="margin:auto;border-collapse:collapse;font-size:18px">${T0.map((t, i) => `<tr><td style="border:2px solid #C9D2E6;padding:6px 14px">${t}</td><td style="border:2px solid #C9D2E6;padding:6px 14px"><b>${V0[i]} min</b></td></tr>`).join('')}</table>`;
const TARN = ['varrer', 'lavar', 'secar', 'guardar', 'regar'];
