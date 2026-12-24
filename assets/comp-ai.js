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
