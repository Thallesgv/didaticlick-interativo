// DidatiClick · História H07: simulações próprias (pesos do Indo, zero, casco, eixo, seda)
HW.pesos = function (el) {
  const P = [64, 32, 16, 8, 4, 2, 1]; let alvo = 21, on = new Set(), feitos = 0;
  el.innerHTML = '<div class="fig" id="fg"></div><div class="chips" id="pp"></div><div class="row" style="margin-top:10px"><button type="button" class="or" id="nv">Outra mercadoria</button></div><div class="nota" id="nt"></div>';
  const go = () => {
    const s = [...on].reduce((a, b) => a + b, 0), d = Math.max(-16, Math.min(16, (alvo - s) * 1.2)), ye = 62 + d, yd = 62 - d;
    let g = R(0, 0, 360, 190, '#F7F9FD') + Pg([[180, 60], [168, 172], [192, 172]], '#B98F5E', NV, 1.5) + Ln(80, ye, 280, yd, NV, 5) + [[80, ye], [280, yd]].map(([x, y]) => Ln(x, y, x - 46, y + 54, NV, 1.2) + Ln(x, y, x + 46, y + 54, NV, 1.2) + R(x - 52, y + 54, 104, 7, NV, { r: 3 })).join('') + R(56, ye + 20, 48, 34, '#D98A4E', { r: 6, s: NV }) + T(80, ye + 43, alvo, { fs: 16, c: '#fff' });
    let x = 236, y = yd + 54; [...on].sort((a, b) => b - a).forEach(p => { const t = 10 + Math.log2(p) * 2.6; if (x + t > 326) { x = 238; y -= 27; } g += R(x, y - t, t, t, '#C9CED8', { s: NV }); x += t + 2; });
    $('fg').innerHTML = SVG(360, 190, g); $('pp').innerHTML = P.map(p => `<button type="button" data-p="${p}" class="${on.has(p) ? 'on' : ''}">${p}</button>`).join('');
    document.querySelectorAll('#pp button').forEach(b => b.onclick = () => { const p = +b.dataset.p; on.has(p) ? on.delete(p) : on.add(p); if ([...on].reduce((a, c) => a + c, 0) == alvo) feitos++; go(); });
    $('nt').innerHTML = s == alvo ? `<b>Equilibrou!</b> ${[...on].sort((a, b) => b - a).join(' + ')} = ${alvo}. Só existe esse jeito com um peso de cada. Acertos: ${feitos}.` : `No prato: <b>${s}</b>. ${s > alvo ? 'Passou. Tire uma pedra.' : 'Falta peso.'} Uma unidade tinha cerca de 0,86 grama.`;
  };
  $('nv').onclick = () => { alvo = rnd(5, 127); on = new Set(); go(); }; go();
};
HW.zero = function (el) {
  const E = ['algarismos de hoje', 'sem sinal para o vazio', 'com um ponto', 'romanos'], ro = n => { let r = ''; [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']].forEach(([v, l]) => { while (n >= v) { r += l; n -= v; } }); return r; };
  cena(el, [{ id: 'e', r: 'Escrita', op: E, v: 0 }, { id: 'c', r: 'Centenas', a: 1, b: 9, v: 6 }, { id: 'd', r: 'Dezenas', a: 0, b: 9, v: 0 }, { id: 'u', r: 'Unidades', a: 0, b: 9, v: 5 }], s => {
    const D = [s.c, s.d, s.u], n = s.c * 100 + s.d * 10 + s.u, z = D.filter(x => !x).length, sem = D.filter(x => x).join(''), w = [n, sem, D.map(x => x || '•').join(''), ro(n)][s.e];
    const g = R(0, 0, 360, 170, '#F7F9FD') + ['centenas', 'dezenas', 'unidades'].map((t, i) => R(20 + i * 110, 10, 100, 74, '#fff', { s: '#C9D2E6', r: 6 }) + T(70 + i * 110, 100, t, { fs: 11 }) + Array.from({ length: D[i] }, (_, k) => C(40 + i * 110 + k % 3 * 30, 24 + Math.floor(k / 3) * 22, 8, LR, NV)).join('')).join('') + T(180, 150, w, { fs: 34 });
    return { f: [360, 170, g], n: s.e == 1 && z ? `Você quis dizer ${n}, mas está escrito <b>${sem}</b>. Quem lê pensa em ${sem}.` : s.e == 3 ? `<b>${w}</b>. Nenhuma casa fica vazia, porque não há casas. Mas tente multiplicar assim!` : s.e == 2 ? (z ? 'O ponto avisa: esta casa existe e está vazia.' : 'Sem casa vazia, o ponto nem aparece.') : z ? `Há ${z} ${z > 1 ? 'casas vazias' : 'casa vazia'}, e o zero guarda o lugar. Agora troque a escrita.` : 'Ponha zero numa das casas e troque a escrita.' };
  });
};
HW.casco = function (el, p) {
  const Q = [['Vai chover?', 'Não vai chover?'], ['A colheita será boa?', 'A colheita não será boa?'], ['O dente do rei dói por causa de um antepassado?', 'Não é por causa do antepassado?']]; let q = 0, L = [];
  el.innerHTML = chipsQ('cq', ['chuva', 'colheita', 'dor de dente'], 0) + '<div class="fig" id="fg"></div><div class="row" style="margin-top:8px"><button type="button" class="or" id="br">Encostar a brasa</button> <button type="button" class="alt" id="lp">Outro casco</button></div><div class="nota" id="nt"></div>';
  const go = () => {
    let g = R(0, 0, 360, 190, '#F7F9FD') + `<path d="M126 6 Q180 -2 232 10 Q272 30 266 62 L274 100 L258 134 Q246 180 180 186 Q114 180 102 134 L86 100 L94 62 Q88 28 126 6Z" fill="#EBDDB8" stroke="${NV}" stroke-width="2"/>` + Ln(180, 4, 180, 184, '#BFA873', 1.5);
    for (let i = 0; i < 10; i++) { const x = i % 2 ? 222 : 138, y = 26 + Math.floor(i / 2) * 32, r = L[i]; g += C(x, y, 5, r ? '#5A2E12' : '#D2BE8C', '#8A6414'); if (r) g += `<path d="M${x} ${y - 11} v24 M${x} ${y} l${(i % 2 ? -1 : 1) * 22} ${r.b ? -10 : 9}" stroke="#5A2E12" stroke-width="2.4" fill="none" stroke-linecap="round"/>`; }
    $('fg').innerHTML = SVG(360, 190, g); const u = L[L.length - 1], b = L.filter(r => r.b).length;
    $('nt').innerHTML = !u ? `Pergunta: <b>${Q[q][0]}</b> Do outro lado do casco: <b>${Q[q][1]}</b>` : `Risco para ${u.b ? 'cima: o rei diz <b>favorável</b>' : 'baixo: o rei diz <b>desfavorável</b>'}. Até agora, ${b} de ${L.length} favoráveis.` + (L.length >= 10 ? ' Perguntando dez vezes, quase sempre aparece a resposta que se queria. Foi por isso que, para nós, o que vale no osso é o texto.' : '');
    $('br').disabled = L.length >= 10;
  };
  chipsOn('cq', v => { q = v; L = []; go(); }); $('br').onclick = () => { L.push({ b: Math.random() < .5 }); go(); }; $('lp').onclick = () => { L = []; go(); }; go();
  $('nt').insertAdjacentHTML('afterend', '<p class="muted">Como os reis liam cada risco não se sabe ao certo. “Para cima é bom” é regra nossa, para brincar.</p>');
};
HW.eixo = function (el) {
  const E = [['reino A', 150], ['reino B', 130], ['reino C', 170]];
  cena(el, [{ id: 't', r: 'Tempo', op: ['reinos separados', 'império de Qin'], v: 0 }, { id: 'e', r: 'Eixo do seu carro', a: 120, b: 180, v: 150, st: 5, u: 'cm' }], s => {
    const L = E.map(([n, w]) => [n, s.t ? 140 : w]); let ok = 0, g = R(0, 0, 360, 190, '#EADBC0');
    L.forEach(([n, w], i) => { const x = 62 + i * 118, a = w * .28, b = s.e * .28, c = Math.abs(w - s.e) < 3; if (c) ok++; g += Ln(x - a, 14, x - a, 160, '#A67C4A', 8) + Ln(x + a, 14, x + a, 160, '#A67C4A', 8) + Ln(x - b, 84, x + b, 84, NV, 4) + R(x - 17, 62, 34, 44, '#C98F5E', { s: NV, r: 4 }) + R(x - b - 4, 66, 8, 36, c ? VD : VM, { r: 3 }) + R(x + b - 4, 66, 8, 36, c ? VD : VM, { r: 3 }) + T(x, 180, s.t ? 'mesma estrada' : n, { fs: 11 }) + (i ? Ln(x - 59, 6, x - 59, 184, '#8A6414', 1.5, '4 5') : ''); });
    return { f: [360, 190, g], n: `As rodas cabem nos sulcos de <b>${ok} de 3</b> trechos. ` + (s.t ? ok ? 'Uma só medida, e o carro cruza o império sem parar.' : 'A lei manda 140 cm. Ajuste o seu eixo.' : ok ? 'Na divisa, é preciso descarregar e trocar de carro.' : 'Assim o carro sacode e quebra em toda parte.') + ' <span class="muted">Medidas inventadas para o exemplo; a regra do eixo único é real.</span>' };
  });
};
HW.seda = function (el) {
  cena(el, [{ id: 'n', r: 'Mercadores no caminho', a: 1, b: 10, v: 4 }, { id: 'l', r: 'Lucro de cada um', a: 10, b: 100, v: 50, st: 10, u: '%' }], s => {
    const V = [10]; for (let i = 0; i < s.n; i++) V.push(V[i] * (1 + s.l / 100)); const m = V[s.n], w = 300 / (s.n + 1);
    const g = R(0, 0, 360, 180, '#F7F9FD') + V.map((v, i) => R(30 + i * w, 150 - v / m * 120, w * .72, v / m * 120, i == s.n ? '#7A4BB5' : LR) + (s.n < 7 || i == 0 || i == s.n ? T(30 + i * w + w * .36, 144 - v / m * 120, fmt(Math.round(v)), { fs: 11 }) : '')).join('') + Ln(24, 150, 336, 150, NV, 2) + T(30, 170, 'China', { a: 'start', fs: 12 }) + T(330, 170, 'Roma', { a: 'end', fs: 12 });
    return { f: [360, 180, g], n: `Sai por 10 moedas e chega por <b>${fmt(Math.round(m))}</b>: ${(m / 10).toFixed(1).replace('.', ',')} vezes mais. Quem quisesse seda barata precisava cortar intermediários. Muitas viagens da história nasceram dessa conta. <span class="muted">Valores inventados.</span>` };
  });
};
