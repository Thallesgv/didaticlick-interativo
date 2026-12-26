// DidatiClick · História H25: simulações próprias (corte25, alianca25, mapa25, contagio25, redes25, baia25, censo25, dilema25)
HW.corte25 = function (el) {
  cena(el, [{ id: 'm', r: 'Machado', op: ['de pedra', 'de ferro'], v: 0 }, { id: 'n', r: 'Pessoas', a: 40, b: 400, v: 200, st: 20 }, { id: 'd', r: 'Mata a', a: 1, b: 15, v: 4, u: 'km' }], s => {
    const cort = s.m ? .5 : 3, ida = s.d * 2 / 4, h = cort + ida * 2, dia = Math.floor(s.n * 8 / h), dias = Math.ceil(5000 / dia), k = Math.min(1, 15 / dias); let g = R(0, 0, 360, 130, '#CFE3F4') + R(0, 92, 360, 38, '#E9D3A0') + R(276, 78, 84, 52, '#5EA0DA');
    const x0 = 250 - s.d * 15; for (let i = 0; i < 4; i++) g += R(x0 - 22 - i * 16 + 4, 62, 5, 34, '#7A5230') + C(x0 - 16 - i * 16, 54, 13, i % 2 ? '#5F9E58' : '#4E8B4A', NV, 1);
    g += Ln(x0, 104, 262, 104, NV, 1.6, '5 5') + T((x0 + 262) / 2, 122, s.d + ' km', { fs: 13 }) + `<path d="M280 88 H346 L336 112 H292Z" fill="#7A5230" stroke="${NV}" stroke-width="1.5"/>` + R(312, 26, 3, 62, '#5B3A1E') + `<path d="M296 34 Q330 40 330 74 L298 74Z" fill="#fff" stroke="${NV}" stroke-width="1.2"/>` + R(24, 14, 200, 16, '#fff', { r: 4, s: NV, w: 1 }) + R(24, 14, 200 * k, 16, '#B4462E', { r: 4 }) + T(124, 26, 'carga em 15 dias', { fs: 11, c: k > .5 ? '#fff' : NV });
    return { f: [360, 130, g], n: `Cada tora custa umas ${fmt(Math.round(h * 10) / 10)} horas de trabalho. Chegam <b>${fmt(dia)} toras por dia</b>; o porão enche em <b>${dias} dias</b>. ` + (dias <= 15 ? 'Tão rápido quanto a Bretoa.' : s.m ? 'A Bretoa levou 15 dias.' : 'Com pedra, a nau apodrece esperando. Agora se entende o valor do ferro.') + ' <span class="muted">Horas supostas, para comparar: 3 h para derrubar e cortar com pedra, meia hora com ferro, dois carregadores por tora.</span>' };
  });
};
HW.alianca25 = function (el) {
  cena(el, [{ id: 'c', r: 'Casamentos', a: 0, b: 8, v: 1 }, { id: 'h', r: 'Homens por aldeia', a: 50, b: 400, v: 250, st: 50 }, { id: 'o', r: 'Obrigações', op: ['cumpre', 'esquece'], v: 0 }], s => {
    const al = s.c * (s.o ? 1 : 1) + (s.o ? 0 : Math.floor(s.c * 1.5)), at = s.o ? Math.ceil(al / 3) : al; let g = R(0, 0, 360, 176, '#DDE9CF'); const tot = 20;
    for (let i = 0; i < tot; i++) { const a = i / tot * 2 * Math.PI - Math.PI / 2, x = 180 + 152 * Math.cos(a), y = 88 + 68 * Math.sin(a), on = i < at, sab = i < al; if (sab) g += Ln(180, 88, x, y, on ? VD : VM, on ? 2.4 : 1.4, on ? '' : '4 4'); g += `<path d="M${x - 12} ${y + 8} Q${x - 12} ${y - 9} ${x} ${y - 9} Q${x + 12} ${y - 9} ${x + 12} ${y + 8}Z" fill="${on ? '#D9A441' : sab ? '#C98A7A' : '#E6E2D2'}" stroke="${sab ? NV : '#B9B59F'}" stroke-width="1.2"/>`; }
    g += C(180, 88, 17, '#fff', NV, 1.6) + T(180, 93, 'você', { fs: 12 });
    return { f: [360, 176, g], n: s.c == 0 ? 'Sem parente, sem ninguém. Um náufrago com fome.' : `${s.c} ${s.c > 1 ? 'casamentos ligam' : 'casamento liga'} você a ${al} ${al > 1 ? 'aldeias' : 'aldeia'}. ` + (s.o ? `Mas você faltou à roça e à guerra: só ${at} ${at > 1 ? 'atendem' : 'atende'}. ` : '') + `Chamado de guerra: <b>${fmt(at * s.h)} homens</b>. ` + (at * s.h >= 5000 ? 'É o número que se contava de João Ramalho!' : 'De Ramalho, contavam-se 5 000.') + ' <span class="muted">Modelo inventado: cada sogro traz também cunhados de outras aldeias. Muitas esposas não puderam escolher.</span>' };
  });
};
HW.mapa25 = function (el, p) {
  const cd = (q, t) => C(q[0], q[1], 4, NV, '#fff', 1.3) + T(q[0] + 7, q[1] + 4, t, { fs: 11.5, a: 'start' });
  cena(el, [{ id: 'm', r: 'Linhas', op: ['de 1854', 'de 2013'], v: 0 }, { id: 'o', r: 'Olhar', op: ['do rei', 'de quem vivia ali'], v: 0 }], s => {
    let g = '<g transform="translate(40,0)">' + p.base; const c = s.m ? VD : VM, L = (x1, y1, x2, y2) => Ln(x1, y1, x2, y2, c, s.o ? 1.2 : 2.4, s.o ? '3 4' : '');
    g += Ln(p.tor, 0, p.tor, p.h, NV, 1.6, '6 4');
    p.n.forEach(q => { g += s.m ? L(q[0], q[1], q[0], p.y0) : L(p.tor, q[1], q[0], q[1]); });
    p.l.forEach(q => { g += L(p.tor, q[1], q[0], q[1]); });
    p.s.forEach((q, i) => { if (s.m) { const d = Math.min(34, q[0] - p.tor); g += d > 4 ? L(q[0], q[1], q[0] - d, q[1] - d) + (q[0] - d > p.tor + 2 ? L(q[0] - d, q[1] - d, p.tor, q[1] - d) : '') : ''; } else if (q[0] > p.tor) g += L(p.tor, q[1], q[0], q[1]); });
    g += s.o ? p.nn.map(n => `<ellipse cx="${n[0]}" cy="${n[1]}" rx="${n[2].length * 3.1 + 6}" ry="10" fill="#BFE0B4" stroke="${VD}"/>` + T(n[0], n[1] + 4, n[2], { fs: 10.5 })).join('') : cd(p.pe, 'Olinda') + cd(p.ba, 'Salvador') + cd(p.sv, 'São Vicente');
    return { f: [340, p.h, g + '</g>'], n: (s.m ? '<b>Versão de 2013:</b> de pé no norte, inclinadas no sul.' : '<b>Versão de 1854:</b> todas deitadas. Repare no norte: faixas finíssimas, quase dentro do mar.') + ' ' + (s.o ? 'Com os povos no mapa, as linhas viram o que eram: promessa em papel.' : 'A linha tracejada é a de Tordesilhas.') + ' <span class="muted">Limites e povos em esquema.</span>' };
  });
};
HW.contagio25 = function (el) {
  const rnd01 = (i, j, d) => { const x = Math.sin(i * 12.9898 + j * 78.233 + d * 37.719) * 43758.5453; return x - Math.floor(x); };
  const N = 60, pos = [[], []]; for (let i = 0; i < N; i++) { const a = i * 2.39996, r = 9.2 * Math.sqrt(i + .5); pos[1].push([180 + r * Math.cos(a) * 1.15, 82 + r * Math.sin(a) * .95]); const g = i % 6, k = Math.floor(i / 6), b = k * 2.39996, q = 7 * Math.sqrt(k + .5); pos[0].push([[48, 38], [180, 32], [312, 40], [54, 122], [184, 128], [310, 120]][g].map((v, z) => v + q * (z ? Math.sin(b) : Math.cos(b)))); }
  const sim = m => { const P = pos[m], t0 = P.map(() => -1); t0[0] = 0; const H = [t0.slice()]; for (let d = 1; d <= 60; d++) { P.forEach((p, i) => { if (t0[i] < 0) for (let j = 0; j < N; j++) if (t0[j] >= 0 && d - t0[j] > 7 && d - t0[j] < 19 && Math.hypot(p[0] - P[j][0], p[1] - P[j][1]) < (m ? 34 : 20) && rnd01(i, j, d) < .05) { t0[i] = d; break; } }); if (!m && d % 25 == 0) { const i = d / 25; if (t0[i] < 0) t0[i] = d; } H.push(t0.slice()); } return H; }, S = [sim(0), sim(1)];
  cena(el, [{ id: 'm', r: 'Casas', op: ['espalhadas', 'juntas'], v: 1 }, { id: 'd', r: 'Dia', a: 0, b: 60, v: 0 }], s => {
    const t = S[s.m][s.d]; let g = R(0, 0, 360, 164, '#DDE9CF'), dn = 0, mo = 0; if (s.m) g += `<ellipse cx="180" cy="82" rx="92" ry="78" fill="#E3CC9A"/>`; else [[48, 38], [180, 32], [312, 40], [54, 122], [184, 128], [310, 120]].forEach(c => { g += `<ellipse cx="${c[0]}" cy="${c[1]}" rx="33" ry="30" fill="#E3CC9A"/>`; });
    pos[s.m].forEach((p, i) => { const e = t[i] < 0 ? 0 : s.d - t[i] < 19 ? 1 : i % 3 ? 2 : 3; dn += e > 0; mo += e == 3; g += C(p[0], p[1], 4.6, ['#1F7A5C', '#F0781E', '#8CB8E0', '#2A2A2A'][e], NV, 1); });
    return { f: [360, 164, g], n: `Dia ${s.d}: já adoeceram <b>${dn} de ${N}</b>; morreram <b>${mo}</b>. ` + (s.m ? 'Tudo perto: igreja, água, vizinho.' : 'Grupos distantes: a doença custa a pular de um para outro.') + ' <span class="muted">Verde: saudável. Laranja: doente. Azul: curado. Preto: morto. Modelo simples; nele, uma pessoa em cada três doentes morre.</span>' };
  });
};
HW.redes25 = function (el) {
  const P = { t: [90, 40, 'tamoios'], f: [90, 126, 'franceses'], p: [270, 126, 'portugueses'], m: [310, 40, 'temiminós'], q: [214, 40, 'tupiniquins'] }, E = [['t', 'f', 1, 'Trocam pau-brasil por ferro e armas. Têm o mesmo inimigo.'], ['t', 'p', 0, 'Os portugueses caçam gente para os engenhos.'], ['t', 'm', 0, 'Rivais antigos na baía. Os temiminós tinham sido expulsos.'], ['t', 'q', 0, 'Vizinhos em guerra desde antes de Cabral.'], ['p', 'q', 1, 'Casamentos e alianças, como a de Tibiriçá.'], ['p', 'm', 1, 'Querem voltar para a Guanabara.'], ['f', 'p', 0, 'Disputam a costa e o comércio da madeira.']];
  cena(el, [{ id: 'g', r: 'Grupo', op: ['tamoios', 'franceses', 'portugueses', 'temiminós', 'tupiniquins'], v: 0 }], s => {
    const k = 'tfpmq'[s.g]; let g = R(0, 0, 360, 166, '#F4F1E8'), n = ''; E.forEach(e => { const on = e[0] == k || e[1] == k, a = P[e[0]], b = P[e[1]]; g += Ln(a[0], a[1], b[0], b[1], on ? (e[2] ? VD : VM) : '#CFCBBB', on ? 4 : 1.4, e[2] ? '' : '7 5'); if (on) n += `<br><b style="color:${e[2] ? VD : VM}">${e[2] ? 'Aliados' : 'Inimigos'}: ${P[e[0] == k ? e[1] : e[0]][2]}.</b> ${e[3]}`; });
    for (const i in P) { const q = P[i], w = q[2].length * 7.4 + 18; g += R(q[0] - w / 2, q[1] - 14, w, 28, i == k ? '#F6C445' : '#fff', { r: 14, s: NV, w: 1.6 }) + T(q[0], q[1] + 5, q[2], { fs: 13 }); }
    return { f: [360, 166, g], n: `<b>${P[k][2][0].toUpperCase() + P[k][2].slice(1)}.</b>` + n };
  });
};
HW.baia25 = function (el) {
  const F = [[1550, 'Tamoios em quase toda a baía. Temiminós numa ilha, cercados.'], [1555, 'Villegagnon ergue um forte numa ilha. Os tamoios comerciam com ele.'], [1560, 'Mem de Sá destrói o forte e vai embora. Franceses se escondem nas aldeias.'], [1565, 'Estácio de Sá funda a cidade na entrada da baía, com aliados indígenas.'], [1567, 'Batalha de Uruçumirim. Franceses e tamoios são vencidos.'], [1573, 'Arariboia recebe terras do outro lado: nasce Niterói.']];
  cena(el, [{ id: 'k', r: 'Ano', op: F.map(x => x[0] + ''), v: 0 }], s => {
    const y = F[s.k][0]; let g = R(0, 0, 360, 210, '#D9C894') + `<path d="M150 210 L160 176 Q150 160 128 150 Q112 120 84 96 Q74 50 130 26 Q190 4 244 24 Q286 52 262 98 Q230 120 216 150 Q196 164 196 178 L214 210Z" fill="#8CC5EC" stroke="${NV}" stroke-width="1.6"/>` + `<ellipse cx="160" cy="56" rx="20" ry="9" fill="#D9C894" stroke="${NV}"/>` + C(168, 144, 5, '#D9C894', NV, 1.2) + T(180, 204, 'mar', { fs: 12 }) + T(172, 90, 'baía', { fs: 13 });
    const B = (x, yy, t, c, tc) => R(x - t.length * 3.6 - 8, yy - 11, t.length * 7.2 + 16, 22, c, { r: 11, s: NV, w: 1.3 }) + T(x, yy + 4.5, t, { fs: 12, c: tc || '#fff' });
    if (y < 1567) g += B(56, 128, 'tamoios', '#B4693C') + B(306, 60, 'tamoios', '#B4693C') + B(300, 136, 'tamoios', '#B4693C');
    if (y < 1555) g += B(160, 38, 'temiminós', '#D9A441', NV); if (y == 1555) g += B(212, 128, 'franceses', '#2457D6'); if (y == 1560 || y == 1565) g += B(64, 100, 'franceses', '#2457D6');
    if (y == 1565) g += B(100, 186, 'portugueses', VD) + B(290, 186, 'aliados', '#D9A441', NV); if (y >= 1567) g += B(66, 142, 'Rio', VD) + B(56, 116, 'portugueses', VD); if (y == 1573) g += B(292, 140, 'temiminós', '#D9A441', NV) + T(292, 166, 'Niterói', { fs: 13 }); if (y == 1567) g += B(70, 90, 'temiminós', '#D9A441', NV);
    return { f: [360, 210, g], n: `<b>${y}.</b> ${F[s.k][1]} <span class="muted">Mapa em esquema, com posições aproximadas.</span>` };
  });
};
HW.censo25 = function (el) {
  const D = [['1500', 3000000, 'Ninguém contou. As estimativas vão de 1 a 11 milhões; a barra usa 3 milhões, só para comparar.'], ['1991', 294148, 'Primeira vez que o Censo trouxe a opção “indígena” para todo o país.'], ['2000', 734127, 'Mais do que o dobro em nove anos. Muita gente das cidades se declarou.'], ['2010', 896917, 'O Censo pergunta também a etnia e a língua: 305 e 274.'], ['2022', 1694836, '391 etnias, 295 línguas. Mais da metade vive fora das terras indígenas.']];
  cena(el, [{ id: 'k', r: 'Ano', op: D.map(x => x[0]), v: 0 }], s => {
    let g = R(0, 0, 360, 170, '#F4F1E8'); D.forEach((d, i) => { const h = d[1] / 3e6 * 118; g += R(22 + i * 66, 142 - h, 48, h, i == s.k ? '#F0781E' : i ? '#1F7A5C' : '#BFD8C8', { r: 3, s: NV, w: 1.2 }) + T(46 + i * 66, 160, d[0], { fs: 13 }); });
    const d = D[s.k]; return { f: [360, 170, g], n: `<b>${s.k ? '' : 'cerca de '}${fmt(d[1])} pessoas.</b> ${d[2]}` + (s.k == 0 ? ' Depois, epidemias, guerras e escravização derrubaram a conta por séculos.' : '') };
  });
};
HW.dilema25 = function (el, p) {
  cena(el, [{ id: 'q', r: 'Caso', op: p.casos.map(x => x[0]), v: 0 }, { id: 'v', r: 'Seu peso', a: 0, b: 10, v: 5, fmt: v => v < 5 ? 'lado A' : v > 5 ? 'lado B' : 'em dúvida' }], s => {
    const c = p.casos[s.q], a = (s.v - 5) * 3.2 * Math.PI / 180, L = 120, dx = L * Math.cos(a), dy = L * Math.sin(a), pr = (x, y, t, k) => Ln(x, y, x - 24, y + 42, NV, 1.4) + Ln(x, y, x + 24, y + 42, NV, 1.4) + `<path d="M${x - 32} ${y + 42} Q${x} ${y + 66} ${x + 32} ${y + 42}Z" fill="${k}" stroke="${NV}" stroke-width="1.6"/>` + T(x, y + 56, t, { fs: 13, c: '#fff' });
    return { f: [360, 150, R(0, 0, 360, 150, '#F4F1E8') + Ln(180, 40, 180, 136, '#7A5230', 6) + Ln(148, 138, 212, 138, '#7A5230', 6) + Ln(180 - dx, 40 - dy, 180 + dx, 40 + dy, '#7A5230', 5) + C(180, 40, 6, '#D9A441', NV, 1.5) + pr(180 - dx, 40 - dy, 'A', AZ) + pr(180 + dx, 40 + dy, 'B', LR)], n: `<b>${c[1]}</b><br><b style="color:${AZ}">A.</b> ${c[2]}<br><b style="color:#B4570A">B.</b> ${c[3]}<br><span class="muted">Não há gabarito. Diga o seu lado e o argumento do outro que mais incomoda você.</span>` };
  });
};
