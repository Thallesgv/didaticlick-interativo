// C18 · Reprodução das Plantas e dos Animais: simulações
const NV = '#0E2354', CZ = '#6B7A99', LJ = '#F7821F', VM = '#D7263D', VD = '#15803D', AZ = '#2457D6', RX = '#7A4BB5';
const El = (x, y, a, b, f, s = 'none', w = 1) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const Pa = (d, f = 'none', s = NV, w = 1.6) => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const G = (x, y, k, b, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${b}</g>`;
const lim = (v, a, b) => Math.max(a, Math.min(b, v)), N_ = n => Array.from({ length: n }, (_, i) => i);
const sin = v => (v > 0 ? '+' : v < 0 ? '−' : '') + fmt(Math.abs(v));
const pess = (x, y, f = '#2457D6', k = 1) => G(x, y, k, C(0, -21, 5.2, '#F2CDA8', NV, 1.3) + Pa('M-7 0 v-9 q0 -6 7 -6 q7 0 7 6 v9z', f, NV, 1.3));
const barra = (x, y, w, p, c, r) => T(x, y - 5, r, { fs: 11.5, a: 'start', c: CZ }) + R(x, y, w, 13, '#EDF1F8', { r: 4 }) + R(x, y, Math.max(0, w * lim(p, 0, 1)), 13, c, { r: 4 });
const mescla = (a, b, t) => { const h = s => [1, 3, 5].map(i => parseInt(s.substr(i, 2), 16)), x = h(a), y = h(b); return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * lim(t, 0, 1)).toString(16).padStart(2, '0')).join(''); };
const casinha = (x, y, k = 1, r = 0, f = '#fff') => G(x, y, k, R(-11, -14, 22, 14, f, { s: NV, w: 1.4 }) + Pa('M-14 -14 L0 -25 L14 -14z', LJ, NV, 1.4), r);
const lado = (y, r, v, c = NV, fs = 17) => T(287, y, r, { fs: 11.5, c: CZ }) + T(287, y + 20, v, { fs, c });
const mil = v => fmt(Math.round(v));
const LG = (x, y, k, f, r = 0) => G(x, y, k, Pa('M-10 -4 q-8 -2 -11 -7 M-10 4 q-8 2 -11 7 M-4 5 l-3 7 M3 5 l-2 7 M-4 -5 l-3 -7 M3 -5 l-2 -7', 'none', NV, 1.3) + El(-1, 0, 11, 5.6, f, NV, 1.3) + Pa('M9 -4 h10 l6 -4 v16 l-6 -4 h-10z', f, NV, 1.2), r);
const FL = (x, y, k = 1, c = '#F3A6B8') => G(x, y, k, [0, 72, 144, 216, 288].map(a => `<g transform="rotate(${a})">${El(0, -8, 4.5, 7.5, c, NV, 1.1)}</g>`).join('') + C(0, 0, 4, '#F2C54B', NV, 1.1));
const arv = (x, y, k = 1, c = '#5FA83A') => G(x, y, k, R(-4, -26, 8, 26, '#8A5A3A', { s: NV, w: 1.3 }) + C(0, -42, 21, c, NV, 1.6) + C(-14, -34, 12, c) + C(14, -34, 12, c));
const RI = (x, y, k = 1, c = '#C3CAD6') => G(x, y, k, Pa('M-30 14 V-2 q2 -16 22 -16 h18 q12 0 16 8 l12 4 q8 2 6 8 q-2 6 -12 5 l-8 1 V14 h-8 V4 h-28 V14z', c, NV, 1.6) + Pa('M40 -4 q6 -8 8 -16 q4 12 -1 20z', '#F7ECCB', NV, 1.2) + C(31, -4, 1.6, NV));
BW.clones = function (el) {
  const cor = ['#C98A5A', '#8FB37A', '#7A9BB5', '#E0B44C', '#B79BD8'];
  cena(el, [{ id: 'm', r: 'População', op: ['cópias', 'mistura'] }, { id: 'd', r: 'Doença', op: ['nenhuma', 'mancha', 'fungo', 'calor'] }, { id: 'a', r: 'meses depois', a: 0, b: 4, v: 0 }], s => {
    const tipo = i => s.m ? (i * 7 + (i >> 2)) % 5 : 0, morre = t => s.d == 1 ? t == 0 || t == 1 || t == 2 : s.d == 2 ? t != 3 : s.d == 3 ? t == 0 || t == 4 || t == 2 : false;
    const viv = N_(24).filter(i => !morre(tipo(i))), n0 = viv.length, n = Math.min(24, Math.round(n0 * Math.pow(1.7, s.a))); let b = R(0, 0, 230, 152, '#D3E8F8', { r: 6 });
    N_(24).forEach(i => { const x = 24 + (i % 6) * 37, y = 20 + (i >> 2 >> 0) * 0 + Math.floor(i / 6) * 37; const vivo = i < n0 || (s.a > 0 && i < n), t = s.d == 0 ? tipo(i) : vivo && n0 ? tipo(viv[i % n0]) : tipo(i); if (s.d == 0) b += LG(x, y, .8, cor[t]); else if (vivo && n0) b += LG(x, y, .8, cor[t]); else if (s.a == 0) b += `<g opacity=".28">${LG(x, y, .8, '#fff', 180)}</g>`; });
    b += lado(36, 'no começo', '24', NV) + lado(90, s.a ? 'agora' : 'vivos', s.d == 0 ? '24' : n0 ? String(n) : '0', n0 ? VD : VM, 24);
    return { f: [345, 152, b], n: s.d == 0 ? (s.m ? 'Cada cor é uma mistura. Solte uma doença.' : 'Todos iguais, filhos de uma só mãe. Solte uma doença.') : !s.m ? 'Mesma receita, mesma fraqueza: <b>morrem todos</b>.' : s.a ? 'Quem resistiu teve filhos: a população <b>volta</b>, agora com outra cara.' : `Alguém <b>escapou</b>: ${n0} de 24. Passe os meses.` };
  });
};
BW.partes = function (el) {
  const P = [['estigma', 'A ponta grudenta. <b>Recebe</b> o pólen. Sem ele, o pólen não tem onde entrar.'], ['antera', '<b>Faz e solta</b> o pólen. Sem ela, esta flor ainda dá semente, com pólen de outra.'], ['ovário', 'Guarda os <b>óvulos</b>. Vira fruto. Sem ele, não há semente nenhuma.'], ['pétala', 'É o <b>anúncio</b>. Sem ela, o mensageiro passa reto (o vento nem liga).'], ['néctar', 'O <b>pagamento</b>, no fundo da flor. Sem ele, poucos voltam.']];
  cena(el, [{ id: 'p', r: 'Parte', op: P.map(a => a[0]) }, { id: 'x', r: 'E então', op: ['olhar', 'tirar'] }], s => {
    const on = i => s.p == i, vis = i => !(on(i) && s.x), h = (i, c) => on(i) ? c : c, w = i => on(i) ? 3.4 : 1.5, st = i => on(i) ? LJ : NV; let b = R(0, 0, 345, 176, '#EAF3FD', { r: 6 }) + Pa('M172 174 V146', 'none', '#4F8A3C', 7);
    if (vis(3)) b += Pa('M172 138 q-86 -10 -104 -88 q62 -6 92 62z M172 138 q86 -10 104 -88 q-62 -6 -92 62z', '#F9D3DC', st(3), w(3));
    if (vis(0)) b += Pa('M172 44 V92', 'none', '#8A6FB0', 6) + El(172, 40, 12, 7, '#B79BD8', st(0), w(0));
    if (vis(2)) b += El(172, 110, 20, 25, '#DCCBF0', st(2), w(2)) + [[164, 102], [180, 102], [164, 118], [180, 118]].map(a => C(a[0], a[1], 4.4, '#fff', NV, 1.2)).join('');
    if (vis(1)) b += [-1, 1].map(k => Pa(`M172 138 Q${172 + k * 40} 112 ${172 + k * 42} 64`, 'none', '#4F8A3C', 2.6) + El(172 + k * 42, 56, 8, 12, '#F2C54B', st(1), w(1))).join('') + [[222, 38], [230, 48], [118, 42]].map(a => C(a[0], a[1], 2, '#C98A1E')).join('');
    b += Pa('M146 140 q26 14 52 0 l-9 12 h-34z', '#7DB36A', NV, 1.5); if (vis(4)) b += El(150, 137, 7, 4, '#8FC1EA', st(4), w(4)) + El(194, 137, 7, 4, '#8FC1EA', st(4), w(4));
    b += T(172, 20, s.x ? 'sem ' + P[s.p][0] : P[s.p][0], { fs: 15, c: s.x ? VM : LJ });
    return { f: [345, 176, b], n: P[s.p][1] };
  });
};
BW.mar = function (el) {
  cena(el, [{ id: 'v', r: 'corrente (km por dia)', a: 10, b: 60, v: 30, p: 5 }, { id: 'b', r: 'dias que boia', a: 5, b: 90, v: 20, p: 5 }, { id: 'q', r: 'dias que aguenta o sal', a: 5, b: 90, v: 30, p: 5 }], s => {
    const D = 1500, d = D / s.v, ate = Math.min(s.b, d), p = ate * s.v / D, viva = d <= s.q, cheg = d <= s.b, x = 40 + p * 228, a = (s.t / 8) % 12; let b = R(0, 0, 345, 150, '#EAF3FD') + R(0, 70, 345, 80, '#8FC1EA') + N_(14).map(i => Pa(`M${i * 27 - 12 + a} 74 q7 -6 13 0`, 'none', '#3B7FC4', 1.5)).join('') + Pa('M0 78 V56 q22 -4 34 22z', '#C9A46A', NV, 1.4) + arv(12, 58, .55) + Pa('M280 78 q30 -30 65 -18 V150 H262 q8 -40 18 -72z', '#C9A46A', NV, 1.4) + (cheg && viva ? arv(320, 58, .7) : '');
    b += cheg ? C(x + 6, 70 + Math.sin(s.t / 14) * 2, 7, '#8A5A3A', viva ? NV : VM, 2) : C(x, 138, 7, '#8A5A3A', VM, 2) + Ln(x, 82, x, 126, '#fff', 2, '3 6'); b += T(160, 24, `viagem de ${dec(d, 0)} dias`, { fs: 15, c: NV }) + T(160, 42, '1 500 km até a ilha', { fs: 11.5, c: CZ });
    return { f: [345, 150, b], n: !cheg ? `<b>Afundou</b> com ${s.b} dias, a ${mil(s.b * s.v)} km da praia. Foi o susto de Darwin. Deixe-a boiar mais.` : !viva ? 'Chegou, mas <b>morta</b>: o sal venceu. Precisa aguentar mais.' : '<b>Chegou viva!</b> Uma ilha ganhou a sua primeira árvore.' };
  }, true);
};
BW.longe = function (el) {
  cena(el, [{ id: 'd', r: 'voam em média (metros)', a: 2, b: 60, v: 6, p: 2 }, { id: 'n', r: 'sementes soltas', a: 20, b: 200, v: 80, p: 20 }], s => {
    let viv = 0, som = 0, b = R(0, 0, 345, 156, '#F3EBD6') + El(60, 116, 56, 22, 'rgba(14,35,84,.16)'); const r = i => { const z = Math.sin(i * 127.1 + 3) * 43758.5; return z - Math.floor(z); };
    N_(s.n).forEach(i => { const m = -Math.log(1 - r(i) * .98) * s.d, x = 60 + m * 3.4, y = 100 + r(i + 500) * 46, sb = m < 14, rio = m > 60, ok = !sb && !rio && r(i + 900) < .12; if (sb) som++; if (ok) viv++; if (x < 340) b += ok ? Pa(`M${x} ${y} v-11 M${x} ${y - 7} q-6 -1 -7 -6 q6 0 7 6 M${x} ${y - 9} q6 -1 7 -6 q-6 0 -7 6`, '#5FA83A', '#3F7D2B', 1.5) : C(x, y, 1.9, sb ? '#6B7A99' : '#A98A6D'); });
    b += R(264, 92, 81, 64, 'rgba(143,193,234,.75)') + T(304, 88, 'rio', { fs: 11.5, c: AZ }) + arv(60, 116, 1.35) + T(200, 26, `${viv} muda${viv == 1 ? ' viva' : 's vivas'}`, { fs: 17, c: viv ? VD : VM }) + T(200, 46, `${som} caíram na sombra da mãe`, { fs: 11.5, c: CZ });
    return { f: [345, 156, b], n: s.d < 8 ? 'Quase todas na <b>sombra</b>: disputam luz com a própria mãe.' : s.d > 40 ? 'Longe demais também perde: muitas caem no <b>rio</b>.' : 'Nem perto, nem longe demais: aqui há <b>luz e terra</b>.' };
  });
};
BW.canteiro = function (el) {
  cena(el, [{ id: 'm', r: 'Como plantar', op: ['mudas (cópias)', 'sementes (mistura)'] }, { id: 't', r: 'meses', a: 0, b: 6, v: 2 }, { id: 'f', r: 'No quinto mês', op: ['tudo bem', 'vem um fungo'] }].map(c => c.id == 't' ? { ...c, id: 'k' } : c), s => {
    const cresc = s.m ? [1, 1, 1, 6, 14, 26, 42] : [1, 3, 9, 27, 48, 48, 48], cor = ['#7DB36A', '#B5C94C', '#4F9E8C', '#D9A441'], fg = s.f && s.k >= 5; let n = cresc[s.k], mortos = 0, b = R(0, 0, 345, 152, '#E9D8BE', { r: 6 });
    N_(48).forEach(i => { const x = 20 + (i % 8) * 29, y = 24 + Math.floor(i / 8) * 23, t = s.m ? (i * 5 + (i >> 3)) % 4 : 0; if (i >= n) { b += C(x, y, 2, '#B99B73'); return; } const ko = fg && (s.m ? t != 2 && t != 3 : true); if (ko) mortos++; b += [0, 120, 240].map(a => `<g transform="translate(${x} ${y}) rotate(${a})">${El(0, -5, 4, 6, ko ? '#8C7B66' : cor[t], ko ? '#6B5A48' : NV, .9)}</g>`).join(''); });
    b += T(292, 36, 'plantas vivas', { fs: 11.5, c: CZ }) + T(292, 62, String(n - mortos), { fs: 26, c: n - mortos ? VD : VM }) + T(292, 100, 'tipos', { fs: 11.5, c: CZ }) + T(292, 122, String(!s.m ? (n - mortos ? 1 : 0) : fg ? 2 : Math.min(4, n)), { fs: 19 });
    return { f: [345, 152, b], n: fg ? (s.m ? 'Os tipos resistentes <b>ficaram</b>. É deles que se planta de novo.' : 'O fungo pegou <b>todas</b>: eram a mesma planta.') : s.m ? (s.k < 3 ? 'Semente demora: flor, abelha, fruto… Espere.' : 'Mais devagar, mas cada uma é <b>diferente</b>.') : 'Cada planta solta 2 mudas por mês: o canteiro <b>triplica</b>.' };
  });
};
BW.samambaia = function (el) {
  const E = [['A planta adulta', 'Debaixo da folha, os pontinhos marrons são estojos cheios de <b>esporos</b>.'], ['O pó voa', 'O estojo seca, estala e lança o pó. <b>Tempo seco</b> ajuda aqui.'], ['A plantinha escondida', 'O esporo vira um <b>coração verde</b>, menor que a unha. É ele quem faz os gametas.'], ['O nado', 'O gameta masculino <b>nada</b> até o feminino.'], ['A folha enrolada', 'Do encontro nasce a samambaia nova, com a ponta em <b>caracol</b>.']];
  cena(el, [{ id: 'e', r: 'etapa', a: 1, b: 5, v: 1 }, { id: 'c', r: 'Chão', op: ['molhado', 'seco'] }], s => {
    const seco = s.c == 1, k = s.e - 1, par = seco && k >= 3, q = s.t / 60; let b = R(0, 0, 345, 160, '#EAF3FD') + R(0, 130, 345, 30, seco ? '#D9BE94' : '#9C7A58') + (seco ? '' : [30, 110, 240, 310].map(x => El(x, 136, 16, 3, '#8FC1EA')).join('')); const fol = (x, y, r, l) => G(x, y, 1, Pa(`M0 0 Q${l * .5} -26 ${l} -14`, 'none', '#3F7D2B', 2.4) + N_(7).map(i => { const u = (i + 1) / 8, X = l * u, Y = -52 * u * (1 - u) - 14 * u * u; return El(X, Y - 6, 3.4, 8 * (1.1 - u), '#5FA83A', NV, .8) + El(X, Y + 6, 3.4, 8 * (1.1 - u), '#5FA83A', NV, .8); }).join(''), r);
    if (k == 0) b += fol(170, 130, -30, 90) + fol(170, 130, -70, 90) + `<g transform="translate(340 0) scale(-1 1)">${fol(170, 130, -30, 90)}</g>` + C(292, 60, 36, '#fff', NV, 1.6) + El(292, 60, 16, 30, '#5FA83A', NV, 1.2) + [[285, 46], [299, 46], [284, 60], [300, 60], [286, 74], [298, 74]].map(a => C(a[0], a[1], 4, '#8A5A3A', NV, 1)).join('');
    if (k == 1) b += fol(40, 100, -20, 110) + N_(34).map(i => C(120 + (i * 53 + q * 40) % 215, 30 + (i * 37) % 90 + Math.sin(q * 2 + i) * 4, 2, '#8A5A3A')).join('');
    if (k == 2 || k == 3) b += Pa('M172 126 q-66 -30 -44 -78 q24 -22 44 10 q20 -32 44 -10 q22 48 -44 78z', '#8CCB5E', NV, 2) + C(172, 72, 7, '#F3A6B8', NV, 1.3) + [[150, 104], [164, 112], [186, 110]].map(a => C(a[0], a[1], 4, '#8FC1EA', NV, 1)).join('');
    if (k == 3) { const u = par ? .08 : (q * .35) % 1; b += (seco ? '' : El(172, 92, 40, 34, 'rgba(91,155,213,.28)', '#5B9BD5', 1)) + N_(3).map(i => { const x = 150 + i * 16 + (172 - 150 - i * 16) * u, y = 104 + (74 - 104) * u; return C(x, y, 2.6, AZ) + Pa(`M${x} ${y + 2} q3 4 0 8`, 'none', AZ, 1.4); }).join(''); }
    if (k == 4 && !par) b += Pa('M172 130 V74 q0 -26 20 -26 q17 0 17 16 q0 13 -13 13 q-10 0 -10 -9 q0 -7 7 -7', 'none', '#5FA83A', 8) + Pa('M172 132 q-20 -4 -22 -14 q14 -4 22 14z', '#8CCB5E', NV, 1.2);
    if (par) b += T(172, 34, k == 3 ? 'sem água, ninguém nada' : 'nada nasceu', { fs: 15, c: VM }); else b += T(12, 22, E[k][0], { fs: 14, a: 'start' });
    return { f: [345, 160, b], n: par ? 'O chão <b>secou</b>, e o ciclo parou. Por isso samambaia mora na sombra úmida.' : E[k][1] };
  }, true);
};
BW.desova = function (el) {
  cena(el, [{ id: 'n', r: 'espalhados em (noites)', a: 1, b: 14, v: 10 }, { id: 'd', r: 'distância (metros)', a: 1, b: 20, v: 6 }], s => {
    const p = 100 * Math.exp(-(s.d - 1) / 9) / (1 + (s.n - 1) * .55), q = s.t / 60, at = Math.floor(q / 1.2) % s.n, dx = 22 + s.d * 2.6, nc = Math.min(12, Math.floor(210 / dx) + 1), x0 = 115 - (nc - 1) * dx / 2; let b = R(0, 0, 230, 156, '#10234D') + C(204, 20, 10, '#F7ECCB') + R(0, 140, 230, 16, '#4A5E86');
    N_(nc).forEach(i => { const x = x0 + i * dx, on = (i * 5) % s.n == at; b += Pa(`M${x} 142 v-22 M${x} 132 l-8 -10 M${x} 130 l8 -12 M${x} 122 l-4 -8 M${x} 122 l4 -8`, 'none', on ? '#F3A6B8' : '#8A7FB0', 4.5); if (on) b += N_(7).map(j => { const u = ((q * .8 + j / 7) % 1); return C(x + Math.sin(j * 9 + q) * (4 + u * 9), 112 - u * 84, 2.7, '#FFC2CF'); }).join(''); });
    b += T(16, 24, `noite ${at + 1} de ${s.n}`, { fs: 12, a: 'start', c: '#fff' }) + lado(44, 'fecundados', dec(p, 0) + '%', p > 60 ? VD : p > 25 ? LJ : VM, 26) + lado(104, 'de 1 000 ovos', mil(p * 10), NV, 17);
    return { f: [345, 156, b], n: s.n > 5 ? 'Cada um na sua noite: o gameta <b>não acha par</b>.' : s.d > 10 ? 'Mesma noite, mas longe: a água <b>dilui</b> tudo. Recife ralo quase não se refaz.' : p > 60 ? 'Juntos na hora e no lugar: a <b>nevasca</b> funciona!' : 'Melhorou. Aproxime-os ou aperte as noites.' };
  }, true);
};
BW.ninho = function (el) {
  cena(el, [{ id: 'c', r: 'areia (°C)', a: 22, b: 36, v: 29 }, { id: 'g', r: 'Ninho', op: ['sem guarda', 'com tela'] }], s => {
    const f = 1 / (1 + Math.exp(-(s.c - 29) * 1.1)), viab = s.c < 24 ? .25 : s.c > 34 ? .15 : s.c > 33 ? .5 : .85, tot = Math.round(120 * viab * (s.g ? 1 : .55)), fe = Math.round(tot * f), ma = tot - fe, n = Math.round(tot / 4), nf = Math.round(n * f); let b = R(0, 0, 345, 40, '#EAF3FD') + R(0, 40, 345, 118, mescla('#E9DCC0', '#F0A868', (s.c - 24) / 12)) + (s.g ? N_(7).map(i => Ln(30 + i * 24, 40, 42 + i * 24, 26, CZ, 1.4) + Ln(42 + i * 24, 26, 54 + i * 24, 40, CZ, 1.4)).join('') : G(110, 32, .9, El(0, 0, 14, 7, '#B9774A', NV, 1.3) + C(-15, -5, 6, '#B9774A', NV, 1.3) + Pa('M-19 -10 l1 -6 l4 4 M14 -2 q10 -2 12 -9', '#B9774A', NV, 1.3)));
    N_(30).forEach(i => { b += C(36 + (i % 10) * 17, 66 + Math.floor(i / 10) * 26, 7.6, i < nf ? '#F3A6B8' : i < n ? '#8FC1EA' : '#fff', i < n ? NV : '#B9B0A0', 1.2); });
    b += T(30, 146, '1 bolinha = 4 ovos; branca = não vingou', { fs: 10.5, a: 'start', c: NV }) + T(284, 66, 'fêmeas', { fs: 11.5, c: NV }) + T(284, 88, String(fe), { fs: 21, c: '#B0305A' }) + T(284, 112, 'machos', { fs: 11.5, c: NV }) + T(284, 134, String(ma), { fs: 21, c: AZ });
    return { f: [345, 158, b], n: s.c > 33 ? 'Quente demais: só fêmeas, e muitos ovos <b>cozinham</b>.' : s.c >= 31 ? 'Areia quente: quase só <b>fêmeas</b>. Quem as fecundará um dia?' : s.c < 24 ? 'Frio demais: quase nada vinga.' : s.c <= 27 ? 'Areia fresca: quase só <b>machos</b>.' : 'Perto de <b>29 °C</b>, os dois se equilibram.' };
  });
};
BW.cauda = function (el) {
  cena(el, [{ id: 'c', r: 'tamanho da cauda', a: 1, b: 10, v: 4 }, { id: 'p', r: 'caçadores', a: 0, b: 10, v: 5 }], s => {
    const at = c => 1 - Math.exp(-c / 4), vi = c => Math.exp(-c * s.p * .022), fi = c => at(c) * vi(c) * 12, best = N_(10).map(i => i + 1).reduce((a, c) => fi(c) > fi(a) ? c : a, 1), n = 5 + s.c, k = .42 + s.c * .068; let b = R(0, 0, 200, 156, '#EAF4E2');
    b += N_(n).map(i => { const a = (-90 + (i / (n - 1) - .5) * (40 + s.c * 11)) * Math.PI / 180, L = 88 * k, x = 100 + Math.cos(a) * L, y = 118 + Math.sin(a) * L; return Pa(`M100 118 L${x} ${y}`, 'none', '#3F7D2B', 2) + El(x, y, 6, 6, '#5FA83A', NV, 1) + C(x, y, 2.7, AZ); }).join('') + El(100, 122, 13, 17, AZ, NV, 1.6) + C(100, 98, 7.5, AZ, NV, 1.5) + Pa('M97 99 l-3 5 h6z', LJ, NV, 1) + Pa('M97 90 l-3 -6 M100 90 v-7 M103 90 l3 -6 M95 139 v10 M105 139 v10', 'none', NV, 1.5) + C(97.5, 96, 1.2, '#fff') + C(102.5, 96, 1.2, '#fff');
    b += barra(214, 26, 118, at(s.c), '#E58BA6', 'agrada') + barra(214, 62, 118, vi(s.c), VD, 'sobrevive') + T(273, 108, 'filhos na vida', { fs: 11.5, c: CZ }) + T(273, 134, dec(fi(s.c), 1), { fs: 24, c: s.c == best ? VD : LJ });
    return { f: [345, 156, b], n: s.c == best ? `<b>Este é o melhor tamanho</b> aqui. Mude os caçadores: ele muda.` : s.c > best ? 'Lindo, mas <b>vira almoço</b> cedo. Encurte.' : 'Vive bem, mas <b>ninguém olha</b>. Aumente.' };
  });
};
BW.aposta = function (el) {
  cena(el, [{ id: 'n', r: 'filhos', op: ['1', '2', '5', '10', '25', '50', '100'], v: 2 }, { id: 'a', r: 'O lugar', op: ['calmo', 'cheio de perigo'] }, { id: 'p', r: 'Quem cuida', op: ['um', 'os dois'] }], s => {
    const n = [1, 2, 5, 10, 25, 50, 100][s.n], E = s.p ? 200 : 100, e = E / n, sv = s.a ? .55 * e / (e + 14) * .5 + .06 : .95 * Math.pow(e, 2) / (Math.pow(e, 2) + 260), ad = n * sv, col = n > 25 ? 20 : 10, r = n > 50 ? 4 : n > 25 ? 4 : n > 10 ? 6 : 8, viv = Math.round(ad); let b = R(0, 0, 230, 150, '#EAF4E2', { r: 6 });
    N_(n).forEach(i => { const c = n > 25 ? 10 + (i % 20) * 11 : n > 10 ? 18 + (i % 10) * 21.5 : n > 5 ? 28 + (i % 5) * 43 : 115 + (i - (n - 1) / 2) * 42, y = n > 25 ? 26 + Math.floor(i / 20) * 22 : n > 10 ? 30 + Math.floor(i / 10) * 38 : n > 5 ? 48 + Math.floor(i / 5) * 48 : 72, z = n > 10 ? r : 6 + Math.min(14, Math.sqrt(e) * 1.4); b += C(c, y, z, i < viv ? '#F2C54B' : '#fff', i < viv ? NV : '#B9C1D0', 1.3) + (i < viv && z > 5 ? C(c - z * .3, y - z * .15, 1.2, NV) + C(c + z * .3, y - z * .15, 1.2, NV) : ''); });
    b += lado(24, 'para cada filho', dec(e, e < 10 ? 1 : 0) + ' de energia', AZ, 12.5) + lado(68, 'chance de viver', dec(sv * 100, 0) + '%', LJ, 18) + lado(112, 'viram adultos', dec(ad, 1), VD, 21);
    return { f: [345, 150, b], n: s.a ? (n > 20 ? 'Com tanto perigo, ajudar cada um rende pouco: vale <b>ter muitos</b>.' : 'Aqui o cuidado quase não protege. Tente ter mais.') : ad < 1 ? 'Energia <b>fina demais</b>: ninguém recebeu o bastante.' : n <= 2 ? 'Quase todos vivem, mas são <b>poucos</b>. Dá para mais um?' : 'Em lugar calmo, vale <b>cuidar bem de alguns</b>. Com dois cuidando, cabem mais.' };
  });
};
BW.rino = function (el) {
  cena(el, [{ id: 'c', r: 'coletas por ano', a: 1, b: 6, v: 3 }, { id: 'a', r: 'anos que Fatu ainda dá', a: 1, b: 12, v: 6 }, { id: 'e', r: 'óvulo vira embrião (%)', a: 5, b: 60, v: 20, p: 5 }, { id: 'f', r: 'embrião vira filhote (%)', a: 0, b: 40, v: 5, p: 5 }], s => {
    const ov = s.c * s.a * 10, em = ov * s.e / 100, fi = Math.round(em * s.f / 100); let b = R(0, 0, 345, 150, '#EAF4E2', { r: 6 }) + [['óvulos', ov, AZ, 60], ['embriões', em, LJ, 172], ['filhotes', fi, fi ? VD : VM, 284]].map(a => T(a[3], 24, a[0], { fs: 12, c: CZ }) + T(a[3], 48, mil(a[1]), { fs: 22, c: a[2] })).join('') + seta(98, 40, 120, 40) + seta(212, 40, 234, 40);
    b += N_(Math.min(fi, 16)).map(i => RI(26 + (i % 8) * 40, 78 + Math.floor(i / 8) * 27, .48, i % 2 ? '#E6D3B8' : '#C3CAD6')).join('') + (fi > 16 ? T(172, 138, `e mais ${fi - 16}`, { fs: 13, c: CZ }) : '') + (fi ? '' : T(172, 106, 'nenhum ainda', { fs: 14, c: VM }));
    return { f: [345, 150, b], n: !fi ? 'Foi assim nas primeiras tentativas. Que etapa mais ajuda se <b>melhorar</b>?' : fi < 10 ? `${fi} ${fi > 1 ? 'filhotes' : 'filhote'}: um começo, mas parentes demais. Precisa de <b>variedade</b>.` : 'Um rebanho! Agora faltam terra, capim e <b>ninguém comprando chifre</b>. (Números de exemplo.)' };
  });
};
BW.banco = function (el) {
  cena(el, [{ id: 'c', r: 'temperatura (°C)', a: -20, b: 30, v: 25, p: 5 }, { id: 'u', r: 'umidade da semente (%)', a: 5, b: 14, v: 12 }], s => {
    const an = 1.5 * Math.pow(2, (25 - s.c) / 5) * Math.pow(2, 12 - s.u), v = an > 1000 ? 'mais de mil' : an < 1 ? mil(an * 12) : dec(an, an < 10 ? 1 : 0), p = lim(Math.log10(an + 1) / 3.2, 0, 1), fr = s.c <= 0; let b = R(0, 0, 230, 150, mescla('#CFE3F7', '#FBE3C8', (s.c + 20) / 50), { r: 6 });
    b += Pa('M66 40 h70 v84 q0 10 -10 10 h-50 q-10 0 -10 -10z', 'rgba(255,255,255,.7)', NV, 2) + R(62, 28, 78, 14, '#D9DEE8', { s: NV, w: 1.8, r: 3 }) + N_(20).map(i => El(80 + (i % 5) * 11, 122 - Math.floor(i / 5) * 13, 5, 4, i / 20 < p + .05 ? '#C98A5A' : '#8C7B66', NV, 1)).join('') + (fr ? [[30, 40], [36, 96], [168, 52], [160, 108]].map(a => Pa(`M${a[0] - 7} ${a[1]} h14 M${a[0]} ${a[1] - 7} v14 M${a[0] - 5} ${a[1] - 5} l10 10 M${a[0] + 5} ${a[1] - 5} l-10 10`, 'none', '#5B9BD5', 1.8)).join('') : '') + (s.u > 11 ? [[96, 58], [112, 66]].map(a => Pa(`M${a[0]} ${a[1]} q-5 7 0 10 q5 -3 0 -10z`, '#5B9BD5', AZ, 1)).join('') : '') + R(196, 24, 10, 104, '#fff', { s: NV, w: 1.5, r: 5 }) + R(198, 126 - (s.c + 20) / 50 * 98, 6, 2 + (s.c + 20) / 50 * 98, VM, { r: 3 });
    b += lado(48, 'dura uns', v, an > 100 ? VD : an > 10 ? LJ : VM, an > 1000 ? 14 : 24) + T(287, 92, an < 1 ? 'meses' : 'anos', { fs: 14 });
    return { f: [345, 150, b], n: s.c == -20 && s.u <= 6 ? 'Quase um banco da Noruega: ela <b>dorme</b> por séculos.' : s.u > 12 ? 'Úmida, ela respira, gasta a comida e <b>mofa</b>.' : 'Regra dos bancos: cada <b>5 °C</b> a menos dobra o tempo; cada <b>1%</b> de água a menos, também.' };
  });
};
