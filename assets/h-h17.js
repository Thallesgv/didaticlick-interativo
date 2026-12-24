// DidatiClick · História H17: simulações próprias (cidade17, letra, numeros17, pao17, safra, mapat17, salario, quarentena)
const casa17 = (x, y, w, h, c) => R(x, y - h, w, h, c, { s: NV }) + Pg([[x - 2, y - h], [x + w / 2, y - h - w * .6], [x + w + 2, y - h]], '#B4693C', NV, 1);
HW.cidade17 = function (el) {
  cena(el, [{ id: 'a', r: 'Ano', a: 1000, b: 1360, v: 1000, st: 20, fmt: v => '' + v }], s => {
    const p = s.a <= 1300 ? (s.a - 1000) / 300 : s.a <= 1340 ? 1 : .6, n = Math.round(4 + p * 38), r = 44 + Math.min(1, (s.a - 1000) / 300) * 46; let g = R(0, 0, 360, 220, '#C9DBA8') + `<path d="M0 150 Q90 130 180 176 T360 150" fill="none" stroke="#7FB3D5" stroke-width="16"/>`;
    g += `<ellipse cx="180" cy="104" rx="${r * 1.6}" ry="${r}" fill="#E9DDBE" stroke="${s.a >= 1100 ? '#8C867A' : '#A98A5A'}" stroke-width="${s.a >= 1100 ? 7 : 3}" ${s.a >= 1100 ? '' : 'stroke-dasharray="5 4"'}/>`;
    const L = []; for (let i = 0; i < n; i++) { const t = i * 2.4, q = Math.sqrt((i + .6) / n) * r * .84; L.push([180 + Math.cos(t) * q * 1.5, 108 + Math.sin(t) * q * .82, i]); }
    g += L.sort((a, b) => a[1] - b[1]).map(q => casa17(q[0] - 7, q[1] + 6, 14, 10, ['#F3E4C4', '#EAD0A8', '#fff'][q[2] % 3])).join('') + (s.a >= 1160 ? R(172, 72, 16, 34, '#E5D9B6', { s: NV, w: 1.5 }) + Pg([[169, 72], [180, 52], [191, 72]], '#7C8798', NV, 1.4) : '');
    return { f: [360, 220, g], n: `<b>${s.a}</b>. ` + (s.a < 1100 ? 'Umas casas, uma ponte, uma cerca de madeira. Gente vende o que sobrou da colheita.' : s.a < 1200 ? 'Muralha de pedra, mercado semanal. Os moradores pedem uma carta ao senhor.' : s.a <= 1300 ? 'A cidade incha. Falta espaço, sobra esgoto. A muralha é refeita mais longe.' : s.a < 1348 ? 'Cheia demais. Os anos de fome apertam.' : 'Depois da peste: casas vazias. Quem ficou acha trabalho mais fácil.') + ' <span class="muted">Cidade imaginária.</span>' };
  });
};
HW.letra = function (el) {
  cena(el, [{ id: 'f', r: 'Florins', a: 50, b: 1000, v: 200, st: 50 }, { id: 'c', r: 'Câmbio', a: 8, b: 16, v: 12, fmt: v => '1 por ' + v }, { id: 't', r: 'Taxa', a: 0, b: 12, v: 5, u: '%' }, { id: 'm', r: 'Levar', op: ['letra de câmbio', 'ouro na bolsa'], v: 0 }], s => {
    const l = s.f * (100 - s.t) / 100 * s.c; let g = R(0, 0, 360, 170, '#F4F1E8') + casa17(18, 128, 60, 52, '#F3E4C4') + casa17(282, 128, 60, 52, '#EAD0A8') + T(48, 150, 'Florença', { fs: 13 }) + T(312, 150, 'Bruges', { fs: 13 }) + `<path d="M88 104 Q180 66 272 104" fill="none" stroke="${LR}" stroke-width="3" stroke-dasharray="7 5"/>`;
    g += s.m ? C(180, 82, 13, '#D9A441', NV, 1.6) + T(180, 87, 'f', { fs: 14 }) + `<path d="M216 106 l8 -16 l8 16z M238 112 l8 -16 l8 16z" fill="#3A2E28"/>` + T(238, 130, 'ladrões?', { fs: 12, c: VM }) : R(160, 66, 40, 28, '#FBF3D6', { s: NV, w: 1.6 }) + Ln(166, 75, 194, 75, NV, 1.4) + Ln(166, 82, 188, 82, NV, 1.4) + C(193, 89, 4, VM);
    return { f: [360, 170, g], n: s.m ? `Você leva <b>${s.f} florins</b> em ouro. Se chegar, troca por ${fmt(s.f * s.c)} moedas. Se for assaltado, por nada. São semanas de estrada.` : `Você paga ${s.f} florins aqui. Lá, seu amigo recebe <b>${fmt(Math.round(l))} moedas</b>. A taxa custou ${fmt(Math.round(s.f * s.t / 100 * 10) / 10)} florins: é o preço de dormir tranquilo.` };
  });
};
HW.numeros17 = function (el) {
  const V = [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']], rom = n => V.reduce((a, [v, t]) => { while (n >= v) { a += t; n -= v; } return a; }, '');
  cena(el, [{ id: 'm', r: 'Centenas', a: 0, b: 19, v: 12 }, { id: 'n', r: 'Resto', a: 0, b: 99, v: 2 }], s => {
    const n = Math.max(1, s.m * 100 + s.n), r = rom(n), d = String(n), nm = ['unidades', 'dezenas', 'centenas', 'milhares']; let g = R(0, 0, 360, 200, '#F7EFD9') + T(180, 28, 'Roma', { fs: 13 }) + T(180, 60, r, { fs: Math.min(28, 330 / r.length * 1.35) }) + Ln(20, 78, 340, 78, '#CDB98A', 1.5) + T(180, 98, 'Índia, árabes, Fibonacci', { fs: 13 });
    d.split('').forEach((c, i) => { const x = 180 + (i - (d.length - 1) / 2) * 72; g += R(x - 30, 108, 60, 52, '#fff', { s: NV, w: 1.6, r: 8 }) + T(x, 146, c, { fs: 32, c: c == '0' ? VM : AZ }) + T(x, 180, nm[d.length - 1 - i], { fs: 11.5, w: 500 }); });
    return { f: [360, 200, g], n: `<b>${r.length}</b> ${r.length > 1 ? 'letras' : 'letra'} contra <b>${d.length}</b> ${d.length > 1 ? 'algarismos' : 'algarismo'}. ` + (d.includes('0') ? 'Olhe o zero em vermelho: ele guarda o lugar vazio. Roma não tinha isso.' : 'Cada algarismo vale pelo lugar onde está.') };
  });
};
HW.pao17 = function (el) {
  cena(el, [{ id: 't', r: 'Trigo (saco)', a: 2, b: 20, v: 4 }], s => {
    const p = Math.round(4800 / s.t), k = Math.sqrt(p / 2400); let g = R(0, 0, 360, 170, '#F1E4CF') + R(0, 134, 360, 36, '#A9713C') + `<ellipse cx="130" cy="${134 - 44 * k}" rx="${92 * k}" ry="${44 * k}" fill="#D9A15A" stroke="${NV}" stroke-width="2"/>` + [-.4, 0, .4].map(d => `<path d="M${130 + d * 92 * k - 8 * k} ${134 - 62 * k} l${16 * k} ${26 * k}" stroke="#8E5A2A" stroke-width="${4 * k + 1}" stroke-linecap="round"/>`).join('');
    g += C(300, 92, 22, '#D9A441', NV, 2) + T(300, 99, '1', { fs: 20 }) + T(300, 50, 'preço do pão', { fs: 13 }) + T(130, 158, fmt(p) + ' g', { fs: 17, c: '#fff' });
    return { f: [360, 170, g], n: `Saco de trigo a <b>${s.t} moedas</b>: o pão continua custando 1 e pesa <b>${fmt(p)} g</b>. ` + (s.t <= 4 ? 'Ano de fartura.' : s.t <= 9 ? 'Já dá para notar na mão.' : 'Anos como 1315: a mesma moeda compra quase nada.') + ' <span class="muted">Números inventados; a regra é real.</span>' };
  });
};
HW.safra = function (el) {
  cena(el, [{ id: 'c', r: 'Chuva', op: ['normal', 'demais', 'demais, 3 anos'], v: 0 }, { id: 'p', r: 'Pessoas em casa', a: 3, b: 9, v: 5 }, { id: 'r', r: 'Renda ao senhor', a: 0, b: 8, v: 4, u: 'sacos' }], s => {
    const Y = [[4, 4, 4], [2, 4, 4], [2, 2, 1.5]][s.c]; let sem = 6, res = 2, out = [], fome = 0;
    Y.forEach(y => { const col = Math.round(sem * y), d = res + col - s.r, com = s.p * 2; let q = Math.min(com, Math.max(0, d - 3)), sob = Math.max(0, d - q); fome += com - q; const ns = Math.min(6, sob); res = sob - ns; sem = ns; out.push([col, q, com, ns]); });
    let g = R(0, 0, 360, 200, '#F4F1E8'); out.forEach((o, i) => { const x = 22 + i * 114; g += T(x + 46, 22, 'ano ' + (i + 1), { fs: 13 }) + [['colheu', o[0], '#D9A441', 24], ['comeu', o[1], VD, 24], ['semente', o[3], AZ, 24]].map((b, j) => R(x + j * 31, 160 - Math.min(b[3], b[1]) * 5, 24, Math.min(b[3], b[1]) * 5, b[2]) + T(x + 12 + j * 31, 154 - Math.min(b[3], b[1]) * 5, b[1], { fs: 12 })).join('') + Ln(x - 4, 160, x + 92, 160, NV, 1.6); });
    g += [['colheu', '#D9A441'], ['comeu', VD], ['guardou semente', AZ]].map((b, i) => R(30 + i * 95, 176, 12, 12, b[1]) + T(47 + i * 95, 186, b[0], { a: 'start', fs: 11.5 })).join('');
    return { f: [360, 200, g], n: (fome <= 0 ? '<b>Ninguém passou fome.</b> ' : `<b>Faltaram ${fome} sacos de comida</b> em três anos. `) + (out[2][3] < 6 ? 'E a semente acabou ou minguou: o quarto ano já começa perdido.' : 'Há semente para continuar.') + (s.r > 0 && fome > 0 ? ' Experimente baixar a renda do senhor.' : '') + ' <span class="muted">Modelo simples: cada pessoa come 2 sacos por ano, e a família tenta salvar 3 de semente.</span>' };
  });
};
HW.mapat17 = function (el, p) {
  cena(el, [{ id: 'y', r: 'Ano', a: p.ini, b: p.fim, v: p.v, st: p.st, fmt: v => '' + v }], s => {
    const on = p.pts.filter(c => c[3] <= s.y), nv = on.filter(c => c[3] == s.y);
    return { f: [p.svg[0], p.svg[1], p.svg[2] + on.map(c => C(c[1], c[2], c[3] == s.y ? 9 : 6.5, c[3] == s.y ? LR : VM, '#fff', 1.6)).join('') + R(p.svg[0] - 66, p.svg[1] - 32, 58, 24, '#fff', { r: 6 }) + T(p.svg[0] - 37, p.svg[1] - 15, s.y, { fs: 15 })], n: !on.length ? p.vazio : (nv.length ? `Chega a: <b>${nv.map(c => c[0]).join(', ')}</b>. ` : 'Nenhum ponto novo neste ano. ') + (on.length == p.pts.length ? p.cheio : `Pontos marcados: <b>${on.length}</b>.`) };
  });
};
HW.salario = function (el) {
  cena(el, [{ id: 'm', r: 'Mortos na peste', a: 0, b: 60, v: 0, st: 5, u: '%' }, { id: 'l', r: 'Lei', op: ['sem lei', 'salário congelado'], v: 0 }], s => {
    const viv = 20 - Math.round(s.m / 5), sal = Math.round(3 / Math.pow(1 - s.m / 100, 1.1) * 10) / 10, vag = 20 - viv; let g = R(0, 0, 360, 190, '#DDEBD0') + T(110, 20, '20 vagas na colheita', { fs: 13 });
    for (let i = 0; i < 20; i++) { const x = 28 + i % 10 * 22, y = 72 + Math.floor(i / 10) * 60, on = i < viv; g += on ? Pg([[x - 8, y + 26], [x - 5, y], [x + 5, y], [x + 8, y + 26]], ['#8E5A2A', '#2457D6', '#1F7A5C'][i % 3], NV, 1.2) + C(x, y - 7, 6, '#E9C9A6', NV, 1.2) : R(x - 8, y - 12, 16, 38, 'none', { s: '#8FA37F', w: 1.6, r: 4 }); }
    const pg = s.l ? 3 : sal; g += R(262, 24, 84, 150, '#fff', { s: '#C9D0DA', r: 8 }) + T(304, 44, 'por dia', { fs: 12 }) + Array.from({ length: Math.round(pg) }, (_, i) => `<ellipse cx="304" cy="${160 - i * 9}" rx="20" ry="7" fill="#D9A441" stroke="${NV}" stroke-width="1.2"/>`).join('') + T(304, 66, fmt(pg), { fs: 18, c: s.l ? VM : VD });
    return { f: [360, 190, g], n: (s.m == 0 ? 'Muita gente para poucas vagas: quem reclama é trocado por outro.' : `Faltam <b>${vag}</b> trabalhadores. ` + (s.l ? `A lei manda pagar 3. Mas valeriam <b>${fmt(sal)}</b>. O trabalhador foge para quem paga por fora.` : `O salário sobe para <b>${fmt(sal)}</b>. E o senhor precisa pedir por favor.`)) + ' <span class="muted">Modelo simplificado: os preços também mudavam.</span>' };
  });
};
HW.quarentena = function (el) {
  const D = [['peste', 7, 'Costuma aparecer em 1 a 7 dias.'], ['Covid-19', 14, 'Quase sempre aparece em até 14 dias.'], ['varíola', 19, 'Podia levar de 7 a 19 dias.']];
  cena(el, [{ id: 'd', r: 'Doença', op: D.map(x => x[0]), v: 0 }, { id: 'n', r: 'Dias de espera', a: 0, b: 40, v: 30 }], s => {
    const d = D[s.d], ok = s.n >= d[1]; let g = R(0, 0, 360, 170, '#CFE3F4'); for (let i = 1; i <= 40; i++) { const x = 20 + (i - 1) % 10 * 33, y = 18 + Math.floor((i - 1) / 10) * 34; g += R(x, y, 28, 28, i <= s.n ? (i <= d[1] ? LR : '#A9D5B5') : '#fff', { s: NV, r: 5 }) + T(x + 14, y + 19, i, { fs: 12.5 }); } g += R(20, 154, 11, 11, LR) + T(36, 164, 'a doença ainda pode aparecer', { a: 'start', fs: 11.5 }) + R(232, 154, 11, 11, '#A9D5B5') + T(248, 164, 'folga', { a: 'start', fs: 11.5 });
    return { f: [360, 170, g], n: `<b>${d[0][0].toUpperCase() + d[0].slice(1)}</b>. ${d[2]} ` + (s.n == 0 ? 'Sem espera, a doença entra pelo portão.' : ok ? `Com ${s.n} dias, quem estava doente já mostrou.${s.n > d[1] + 14 ? ' Sobra tempo: seguro, mas caro.' : ''}` : `Com ${s.n}, alguém ainda pode entrar doente sem saber.`) + ' <span class="muted">Ragusa: 30. Veneza: 40.</span>' };
  });
};
