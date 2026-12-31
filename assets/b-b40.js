// B40 · Ambiente e Conservação
const NV = '#0E2354', CZ = '#6B7A99', LJ = '#F7821F', VM = '#D7263D', VD = '#15803D', AZ = '#2457D6', AM = '#F5B700', MR = '#8A5A33';
const El = (x, y, a, b, f, s = 'none', w = 1) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const Pa = (d, f = 'none', s = NV, w = 1.6) => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const G = (x, y, k, b, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${b}</g>`;
const acaso = n => { let h = Math.imul(Math.round(n * 1000) + 7, 0x9E3779B1); h = Math.imul(h ^ (h >>> 15), 0x85EBCA6B); h = Math.imul(h ^ (h >>> 13), 0xC2B2AE35); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const lim = (v, a, b) => Math.max(a, Math.min(b, v));
const barra = (x, y, w, h, v, f) => R(x, y, w, h, '#E6EBF5', { r: h / 2 }) + (v > 0 ? R(x, y, Math.max(h, w * Math.min(1, v)), h, f, { r: h / 2 }) : '');
const IL = ' (Valores ilustrativos.)', VE = '#8FCFA0', VF = '#2F7A4A', TE = '#A67B45', OR = '#F7821F';
const flx = (x1, x2, y, c = OR) => Ln(x1, y, x2, y, c, 2.6) + Pa(`M${x2 - 6} ${y - 5} l6 5 l-6 5`, 'none', c, 2.6);
const dado = n => { let a = n * 9301 + 49297; return () => { a = (a * 9301 + 49297) % 233280; return a / 233280; }; };
const pomba = (x, y, k = 1, c = '#8FA3C4') => G(x, y, k, Pa('M-14 2 L-26 6 L-14 -4 Z', c, NV, 1.2) + El(-3, 0, 13, 7, c, NV, 1.4) + C(10, -6, 5, c, NV, 1.3) + Pa('M15 -6 l5 1.5 l-5 2 Z', OR, NV, .8) + C(11.5, -7, 1.1, NV) + Pa('M-6 -4 Q2 -16 -10 -18 Q-14 -8 -6 -4 Z', '#6E83A8', NV, 1.2));
const tarta = (x, y, k = 1) => G(x, y, k, Pa('M18 2 Q26 -12 30 -14 Q37 -15 36 -9 Q30 -6 24 6 Z', '#8E9A6B', NV, 1.4) + R(-16, 4, 8, 11, '#8E9A6B', { r: 2, s: NV, w: 1.3 }) + R(8, 4, 8, 11, '#8E9A6B', { r: 2, s: NV, w: 1.3 }) + Pa('M-24 6 Q-20 -18 0 -19 Q20 -18 23 6 Z', '#7A6A42', NV, 1.7) + Pa('M-10 -16 L-6 6 M10 -16 L6 6 M-20 -6 L20 -6', 'none', NV, 1) + C(33, -11, 1, NV));
const arv = (x, y, k = 1, c = VF) => G(x, y, k, Ln(0, 0, 0, -16, MR, 4) + C(0, -24, 11, c, NV, 1.4));
const pato = (x, y, k = 1) => G(x, y, k, Pa('M-12 0 Q-14 8 0 9 Q12 9 11 0 Q4 2 2 -3 Q-4 2 -12 0 Z', AM, NV, 1.4) + C(5, -8, 6, AM, NV, 1.4) + Pa('M11 -8 l6 1 l-6 3 Z', OR, NV, .9) + C(7, -9.5, 1.1, NV));
// 1
BW.pombos = function (el) {
  const L = [['1860', 'bilhões', 60, 'Um só bando passou voando com mais de <b>dois bilhões</b> de aves, pela conta de quem viu.'], ['anos 1870', 'poucos milhões', 14, 'O telégrafo avisa onde estão os ninhos, e o trem leva caçadores e <b>carne</b>.'], ['1906', 'sete', 7, 'Só <b>sete</b>, e todos em gaiolas.'], ['1914', 'nenhum', 0, 'Em 1º de setembro morre <b>Martha</b>, a última.']];
  cena(el, [{ id: 'k', r: 'Ano', op: L.map(l => l[0]) }], s => {
    const l = L[s.k]; let g = R(6, 6, 208, 102, '#DCE9FA', { r: 8 }); for (let i = 0; i < l[2]; i++) g += s.k == 0 ? pomba(20 + (i % 10) * 19.6 + (i * 7) % 5, 18 + Math.floor(i / 10) * 16, .36) : pomba(28 + (i % 7) * 28, 30 + Math.floor(i / 7) * 36, .62); g += (l[2] ? '' : T(110, 62, 'silêncio', { fs: 13, c: CZ })) + T(290, 54, l[1], { fs: l[1].length > 9 ? 13.5 : 20, c: s.k ? VM : AZ }) + T(290, 74, 'pombos-passageiros', { fs: 9.6, c: CZ }); return { f: [360, 114, g], n: l[3] };
  });
};
BW.area = function (el) {
  cena(el, [{ id: 'a', r: 'mata que resta (%)', a: 1, b: 100, v: 50, st: 1 }], s => {
    const f = a => 100 * Math.pow(a / 100, .25), X = a => 16 + a * 1.96, Y = v => 98 - v * .84; let d = ''; for (let a = 1; a <= 100; a++) d += (d ? 'L' : 'M') + X(a).toFixed(1) + ' ' + Y(f(a)).toFixed(1); const v = f(s.a), g = Ln(16, 98, 214, 98, NV, 2) + Ln(16, 98, 16, 10, NV, 2) + Pa(d, 'none', VD, 3) + C(X(s.a), Y(v), 5.5, VM, NV, 1.4) + T(290, 44, dec(v, 0) + '%', { fs: 23, c: VD }) + T(290, 62, 'das espécies ficam', { fs: 10, c: CZ }) + T(290, 84, 'com ' + s.a + '% da mata', { fs: 11, c: OR }); return { f: [360, 110, g], n: (s.a > 60 ? 'No começo, perde-se pouco. Parece que <b>dá</b> para cortar mais.' : s.a > 15 ? 'A curva começa a <b>cair</b>.' : 'No fim, cada pedacinho cortado leva <b>muitas</b> espécies.') + ' (Curva típica; muda de um lugar para outro.)' };
  });
};
// 2
BW.diego = function (el) {
  const L = [['anos 1960', 15, 'Sobram <b>15</b> na ilha inteira. Cabras comeram as plantas. Vão todas para o centro de criação.'], ['1976', 15, 'Diego chega de San Diego. Era mais um macho para uma espécie quase <b>acabada</b>.'], ['2020', 2300, 'Uns <b>2 300</b> na ilha, sem cabras. O programa fecha, e Diego volta para casa.']];
  cena(el, [{ id: 'k', r: 'Ano', op: L.map(l => l[0]), v: 0 }], s => {
    const l = L[s.k]; let g = R(6, 70, 208, 38, '#E5CF9A', { r: 6 }); if (s.k < 2) for (let i = 0; i < 15; i++) g += tarta(24 + (i % 5) * 41, 30 + Math.floor(i / 5) * 32, .5); else for (let i = 0; i < 46; i++) g += tarta(16 + (i % 10) * 20.4, 18 + Math.floor(i / 10) * 20, .28); g += T(290, 48, fmt(l[1]), { fs: 24, c: s.k == 2 ? VD : VM }) + T(290, 66, 'tartarugas de Española', { fs: 9.2, c: CZ }) + (s.k == 2 ? T(290, 88, 'cada uma: 50', { fs: 9.5, c: CZ }) : ''); return { f: [360, 114, g], n: l[2] };
  });
};
BW.genes = function (el) {
  cena(el, [{ id: 'n', r: 'casais que recomeçam', a: 1, b: 50, v: 7, st: 1 }, { id: 'g', r: 'gerações', a: 0, b: 20, v: 10, st: 1 }], s => {
    const v = 100 * Math.pow(1 - 1 / (4 * s.n), s.g), cs = [VM, OR, AM, VD, AZ, '#8E4B9E', '#F2A7B0', '#5FA653', '#4F7FD0', MR]; const q = Math.max(1, Math.round(v / 10)); let g = R(8, 8, 204, 98, '#F6F8FD', { s: NV, w: 1.2, r: 8 }); for (let i = 0; i < 40; i++) g += C(24 + (i % 10) * 19.3, 22 + Math.floor(i / 10) * 23.5, 7.4, cs[Math.floor(acaso(i * 13 + 5) * q)], NV, 1); g += T(290, 48, dec(v, 0) + '%', { fs: 23, c: v > 80 ? VD : VM }) + T(290, 66, 'da variedade fica', { fs: 10, c: CZ }); return { f: [360, 114, g], n: (s.n < 4 ? 'Pouquíssimos pais: em poucas gerações, todos são <b>parentes</b>.' : s.n < 20 ? 'Perde-se um pouco a cada <b>geração</b>.' : 'Com muitos pais, a variedade quase não cai.') + ' (Conta para casais iguais, sem chegada de outros.)' };
  });
};
// 3
BW.cobra = function (el) {
  cena(el, [{ id: 't', r: 'anos depois da chegada', a: 0, b: 45, v: 20, st: 5 }], s => {
    const av = Math.round(12 - 9 / (1 + Math.exp(-(s.t - 25) / 4.5))), co = Math.round(200 / (1 + Math.exp(-(s.t - 22) / 4.5))) / 100; let g = R(6, 6, 208, 102, '#E4F1DF', { r: 8 }); for (let i = 0; i < 12; i++) { const x = 32 + (i % 4) * 50, y = 28 + Math.floor(i / 4) * 32; g += i < av ? pomba(x, y, .62, ['#5B8BD0', OR, '#8FCFA0', '#F2C14E'][i % 4]) : Pa(`M${x - 15} ${y + 5} q6 -11 12 0 t12 0 q5 -5 7 -9`, 'none', '#8A5A33', 4); } g += T(290, 42, av + ' de 12', { fs: 19, c: AZ }) + T(290, 58, 'aves da mata', { fs: 10, c: CZ }) + barra(240, 74, 100, 10, co / 2, MR) + T(290, 98, 'cobras', { fs: 10, c: MR }); return { f: [360, 114, g], n: (s.t < 12 ? 'Chegou escondida em carga. Ninguém <b>nota</b>.' : s.t < 30 ? 'As aves nunca viram cobra assim: não <b>fogem</b>.' : 'Nove de doze aves da mata <b>sumiram</b>. São uns 2 milhões de cobras.') + ' (O ritmo é ilustrativo.)' };
  });
};
BW.cedo = function (el) {
  cena(el, [{ id: 't', r: 'anos até agir', a: 0, b: 10, v: 2, st: 1 }], s => {
    const a = Math.min(100, .2 * Math.pow(1.9, s.t)), c = 2 * Math.pow(1.9, s.t); let g = R(8, 6, 204, 102, '#DDEBC4', { s: NV, w: 1.3, r: 4 }); const n = Math.max(1, Math.round(a / 100 * 160)); const o = Array.from({ length: 160 }, (_, i) => i).sort((p, q) => Math.hypot(p % 16 - 4, Math.floor(p / 16) - 6) - Math.hypot(q % 16 - 4, Math.floor(q / 16) - 6)); for (let i = 0; i < Math.min(160, n); i++) g += R(10 + (o[i] % 16) * 12.5, 8 + Math.floor(o[i] / 16) * 9.8, 12, 9.3, VM, { r: 2 }); g += T(290, 44, dec(a, a < 10 ? 1 : 0) + '%', { fs: 21, c: VM }) + T(290, 61, 'da ilha tomada', { fs: 10, c: CZ }) + T(290, 86, 'custo: ' + fmt(Math.round(c)), { fs: 14, c: OR }); return { f: [360, 114, g], n: (s.t < 3 ? 'Dá para catar <b>um por um</b> e resolver.' : s.t < 7 ? 'Já custa caro, e alguns <b>escapam</b>.' : 'Tarde demais para tirar tudo. Só resta <b>controlar</b>.') + IL };
  });
};
// 4
BW.encosta = function (el) {
  cena(el, [{ id: 'm', r: 'encosta com mata (%)', a: 0, b: 100, v: 60, st: 10 }, { id: 'c', r: 'chuva (mm)', a: 20, b: 100, v: 60, st: 10 }], s => {
    const inf = .25 + .65 * s.m / 100, ent = Math.round(s.c * inf), esc = s.c - ent, n = Math.round(s.m / 100 * 6); let g = R(6, 6, 208, 102, '#E8F1FC', { r: 6 }) + Pa('M8 34 L214 88 V108 H8 Z', s.m > 40 ? '#A67B45' : '#C98F5A', NV, 1.6); for (let i = 0; i < s.c / 6; i++) g += Ln(18 + (i * 31) % 190, 10 + (i * 17) % 22, 15 + (i * 31) % 190, 17 + (i * 17) % 22, AZ, 1.6); for (let i = 0; i < n; i++) g += arv(28 + i * 30, 40 + i * 7.9, .85); g += Pa('M20 34 L206 83', 'none', esc > 25 ? '#A5692F' : AZ, Math.max(1, esc / 7)) + T(290, 38, 'entra: ' + ent + ' mm', { fs: 14, c: AZ }) + T(290, 60, 'escorre: ' + esc + ' mm', { fs: 13, c: OR }) + T(290, 84, esc > 35 ? 'enchente, barro' : ent > 40 ? 'nascente cheia' : '', { fs: 11.5, c: esc > 35 ? VM : VD }); return { f: [360, 114, g], n: 'A copa amansa a chuva, e o chão de folhas a <b>bebe</b>. Essa água sai depois, aos poucos, nas <b>nascentes</b>.' + IL };
  });
};
BW.replante = function (el) {
  cena(el, [{ id: 't', r: 'anos depois de plantar', a: 0, b: 60, v: 10, st: 5 }], s => {
    const k = .3 + 1.5 * (1 - Math.exp(-s.t / 18)), n = 4 + Math.min(6, Math.floor(s.t / 10)); let g = R(6, 6, 208, 102, '#E8F1FC', { r: 6 }) + R(6, 92, 208, 16, s.t < 5 ? '#D9B27C' : '#8A6A3F'); for (let i = 0; i < n; i++) g += arv(20 + i * 196 / (n - 1), 94, k * (.82 + (i * 37 % 10) / 28), [VF, '#4E9A5F', '#5FA653'][i % 3]); if (s.t >= 15) g += pomba(60, 18, .5, OR); if (s.t >= 30) g += Pa('M150 92 q20 8 60 6', 'none', AZ, 4); g += T(290, 42, s.t < 5 ? 'capim e mudas' : s.t < 20 ? 'sombra' : s.t < 40 ? 'bichos voltam' : 'mata de novo', { fs: 13.5, c: VD }) + T(290, 62, 'ano ' + (1862 + s.t), { fs: 11, c: CZ }); return { f: [360, 114, g], n: (s.t < 5 ? 'É a fase mais difícil: <b>formiga</b>, capim e sol.' : s.t < 20 ? 'As que crescem depressa fazem <b>sombra</b> para as outras.' : s.t < 40 ? 'Aves trazem <b>sementes</b> que ninguém plantou.' : 'A floresta se refaz sozinha, mas leva <b>muito</b> tempo para ter tudo o que tinha.') + IL };
  });
};
// 5
BW.rio = function (el) {
  cena(el, [{ id: 'e', r: 'esgoto sem tratar (%)', a: 0, b: 100, v: 80, st: 10 }, { id: 'k', r: 'km depois do cano', a: 0, b: 50, v: 15, st: 5 }], s => {
    const f = x => Math.max(0, 9 - s.e * .28 * (Math.exp(-x * .045) - Math.exp(-x * .13))), v = f(s.k), X = x => 14 + x * 4, Y = q => 70 - q * 6.2; let d = ''; for (let x = 0; x <= 50; x++) d += (d ? 'L' : 'M') + X(x) + ' ' + Y(f(x)).toFixed(1); const g = R(14, 78, 200, 26, s.e > 50 ? '#8C9470' : s.e > 20 ? '#7FA8C0' : '#6FA3E6', { r: 5 }) + (v > 4 ? El(X(s.k), 91, 8, 4.4, OR, NV, 1) + Pa(`M${X(s.k) - 8} 91 l-6 -4 v8 Z`, OR, NV, 1) : T(X(s.k), 95, 'x', { fs: 12, c: VM })) + Ln(14, 70, 214, 70, NV, 2) + Ln(14, 70, 14, 10, NV, 2) + `<path d="M14 ${Y(4)} H214" stroke="${VM}" stroke-width="1.6" stroke-dasharray="5 4"/>` + Pa(d, 'none', AZ, 3) + C(X(s.k), Y(v), 5, AZ, NV, 1.3) + T(290, 42, dec(v, 1), { fs: 22, c: v > 4 ? AZ : VM }) + T(290, 60, 'mg de oxigênio por litro', { fs: 9, c: CZ }) + T(290, 84, v > 4 ? 'há peixes' : 'rio sem peixes', { fs: 13, c: v > 4 ? VD : VM }); return { f: [360, 112, g], n: 'Não é o esgoto que mata direto: as <b>bactérias</b> que o comem gastam o oxigênio. Mais adiante, o rio se recupera.' + IL };
  });
};
BW.etapas = function (el) {
  const L = [['chega', 100, 'Quase tudo é água. O resto é restos, gordura, micróbios e sabão.'], ['grade', 90, 'Seguram pano, plástico, areia. Fio dental e lenço <b>entopem</b> tudo.'], ['decantar', 65, 'A água para, e o pesado <b>afunda</b>: é o lodo.'], ['bactérias', 10, 'Com ar borbulhando, elas <b>comem</b> o que está dissolvido. É o rio, só que depressa e no lugar certo.'], ['desinfetar', 5, 'Cloro ou luz ultravioleta mata os <b>micróbios</b> que sobraram.']];
  cena(el, [{ id: 'k', r: 'Etapa', op: L.map(l => l[0]) }], s => {
    const l = L[s.k]; let g = R(30, 14, 160, 88, `hsl(${40 + (100 - l[1]) * 1.6} 40% ${46 + (100 - l[1]) * .3}%)`, { s: NV, w: 2, r: 8 }); for (let i = 0; i < l[1] / 2.5; i++) g += C(40 + (i * 53) % 142, s.k == 2 ? 84 + (i * 7) % 13 : 24 + (i * 29) % 70, 2.6 + (i % 3), '#5E4324', NV, .5); if (s.k == 3) for (let i = 0; i < 16; i++) g += C(44 + (i * 37) % 134, 28 + (i * 23) % 64, 3, '#fff', AZ, 1); if (s.k == 1) g += [60, 80, 100, 120, 140, 160].map(x => Ln(x, 14, x, 102, NV, 2.4)).join(''); g += T(290, 46, l[1] + '%', { fs: 23, c: l[1] > 40 ? VM : VD }) + T(290, 64, 'da sujeira', { fs: 10.5, c: CZ }); return { f: [360, 114, g], n: l[2] + IL };
  });
};
// 6
BW.patinhos = function (el) {
  const P = [[96, 62], [118, 40], [150, 30], [172, 44], [160, 74], [120, 84], [84, 80], [80, 62], [96, 50]];
  cena(el, [{ id: 'm', r: 'meses no mar', a: 0, b: 36, v: 10, st: 1 }], s => {
    const u = s.m / 36 * (P.length - 1), i = Math.min(P.length - 2, Math.floor(u)), f = u - i, x = P[i][0] + (P[i + 1][0] - P[i][0]) * f, y = P[i][1] + (P[i + 1][1] - P[i][1]) * f; const g = R(8, 6, 206, 102, '#CFE2F8', { s: NV, w: 1.4, r: 6 }) + Pa('M8 6 H60 Q70 16 58 26 Q66 38 48 46 Q50 66 34 72 Q36 92 20 98 L8 100 Z', '#E9DDB8', NV, 1.4) + Pa('M130 6 H214 V104 Q204 86 198 66 Q194 46 182 34 Q166 20 146 20 Q136 14 130 6 Z', '#E9DDB8', NV, 1.4) + T(30, 24, 'Ásia', { fs: 9 }) + T(190, 22, 'América', { fs: 9 }) + `<path d="M${P.map(p => p.join(' ')).join(' L')}" fill="none" stroke="${AZ}" stroke-width="2" stroke-dasharray="4 4"/>` + C(96, 62, 3.4, VM) + pato(x, y, .9) + T(290, 44, s.m + (s.m == 1 ? ' mês' : ' meses'), { fs: 18, c: OR }) + T(290, 64, s.m == 0 ? 'cai do navio' : s.m < 9 ? 'rumo ao Alasca' : s.m < 14 ? 'praias do Alasca' : 'dando a volta', { fs: 11.5, c: AZ }); return { f: [360, 114, g], n: (s.m < 9 ? 'Dez de janeiro de 1992: <b>28 800</b> bichinhos caem no mar.' : s.m < 14 ? 'Alguns chegam à praia. Os achados mostram o <b>caminho</b>.' : 'Os outros seguem a corrente: a volta leva uns <b>três anos</b>.') + ' (Mapa e rota simplificados.)' };
  });
};
BW.cem = function (el) {
  cena(el, [{ id: 'k', r: 'De cada 100 kg de plástico', op: ['no mundo hoje', 'se dobrar a coleta'] }], s => {
    const r = [9, 18][s.k]; let g = ''; for (let i = 0; i < 100; i++) { const x = 20 + (i % 20) * 10, y = 16 + Math.floor(i / 20) * 19; g += R(x - 3.4, y - 4, 6.8, 12, i < r ? VD : '#C9D2E3', { s: NV, w: .8, r: 2 }) + R(x - 1.6, y - 7, 3.2, 3.4, i < r ? VD : '#C9D2E3', { s: NV, w: .6 }); } g += T(290, 48, r + ' kg', { fs: 23, c: VD }) + T(290, 66, 'são reciclados', { fs: 10.5, c: CZ }); return { f: [360, 110, g], n: s.k ? 'Melhora, mas <b>82</b> continuam indo para aterro, fogo ou natureza. Usar <b>menos</b> conta mais.' : 'Só <b>9</b> em cada 100. O resto vai para aterro, queima ou se perde por aí.' };
  });
};
// 7
BW.cilindro = function (el) {
  cena(el, [{ id: 'k', r: 'No vidro há', op: ['ar seco', 'ar úmido', 'gás carbônico'], v: 2 }, { id: 't', r: 'minutos', a: 0, b: 40, v: 15, st: 1 }], s => {
    const M = [16, 21, 28][s.k], c = [.16, .12, .055][s.k], f = t => t <= 20 ? 20 + M * (1 - Math.exp(-t * .16)) : 20 + M * (1 - Math.exp(-3.2)) * Math.exp(-(t - 20) * c), v = f(s.t), sol = s.t < 20; const g = R(76, 16, 58, 84, ['#EEF3FB', '#CFE2F8', '#F6D9B8'][s.k], { s: NV, w: 2, r: 12 }) + R(101, 24, 8, 58, '#fff', { s: NV, w: 1.2, r: 4 }) + R(102.6, 80 - (v - 15) * 1.5, 4.8, (v - 15) * 1.5 + 4, VM, { r: 2 }) + C(105, 86, 7, VM, NV, 1.2) + (sol ? C(32, 28, 13, AM, NV, 1.5) + Pa('M50 36 l18 8 M46 46 l20 16', 'none', OR, 2.4) : T(32, 32, 'sombra', { fs: 10.5, c: CZ })) + T(290, 46, dec(v, 0) + ' °C', { fs: 22, c: VM }) + T(290, 64, sol ? 'ao sol' : 'já na sombra', { fs: 10.5, c: CZ }); return { f: [360, 112, g], n: ['O que <b>menos</b> esquenta.', 'O vapor de água esquenta <b>mais</b> que o ar seco.', 'Esquenta mais que os outros e <b>demora</b> muito a esfriar.'][s.k] + ' (Ordem dos resultados de Foote; os graus são ilustrativos.)' };
  });
};
BW.bolhas = function (el) {
  const L = [['800 mil anos', 300, 'até 300', 'Em todas as idas e vindas do gelo, <b>nunca</b> passou muito disso.'], ['1750', 280, '280', 'Antes das fábricas a carvão.'], ['2025', 426.8, '426,8', 'Mais de <b>50%</b> acima de 1750. O gelo antigo não mostra nada igual.']];
  cena(el, [{ id: 'k', r: 'O ar de', op: L.map(l => l[0]), v: 2 }], s => {
    const l = L[s.k], n = Math.round(l[1] / 10); let g = R(30, 10, 160, 92, '#DDF0FB', { s: NV, w: 1.6, r: 10 }) + Pa('M40 22 L70 14 M170 96 L184 80', 'none', '#fff', 4); for (let i = 0; i < n; i++) g += C(44 + (i * 47) % 134, 24 + (i * 31) % 66, 4.4, s.k == 2 ? VM : AZ, '#fff', 1.2); g += T(290, 48, l[2], { fs: 22, c: s.k == 2 ? VM : AZ }) + T(290, 66, 'partes por milhão', { fs: 10, c: CZ }) + T(290, 86, 'de gás carbônico', { fs: 10, c: CZ }); return { f: [360, 112, g], n: l[3] + ' Cada bolinha: 10 partes.' };
  });
};
// 8
BW.baleias = function (el) {
  const L = [['1986', 2, 'Entra em vigor a proibição mundial da caça comercial. No ano seguinte, o Brasil faz a sua <b>lei</b>.'], ['2018', 20, 'Mais baleias, e também mais encalhes e <b>redes</b> no caminho.'], ['2023', 35, 'Contadas de avião. A espécie se refez porque pararam de <b>matá-la</b>.']];
  cena(el, [{ id: 'k', r: 'Ano', op: L.map(l => l[0]) }], s => {
    const l = L[s.k]; let g = R(6, 6, 208, 102, '#BFD8F5', { r: 8 }); for (let i = 0; i < l[1]; i++) g += G(22 + (i % 7) * 28.5, 18 + Math.floor(i / 7) * 19.5, .5, Pa('M-20 0 Q-10 -12 8 -8 Q20 -5 24 2 Q12 10 -6 7 Q-14 5 -20 0 L-28 -7 L-26 1 L-30 8 Z', '#3F5F94', NV, 2) + C(15, 0, 1.6, '#fff')); g += T(290, 48, 'uns ' + l[1] + ' mil', { fs: 18, c: AZ }) + T(290, 66, 'jubartes no Brasil', { fs: 10, c: CZ }) + T(290, 86, 'cada uma: mil', { fs: 9.5, c: CZ }); return { f: [360, 114, g], n: l[2] };
  });
};
