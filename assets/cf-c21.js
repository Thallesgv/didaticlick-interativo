// C21 Lua, Eclipses e Estações do Ano: simulações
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
const mil = v => fmt(Math.round(v)), PI2 = 2 * Math.PI, rad = g => g * Math.PI / 180;
const MES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
// Lua vista do Brasil: p é a parte do ciclo (0 nova, 0,5 cheia); crescente acesa à esquerda
const luaF = (x, y, r, p, esq = p < .5) => { const c = Math.cos(PI2 * p), a = esq ? 0 : 1, z = (c > 0) == esq ? 1 : 0; return C(x, y, r, '#4A5878', NV, 1.2) + (Math.abs(p) < .015 || p > .985 ? '' : `<path d="M${x} ${y - r} A${r} ${r} 0 0 ${a} ${x} ${y + r} A${Math.max(.1, Math.abs(c) * r).toFixed(2)} ${r} 0 0 ${z} ${x} ${y - r}z" fill="#FFF3C4"/>`); };
const meia = (x, y, r, c, ang = 0) => G(x, y, 1, C(0, 0, r, '#33405F') + `<path d="M0 ${-r} A${r} ${r} 0 0 1 0 ${r}z" fill="${c}"/>` + C(0, 0, r, 'none', NV, 1.2), ang);
const solF = (x, y, r) => N_(12).map(i => Ln(x + (r + 3) * Math.cos(i * .5236), y + (r + 3) * Math.sin(i * .5236), x + (r + 8) * Math.cos(i * .5236), y + (r + 8) * Math.sin(i * .5236), LJ, 2)).join('') + C(x, y, r, '#F2C54B', LJ, 1.6);
const decl = m => 23.44 * Math.sin(PI2 * (m * 30.4 + 21 - 80) / 365);   // m: 0 a 11, dia 21 do mês
const horas = (lat, d) => { const c = (Math.sin(rad(-.83)) - Math.sin(rad(lat)) * Math.sin(rad(d))) / Math.max(1e-6, Math.cos(rad(lat)) * Math.cos(rad(d))); return 24 * Math.acos(lim(c, -1, 1)) / Math.PI; };
const hm = v => { const t = Math.round(v * 60); return Math.floor(t / 60) + ' h ' + String(t % 60).padStart(2, '0'); };
const CID = [['Belém', -1.5], ['Brasília', -15.8], ['Porto Alegre', -30], ['Ushuaia', -54.8], ['Base Belgica (71° S)', -71]];
BW.fases = function (el) {
  cena(el, [{ id: 'd', r: 'dias depois da nova', a: 0, b: 29, v: 4 }], s => {
    const p = s.d / 29.53, a = PI2 * p, X = 92 + 58 * Math.cos(a), Y = 84 - 58 * Math.sin(a), k = (1 - Math.cos(a)) / 2; let b = R(0, 0, 230, 168, '#EEF3FC', { r: 6 }) + C(92, 84, 58, 'none', '#A9B6D3', 1.4) + Ln(92, 84, X, Y, '#A9B6D3', 1, '3 3') + meia(92, 84, 15, '#4D8FD9') + meia(X, Y, 10, '#FFF3C4') + [50, 84, 118].map(y => Pa(`M224 ${y} h-26 M204 ${y - 5} l-6 5 l6 5`, 'none', LJ, 2)).join('') + T(207, 152, 'Sol', { fs: 11, c: LJ });
    b += T(287, 18, 'do Brasil, você vê', { fs: 11, c: CZ }) + luaF(287, 62, 34, p) + lado(118, 'acesa para nós', Math.round(k * 100) + '%', NV, 18);
    const n = s.d < 1 || s.d > 28 ? 'nova' : s.d < 7 || (s.d > 8 && s.d < 14) ? 'crescendo' : s.d < 9 ? 'quarto crescente' : s.d < 17 ? 'cheia' : s.d < 21 || s.d > 23 ? 'minguando' : 'quarto minguante';
    return { f: [345, 168, b], n: `<b>Lua ${n}.</b> Repare: a metade acesa aponta sempre para o Sol. ` + (n == 'nova' ? 'Para nós, sobra a metade escura.' : n == 'cheia' ? 'Ela está inteira virada para nós.' : 'Daqui, vemos só uma parte dela.') };
  });
};
BW.hora = function (el) {
  const F = [['nova', 6], ['crescente', 12], ['cheia', 18], ['minguante', 0]];
  cena(el, [{ id: 'f', r: 'Fase', op: F.map(a => a[0]), v: 1 }, { id: 'h', r: 'hora do dia', a: 0, b: 23, v: 20 }], s => {
    const pos = n => { const t = ((s.h - n + 24) % 24); return t <= 12 ? t / 12 : -1; }, L = pos(F[s.f][1]), S = pos(6), dia = S >= 0, P = u => [200 - 170 * u, 128 - 100 * Math.sin(Math.PI * u)]; let b = R(0, 0, 230, 160, dia ? '#CFE6FA' : '#16203B', { r: 6 }) + Pa('M30 128 A85 100 0 0 1 200 128', 'none', dia ? '#fff' : '#4A5878', 1.4);
    b = R(0, 0, 230, 160, dia ? '#CFE6FA' : '#16203B', { r: 6 }) + Pa('M' + N_(21).map(i => P(i / 20).map(v => v.toFixed(1)).join(' ')).join(' L'), 'none', dia ? '#fff' : '#4A5878', 1.4);
    if (dia) b += solF(...P(S), 11); if (L >= 0 && s.f) b += luaF(...P(L), 13, s.f / 4); b += R(0, 130, 230, 30, '#6B8F5A', { r: 0 }) + T(28, 149, 'oeste', { fs: 11, c: '#fff' }) + T(204, 149, 'leste', { fs: 11, c: '#fff' }) + T(115, 149, 'norte', { fs: 11, c: '#fff' });
    const v = L >= 0 && s.f > 0; b += lado(40, 'hora', s.h + ' h', NV, 20) + lado(96, 'Lua no céu?', v ? 'sim' : 'não', v ? VD : VM, 20);
    return { f: [345, 160, b], n: s.f == 0 ? 'A nova anda <b>junto do Sol</b>, com a face escura para nós: não se vê.' : v ? (dia ? 'Lua <b>de dia</b>! Quase ninguém repara.' : L < .15 ? 'Acabou de nascer, a leste.' : L > .85 ? 'Está se pondo, a oeste.' : 'Boa hora para olhar.') : `A Lua ${F[s.f][0]} nasce perto das ${F[s.f][1]} h.` + ' (Horas aproximadas.)' };
  });
};
BW.face = function (el) {
  cena(el, [{ id: 'g', r: 'Giros por volta', op: ['nenhum', 'um', 'dois'] }, { id: 'd', r: 'dias', a: 0, b: 27, v: 0 }], s => {
    const a = PI2 * s.d / 27.3, X = 92 + 58 * Math.cos(a), Y = 84 - 58 * Math.sin(a), q = Math.PI + a * s.g, rel = q - (a + Math.PI), vis = Math.cos(rel) > -.02; let b = R(0, 0, 230, 168, '#1B2747', { r: 6 }) + C(92, 84, 58, 'none', '#5C6B92', 1.4) + C(92, 84, 15, '#4D8FD9', '#fff', 1.2) + Ln(92, 84, X, Y, '#5C6B92', 1, '3 3') + C(X, Y, 13, '#E8E2CB', '#fff', 1.2) + C(X + 8 * Math.cos(q), Y - 8 * Math.sin(q), 3.6, VM);
    b += T(287, 18, 'da Terra, você vê', { fs: 11, c: CZ }) + C(287, 64, 34, '#E8E2CB', NV, 1.4) + [[-12, -10, 7], [10, 12, 9], [14, -14, 5]].map(m => C(287 + m[0], 64 + m[1], m[2], '#CFC7A8')).join('') + (vis ? C(287 + 28 * Math.sin(rel), 64, Math.max(1.5, 5.5 * Math.cos(rel)), VM) : '') + lado(124, 'ponto vermelho', vis ? 'à vista' : 'escondido', vis ? VD : VM, 16);
    return { f: [345, 168, b], n: s.g == 1 ? 'Um giro por volta: a <b>mesma face</b>, sempre. É a Lua de verdade.' : s.g == 0 ? 'Sem girar, o ponto aponta sempre para a mesma parede, e nós veríamos <b>todos os lados</b>.' : 'Girando mais rápido, o ponto também some e volta.' };
  });
};
BW.diadalua = function (el) {
  cena(el, [{ id: 'd', r: 'dias depois do amanhecer', a: 0, b: 29, v: 3 }, { id: 'a', r: 'Lugar', op: ['no chão', 'túnel de lava'] }], s => {
    const u = s.d / 14.75, dia = u < 1, t = s.a ? 17 : dia ? Math.round(-60 + 180 * Math.pow(Math.sin(Math.PI * lim(u, .02, 1)), .5)) : Math.round(-110 - 62 * lim((s.d - 14.75) / 8, 0, 1)); let b = R(0, 0, 230, 160, '#0B1020', { r: 6 }) + N_(16).map(i => C((i * 53) % 226 + 2, (i * 31) % 96 + 4, 1, '#fff')).join('') + (dia ? solF(210 - 190 * u, 112 - 88 * Math.sin(Math.PI * u), 10) : '') + R(0, 116, 230, 44, dia ? '#B9BBC2' : '#3A3F4D', { r: 0 }) + C(60, 30, 13, '#4D8FD9', '#fff', 1.2);
    b += s.a ? El(150, 142, 46, 14, '#14161D', NV, 1.4) + pess(150, 152, '#F7821F', .8) : pess(150, 128, '#F7821F', 1); b += lado(36, dia ? 'é dia' : 'é noite', 'dia ' + s.d, NV, 18) + lado(92, 'temperatura', sin(t) + ' °C', t > 50 ? VM : t < -30 ? AZ : VD, 18);
    return { f: [345, 160, b], n: s.a ? 'Dentro de um túnel, a rocha protege: uns 17 graus, <b>dia e noite</b>. Bom lugar para uma base.' : dia ? 'O Sol leva <b>duas semanas</b> para cruzar o céu. O céu é preto: não há ar.' : 'Sem Sol e sem ar, o calor foge. Aqui o broto congelou. (Valores aproximados.)' };
  });
};
BW.eclsol = function (el) {
  cena(el, [{ id: 'd', r: 'distância (mil km)', a: 357, b: 407, v: 365 }, { id: 'o', r: 'desalinho', a: -10, b: 10, v: -10 }], s => {
    const rs = 40, rl = rs * 378 / s.d, x = s.o * 7.6, D = Math.abs(x), tot = D <= rl - rs && rl >= rs, an = D <= rs - rl && rl < rs, area = D >= rs + rl ? 0 : tot ? 1 : an ? (rl / rs) ** 2 : (() => { const a = Math.acos(lim((D * D + rs * rs - rl * rl) / (2 * D * rs), -1, 1)), c = Math.acos(lim((D * D + rl * rl - rs * rs) / (2 * D * rl), -1, 1)); return (rs * rs * (a - Math.sin(2 * a) / 2) + rl * rl * (c - Math.sin(2 * c) / 2)) / (Math.PI * rs * rs); })(), ceu = tot ? '#0B1020' : mescla('#BFE0FA', '#4F6A94', area);
    let b = `<clipPath id="ces"><rect width="230" height="160" rx="6"/></clipPath><g clip-path="url(#ces)">` + R(0, 0, 230, 160, ceu, { r: 6 }) + (tot ? N_(18).map(i => Ln(115 + 42 * Math.cos(i * .349), 80 + 42 * Math.sin(i * .349), 115 + (56 + (i % 3) * 8) * Math.cos(i * .349), 80 + (56 + (i % 3) * 8) * Math.sin(i * .349), '#fff', 3)).join('') : '') + C(115, 80, rs, '#FFD75E') + C(115 + x, 80, rl, tot ? '#05070F' : D < rs + rl ? '#1B2747' : ceu, D < rs + rl ? 'none' : '#fff', 1) + '</g>';
    b += lado(40, 'eclipse', tot ? 'total' : an ? 'anular' : area > 0 ? 'parcial' : 'não há', tot || an ? VM : NV, 19) + lado(96, 'Sol tapado', Math.round(area * 100) + '%', LJ, 19);
    return { f: [345, 160, b], n: tot ? 'Noite no meio do dia: surge a <b>coroa</b>.' : an ? 'A Lua está longe e parece menor: sobra um <b>anel de fogo</b>.' : area > 0 ? 'Falta alinhar. Mesmo com 99%, ainda é preciso o filtro.' : 'Traga a Lua para a frente do Sol.' };
  });
};
BW.faixa = function (el) {
  cena(el, [{ id: 'y', r: 'distância da faixa (km)', a: 0, b: 3000, v: 900, p: 100 }, { id: 'm', r: 'minutos', a: 0, b: 60, v: 30 }], s => {
    const X = 10 + s.m * 3.5, Y = 62, py = Y + s.y / 3000 * 78, d = Math.hypot((X - 115) * 40, s.y), k = d < 80 ? 1 : lim(1 - d / 3300, 0, 1); let b = `<clipPath id="cfx"><rect width="230" height="160" rx="6"/></clipPath><g clip-path="url(#cfx)">` + R(0, 0, 230, 160, '#CFE8C2', { r: 6 }) + R(0, Y - 4, 230, 8, '#F7D9B0') + C(X, Y, 80, 'rgba(27,39,71,.16)') + C(X, Y, 45, 'rgba(27,39,71,.22)') + C(X, Y, 6, '#0B1020') + '</g>' + pess(115, py + 8, '#D7263D', .7) + T(6, 154, 'a sombra corre para a direita', { fs: 10.5, a: 'start' });
    const r = 22, x = 287 + (X >= 115 ? 1 : -1) * 0 + (1 - k) * 2 * r * ((X - 115) / Math.max(1, Math.hypot(X - 115, py - Y))), yy = 44 + (1 - k) * 2 * r * (py - Y ? 1 : 0) * ((py - Y) / Math.max(1, Math.hypot(X - 115, py - Y))); b += (k == 1 ? C(287, 44, 27, '#E4EAF6') : '') + C(287, 44, r, '#FFD75E') + (k > 0 ? C(x, yy, r + .6, '#1B2747') : '') + lado(108, 'Sol tapado', Math.round(k * 100) + '%', k == 1 ? VM : LJ, 19);
    return { f: [345, 160, b], n: s.y == 0 ? (k == 1 ? '<b>Total!</b> Dura poucos minutos: a sombra já se vai.' : 'Você está na faixa. Espere a sombra chegar.') : k > 0 ? 'Fora da faixa, só <b>parcial</b>. Quem quer ver tudo viaja.' : 'Daqui, nada. A mil quilômetros, alguém vibra. (Desenho simplificado.)' };
  });
};
BW.ecllua = function (el) {
  cena(el, [{ id: 'h', r: 'tempo (dezenas de min)', a: 0, b: 36, v: 6 }, { id: 'y', r: 'altura da Lua', a: 0, b: 60, v: 5 }], s => {
    const X = 8 + s.h * 6, Y = 80 - s.y, d = Math.hypot(X - 115, Y - 80), U = 38, r = 14, den = d + r <= U, fora = d >= U + r, pen = d < 74 + r; let b = `<clipPath id="cel"><rect width="230" height="160" rx="6"/></clipPath><clipPath id="clu"><circle cx="${X}" cy="${Y}" r="${r}"/></clipPath><g clip-path="url(#cel)">` + R(0, 0, 230, 160, '#16203B', { r: 6 }) + C(115, 80, 74, '#222D4F', '#4A5878', 1) + C(115, 80, U, '#0B1020', '#8A4B3A', 1.2) + Ln(0, Y, 230, Y, '#4A5878', 1, '3 3') + C(X, Y, r, pen && !fora ? '#EFE3B8' : '#FFF3C4') + `<g clip-path="url(#clu)">` + C(115, 80, U, den ? '#B8482A' : '#3B2430') + '</g></g>' + T(115, 134, 'sombra', { fs: 10.5, c: '#A9B6D3' });
    b += lado(40, 'eclipse', den ? 'total' : fora ? 'não' : 'parcial', den ? VM : NV, 19) + lado(96, 'passou', dec(s.h / 6, 1) + ' h', CZ, 16);
    return { f: [345, 160, b], n: den ? '<b>Cor de cobre</b>: a luz de todos os pores do sol da Terra.' : !fora ? 'A mordida na borda é <b>redonda</b>: é a sombra de uma bola.' : s.y > 52 ? 'Com a Lua tão alta, ela passa <b>fora</b> da sombra. É o que ocorre em quase todos os meses.' : pen ? 'Na meia sombra, quase não se nota.' : 'Lua cheia comum. Passe as horas.' };
  });
};
BW.nodo = function (el) {
  cena(el, [{ id: 'm', r: 'mês', a: 1, b: 12, v: 4 }, { id: 'i', r: 'inclinação (graus)', a: 0, b: 5, v: 5 }], s => {
    const f = m => s.i * Math.sin(PI2 * (m - 2.2) / 11.6), h = f(s.m), ok = Math.abs(h) < 1.4, y = 70 - h * 9; let b = R(0, 0, 230, 160, '#16203B', { r: 6 }) + `<path d="M34 52 L230 61 V79 L34 88z" fill="#0B1020" stroke="#8A4B3A"/>` + meia(34, 70, 18, '#4D8FD9', 180) + Ln(34, 70, 190, y, '#5C6B92', 1.2, '4 3') + C(190, y, 9, ok ? '#B8482A' : '#FFF3C4', '#fff', 1) + T(110, 74, 'sombra', { fs: 10.5, c: '#A9B6D3' });
    b += N_(12).map(i => { const o = Math.abs(f(i + 1)) < 1.4; return R(8 + i * 18, 128, 16, 16, o ? '#B8482A' : '#2C3A60', { r: 3, s: i + 1 == s.m ? '#fff' : 'none', w: 1.6 }) + T(16 + i * 18, 139, MES[i][0].toUpperCase(), { fs: 9.5, c: '#fff' }); }).join('') + lado(40, 'Lua cheia', ok ? 'na sombra' : h > 0 ? 'acima' : 'abaixo', ok ? VM : NV, 16) + lado(96, 'meses no alvo', String(N_(12).filter(i => Math.abs(f(i + 1)) < 1.4).length), LJ, 20);
    return { f: [345, 160, b], n: s.i == 0 ? 'Sem inclinação, haveria eclipse em <b>toda</b> Lua cheia, e em toda nova.' : ok ? 'Época de eclipses: a órbita cruza a sombra.' : 'A Lua passa ' + (h > 0 ? 'por cima' : 'por baixo') + ' da sombra. Nada acontece. (Ano de exemplo.)' };
  });
};
BW.estacao = function (el) {
  cena(el, [{ id: 'm', r: 'mês', a: 1, b: 12, v: 12 }, { id: 'i', r: 'inclinação (graus)', a: 0, b: 45, v: 23 }], s => {
    const m = lim(Math.round(s.m), 1, 12) - 1, a = PI2 * (m - 11) / 12, X = 115 + 88 * Math.cos(a), Y = 78 - 50 * Math.sin(a), e = s.i * Math.cos(a), lu = Math.atan2(78 - Y, 115 - X) * 180 / Math.PI; let b = R(0, 0, 230, 160, '#16203B', { r: 6 }) + El(115, 78, 88, 50, 'none', '#4A5878', 1.3) + solF(115, 78, 13) + meia(X, Y, 16, '#7DB3EC', lu) + G(X, Y, 1, Ln(0, -25, 0, 25, '#FF6B6B', 2) + Ln(-16, 0, 16, 0, '#fff', 1.2), s.i) + T(22, 150, MES[m], { fs: 15, c: '#fff' });
    const su = e > 6 ? 'verão' : e < -6 ? 'inverno' : s.i < 7 ? 'sem estação' : m < 6 ? 'outono' : 'primavera', no = { verão: 'inverno', inverno: 'verão', outono: 'primavera', primavera: 'outono' }[su] || su; b += lado(34, 'no Brasil', su, su == 'verão' ? VM : su == 'inverno' ? AZ : NV, 15) + lado(88, 'na Irlanda', no, no == 'verão' ? VM : no == 'inverno' ? AZ : NV, 15) + lado(138, '', '', NV);
    return { f: [345, 160, b], n: s.i < 7 ? 'Eixo quase em pé: o ano todo <b>igual</b>.' : e > 6 ? 'O <b>Sul</b> está virado para o Sol. O eixo não se mexeu: a Terra é que andou.' : e < -6 ? 'Agora é o <b>Norte</b> que se inclina para o Sol.' : 'Nenhum lado ganha: dias e noites parecidos.' };
  });
};
BW.feixe = function (el) {
  cena(el, [{ id: 'h', r: 'altura do Sol (graus)', a: 10, b: 90, v: 83, p: 1 }], s => {
    const S = Math.sin(rad(s.h)), w = 34 / S, x0 = 40, L = 150, dx = L * Math.cos(rad(s.h)) , dy = L * S; let b = `<clipPath id="cfe"><rect width="230" height="150" rx="6"/></clipPath><g clip-path="url(#cfe)">` + R(0, 0, 230, 150, '#EAF3FD', { r: 6 }) + `<path d="M${10} 118 L${10 + dx} ${118 - dy} L${10 + w + dx} ${118 - dy} L${10 + w} 118z" fill="#FBDF93" stroke="${LJ}"/>` + R(0, 118, 230, 32, '#A9C98F') + R(10, 118, w, 6, VM) + '</g>' + T(120, 142, 'chão coberto', { fs: 11 });
    b += lado(40, 'área', dec(1 / S, 2) + ' m²', NV, 17) + lado(96, 'por m²', mil(1000 * S) + ' W', s.h > 60 ? VM : LJ, 17);
    return { f: [345, 150, b], n: s.h > 60 ? 'Sol alto: a luz cai <b>concentrada</b>. Verão, perto do meio-dia.' : s.h > 30 ? 'O mesmo feixe já cobre mais chão. Meio-dia de inverno no Sul.' : 'Sol <b>rasante</b>: a luz se espalha. É assim no fim da tarde, ou o dia todo perto dos polos. (Feixe de exemplo: 1 000 W.)' };
  });
};
BW.duracao = function (el) {
  cena(el, [{ id: 'c', r: 'Lugar', op: CID.map(a => a[0]), v: 2 }, { id: 'm', r: 'mês (dia 21)', a: 1, b: 12, v: 12 }], s => {
    const m = lim(Math.round(s.m), 1, 12) - 1, H = i => horas(CID[s.c][1], decl(i)), h = H(m); let b = R(0, 0, 230, 160, '#1B2747', { r: 6 }) + N_(12).map(i => { const v = H(i) * 5; return R(12 + i * 18, 136 - 120, 14, 120, '#33405F', { r: 2 }) + (v > .5 ? R(12 + i * 18, 76 - v / 2, 14, v, i == m ? '#FFD75E' : '#B99B45', { r: 2 }) : '') + T(19 + i * 18, 150, MES[i][0].toUpperCase(), { fs: 10, c: i == m ? '#FFD75E' : '#A9B6D3' }); }).join('') + Ln(8, 76, 226, 76, '#fff', .8, '3 3');
    b += lado(40, 'dia', h >= 24 ? '24 h' : hm(h), LJ, 18) + lado(96, 'noite', h >= 24 ? '0 h' : hm(24 - h), AZ, 18);
    return { f: [345, 160, b], n: h >= 23.99 ? 'O Sol <b>não se põe</b>. Experimente junho.' : h < .02 ? 'O Sol <b>não nasce</b>. Foi assim que o Belgica passou o inverno.' : s.c == 0 ? 'Perto do Equador, o ano inteiro dá quase 12 horas.' : Math.abs(h - 12) < .4 ? 'Perto do equinócio: quase metade a metade.' : h > 12 ? 'Dia comprido: é a metade clara do ano.' : 'Dia curto: anoitece cedo.' };
  });
};
BW.arcosol = function (el) {
  const K = CID.slice(0, 4);
  cena(el, [{ id: 'c', r: 'Cidade', op: K.map(a => a[0]), v: 2 }, { id: 'm', r: 'mês (dia 21)', a: 1, b: 12, v: 6 }, { id: 'h', r: 'hora', a: 4, b: 20, v: 12 }], s => {
    const la = rad(K[s.c][1]), de = m => rad(decl(m)), alt = (m, h) => Math.asin(Math.sin(la) * Math.sin(de(m)) + Math.cos(la) * Math.cos(de(m)) * Math.cos(rad(15 * (h - 12)))), P = (m, h) => { const a = alt(m, h), x = Math.cos(de(m)) * Math.sin(rad(15 * (h - 12))); return [115 - 100 * x, 128 - 108 * Math.sin(a)]; }, m = lim(Math.round(s.m), 1, 12) - 1, arco = (i, c, w) => { const D = horas(K[s.c][1], decl(i)) / 2; return Pa('M' + N_(31).map(j => P(i, 12 - D + D * j / 15).map(v => v.toFixed(1)).join(' ')).join(' L'), 'none', c, w); };
    const a = alt(m, s.h) * 180 / Math.PI, mx = alt(m, 12) * 180 / Math.PI, [x, y] = P(m, s.h), sul = decl(m) < K[s.c][1]; let b = R(0, 0, 230, 160, a > 0 ? '#D7EAFB' : '#1B2747', { r: 6 }) + arco(11, '#F0B36B', 1.4) + arco(5, '#8FB6E8', 1.4) + arco(m, LJ, 2.6) + (a > 0 ? solF(x, y, 9) : '') + R(0, 129, 230, 31, '#7FA46B', { r: 0 }) + pess(115, 134, '#2457D6', .7) + T(24, 150, 'oeste', { fs: 11, c: '#fff' }) + T(206, 150, 'leste', { fs: 11, c: '#fff' });
    b += lado(40, 'agora, altura', a > 0 ? Math.round(a) + '°' : 'é noite', a > 0 ? LJ : AZ, 18) + lado(96, 'ao meio-dia', Math.round(mx) + '°', NV, 18);
    return { f: [345, 160, b], n: (mx > 86 ? 'Quase <b>a pino</b>: a sombra some.' : 'Ao meio-dia, o Sol fica ao <b>' + (sul ? 'sul' : 'norte') + '</b>.') + ' Linhas finas: laranja, dezembro; azul, junho. (Hora do Sol, não do relógio.)' };
  });
};
BW.mares = function (el) {
  cena(el, [{ id: 'd', r: 'dias depois da nova', a: 0, b: 29, v: 0 }, { id: 'h', r: 'hora do dia', a: 0, b: 24, v: 6 }], s => {
    const a = PI2 * s.d / 29.53, f = t => Math.cos(2 * (PI2 * (t - 12) / 24 - a)) + .46 * Math.cos(2 * PI2 * (t - 12) / 24), A = Math.sqrt(1 + .46 * .46 + .92 * Math.cos(2 * a)), q = -.5 * Math.atan2(Math.sin(2 * a), .46 + Math.cos(2 * a)) * 180 / Math.PI; let b = R(0, 0, 230, 176, '#EEF3FC', { r: 6 }) + G(76, 56, 1, El(0, 0, 25 + 9 * A, 25 - 4 * A + 3, '#BFDDF7', AZ, 1.2), q) + C(76, 56, 17, '#8CCB5E', NV, 1.3) + luaF(76 + 46 * Math.cos(a), 56 - 46 * Math.sin(a), 6.5, .5) + Pa('M224 56 h-40 M192 50 l-8 6 l8 6', 'none', LJ, 2.2) + T(204, 46, 'Sol', { fs: 11, c: LJ });
    b += Pa('M' + N_(49).map(i => `${10 + i * 4.3} ${(144 - 15 * f(i / 2)).toFixed(1)}`).join(' L'), 'none', AZ, 2) + C(10 + s.h * 8.6, 144 - 15 * f(s.h), 5, VM) + lado(40, 'maré', A > 1.25 ? 'forte' : A < .75 ? 'fraca' : 'média', A > 1.25 ? VM : NV, 19) + lado(96, 'mar agora', f(s.h) > .4 ? 'alto' : f(s.h) < -.4 ? 'baixo' : 'no meio', AZ, 17);
    return { f: [345, 176, b], n: A > 1.25 ? 'Sol e Lua <b>em linha</b>: puxões somados. Foi a noite de César.' : A < .75 ? 'Em esquadro: um <b>atrapalha</b> o outro.' : 'No caminho entre a forte e a fraca. Siga a curva: duas subidas por dia.' };
  });
};
BW.calendario = function (el) {
  cena(el, [{ id: 'n', r: 'anos passados', a: 0, b: 33, v: 0 }, { id: 'c', r: 'Remendo', op: ['nenhum (só a Lua)', '13º mês às vezes', 'só o Sol'] }], s => {
    const des = s.c == 2 ? 0 : s.c == 0 ? -10.88 * s.n : (() => { let d = 0; for (let i = 0; i < s.n; i++) { d -= 10.88; if (d < -15) d += 29.53; } return d; })(), dia = ((85 + des) % 365 + 365) % 365, a = PI2 * dia / 365 - Math.PI / 2, E = [['verão', '#F7B267'], ['outono', '#D9A05B'], ['inverno', '#8FC1EA'], ['primavera', '#A8D98A']], x = 95, y = 84; let b = R(0, 0, 230, 168, '#F7F9FD', { r: 6 }) + E.map((e, i) => { const p = PI2 * (i * 91.25 - 11) / 365 - Math.PI / 2, q = p + Math.PI / 2, m = p + Math.PI / 4; return `<path d="M${x} ${y} L${x + 70 * Math.cos(p)} ${y + 70 * Math.sin(p)} A70 70 0 0 1 ${x + 70 * Math.cos(q)} ${y + 70 * Math.sin(q)}z" fill="${e[1]}" stroke="#fff" stroke-width="1.5"/>` + T(x + 44 * Math.cos(m), y + 44 * Math.sin(m) + 4, e[0], { fs: 11 }); }).join('') + Ln(x, y, x + 78 * Math.cos(a), y + 78 * Math.sin(a), VM, 3) + C(x + 78 * Math.cos(a), y + 78 * Math.sin(a), 5, VM);
    const es = E[Math.floor((((dia + 11) % 365) / 91.25)) % 4][0]; b += lado(40, 'a festa cai no', es, NV, 16) + lado(96, 'mudou', mil(Math.abs(des)) + ' dias', Math.abs(des) > 20 ? VM : VD, 17);
    return { f: [345, 168, b], n: s.c == 0 ? (s.n > 31 ? 'Em 33 anos, a volta completa. É assim com o <b>Ramadã</b>.' : 'Onze dias mais cedo a cada ano: a festa <b>passeia</b> pelas estações.') : s.c == 1 ? 'Quando o atraso cresce, entra um <b>mês extra</b>. A festa balança, mas fica na estação.' : 'Preso ao Sol, não anda. Mas a <b>Lua</b> do dia 1º é qualquer uma.' };
  });
};
BW.laser = function (el) {
  cena(el, [{ id: 'd', r: 'dia do mês', a: 0, b: 27, v: 0 }, { id: 'e', r: 'Alvo', op: ['espelho', 'chão da Lua'] }], s => {
    const D = 385000 - 21000 * Math.cos(PI2 * s.d / 27.5), t = 2 * D / 299792, u = (s.t / 60) % (t + .8), k = lim(u / t, 0, 1), X = 176 + (D - 385000) / 1500, px = k < .5 ? 38 + (X - 46) * k * 2 : X - 8 - (X - 46) * (k * 2 - 1); let b = R(0, 0, 230, 150, '#101935', { r: 6 }) + N_(14).map(i => C((i * 61) % 226 + 2, (i * 37) % 146 + 2, .9, '#fff')).join('') + C(18, 75, 22, '#4D8FD9', '#fff', 1.2) + C(X + 10, 75, 17, '#EFE8CC', '#fff', 1.2) + (s.e ? '' : R(X - 9, 70, 4, 10, '#fff', { s: VM, w: 1.2 })) + (u < t ? (k < .5 || !s.e ? C(px, 75, 4, '#6EE7A0') : N_(5).map(i => C(px + i * 2, 75 + (i - 2) * 24 * (k * 2 - 1), 1.6, '#6EE7A0', 'none', 0)).join('')) : '') + T(108, 24, dec(Math.min(u, t), 2) + ' s', { fs: 16, c: '#fff' });
    b += lado(40, 'ida e volta', dec(t, 2) + ' s', NV, 18) + lado(96, 'distância', mil(D / 1000) + ' mil km', LJ, 14);
    return { f: [345, 150, b], n: s.e ? 'O chão <b>espalha</b> a luz para todo lado: quase nada volta.' : (Math.abs(D - 385000) > 15000 ? (D < 385000 ? 'Lua no ponto mais <b>perto</b> da órbita.' : 'Lua no ponto mais <b>longe</b>.') : 'O espelho devolve a luz para onde ela veio.') + ' Metade do tempo vezes 300 mil dá a distância.' };
  }, true);
};
