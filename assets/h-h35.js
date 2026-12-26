// DidatiClick · História H35: simulações próprias (cha35, colonia35, bala35, cerco35, voto35, terra35, congresso35, painel35, dilema35)
HW.cha35 = function (el) {
  cena(el, [{ id: 't', r: 'Imposto', a: 0, b: 12, v: 3, u: ' pence' }, { id: 'f', r: 'Contrabandista cobra', a: 18, b: 36, v: 25, u: ' pence' }, { id: 'b', r: 'Gente no boicote', a: 0, b: 100, v: 30, st: 10, u: '%' }], s => {
    const p = 21 + s.t, v = Math.round((100 - s.b) * (p < s.f ? 1 : .15)), im = v * s.t; let g = R(0, 0, 360, 140, '#F4F1E8'); [['chá legal', p, AZ], ['contrabando', s.f, '#8E6338']].forEach((e, i) => { g += T(112, 32 + i * 34, e[0], { a: 'end', fs: 13 }) + R(120, 16 + i * 34, e[1] * 5, 22, e[2], { r: 3 }) + (i == 0 && s.t ? R(120 + 21 * 5, 16, s.t * 5, 22, VM, { r: 3 }) : '') + T(128 + e[1] * 5, 32 + i * 34, e[1], { a: 'start', fs: 13 }); }); for (let i = 0; i < 20; i++) g += C(30 + i * 15.8, 104, 6, i < Math.round(v / 5) ? VD : '#fff', NV, 1.2);
    return { f: [360, 140, g + T(180, 131, 'cada bola: 5 famílias que compram o chá legal', { fs: 11.5 })], n: `De cada 100 famílias, <b>${v}</b> compram o chá do rei: <b>${im} pence</b> de imposto. ` + (s.b >= 90 ? 'Boicote quase total: o chá apodrece no porto.' : s.t == 0 ? 'Sem imposto, sobra pouca briga.' : p < s.f ? 'Barato e tentador. É aí que mora a armadilha.' : 'Mais caro que o contrabando: ninguém quer.') + ' <span class="muted">Preço por libra. Modelo simplificado.</span>' };
  });
};
HW.colonia35 = function (el) {
  const D = [['Norte', 3, 'Barcos, vilas, oficinas. Poucos escravizados por casa, muitos navios negreiros no porto.'], ['Meio', 7, 'Trigo, línguas misturadas, portos grandes.'], ['Virgínia', 44, 'Tabaco. Terra de Washington e Jefferson.'], ['Carolina do Sul', 61, 'Arroz e anil. Mais escravizados que livres.']];
  cena(el, [{ id: 'k', r: 'Região', op: D.map(x => x[0]), v: 0 }], s => {
    const n = D[s.k][1]; let g = R(0, 0, 360, 162, '#F4F1E8'); for (let i = 0; i < 100; i++) { const x = 18 + (i % 20) * 17, y = 14 + Math.floor(i / 20) * 26, o = i < n; g += C(x, y, 4.6, o ? '#6B4028' : '#E9C9A6', NV, .9) + R(x - 5, y + 5, 10, 12, o ? VM : AZ, { r: 2 }); }
    return { f: [360, 162, g + T(180, 156, `${n} escravizados em cada 100`, { fs: 13.5 })], n: `<b>${D[s.k][0]}.</b> ${D[s.k][2]} <span class="muted">Contas de 1750, que incluem os poucos negros livres. Indígenas quase nunca eram contados.</span>` };
  });
};
HW.bala35 = function (el) {
  cena(el, [{ id: 'p', r: 'Chumbo da estátua', a: 500, b: 2000, v: 1800, st: 100, u: ' kg' }, { id: 'd', r: 'Some no caminho', a: 0, b: 80, v: 50, st: 10, u: '%' }, { id: 't', r: 'Soldados', a: 500, b: 5000, v: 2000, st: 500 }], s => {
    const k = s.p * (100 - s.d) / 100, b = Math.round(k * 44), c = Math.floor(b / s.t), n = Math.min(120, Math.round(b / 700)); let g = R(0, 0, 360, 140, '#F1DDB8') + R(18, 96, 60, 30, '#fff', { s: NV, w: 1.6 }) + R(18, 96 - k / 28, 60, k / 28, '#8E9AA8', { s: NV, w: 1.6 }) + T(48, 116, fmt(k) + ' kg', { fs: 12.5 }); for (let i = 0; i < n; i++) g += C(104 + (i % 20) * 12.6, 20 + Math.floor(i / 20) * 16, 5, '#5B6B7F', NV, .8);
    return { f: [360, 140, g + T(226, 130, 'cada bolinha: 700 balas', { fs: 12 })], n: `<b>${fmt(b)} balas</b>: ${c} para cada soldado. ` + (s.d > 60 ? 'Alguém escondeu meio rei no quintal.' : c < 10 ? 'Dura uma tarde.' : 'O rei volta, em pedaços, para os seus soldados.') + ' <span class="muted">44 balas por quilo. O total da época: 42 088.</span>' };
  });
};
HW.cerco35 = function (el) {
  cena(el, [{ id: 'f', r: 'Marinha francesa', op: ['não vem', 'fecha a baía'], v: 0 }, { id: 't', r: 'Soldados aliados', a: 4, b: 19, v: 8, u: ' mil' }, { id: 'd', r: 'Dias de cerco', a: 0, b: 30, v: 5 }], s => {
    const com = s.f ? Math.max(0, 100 - s.d * 5) : 100, fo = s.t > 7.5 ? Math.max(0, Math.round(100 - s.d * (s.t - 7) * .45)) : 100, r = s.f && (com < 20 || fo < 25) && s.t > 9; let g = R(0, 0, 360, 146, '#B8C48E') + `<path d="M210 0 Q190 70 230 146 H360 V0Z" fill="#7FB2D9" stroke="${NV}" stroke-width="1.5"/>` + C(196, 74, 20, r ? '#fff' : VM, NV, 2) + T(196, 79, r ? 'fim' : '7,5', { fs: 13, c: r ? NV : '#fff' }); const n = Math.round(s.t); for (let i = 0; i < n; i++) { const a = Math.PI * (.55 + .9 * i / Math.max(1, n - 1)); g += R(196 + 74 * Math.cos(a) - 5, 74 + 58 * Math.sin(a) - 5, 10, 10, AZ, { s: NV, w: 1 }); } const nav = (x, y, k) => `<path d="M${x - 14} ${y} h28 l-6 9 h-16z" fill="${k}" stroke="${NV}" stroke-width="1.2"/>` + Ln(x, y, x, y - 16, NV, 2) + R(x - 9, y - 15, 18, 9, '#fff', { s: NV, w: 1 }); if (s.f) [28, 62, 96, 128].forEach((y, i) => g += nav(284 + (i % 2) * 22, y, AZ)); else g += nav(270, 74, VM);
    return { f: [360, 146, g], n: `Comida dos ingleses: <b>${com}%</b>. Muralhas: <b>${fo}%</b>. ` + (r ? '<b>Rendição.</b> O império perde a guerra numa vila de tabaco.' : !s.f ? 'O mar está aberto: chegam pão e reforço.' : s.t < 9 ? 'Poucos para fechar a terra.' : 'O cerco aperta. Tenha paciência.') + ' <span class="muted">Os ingleses eram cerca de 7,5 mil. Modelo inventado.</span>' };
  });
};
HW.voto35 = function (el) {
  cena(el, [{ id: 'p', r: 'Exige propriedade', op: ['sim', 'não'], v: 0 }, { id: 'm', r: 'Mulheres votam', op: ['não', 'sim'], v: 0 }, { id: 'n', r: 'Negros e indígenas votam', op: ['não', 'sim'], v: 0 }], s => {
    let g = R(0, 0, 360, 160, '#F4F1E8'), c = 0; for (let i = 0; i < 100; i++) { const cr = i < 50, mu = i % 2, nb = i % 5 == 0, pr = i % 10 < 6, v = !cr && (!mu || s.m) && (!nb || s.n) && (pr || s.p); if (v) c++; const x = 18 + (i % 20) * 17, y = 13 + Math.floor(i / 20) * 26, h = cr ? 8 : 12; g += C(x, y + (cr ? 3 : 0), cr ? 3.4 : 4.6, nb ? '#7A4B2E' : '#E9C9A6', NV, .8) + R(x - (cr ? 3.6 : 5), y + (cr ? 7 : 5), cr ? 7 : 10, h, v ? LR : '#B9C0CC', { r: 2 }); }
    return { f: [360, 160, g + T(180, 154, `${c} votam por 100`, { fs: 13.5 })], n: (c < 20 ? '<b>“Nós, o povo”</b>, diz a lei. Conte de novo.' : c < 50 ? 'Abriu um pouco. Quem ainda espera lá fora?' : '<b>Todos os adultos.</b> Nos Estados Unidos, com garantia de lei, só em 1965.') + ' <span class="muted">As duas fileiras e meia de cima são crianças. Povo de modelo.</span>' };
  });
};
HW.terra35 = function (el) {
  const D = [['1763', 118, 'A linha do rei: colono não passa da serra. Milhares passam.'], ['1783', 178, 'No papel, tudo até o Mississippi é do novo país. Ninguém avisou os moradores.'], ['1830', 236, 'Uma lei manda expulsar os povos do leste. Milhares morrem na marcha.'], ['1890', 330, 'Restam reservas espalhadas, as manchas verdes.'], ['hoje', 330, 'Centenas de povos têm governo e terra reconhecidos. E processos na Justiça.']];
  cena(el, [{ id: 'k', r: 'Data', op: D.map(x => x[0]), v: 0 }], s => {
    const x = D[s.k][1], id = 'c35' + s.k, P = 'M20 24 Q120 10 214 30 L262 22 L330 34 L318 62 L296 78 L286 104 L268 130 L250 128 L206 130 L170 142 L120 126 L60 118 L26 92Z'; let g = R(0, 0, 360, 150, '#CFE0EC') + `<clipPath id="${id}"><path d="${P}"/></clipPath><path d="${P}" fill="#4E8B4A"/><g clip-path="url(#${id})">` + R(338 - x, 0, 360, 150, '#E6B98A') + '</g>' + `<path d="${P}" fill="none" stroke="${NV}" stroke-width="2"/><path d="M196 22 Q188 70 202 131" fill="none" stroke="${AZ}" stroke-width="3"/><path d="M284 40 L262 74 L238 112" fill="none" stroke="#7A5230" stroke-width="4" stroke-dasharray="3 3"/>` + T(178, 62, 'Mississippi', { fs: 11, a: 'end' }) + T(280, 116, 'Apalaches', { fs: 11, a: 'start' }); if (s.k > 2) [[70, 60, 9], [98, 88, 13], [120, 46, 8], [142, 92, 8], [52, 84, 6], [230, 46, 5], [276, 48, 4]].forEach(e => g += C(e[0], e[1], e[2], '#4E8B4A', NV, 1));
    return { f: [360, 150, g], n: `<b>${D[s.k][0]}.</b> ${D[s.k][2]} <span class="muted">Verde: terras sob controle indígena. Mapa muito simplificado; Espanha e França também diziam ser donas do oeste.</span>` };
  });
};
HW.congresso35 = function (el) {
  cena(el, [{ id: 'l', r: 'Livres', a: 60, b: 480, v: 180, st: 30, u: ' mil' }, { id: 'e', r: 'Escravizados', a: 0, b: 300, v: 200, st: 50, u: ' mil' }, { id: 'r', r: 'Cada escravizado conta', op: ['nada', 'três quintos', 'inteiro'], v: 1 }], s => {
    const c = s.l + s.e * [0, .6, 1][s.r], d = Math.floor(c / 30), b = Math.floor(s.l / 30); let g = R(0, 0, 360, 128, '#F4F1E8'); for (let i = 0; i < d; i++) g += R(16 + (i % 13) * 25.5, 14 + Math.floor(i / 13) * 48, 19, 24, i < b ? AZ : LR, { s: NV, w: 1.3, r: 3 }) + R(13 + (i % 13) * 25.5, 32 + Math.floor(i / 13) * 48, 25, 9, i < b ? AZ : LR, { s: NV, w: 1.3, r: 2 });
    return { f: [360, 128, g + T(180, 122, `${d} cadeiras de deputado`, { fs: 13.5 })], n: `Contam <b>${fmt(c)} mil</b>. ` + (d > b ? `As cadeiras laranja, <b>${d - b}</b>, vêm de gente que não vota. Quem senta nelas é o senhor.` : 'Só os livres dão cadeiras.') + ' <span class="muted">Um deputado a cada 30 mil.</span>' };
  });
};
HW.painel35 = function (el) {
  const O = ['não', 'sim'];
  cena(el, [{ id: 'a', r: 'Washington, 1º presidente', op: O, v: 1 }, { id: 'b', r: 'Escravizou pessoas nesta casa', op: O, v: 0 }, { id: 'c', r: 'Os nove nomes', op: O, v: 0 }, { id: 'd', r: 'A fuga de Ona Judge', op: O, v: 0 }, { id: 'e', r: 'Libertou os seus em testamento', op: O, v: 1 }], s => {
    const F = [[s.a, 'presidente'], [s.b, 'escravidão'], [s.c, 'nove nomes'], [s.d, 'a fuga'], [s.e, 'testamento']], n = F.filter(f => f[0]).length; let g = R(0, 0, 360, 120, '#B4573A'); F.forEach((f, i) => { const x = 8 + i * 70; g += R(x, 20, 64, 74, f[0] ? '#FBF3D6' : '#9A4A30', { s: NV, w: 1.4 }) + (f[0] ? T(x + 32, 61, f[1], { fs: 10.5 }) : T(x + 32, 64, '?', { fs: 20, c: '#F1C9B4' })); });
    const t = n == 5 ? '<b>A história inteira incomoda e ensina.</b>' : !n ? 'Uma parede vazia. Também é escolha.' : s.e && !s.b ? 'Libertou quem? O visitante sai confuso: ninguém contou que havia escravizados.' : s.a && !s.b && !s.c && !s.d ? 'Um grande homem, uma bela casa. E um silêncio enorme.' : s.b && !s.c && !s.d ? 'Fala-se de escravidão, sem nenhum rosto.' : !s.a ? 'Sem dizer quem morava ali, a fuga perde metade do sentido.' : 'Está quase. O que ainda falta?';
    return { f: [360, 120, g], n: `${n} de 5 painéis. ${t} <span class="muted">Todos os cinco fatos são verdadeiros. Mentir por omissão é possível.</span>` };
  });
};
HW.dilema35 = function (el, p) {
  cena(el, [{ id: 'q', r: 'Caso', op: p.casos.map(x => x[0]), v: 0 }, { id: 'v', r: 'Seu peso', a: 0, b: 10, v: 5, fmt: v => v < 5 ? 'lado A' : v > 5 ? 'lado B' : 'em dúvida' }], s => {
    const c = p.casos[s.q], a = (s.v - 5) * 3.2 * Math.PI / 180, L = 120, dx = L * Math.cos(a), dy = L * Math.sin(a), pr = (x, y, t, k) => Ln(x, y, x - 24, y + 42, NV, 1.4) + Ln(x, y, x + 24, y + 42, NV, 1.4) + `<path d="M${x - 32} ${y + 42} Q${x} ${y + 66} ${x + 32} ${y + 42}Z" fill="${k}" stroke="${NV}" stroke-width="1.6"/>` + T(x, y + 56, t, { fs: 13, c: '#fff' });
    return { f: [360, 150, R(0, 0, 360, 150, '#F4F1E8') + Ln(180, 40, 180, 136, '#7A5230', 6) + Ln(148, 138, 212, 138, '#7A5230', 6) + Ln(180 - dx, 40 - dy, 180 + dx, 40 + dy, '#7A5230', 5) + C(180, 40, 6, '#D9A441', NV, 1.5) + pr(180 - dx, 40 - dy, 'A', AZ) + pr(180 + dx, 40 + dy, 'B', LR)], n: `<b>${c[1]}</b><br><b style="color:${AZ}">A.</b> ${c[2]}<br><b style="color:#B4570A">B.</b> ${c[3]}<br><span class="muted">Não há gabarito. Diga o seu lado e o argumento do outro que mais incomoda você.</span>` };
  });
};
