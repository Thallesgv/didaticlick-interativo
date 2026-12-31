/* B25 Fungos: simulações */
const NV = '#0E2354', CZ = '#6B7A99', LJ = '#F7821F', VM = '#D7263D', VD = '#15803D', AZ = '#2457D6', AM = '#F5B700', MR = '#8A5A33';
const El = (x, y, a, b, f, s = 'none', w = 1) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const Pa = (d, f = 'none', s = NV, w = 1.6) => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const G = (x, y, k, b, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${b}</g>`;
const acaso = n => { let h = Math.imul(Math.round(n * 1000) + 7, 0x9E3779B1); h = Math.imul(h ^ (h >>> 15), 0x85EBCA6B); h = Math.imul(h ^ (h >>> 13), 0xC2B2AE35); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const lim = (v, a, b) => Math.max(a, Math.min(b, v));
const barra = (x, y, w, h, v, f) => R(x, y, w, h, '#E6EBF5', { r: h / 2 }) + (v > 0 ? R(x, y, Math.max(h, w * Math.min(1, v)), h, f, { r: h / 2 }) : '');
const PL = '#F4C7BE', IL = ' (Valores ilustrativos.)';
const cog = (x, y, k = 1, f = '#D9774B') => `<g transform="translate(${x} ${y}) scale(${k})">${Pa('M-4 0 Q-3 -14 -4 -22 H4 Q3 -14 4 0 Z', '#FFF6E6', NV, 1.6)}${Pa('M-19 -20 Q-16 -40 0 -40 Q16 -40 19 -20 Z', f, NV, 1.8)}</g>`;
const arv = (x, y, f = '#5DBB6E', k = 1) => `<g transform="translate(${x} ${y}) scale(${k})">${R(-3, -14, 6, 14, '#8A5A3C', { s: NV, w: 1.2 })}${Pa('M0 -56 L17 -12 H-17 Z', f, NV, 1.6)}</g>`;
const sapo = (x, y, f = '#7CC48A') => El(x, y, 24, 15, f, NV, 2) + C(x - 10, y - 14, 6, f, NV, 1.7) + C(x + 10, y - 14, 6, f, NV, 1.7) + C(x - 10, y - 15, 2, NV) + C(x + 10, y - 15, 2, NV) + Pa(`M${x - 10} ${y - 1} q10 7 20 0`, 'none', NV, 1.6) + Pa(`M${x - 21} ${y + 6} q-12 4 -9 12 M${x + 21} ${y + 6} q12 4 9 12`, 'none', NV, 2.4);
const formiga = (x, y, r = 0) => `<g transform="rotate(${r} ${x} ${y})">${El(x - 13, y, 9, 6.5, '#7A4A32', NV, 1.4)}${El(x, y, 6, 4, '#7A4A32', NV, 1.3)}${C(x + 11, y, 5.5, '#7A4A32', NV, 1.4)}${Pa(`M${x - 3} ${y + 3} l-6 9 M${x} ${y + 4} v10 M${x + 3} ${y + 3} l6 9 M${x + 14} ${y - 4} l7 -7`, 'none', NV, 1.3)}</g>`;

BW.micelio = function (el) {
  cena(el, [{ id: 'a', r: 'anos', a: 0, b: 2400, st: 100, v: 600 }], s => {
    const r = Math.max(2, 78 * s.a / 2400); let g = R(12, 8, 210, 100, '#DDEBD5', { r: 10, s: NV, w: 1.8 }); g += `<g>${El(117, 58, r * 1.24, r * .6, '#F5DFA8', LJ, 2)}</g>`; for (let i = 0; i < 44; i++) { const x = 22 + acaso(i) * 190, y = 22 + acaso(i + 70) * 80, d = Math.hypot((x - 117) / (r * 1.24), (y - 58) / (r * .6)); g += Pa(`M${x} ${y - 9} l5 10 h-10 Z`, d < .85 && acaso(i + 9) > .4 ? '#B9A58A' : '#5DBB6E', NV, .8); } const km = .87 * s.a / 24; g += T(292, 46, s.a ? `${dec(9.65 * (s.a / 2400) ** 2, 1)} km²` : 'um esporo', { fs: s.a ? 18 : 15, c: AZ }) + T(292, 64, 'um fungo só', { fs: 11.5, c: CZ });
    return { f: [360, 114, g], n: s.a > 1900 ? 'O do Oregon tem uns <b>9,6 km²</b>, mais de mil campos de futebol. A idade é uma conta: de 1 900 a 8 650 anos.' : 'Por baixo da terra, os fios avançam para todo lado, devagar.' };
  });
};
BW.hifa = function (el) {
  const D = ['O fio encosta na madeira. Ele <b>não tem boca</b>.', 'Solta <b>enzimas</b> para fora.', 'As enzimas cortam a madeira em pedacinhos.', 'O fio <b>absorve</b> a sopa e cresce na ponta.'];
  cena(el, [{ id: 'k', r: 'etapa', a: 1, b: 4, v: 1 }], s => {
    const k = s.k; let g = R(118, 16, 100, 82, k > 2 ? '#D9BE97' : '#C98B4A', { r: 6, s: NV, w: 1.8 }) + R(14, 48, k == 4 ? 140 : 104, 18, '#FFF6E6', { r: 9, s: NV, w: 2 }) + C(40, 57, 5, AZ, NV, 1) + C(74, 57, 5, AZ, NV, 1); if (k == 2) for (let i = 0; i < 12; i++) g += Pa(`M${122 + acaso(i) * 28} ${30 + acaso(i + 20) * 50} l8 0 l-3 -5 M0 0`, 'none', VM, 2.4); if (k >= 3) for (let i = 0; i < 22; i++) { const x = (k == 4 ? 156 : 124) + acaso(i) * 44, y = 26 + acaso(i + 40) * 62; g += R(x, y, 5, 5, '#F7C948', { r: 1, s: NV, w: .8 }); } if (k == 4) g += Pa('M178 40 L158 52 M178 78 L158 64 M184 58 H160', 'none', LJ, 2.4); g += T(290, 52, ['encosta', 'cospe', 'desmancha', 'suga'][k - 1], { fs: 18, c: AZ }) + T(290, 70, 'digestão fora do corpo', { fs: 10, c: CZ }); return { f: [360, 112, g], n: D[k - 1] };
  });
};
BW.esporos = function (el) {
  cena(el, [{ id: 'v', r: 'vento', a: 0, b: 10, v: 3 }, { id: 'h', r: 'Chapéu', op: ['rente ao chão', 'alto'], v: 1 }], s => {
    const y0 = s.h ? 44 : 76, al = (s.h ? 70 : 24) * (.12 + s.v / 10); let g = Ln(8, 100, 230, 100, '#A67B45', 3) + (s.h ? cog(38, 100, 1.45) : cog(38, 100, .6)), n = 0; for (let i = 0; i < 46; i++) { const f = acaso(i), x = 38 + (acaso(i + 90) - .35) * 24 + f * al * 2.4, y = 98 - (1 - f) * (98 - y0) * acaso(i + 200); if (x > 68) n++; g += C(Math.min(x, 228), Math.min(y, 97), 1.9, '#8A5A3C'); } g += T(292, 46, `${Math.round(n / 46 * 100)}%`, { fs: 24, c: AZ }) + T(292, 64, 'foram longe', { fs: 11.5, c: CZ }); return { f: [360, 112, g], n: 'O chapéu é só a <b>fábrica de esporos</b>. O pé o ergue até onde o vento pega.' + IL };
  });
};
BW.ciclocog = function (el) {
  const D = ['Um esporo cai num lugar úmido e solta um fio.', 'Dois fios de tipos diferentes se encontram e se <b>juntam</b>.', 'O novo fio cresce escondido, por meses ou anos: é o <b>micélio</b>.', 'Choveu? Ele se enche de água e ergue o <b>cogumelo</b> em poucos dias.', 'Nas lâminas, os núcleos se fundem e nascem esporos novos.'];
  cena(el, [{ id: 'k', r: 'etapa', a: 1, b: 5, v: 1 }], s => {
    const k = s.k; let g = R(12, 52, 206, 52, '#E9DCC3', { s: NV, w: 1.4 }); const fio = (x, y, d, c) => Pa(`M${x} ${y} q${14 * d} -8 ${28 * d} 2 t${26 * d} 0`, 'none', c, 3); if (k == 1) g += C(80, 60, 5, '#8A5A3C', NV, 1.3) + fio(84, 62, 1, AZ); if (k == 2) g += C(40, 66, 5, '#8A5A3C', NV, 1.3) + fio(44, 68, 1.2, AZ) + C(186, 66, 5, '#8A5A3C', NV, 1.3) + fio(182, 68, -1.2, VM); if (k >= 3) for (let i = 0; i < 12; i++) g += Pa(`M112 60 q${(acaso(i) - .5) * 80} ${10 + acaso(i + 5) * 20} ${(acaso(i + 9) - .5) * 190} ${14 + acaso(i + 20) * 26}`, 'none', '#8E4B9E', 1.8); if (k >= 4) g += cog(112, 56, 1.2); if (k == 5) for (let i = 0; i < 24; i++) g += C(88 + acaso(i) * 130, 36 + acaso(i + 30) * 26, 1.8, '#8A5A3C'); g += T(290, 50, ['germina', 'encontra', 'espalha-se', 'cogumelo', 'esporos'][k - 1], { fs: 17, c: AZ }) + T(290, 68, `etapa ${k} de 5`, { fs: 11, c: CZ }); return { f: [360, 112, g], n: D[k - 1] };
  });
};
BW.ferrugem = function (el) {
  cena(el, [{ id: 'q', r: 'Lavoura', op: ['só café', 'misturada'] }, { id: 'm', r: 'meses', a: 0, b: 12, v: 4 }], s => {
    const N = 12, M = 6, I = Array(N * M).fill(0), h = i => s.q && (i % N + Math.floor(i / N)) % 2; I[26] = 1; for (let t = 0; t < s.m; t++) { const J = I.slice(); for (let i = 0; i < N * M; i++) if (I[i]) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1]]) { const x = i % N + dx, y = Math.floor(i / N) + dy, j = y * N + x; if (x >= 0 && x < N && y >= 0 && y < M && !h(j) && acaso(i * 7 + t * 31 + dx * 3 + dy) > (s.q ? .72 : .25)) J[j] = 1; } J.forEach((v, i) => I[i] = v); } let g = '', c = 0, d = 0; for (let i = 0; i < N * M; i++) { const x = 22 + (i % N) * 17, y = 18 + Math.floor(i / N) * 17; if (h(i)) g += Pa(`M${x} ${y - 7} l6 13 h-12 Z`, '#CFE0F7', NV, 1); else { c++; d += I[i]; g += C(x, y, 6.6, I[i] ? LJ : '#5DBB6E', NV, 1.1); } } g += T(294, 46, `${Math.round(d / c * 100)}%`, { fs: 24, c: d / c > .4 ? VM : VD }) + T(294, 64, 'do café doente', { fs: 11, c: CZ }); return { f: [360, 114, g], n: (s.q ? 'Outras árvores no meio <b>barram</b> os esporos.' : 'Plantas iguais, lado a lado: um <b>banquete</b> para o fungo.') + IL };
  });
};
BW.folhamolhada = function (el) {
  cena(el, [{ id: 'h', r: 'horas de folha molhada', a: 0, b: 48, st: 2, v: 30 }, { id: 'c', r: 'temperatura', a: 10, b: 34, v: 22, u: ' °C' }], s => {
    const f = s.c < 15 || s.c > 28 ? 0 : Math.exp(-(((s.c - 22) / 4.5) ** 2)), p = lim((s.h - 14) / 26, 0, 1) * f, n = Math.round(p * 26); let g = Pa('M20 58 Q70 8 200 40 Q170 104 90 98 Q40 92 20 58 Z', '#5DBB6E', NV, 2.2) + Pa('M20 58 Q110 58 200 40', 'none', NV, 1.6); for (let i = 0; i < s.h / 3; i++) g += C(56 + acaso(i) * 118, 40 + acaso(i + 30) * 44, 3, '#BFE0F5', AZ, .8); for (let i = 0; i < n; i++) g += C(56 + acaso(i + 60) * 118, 40 + acaso(i + 90) * 44, 4.4, LJ, '#A8501C', 1); g += T(292, 48, p > .5 ? 'muito risco' : p > .1 ? 'atenção' : 'tranquilo', { fs: 16, c: p > .5 ? VM : p > .1 ? LJ : VD }) + T(292, 66, `${n} manchas`, { fs: 11.5, c: CZ }); return { f: [360, 112, g], n: 'O esporo precisa de <b>água na folha</b> para germinar. Quem mede isso sabe quando tratar, e gasta menos veneno.' + IL };
  });
};
BW.formigazumbi = function (el) {
  const D = ['A formiga pisa em esporos. Um gruda e <b>fura</b> a casca dela.', 'O fungo cresce no corpo, entre os músculos. O cérebro fica <b>por último</b>.', 'Ela sai do ninho, tonta, e sobe numa planta baixa.', 'Morde a nervura de uma folha. A mandíbula <b>trava</b>, e ela morre ali.', 'Uma haste cresce da nuca e chove esporos sobre a trilha.'];
  cena(el, [{ id: 'k', r: 'etapa', a: 1, b: 5, v: 1 }], s => {
    const k = s.k; let g = Ln(8, 102, 226, 102, '#A67B45', 3); if (k >= 3) g += Pa('M150 102 V30', 'none', '#3FA45B', 4) + Pa('M150 40 Q104 18 70 40 Q108 58 150 40 Z', '#8FCFA0', NV, 1.8) + Pa('M150 40 Q108 42 70 40', 'none', NV, 1.2); if (k == 1) { g += formiga(100, 87); for (let i = 0; i < 12; i++) g += C(70 + acaso(i) * 90, 98 + acaso(i + 5) * 3, 1.8, LJ); } if (k == 2) { g += `<g transform="translate(-130 -110) scale(2.3)">${formiga(104, 74)}</g>`; for (let i = 0; i < 14; i++) g += Pa(`M${62 + acaso(i) * 50} ${50 + acaso(i + 20) * 18} q6 -5 12 0`, 'none', LJ, 2.2); } if (k == 3) g += formiga(144, 78, -90); if (k >= 4) g += `<g transform="rotate(180 108 56)">${formiga(108, 60)}</g>`; if (k == 5) { g += Pa('M100 60 q-14 14 -8 26', 'none', LJ, 3.4) + C(92, 87, 4, LJ, NV, 1); for (let i = 0; i < 14; i++) g += C(70 + acaso(i) * 46, 90 + acaso(i + 8) * 9, 1.5, LJ); } g += T(292, 48, ['contágio', 'invasão', 'fuga', 'mordida', 'chuva'][k - 1], { fs: 18, c: AZ }) + T(292, 66, `etapa ${k} de 5`, { fs: 11, c: CZ }); return { f: [360, 112, g], n: D[k - 1] };
  });
};
BW.altura = function (el) {
  cena(el, [{ id: 'h', r: 'altura da folha', a: 0, b: 300, st: 25, v: 25, u: ' cm' }], s => {
    const u = lim(95 - s.h * .12, 50, 95), t = 24 + s.h * .02, c = s.h == 0 ? .05 : Math.exp(-(((s.h - 25) / 60) ** 2)); const y = 98 - s.h * .28; let g = Ln(8, 102, 170, 102, '#A67B45', 3) + Pa('M60 102 V10', 'none', '#3FA45B', 5) + Pa(`M60 ${y} q26 -14 56 0 q-28 12 -56 0`, '#8FCFA0', NV, 1.6) + formiga(94, y + 6) + (c > .08 ? Pa(`M100 ${y + 8} q12 ${-6 - c * 16} ${8 + c * 26} ${-c * 18}`, 'none', LJ, 3.4) : ''); g += T(230, 24, 'umidade', { fs: 11 }) + barra(180, 30, 100, 11, u / 100, AZ) + T(320, 40, `${Math.round(u)}%`, { fs: 12 }) + T(230, 62, 'fungo cresce', { fs: 11 }) + barra(180, 68, 100, 11, c, LJ) + T(320, 78, `${dec(t, 0)} °C`, { fs: 12 }) + T(230, 100, c > .7 ? 'lugar perfeito' : c > .2 ? 'cresce pouco' : 'fracassa', { fs: 13, c: c > .7 ? VD : VM }); return { f: [360, 112, g], n: (s.h == 0 ? 'No chão, outros bichos comem o corpo.' : 'Perto do chão é úmido e fresco. Lá em cima, o fungo seca.') + IL };
  });
};
BW.pe = function (el) {
  cena(el, [{ id: 'q', r: 'Depois do banho', op: ['calçar molhado', 'secar bem'] }, { id: 't', r: 'Tênis', op: ['o mesmo todo dia', 'revezar'] }, { id: 'd', r: 'dias', a: 0, b: 21, v: 10 }], s => {
    const r = .26 * (s.q ? .3 : 1) * (s.t ? .5 : 1), v = 1 / (1 + 40 * Math.exp(-r * s.d)); let g = Pa('M30 100 Q22 60 44 44 H128 Q148 62 140 100 Z', PL, NV, 2); for (let i = 0; i < 5; i++) g += R(40 + i * 18, 20 + i * 3, 15, 34, PL, { r: 7.5, s: NV, w: 1.8 }); for (let i = 0; i < Math.round(v * 60); i++) g += C(56 + Math.floor(acaso(i) * 4) * 18 + (acaso(i + 9) - .5) * 5, 40 + acaso(i + 70) * 22, 1.9, VM); g += T(262, 28, 'fungo entre os dedos', { fs: 11 }) + barra(202, 36, 120, 13, v, v > .3 ? VM : VD) + T(262, 80, v > .5 ? 'coça e descama' : v > .15 ? 'começando' : 'pele sadia', { fs: 15, c: v > .3 ? VM : VD }); return { f: [360, 110, g], n: 'O fungo quer <b>calor, umidade e escuro</b>. Tire um, e ele perde.' + IL };
  });
};
BW.alvo = function (el) {
  const O = ['antibiótico', 'nistatina'], P = ['bactéria', 'fungo', 'gente'];
  cena(el, [{ id: 'q', r: 'Remédio', op: O }, { id: 'c', r: 'Célula', op: P }], s => {
    const f = s.c == 1 && s.q == 1 || s.c == 0 && s.q == 0; let g = R(34, 22, 150, 72, ['#CFEAD6', '#FBE7C2', '#F9D9D3'][s.c], { r: s.c == 0 ? 36 : 22, s: NV, w: s.c == 2 ? 2 : 5 }) + (s.c ? C(110, 58, 14, '#CFE0F7', NV, 1.6) : El(108, 58, 26, 11, 'none', AZ, 2.4)); if (s.c) for (let i = 0; i < 8; i++) g += R(48 + i * 16, 20, 5, 10, s.c == 1 ? LJ : '#8FA3C7', { r: 1, s: NV, w: .8 }); if (f) { for (let i = 0; i < 4; i++) g += R(60 + i * 28, 16, 8, 14, '#fff') + Ln(64 + i * 28, 20, 64 + i * 28, 4, VM, 2.4); } g += T(280, 52, f ? 'vaza e morre' : 'nada acontece', { fs: 15, c: f ? VM : VD }) + T(280, 72, P[s.c], { fs: 12, c: CZ }); return { f: [360, 108, g], n: s.c == 1 ? (s.q ? 'A nistatina gruda no <b>ergosterol</b>, a gordura da membrana do fungo, e abre furos.' : 'O fungo não tem a parede das bactérias. O antibiótico <b>não</b> o atinge.') : s.c == 2 ? 'Nossa membrana tem <b>colesterol</b>, só parecido. Por isso é difícil fazer remédio contra fungo: somos parentes próximos.' : s.q ? 'Bactéria, em geral, não tem ergosterol.' : 'O antibiótico acerta a <b>parede</b> da bactéria.' };
  });
};
BW.riacho = function (el) {
  cena(el, [{ id: 'm', r: 'meses', a: 0, b: 12, v: 0 }, { id: 'c', r: 'temperatura', a: 10, b: 32, v: 20, u: ' °C' }], s => {
    const k = Math.exp(-(((s.c - 20) / 5.5) ** 2)), v = 1 / (1 + Math.exp((s.m - 5) * 1.4 * k)) * (1 + Math.exp(-7 * k)), n = Math.round(12 * lim(1 - (1 - v) * lim(k * 1.4, 0, 1), 0, 1)); let g = R(10, 8, 220, 96, '#DDEBD5', { r: 10, s: NV, w: 1.6 }) + Pa('M10 80 q40 -14 80 0 t80 0 t60 -4', 'none', '#9CC7F0', 14); for (let i = 0; i < 12; i++) { const x = 34 + (i % 6) * 34, y = 34 + Math.floor(i / 6) * 34, a = i < n; g += a ? `<g transform="translate(${x} ${y}) scale(.5)">${sapo(0, 0)}</g>` : El(x, y + 5, 10, 3, '#C4CBDA', NV, .8); } g += T(294, 48, `${n} de 12`, { fs: 20, c: n > 7 ? VD : VM }) + T(294, 66, 'rãs cantando', { fs: 11.5, c: CZ }); return { f: [360, 112, g], n: (k > .6 ? 'O fungo ataca a <b>pele</b>, por onde a rã respira e regula os sais.' : 'Fora da temperatura de que gosta, o fungo perde força.') + IL };
  });
};
BW.semras = function (el) {
  cena(el, [{ id: 'q', r: 'Rãs na mata', op: ['muitas', 'quase nenhuma'] }], s => {
    const g0 = [['algas do riacho', .3, .85, VD], ['mosquitos', .35, .75, LJ], ['cobras', .8, .4, VM], ['rãs', .9, .08, AZ]]; let g = `<g opacity="${s.q ? .25 : 1}">${sapo(58, 62)}</g>`; g0.forEach(([n, a, b, c], i) => g += T(214, 22 + i * 24, n, { fs: 11.5, a: 'end' }) + barra(222, 12 + i * 24, 120, 13, s.q ? b : a, c)); return { f: [360, 108, g], n: (s.q ? 'Sem girinos, as algas tomam o riacho. Sem rãs, sobram insetos e <b>faltam</b> cobras.' : 'A rã come e é comida: ela liga a água à mata.') + IL };
  });
};
BW.bolsas = function (el) {
  cena(el, [{ id: 'q', r: 'Fios do fungo', op: ['ligam', 'cortados'] }, { id: 's', r: 'Abeto', op: ['no sol', 'na sombra'], v: 1 }], s => {
    const v = s.q ? .04 : s.s ? .6 : .25; let g = Ln(8, 74, 232, 74, '#A67B45', 3) + arv(60, 74, '#8FCFA0', 1.05) + arv(176, 74, s.s ? '#2F6B4A' : '#5DBB6E', .85) + Pa('M28 74 Q28 6 60 6 Q92 6 92 74', 'none', AZ, 2) + (s.s ? Pa('M148 28 L204 14 L204 22 L148 36 Z', '#C4CBDA', NV, 1.2) : C(206, 18, 9, '#F7C948', LJ, 2)); if (s.q) g += Pa('M60 76 q10 16 34 16', 'none', '#8E4B9E', 2.4) + Pa('M176 76 q-10 16 -34 16', 'none', '#8E4B9E', 2.4) + Ln(118, 80, 118, 108, VM, 3); else g += Pa('M60 76 q20 26 58 22 t58 -22 M60 76 q30 14 58 12 t58 -12', 'none', '#8E4B9E', 2.4); for (let i = 0; i < 8; i++) g += C(38 + acaso(i) * 44, 18 + acaso(i + 9) * 44, 2.4, VM); for (let i = 0; i < v * 14; i++) g += C(166 + acaso(i + 30) * 20, 38 + acaso(i + 50) * 32, 2.4, VM); g += T(296, 44, 'carbono marcado', { fs: 10.5 }) + T(296, 58, 'no abeto', { fs: 10.5 }) + barra(252, 68, 88, 13, v, VM); return { f: [360, 114, g], n: (s.q ? 'Sem ligação, quase nada passa.' : s.s ? 'Na sombra, ele recebeu <b>mais</b>. Mas quanto isso ajuda ainda se discute.' : 'No sol, recebe menos.') + IL };
  });
};
BW.raizes = function (el) {
  cena(el, [{ id: 'q', r: 'Raiz', op: ['sozinha', 'com fungo'] }, { id: 'p', r: 'Solo', op: ['pobre', 'adubado'] }], s => {
    const v = s.p ? (s.q ? .85 : .75) : (s.q ? .75 : .2); let g = Ln(8, 46, 200, 46, '#A67B45', 3) + arv(100, 46, '#5DBB6E', .45 + v * .4) + Pa('M100 48 V84 M100 58 Q84 66 78 82 M100 58 Q118 66 124 82', 'none', '#8A5A3C', 4); if (s.q) for (let i = 0; i < 26; i++) { const a = [[78, 82], [100, 84], [124, 82]][i % 3]; g += Pa(`M${a[0]} ${a[1]} q${(acaso(i) - .5) * 40} ${(acaso(i + 9) - .3) * 20} ${(acaso(i + 20) - .5) * 130} ${(acaso(i + 44) - .4) * 34}`, 'none', '#B07BC4', 1.2); } for (let i = 0; i < (s.p ? 30 : 9); i++) g += C(18 + acaso(i + 3) * 172, 54 + acaso(i + 70) * 50, 2.4, LJ); g += T(284, 28, 'fósforo que chega', { fs: 11 }) + barra(232, 36, 104, 13, v, LJ) + T(284, 80, s.q ? 'paga em açúcar' : 'só a raiz busca', { fs: 13, c: AZ }); return { f: [360, 112, g], n: (s.q ? s.p ? 'Com adubo de sobra, o sócio ajuda pouco.' : 'Fios finíssimos alcançam o que a raiz <b>não</b> alcança.' : 'A raiz é grossa e só pega o que está perto.') + IL };
  });
};
BW.melao = function (el) {
  const N = ['mofo de 1928', 'mofo do melão', 'mutante de raio X', 'mutante de ultravioleta'], V = [4 / 900, 100 / 900, 500 / 900, 1];
  cena(el, [{ id: 'k', r: 'Mofo', op: N }], s => {
    let g = C(66, 58, 42, s.k == 1 ? '#F5C38A' : '#EEF4FF', NV, 2); if (s.k == 1) g += Pa('M66 16 Q44 58 66 100 M66 16 Q88 58 66 100', 'none', '#C98B4A', 1.6); for (let i = 0; i < 26; i++) { const a = acaso(i) * 6.283, r = Math.sqrt(acaso(i + 40)) * 26; g += C(66 + r * Math.cos(a), 58 + r * Math.sin(a), 5, i % 2 ? '#6FA98A' : '#8FC7A8', NV, .7); } g += T(230, 40, N[s.k], { fs: 15, c: AZ }) + T(230, 62, ['4', '100', '500', '900'][s.k] + ' unidades por mililitro', { fs: 11, c: CZ }) + barra(140, 70, 190, 16, V[s.k], LJ); return { f: [360, 112, g], n: ['O de Fleming fazia tão pouco que mal dava para testar.', 'Achado num melão mofado, em Peoria. Virou o <b>avô</b> dos mofos da indústria.', 'Bombardeado, sofreu mutações. Guardaram o <b>melhor</b>.', 'Feito em Wisconsin. Rende <b>225 vezes</b> o de Fleming.'][s.k] };
  });
};
