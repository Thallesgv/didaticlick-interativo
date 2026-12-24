// DidatiClick · História H23: simulações próprias (exercito23, traduz23, cerco23, quarto23, epid23, pop23, arauco23, penacho23, dilema23)
HW.exercito23 = function (el) {
  cena(el, [{ id: 'a', r: 'Aliados', a: 0, b: 150, v: 60, st: 10, fmt: v => v ? v + ' mil' : 'nenhum' }], s => {
    const al = s.a, tot = 200; let g = R(0, 0, 360, 170, '#F6EBD2');
    for (let i = 0; i < 160; i++) { const x = 14 + i % 20 * 17.4, y = 18 + Math.floor(i / 20) * 19, on = i == 0 || i <= al; g += C(x, y - 4, 3.4, on ? (i == 0 ? '#8E9AA8' : '#B9764A') : 'none', on ? NV : '#CDBE98', 1) + `<path d="M${x - 4.5} ${y + 8} l2 -8 h5 l2 8z" fill="${on ? (i == 0 ? '#8E9AA8' : '#1F7A5C') : 'none'}" stroke="${on ? NV : '#CDBE98'}" stroke-width="1"/>`; }
    const p = 900 / (900 + al * 1000) * 100;
    return { f: [360, 170, g], n: `Cada boneco vale <b>mil pessoas</b>. Um cinza: os 900 espanhóis. Verdes: ${al ? al + ' mil aliados indígenas' : 'nenhum aliado'}. ` + (al < 20 ? 'Sozinhos na cidade de talvez 200 mil pessoas? Foram expulsos.' : `Espanhóis no total: <b>${p.toFixed(1).replace('.', ',')}%</b>. `) + (al >= 100 ? 'Cortés escreveu ao rei que eram mais de 150 mil no dia da queda. Ainda dá para chamar de “exército de Cortés”?' : '') };
  });
};
HW.traduz23 = function (el) {
  const F = [['“Venho em paz.”', ['Ele diz que vem em paz.', 'Ele diz: paz. Mas a mão está na espada.', 'Ele diz que ainda não quer guerra.']], ['“Meu rei é o maior do mundo.”', ['O rei dele é o maior do mundo.', 'O rei dele mora longe, depois do mar.', 'Ele serve a alguém. Não manda sozinho.']], ['“Tenho uma doença do coração que só o ouro cura.”', ['Ele adoece por ouro.', 'Ele quer ouro. Muito.', 'Escondam o ouro.']]];
  cena(el, [{ id: 'f', r: 'Cortés diz', op: F.map(x => x[0]), v: 0 }, { id: 'm', r: 'Ela traduz', op: ['ao pé da letra', 'explicando', 'avisando'], v: 0 }], s => {
    const cx = [44, 134, 226, 316], nm = ['Cortés', 'Aguilar', 'Malintzin', 'enviado'], lg = ['castelhano', 'maia', 'náuatle'], co = ['#8E9AA8', '#7A6A4E', '#B4232A', '#1F7A5C']; let g = R(0, 0, 360, 130, '#F1DDB5');
    cx.forEach((x, i) => { g += C(x, 64, i == 2 ? 15 : 11, i > 1 ? '#B9764A' : '#E9C9A6', NV, 1.4) + `<path d="M${x - 16} 106 L${x - 9} ${i == 2 ? 80 : 76} H${x + 9} L${x + 16} 106Z" fill="${co[i]}" stroke="${NV}" stroke-width="1.4"/>` + T(x, 122, nm[i], { fs: 12 }); if (i < 3) g += Ln(x + 20, 44, x + 64, 44, LR, 2.4) + Pg([[x + 72, 44], [x + 62, 39], [x + 62, 49]], LR) + T(x + 45, 32, lg[i], { fs: 11 }); });
    return { f: [360, 130, g], n: `Cortés: ${F[s.f][0]}<br>O enviado escuta: <b>“${F[s.f][1][s.m]}”</b><br>` + ['Fiel às palavras. Mas palavra solta explica pouco.', 'Ela ajuda o outro a entender. Já escolheu o que contar.', 'Agora ela tem lado. E Cortés nem percebe.'][s.m] + ' <span class="muted">Respostas imaginadas; a frase do ouro é contada pelo cronista Gómara.</span>' };
  });
};
HW.cerco23 = function (el) {
  cena(el, [{ id: 'a', r: 'Aqueduto', op: ['cortado', 'funcionando'], v: 0 }, { id: 'c', r: 'Canoas que furam o cerco', a: 0, b: 100, v: 30, st: 10, u: '%' }, { id: 'p', r: 'Doentes', a: 0, b: 60, v: 30, st: 10, u: '%' }], s => {
    const d = Math.round(Math.min(365, (s.a ? 1.7 : 1) * 60 * (1 + s.c / 100 * 1.6) * (1 - s.p / 130))), v = 100 - Math.min(100, d / 365 * 100); let g = R(0, 0, 360, 150, '#4E8FC4') + R(100, 40, 160, 82, '#E3C27A', { r: 10, s: NV, w: 2 }) + Pg([[150, 104], [210, 104], [196, 62], [164, 62]], '#B4693C', NV, 1.6);
    for (let i = 0; i < 6; i++) g += R(110 + (i % 3) * 13, 52 + (i > 2 ? 34 : 0), 9, 9, i / 6 < s.p / 60 ? '#C9705A' : '#EFE9DC', { s: NV, w: 1 }) + R(214 + (i % 3) * 13, 52 + (i > 2 ? 34 : 0), 9, 9, (i + 6) / 12 < s.p / 60 ? '#C9705A' : '#EFE9DC', { s: NV, w: 1 });
    g += Ln(0, 56, 100, 66, s.a ? '#BFE3FA' : '#8C7A52', 6, s.a ? '' : '10 9'); for (let i = 0; i < 5; i++) { const on = i < Math.round(s.c / 20); g += `<path d="M${276 + i % 2 * 34} ${62 + i * 13} q12 8 24 0" fill="${on ? '#5B3A1E' : 'none'}" stroke="${on ? NV : '#CFE3F4'}" stroke-width="1.4"/>`; }
    g += Pg([[34, 118], [40, 128], [70, 128], [78, 116]], '#7A5230', NV, 1.3) + Pg([[56, 84], [74, 112], [56, 112]], '#fff', NV, 1.2) + T(180, 26, d + ' dias', { fs: 20, c: '#fff' });
    return { f: [360, 150, g], n: `Com essas condições, a cidade resiste uns <b>${d} dias</b>. ` + (d < 95 && d > 65 ? 'Perto do que aconteceu: quase oitenta.' : d <= 65 ? 'Cai depressa.' : 'Tempo para alianças mudarem, chuvas chegarem, o inimigo cansar.') + ' <span class="muted">Modelo inventado para comparar causas, não um cálculo histórico.</span>' };
  });
};
HW.quarto23 = function (el) {
  cena(el, [{ id: 'h', r: 'Altura do risco', a: 100, b: 275, v: 275, st: 25, fmt: v => (v / 100).toFixed(2).replace('.', ',') + ' m' }, { id: 'c', r: 'Lhamas por dia', a: 10, b: 200, v: 60, st: 10 }], s => {
    const V = 6.7 * 5.2 * s.h / 100, m = s.c * .02, d = Math.ceil(V / m), y = 150 - s.h * .42; let g = R(0, 0, 360, 170, '#CFC6B4') + R(50, 20, 260, 130, '#B7AE9D', { s: NV, w: 2 }) + R(50, 150, 260, 12, '#8E6338');
    for (let r = 0; r < Math.floor((150 - y) / 15); r++) for (let i = 0; i < 14; i++) g += (i + r) % 2 ? C(63 + i * 18, 142 - r * 15, 7, '#F0C65A', NV, .9) : Pg([[55 + i * 18, 135 - r * 15], [71 + i * 18, 135 - r * 15], [68 + i * 18, 149 - r * 15], [58 + i * 18, 149 - r * 15]], '#D9A441', NV, .9);
    g += Ln(50, y, 310, y, VM, 3) + T(330, y + 5, 'risco', { fs: 12, c: VM });
    return { f: [360, 170, g], n: `Volume até o risco: 6,7 × 5,2 × ${(s.h / 100).toFixed(2).replace('.', ',')} ≈ <b>${Math.round(V)} m³</b>. Com ${s.c} lhamas por dia, uns <b>${d} dias</b>. ` + (d > 60 ? 'Passou dos dois meses que Atahualpa pediu.' : 'Dentro dos dois meses.') + ' <span class="muted">Supomos 0,02 m³ de vasos por lhama.</span>' };
  });
};
HW.epid23 = function (el) {
  cena(el, [{ id: 'd', r: 'Adoecem juntos', a: 10, b: 90, v: 70, st: 10, u: '%' }, { id: 'g', r: 'Situação', op: ['em paz, com comida', 'em guerra e fome'], v: 1 }], s => {
    const sa = 100 - s.d, cui = Math.min(1, sa * (s.g ? .5 : 1.2) / s.d), mo = Math.round(s.d * (.5 - .3 * cui) * (s.g ? 1.25 : 1)); let g = R(0, 0, 360, 150, '#F4F1E8');
    for (let i = 0; i < 100; i++) { const x = 20 + i % 20 * 16.8, y = 20 + Math.floor(i / 20) * 27, c = i < mo ? '#5B6B7F' : i < s.d ? '#E07A5F' : '#4E8B4A'; g += C(x, y, 5, c, NV, 1) + `<path d="M${x - 6} ${y + 15} l2 -9 h8 l2 9z" fill="${c}" stroke="${NV}" stroke-width="1"/>`; }
    return { f: [360, 150, g], n: `<b style="color:#3A7A36">${sa} de pé</b>, <b style="color:#B4482A">${s.d - mo} doentes que melhoram</b>, <b>${mo} mortes</b> em cada cem. ` + (cui > .9 ? 'Há mãos para dar água, comida e fogo a todos.' : cui > .4 ? 'Metade dos doentes fica sem quem cuide.' : 'Quase ninguém busca água. Muitos morrem de sede e fome, não só da febre.') + ' <span class="muted">Modelo inventado: serve para comparar.</span>' };
  });
};
HW.pop23 = function (el) {
  const E = [['8 milhões', 8, 5.5], ['54 milhões', 54, 9], ['60 milhões', 60, 6], ['112 milhões', 112, 9]];
  cena(el, [{ id: 'e', r: 'Em 1492 eram', op: E.map(x => x[0]), v: 2 }, { id: 'y', r: 'Ano', a: 1492, b: 1650, v: 1550, st: 1, fmt: v => '' + v }], s => {
    const e = E[s.e], f = y => y < 1600 ? e[1] * Math.pow(e[2] / e[1], Math.min(1, Math.pow((y - 1492) / 108, .8))) : e[2], X = y => 40 + (y - 1492) / 158 * 300, Y = v => 150 - v / 115 * 130; let g = R(0, 0, 360, 178, '#fff') + Ln(40, 150, 345, 150, NV, 1.6) + Ln(40, 14, 40, 150, NV, 1.6), d = '', dd = '';
    for (const v of [50, 100]) g += Ln(40, Y(v), 345, Y(v), '#DCE3EC', 1) + T(34, Y(v) + 4, v, { fs: 11, a: 'end' }); for (const y of [1500, 1550, 1600, 1650]) g += T(X(y), 168, y, { fs: 11 });
    E.forEach((q, i) => { if (i != s.e) { let p = ''; for (let y = 1492; y <= 1650; y += 6) p += (p ? 'L' : 'M') + X(y).toFixed(1) + ' ' + Y(y < 1600 ? q[1] * Math.pow(q[2] / q[1], Math.min(1, Math.pow((y - 1492) / 108, .8))) : q[2]).toFixed(1); dd += `<path d="${p}" fill="none" stroke="#C3CBD6" stroke-width="1.6"/>`; } });
    for (let y = 1492; y <= s.y; y += 2) d += (d ? 'L' : 'M') + X(y).toFixed(1) + ' ' + Y(f(y)).toFixed(1); g += dd + (d ? `<path d="${d}" fill="none" stroke="${VM}" stroke-width="3.4"/>` : '') + C(+X(s.y).toFixed(1), +Y(f(s.y)).toFixed(1), 6, VM, '#fff', 1.6) + T(58, 18, 'milhões', { fs: 11, a: 'start' });
    const v = f(s.y); return { f: [360, 178, g], n: `Em ${s.y}: uns <b>${Math.round(v)} milhões</b>, ${Math.round((1 - v / e[1]) * 100)}% a menos que no começo. ` + (s.e == 0 ? 'Com o número menor, a queda parece menor. A quem interessa?' : s.e == 3 ? 'A estimativa mais alta quase ninguém usa hoje.' : 'É a faixa que muitos estudiosos aceitam.') + ' <span class="muted">Curvas em esquema; só o começo e o fim vêm de estimativas.</span>' };
  });
};
HW.arauco23 = function (el, p) {
  const F = [[1541, 'Valdivia funda Santiago. Ao sul, terra mapuche.', 0], [1552, 'Espanhóis fundam fortes e cidades bem ao sul. Parece vitória.', 2], [1554, 'Lautaro venceu em Tucapel. Os espanhóis recuam.', 1], [1590, 'As cidades do sul foram refeitas. A guerra não para.', 2], [1604, 'As sete cidades do sul foram abandonadas.', 1], [1700, 'O Biobío é a fronteira, com comércio, missões e ataques dos dois lados.', 1], [1883, 'O exército do Chile independente ocupa a terra mapuche.', 3]];
  cena(el, [{ id: 'k', r: 'Ano', a: 0, b: 6, v: 5, fmt: v => '' + F[v][0] }], s => {
    const f = F[s.k], b = p.r, up = `${b.map(q => q.join(' ')).join(' L')}`; let g = `<g transform="translate(80,0)">` + p.base;
    const J = q => q.map(z => z.join(' ')).join(' L'), rv = q => q.slice().reverse(), N = `<path d="M${J(p.wo.slice(0, 4).concat(b, rv(p.le.slice(0, 5))))}Z" fill="${AZ}" opacity=".34"/>`, S = c => `<path d="M${J(b.concat(p.le.slice(5), rv(p.wo.slice(4))))}Z" fill="${c}" opacity=".45"/>`, M0 = `<path d="M${J(p.wo.slice(0, 3).concat(rv(p.le.slice(0, 3))))}Z" fill="${AZ}" opacity=".34"/>`;
    g += (f[2] == 0 ? M0 : N) + S(f[2] == 3 ? '#B4232A' : f[2] == 2 ? '#D9A441' : VD) + (f[2] == 1 ? `<path d="M${up}" fill="none" stroke="${VM}" stroke-width="3.4"/>` : '');
    g += [[p.s, 'Santiago'], [p.c, 'Concepción']].concat(f[2] == 2 ? [[p.v, 'Valdivia']] : []).map(q => C(q[0][0], q[0][1], 4.5, NV, '#fff', 1.4) + T(q[0][0] - 9, q[0][1] + 4, q[1], { fs: 12, a: 'end' })).join('') + '</g>';
    return { f: [360, p.h, g], n: `<b>${f[0]}.</b> ${f[1]}<br><span class="muted">Azul: domínio espanhol. Verde: terra mapuche livre. Amarelo: em disputa. Vermelho: ocupada pelo Chile. Limites em esquema.</span>` };
  });
};
HW.penacho23 = function (el) {
  const M = [['avião', 9], ['caminhão', 7], ['navio', 5]], K = [['comum', 1], ['com molas', .45], ['suspensa, sob medida', .18]];
  cena(el, [{ id: 'm', r: 'Transporte', op: M.map(x => x[0]), v: 0 }, { id: 'k', r: 'Caixa', op: K.map(x => x[0]), v: 0 }], s => {
    const v = M[s.m][1] * K[s.k][1], q = Math.min(100, Math.round(v * v * 1.1)); let g = R(0, 0, 360, 160, '#EAF1F8') + R(40, 14, 190, 132, '#fff', { r: 8, s: NV, w: 2 });
    for (let i = 0; i <= 28; i++) { const a = Math.PI * (1 - i / 28), r = 82 + (i > 11 && i < 17 ? 14 : 0), on = (i * 37) % 100 >= q, j = on ? 0 : 10; g += `<path d="M${135 + j} ${132 + j} L${(135 + r * Math.cos(a)).toFixed(1)} ${(132 - r * Math.sin(a)).toFixed(1)}" stroke="${on ? '#1F7A5C' : '#C9CFD8'}" stroke-width="5" stroke-linecap="round" ${on ? '' : 'stroke-dasharray="6 9"'}/>`; }
    g += `<path d="M95 132 A40 40 0 0 1 175 132" fill="none" stroke="#D9A441" stroke-width="9"/>`; let d = 'M246 80'; for (let x = 0; x < 100; x += 3) d += ` L${249 + x} ${(80 + Math.sin(x * 1.3) * v * 5).toFixed(1)}`; g += `<path d="${d}" fill="none" stroke="${VM}" stroke-width="2"/>` + T(298, 146, 'tremor', { fs: 12 });
    return { f: [360, 160, g], n: `Penas em risco neste modelo: <b>${q}%</b>. ` + (q > 50 ? 'Era o medo do estudo de 2010 a 2012.' : q > 8 ? 'Melhor, mas quem assina embaixo?' : 'Quase nada. É o que ativistas dizem ser possível; o museu discorda.') + ' <span class="muted">Números inventados. Os de verdade continuam em debate.</span>' };
  });
};
HW.dilema23 = function (el, p) {
  cena(el, [{ id: 'q', r: 'Caso', op: p.casos.map(x => x[0]), v: 0 }, { id: 'v', r: 'Seu peso', a: 0, b: 10, v: 5, fmt: v => v < 5 ? 'lado A' : v > 5 ? 'lado B' : 'em dúvida' }], s => {
    const c = p.casos[s.q], a = (s.v - 5) * 3.2 * Math.PI / 180, L = 120, dx = L * Math.cos(a), dy = L * Math.sin(a), pr = (x, y, t, k) => Ln(x, y, x - 24, y + 42, NV, 1.4) + Ln(x, y, x + 24, y + 42, NV, 1.4) + `<path d="M${x - 32} ${y + 42} Q${x} ${y + 66} ${x + 32} ${y + 42}Z" fill="${k}" stroke="${NV}" stroke-width="1.6"/>` + T(x, y + 56, t, { fs: 13, c: '#fff' });
    return { f: [360, 150, R(0, 0, 360, 150, '#F4F1E8') + Ln(180, 40, 180, 136, '#7A5230', 6) + Ln(148, 138, 212, 138, '#7A5230', 6) + Ln(180 - dx, 40 - dy, 180 + dx, 40 + dy, '#7A5230', 5) + C(180, 40, 6, '#D9A441', NV, 1.5) + pr(180 - dx, 40 - dy, 'A', AZ) + pr(180 + dx, 40 + dy, 'B', LR)], n: `<b>${c[1]}</b><br><b style="color:${AZ}">A.</b> ${c[2]}<br><b style="color:#B4570A">B.</b> ${c[3]}<br><span class="muted">Não há gabarito. Diga o seu lado e o argumento do outro que mais incomoda você.</span>` };
  });
};
