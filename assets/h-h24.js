// DidatiClick · História H24: simulações próprias (mita24, castas24, inverno24, colonias24, lei24, mapa24, dilema24)
HW.mita24 = function (el) {
  cena(el, [{ id: 'h', r: 'Homens na aldeia', a: 70, b: 350, v: 140, st: 35 }, { id: 'n', r: 'Não voltam', a: 0, b: 50, v: 20, st: 10, u: '%' }, { id: 'y', r: 'Anos', a: 0, b: 28, v: 0, st: 1 }], s => {
    let v = s.h; for (let i = 0; i < s.y; i++) v -= v / 7 * s.n / 100; v = Math.round(v); const vao = Math.round(v / 7), k = s.h / 70; let g = R(0, 0, 360, 150, '#EBDCC0');
    for (let i = 0; i < 70; i++) { const x = 16 + i % 14 * 17, y = 18 + Math.floor(i / 14) * 27, vivo = i < Math.round(v / k), mina = vivo && i < Math.round(vao / k); g += C(mina ? 292 + i % 3 * 22 - 0 : x, mina ? 84 + Math.floor(i / 3) * 18 : y, 4.6, vivo ? (mina ? '#8A4B2A' : '#1F7A5C') : 'none', vivo ? NV : '#C2AE88', 1.2); }
    g += Pg([[262, 66], [312, 12], [356, 66]], '#B4693C', NV, 1.6) + T(310, 58, 'mina', { fs: 12, c: '#fff' }) + Ln(256, 20, 256, 140, '#C2AE88', 1.4, '4 4');
    return { f: [360, 150, g], n: `Ano ${s.y}: <b>${v} homens</b>, e a mina leva <b>${vao}</b>. ` + (s.y == 0 ? 'Mova os anos.' : v < s.h * .7 ? `Faltam ${s.h - v}. A cota devia cair, mas muitas vezes continuava a mesma. Quem podia, fugia.` : 'Os que ficam trabalham pelos ausentes.') + ' <span class="muted">Cada bolinha vale ' + (k == 1 ? '1 homem' : (k + '').replace('.', ',') + ' homens') + '. Modelo simples, sem nascimentos.</span>' };
  });
};
HW.castas24 = function (el) {
  cena(el, [{ id: 'r', r: 'Roupa', op: ['de trabalho', 'de seda'], v: 0 }, { id: 'l', r: 'Mora', op: ['no povoado indígena', 'na cidade'], v: 0 }, { id: 'p', r: 'Padrinho', op: ['vizinho', 'espanhol rico'], v: 0 }], s => {
    const n = s.r + s.l + s.p, rt = ['“índia”', '“mestiça”', '“castiça”', '“espanhola”'][n], c = s.r ? '#2457D6' : '#B4693C'; let g = R(0, 0, 360, 160, '#8A5A2E') + R(88, 10, 184, 118, '#D9A441', { s: NV, w: 2 }) + R(96, 18, 168, 102, s.l ? '#DDE6F0' : '#D6E5C4', { s: NV, w: 1.2 });
    g += s.l ? R(108, 50, 40, 50, '#EFE9DC', { s: NV, w: 1.2 }) + R(120, 30, 16, 22, '#EFE9DC', { s: NV, w: 1.2 }) + Pg([[116, 30], [128, 20], [140, 30]], VM, NV, 1) : R(108, 70, 36, 30, '#C9A46A', { s: NV, w: 1.2 }) + Pg([[102, 72], [126, 52], [150, 72]], '#8E6338', NV, 1.2);
    g += Pg([[160, 118], [170, 66], [190, 66], [200, 118]], c, NV, 1.6) + C(180, 52, 13, '#C98A5A', NV, 1.6) + `<path d="M167 50 a13 13 0 0 1 26 0 q-13 -8 -26 0z" fill="#2A1A10"/>` + (s.r ? C(180, 72, 3.5, '#F6E3C0', NV, 1) + C(172, 70, 2.4, '#F6E3C0', NV, .8) + C(188, 70, 2.4, '#F6E3C0', NV, .8) : '');
    g += Pg([[214, 118], [221, 76], [235, 76], [242, 118]], s.p ? '#2A2A2A' : '#7A6A4E', NV, 1.4) + C(228, 64, 10, s.p ? '#E9C9A6' : '#B9764A', NV, 1.4) + R(110, 134, 140, 20, '#FBF3D6', { s: NV, w: 1.2 }) + T(180, 149, rt, { fs: 13 });
    return { f: [360, 160, g], n: `No registro, o escrivão anota: <b>${rt}</b>. A pessoa é a mesma. ` + ['Com esse rótulo, paga tributo, mas tem direito à terra comum do povoado.', 'Não paga tributo. Também perde a terra do povoado.', 'Mais uma porta se abre: ofícios, casamento.', 'Pode pedir cargos. Se alguém não denunciar.'][n] + ' <span class="muted">Exemplo inventado, a partir de casos de arquivo. Muita gente não conseguia mudar.</span>' };
  });
};
HW.inverno24 = function (el) {
  cena(el, [{ id: 'n', r: 'Pessoas', a: 60, b: 240, v: 240, st: 20 }, { id: 'r', r: 'Milho por dia', a: 100, b: 500, v: 300, st: 50, u: 'g' }, { id: 'a', r: 'Com Powhatan', op: ['em guerra', 'em paz'], v: 0 }], s => {
    const es = 5400, tr = s.a ? 28 : 0, g0 = s.n * s.r / 1000, d = g0 <= tr ? 999 : Math.floor(es / (g0 - tr)), ok = d >= 180; let g = R(0, 0, 360, 140, '#C9D6E2') + R(0, 104, 360, 36, '#EDF2F7'); const M = ['nov', 'dez', 'jan', 'fev', 'mar', 'abr'];
    M.forEach((m, i) => { const w = Math.max(0, Math.min(1, (d - i * 30) / 30)); g += R(22 + i * 54, 34, 48, 50, '#fff', { r: 5, s: NV, w: 1.2 }) + (w ? R(24 + i * 54, 82 - 46 * w, 44, 46 * w, '#F6C445') : '') + T(46 + i * 54, 102, m, { fs: 13 }) + (w ? '' : T(46 + i * 54, 66, '0', { fs: 20, c: VM })); });
    return { f: [360, 140, g], n: `Gasto: ${fmt(Math.round(g0))} kg por dia. ` + (d == 999 ? 'As trocas cobrem tudo.' : `O milho dura <b>${d} dias</b> dos 180.`) + ' ' + (ok ? '<b>Chegam à primavera.</b> ' + (s.a ? 'Com vizinhos em paz, é outra história.' : 'Mas com gente fraca demais para plantar.') : 'Faltam ' + (180 - d) + ' dias. Depois, cavalos, cachorros, couro…') + (s.r < 200 ? ' Com tão pouco, adoece-se de fome.' : '') + ' <span class="muted">Números inventados para comparar.</span>' };
  });
};
HW.colonias24 = function (el) {
  const K = [['Nova Inglaterra', [8, 3, 7, 1], ['roça de família', 'grão para vender', 'navio e peixe', 'plantação'], '#2457D6', 'Terra pedregosa, inverno longo. Vilas em volta da igreja, escola para todos lerem a Bíblia. Quem discordava era expulso, e fundava outra colônia.'], ['Centro', [6, 9, 6, 2], ['roça de família', 'grão para vender', 'navio e peixe', 'plantação'], '#1F7A5C', 'Trigo, moinhos, portos como Nova York e Filadélfia. Holandeses, alemães, suecos, judeus, quacres.'], ['Sul', [4, 3, 2, 9], ['roça de família', 'grão para vender', 'navio e peixe', 'plantação'], '#B4693C', 'Tabaco, arroz, anil. Em algumas áreas da Carolina, a maioria das pessoas era escravizada.']];
  cena(el, [{ id: 'k', r: 'Região', op: K.map(x => x[0]), v: 0 }], s => {
    const k = K[s.k]; let g = R(0, 0, 360, 150, '#F4F1E8'); k[2].forEach((t, i) => { g += T(146, 32 + i * 32, t, { a: 'end', fs: 12.5 }) + R(156, 18 + i * 32, 190, 20, '#fff', { r: 4, s: '#CBD3DE', w: 1 }) + R(156, 18 + i * 32, 19 * k[1][i] + 0, 20, k[3], { r: 4 }); });
    return { f: [360, 150, g], n: `<b>${k[0]}.</b> ${k[4]} <span class="muted">Barras em esquema: o peso de cada atividade, sem medida exata.</span>` };
  });
};
HW.lei24 = function (el) {
  cena(el, [{ id: 'r', r: 'O filho segue', op: ['o pai', 'a mãe'], v: 0 }, { id: 'g', r: 'Gerações', a: 1, b: 4, v: 1 }], s => {
    let g = R(0, 0, 360, 176, '#F4F1E8'), tot = 0; const liv = !s.r, boneco = (x, y, h, c, vest) => (vest ? `<path d="M${x - 9 * h} ${y + 20 * h} L${x - 4 * h} ${y + 2 * h} H${x + 4 * h} L${x + 9 * h} ${y + 20 * h}Z" fill="${c}" stroke="${NV}" stroke-width="1.1"/>` : R(x - 6 * h, y + 2 * h, 12 * h, 18 * h, c, { s: NV, w: 1.1 })) + C(x, y - 4 * h, 6 * h, '#E3C3A0', NV, 1.1);
    g += boneco(160, 18, 1, VD, 0) + boneco(200, 18, 1, VM, 1) + T(146, 28, 'pai livre', { a: 'end', fs: 12 }) + T(216, 28, 'mãe escravizada', { a: 'start', fs: 12 });
    for (let i = 1; i <= s.g; i++) { const n = 2 ** i; tot += n; for (let j = 0; j < n; j++) g += boneco(180 + (j - (n - 1) / 2) * Math.min(48, 340 / n), 36 + i * 29, n > 8 ? .72 : .9, liv ? VD : VM, 1); }
    return { f: [360, 176, g], n: liv ? `<b>Regra antiga, do pai:</b> os ${tot} descendentes nascem livres. Foi o argumento de Elizabeth Key.` : `<b>Regra de 1662, da mãe:</b> os ${tot} descendentes nascem escravizados, mesmo com pais livres. Uma frase na lei e ${tot} vidas em ${s.g} ${s.g > 1 ? 'gerações' : 'geração'}.`, };
  });
  el.insertAdjacentHTML('beforeend', '<p class="muted">Verde: livre. Vermelho: escravizado. Supomos duas filhas por mãe, sempre com pai livre.</p>');
};
HW.mapa24 = function (el, p) {
  const P = (q, c, o) => `<polygon points="${q.map(z => z.join(',')).join(' ')}" fill="${c}" opacity="${o}"/>`, cd = (q, t, a) => C(q[0], q[1], 4.2, NV, '#fff', 1.3) + T(q[0] + (a == 'end' ? -8 : a ? 0 : 8), q[1] + (a == 'middle' ? -9 : 4), t, { fs: 12, a: a || 'start' });
  cena(el, [{ id: 'y', r: 'Época', op: ['1600', '1650', '1700'], v: 2 }, { id: 'o', r: 'Olhar', op: ['no papel dos reis', 'no chão'], v: 0 }], s => {
    let g = `<g transform="translate(30,0)">` + p.base; const o = s.o ? .28 : .62;
    g += P(p.esp, '#D9A441', o) + (s.y > 0 ? P(p.ing, AZ, o) : '') + (s.y > 1 ? P(p.fra, VM, s.o ? .14 : .4) : '');
    if (s.o) g += p.nn.map(n => `<ellipse cx="${n[0]}" cy="${n[1]}" rx="${n[2].length * 3.4 + 6}" ry="12" fill="#BFE0B4" stroke="${VD}" opacity=".95"/>` + T(n[0], n[1] + 4, n[2], { fs: 11 })).join(''); else g += cd(p.mx, 'México', 'end') + (s.y > 0 ? cd(p.ja, 'Jamestown') + cd(p.qc, 'Quebec', 'middle') : '') + (s.y ? cd(p.sf, 'Santa Fé', 'end') : '') + cd(p.hv, 'Havana', '');
    return { f: [360, p.h, g + '</g>'], n: (s.o ? '<b>No chão:</b> povos indígenas controlam quase todo o interior. Reis só aparecem perto de fortes, portos e missões. ' : ['<b>1600.</b> Só a Espanha tem cidades. E chama de seu tudo o que ainda não viu.', '<b>1650.</b> Ingleses no litoral leste, franceses no rio São Lourenço, espanhóis em Santa Fé.', '<b>1700.</b> A França desce o Mississippi com fortes minúsculos e um mapa enorme.'][s.y]) + '<br><span class="muted">Amarelo: Espanha. Azul: Inglaterra. Vermelho: França. Verde: alguns dos povos indígenas. Áreas em esquema.</span>' };
  });
};
HW.dilema24 = function (el, p) {
  cena(el, [{ id: 'q', r: 'Caso', op: p.casos.map(x => x[0]), v: 0 }, { id: 'v', r: 'Seu peso', a: 0, b: 10, v: 5, fmt: v => v < 5 ? 'lado A' : v > 5 ? 'lado B' : 'em dúvida' }], s => {
    const c = p.casos[s.q], a = (s.v - 5) * 3.2 * Math.PI / 180, L = 120, dx = L * Math.cos(a), dy = L * Math.sin(a), pr = (x, y, t, k) => Ln(x, y, x - 24, y + 42, NV, 1.4) + Ln(x, y, x + 24, y + 42, NV, 1.4) + `<path d="M${x - 32} ${y + 42} Q${x} ${y + 66} ${x + 32} ${y + 42}Z" fill="${k}" stroke="${NV}" stroke-width="1.6"/>` + T(x, y + 56, t, { fs: 13, c: '#fff' });
    return { f: [360, 150, R(0, 0, 360, 150, '#F4F1E8') + Ln(180, 40, 180, 136, '#7A5230', 6) + Ln(148, 138, 212, 138, '#7A5230', 6) + Ln(180 - dx, 40 - dy, 180 + dx, 40 + dy, '#7A5230', 5) + C(180, 40, 6, '#D9A441', NV, 1.5) + pr(180 - dx, 40 - dy, 'A', AZ) + pr(180 + dx, 40 + dy, 'B', LR)], n: `<b>${c[1]}</b><br><b style="color:${AZ}">A.</b> ${c[2]}<br><b style="color:#B4570A">B.</b> ${c[3]}<br><span class="muted">Não há gabarito. Diga o seu lado e o argumento do outro que mais incomoda você.</span>` };
  });
};
