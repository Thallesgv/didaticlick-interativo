// BB4 · Divisão Celular e Gametas: simulações
const NV = '#0E2354', CZ = '#6B7A99', LJ = '#F7821F', VM = '#D7263D', VD = '#15803D', AZ = '#2457D6', RX = '#7A4BB5', CEL = '#FFF6E6';
const El = (x, y, a, b, f, s = 'none', w = 1) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const Pa = (d, f = 'none', s = NV, w = 1.6) => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const G = (x, y, k, b, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${b}</g>`;
const acaso = n => { const x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
const lim = (v, a, b) => Math.max(a, Math.min(b, v)), mix = (a, b, k) => a + (b - a) * k;
// cromossomo: d = duplicado (duas cromátides)
const Cr = (x, y, h, c, d, r = 0) => G(x, y, 1, d ? [-1, 1].map(s => Pa(`M${s * 5} ${-h} Q${s * 3} -3 ${s} 0 Q${s * 3} 3 ${s * 5} ${h}`, 'none', c, 4.6)).join('') + C(0, 0, 2.6, NV) : Pa(`M0 ${-h} V${h}`, 'none', c, 5) + C(0, 0, 2.2, NV), r);
const Esp = (x, y, k = 1, r = 0, c = AZ) => G(x, y, k, El(0, 0, 5, 3.4, c, NV, .8) + Pa('M-5 0 q-4 -4 -8 0 t-8 0 t-8 0', 'none', NV, 1.2), r);
const Bb = (x, y, c, k = 1) => G(x, y, k, C(0, -8, 7, '#F5DCC8', NV, 1.4) + R(-7, 0, 14, 17, c, { r: 6, s: NV, w: 1.4 }));

BW.renova = function (el) {
  // tempos médios aproximados de renovação, em dias (0 = quase não troca)
  const K = [['forro do intestino', 4], ['pele', 28], ['glóbulo vermelho', 120], ['osso', 3650], ['neurônio do cérebro', 0]], D = [1, 4, 7, 14, 30, 60, 120, 365, 1095, 3650, 5475], N = ['1 dia', '4 dias', '1 semana', '2 semanas', '1 mês', '2 meses', '4 meses', '1 ano', '3 anos', '10 anos', '15 anos'];
  cena(el, [{ id: 'q', r: 'Tecido (tempos aproximados)', op: K.map(x => x[0]) }, { id: 'd', r: 'depois de', a: 0, b: 10, v: 1, fmt: v => N[v] }], s => {
    const [n, t] = K[s.q], p = t ? lim(D[s.d] / t, 0, 1) : 0, q = Math.round(p * 60); let g = '';
    for (let i = 0; i < 60; i++) { const x = 16 + (i % 12) * 28, y = 12 + Math.floor(i / 12) * 28, k = (i * 37) % 60 < q; g += R(x, y, 25, 25, k ? '#A7D7A9' : '#D7DCE5', { r: 7, s: k ? VD : CZ, w: 1.2 }) + C(x + 12.5, y + 12.5, 4.5, k ? VD : CZ); }
    const v = t ? D[s.d] / t : 0;
    return { f: [360, 156, g], n: !t ? 'Os neurônios do cérebro, em sua maioria, <b>têm a sua idade</b>. Por isso protegemos a cabeça.' : `<b>${Math.round(p * 100)}%</b> das células foram trocadas. ` + (v >= 2 ? `Deu para trocar tudo umas <b>${fmt(Math.floor(v))} vezes</b>.` : v >= 1 ? 'Tudo novo, uma vez.' : 'Em verde, as novas.') };
  });
};
BW.cubos = function (el) {
  cena(el, [{ id: 'l', r: 'lado', a: 1, b: 8, v: 4, u: 'cm' }, { id: 'n', r: 'cortes', a: 1, b: 8, v: 1, fmt: v => v == 1 ? 'nenhum' : 'em ' + v }], s => {
    const L = 34 + s.l * 9, x = 22, y = 40 + (106 - L) / 1, d = L * .3, n = s.n; let g = '', F = (p, f) => `<polygon points="${p.map(q => q.map(z => z.toFixed(1)).join(',')).join(' ')}" fill="${f}" stroke="${NV}" stroke-width="1.6"/>`; const Y = 152 - L;
    g += F([[x, Y], [x + L, Y], [x + L, Y + L], [x, Y + L]], '#CFE3F7') + F([[x, Y], [x + d, Y - d], [x + L + d, Y - d], [x + L, Y]], '#E4F0FB') + F([[x + L, Y], [x + L + d, Y - d], [x + L + d, Y + L - d], [x + L, Y + L]], '#A9CDEB');
    for (let i = 1; i < n; i++) { const u = L * i / n, e = d * i / n; g += [[x + u, Y, x + u, Y + L], [x, Y + u, x + L, Y + u], [x + u, Y, x + u + d, Y - d], [x + e, Y - e, x + e + L, Y - e], [x + L + e, Y - e, x + L + e, Y - e + L], [x + L, Y + u, x + L + d, Y + u - d]].map(q => Ln(...q, NV, 1)).join(''); }
    const V = s.l ** 3, A = 6 * s.l ** 2 * n, r = A / V, b = lim(r / 8, 0, 1); g += T(262, 28, `volume ${fmt(V)} cm³`, { fs: 13 }) + T(262, 50, `área ${fmt(A)} cm²`, { fs: 13, c: VD }) + T(262, 84, 'área para cada cm³', { fs: 11.5, c: CZ }) + R(184, 92, 156, 18, '#EEF1F6', { r: 6 }) + R(184, 92, 156 * b, 18, r > 3 ? VD : r > 1.5 ? '#F5B700' : VM, { r: 6 }) + T(262, 130, dec(r) + ' cm²', { fs: 14 });
    return { f: [360, 164, g], n: `${n == 1 ? 'Cubo inteiro' : `<b>${fmt(n ** 3)} pedaços</b> iguais`}. ` + (r < 1.5 ? 'Falta porta: o centro passaria fome.' : n > 1 ? `A área ficou ${n} vezes maior, com o mesmo volume.` : 'Agora corte, sem mudar o lado.') };
  });
};
// posições dos 4 cromossomos (azul grande, vermelho grande, azul pequeno, vermelho pequeno)
const Kr = [[AZ, 13], [VM, 13], [AZ, 7], [VM, 7]];
BW.fases = function (el) {
  const P0 = [[-26, -14, 30], [18, -20, -40], [-8, 24, 70], [28, 20, 10]];
  cena(el, [{ id: 'q', r: 'Célula', op: ['animal', 'planta'] }, { id: 'm', r: 'tempo', a: 0, b: 100, v: 0, fmt: v => v < 20 ? 'intérfase' : v < 40 ? 'prófase' : v < 58 ? 'metáfase' : v < 80 ? 'anáfase' : 'telófase' }], s => {
    const m = s.m, pl = s.q; let g = ''; const cx = 180, cy = 84, sep = lim((m - 58) / 22, 0, 1), al = lim((m - 32) / 10, 0, 1), fim = lim((m - 80) / 20, 0, 1);
    if (pl) { g += R(cx - 104, cy - 66, 208, 132, '#EDF6E4', { r: 8, s: '#3F7D2B', w: 5 }); if (fim) g += Ln(cx, cy - 64 * fim, cx, cy + 64 * fim, '#3F7D2B', 5); }
    else if (!fim) g += El(cx, cy, 78 + 26 * sep, 68 - 6 * sep, CEL, LJ, 3); else { const c = 60 * (1 - fim), W = 104; g += Pa(`M${cx} ${cy - c} C${cx + 14} ${cy - 66} ${cx + W} ${cy - 74} ${cx + W} ${cy} C${cx + W} ${cy + 74} ${cx + 14} ${cy + 66} ${cx} ${cy + c} C${cx - 14} ${cy + 66} ${cx - W} ${cy + 74} ${cx - W} ${cy} C${cx - W} ${cy - 74} ${cx - 14} ${cy - 66} ${cx} ${cy - c}z`, CEL, LJ, 3); }
    if (m < 20) { g += C(cx, cy, 42, '#E6DBF6', RX, 2.4); Kr.forEach(([c], i) => { for (let k = 0; k <= (m > 10 ? 1 : 0); k++) g += Pa(`M${cx - 26 + i * 5} ${cy - 20 + i * 12 + k * 4} q8 -9 16 0 t16 0 t14 0`, 'none', c, 2); }); }
    else if (m < 58) { if (m < 28) g += C(cx, cy, 42, 'none', RX, 1.6); if (al) for (let i = 0; i < 4; i++) for (const q of [-1, 1]) g += Ln(cx + q * 70, cy, cx, cy - 42 + i * 28, '#B8C2D6', 1.4); Kr.forEach(([c, h], i) => g += Cr(mix(cx + P0[i][0], cx, al), mix(cy + P0[i][1], cy - 42 + i * 28, al), h, c, 1, mix(P0[i][2], 0, al))); }
    else { const X = mix(3, 58, sep); if (fim > .3) for (const q of [-1, 1]) g += C(cx + q * 58, cy, 34, '#E6DBF6', RX, 2); for (const q of [-1, 1]) Kr.forEach(([c, h], i) => { const y = mix(cy - 42 + i * 28, cy - 24 + i * 16, sep); if (sep < 1 && !fim) g += Ln(cx + q * (76 + 14 * sep), cy, cx + q * X, y, '#B8C2D6', 1.4); g += G(cx + q * X, y, 1, Pa(`M${-q * 7 * sep} ${-h * .62} Q${q * 6 * sep} 0 ${-q * 7 * sep} ${h * .62}`, 'none', c, 4.6)); }); }
    return { f: [360, 168, g], n: m < 20 ? (m > 10 ? 'O DNA foi <b>copiado</b>: cada fio tem agora um gêmeo.' : '<b>Intérfase.</b> O DNA é um emaranhado. Logo será copiado.') : m < 40 ? '<b>Prófase.</b> Os fios enrolam, e o núcleo se desfaz.' : m < 58 ? '<b>Metáfase.</b> Fila no meio. Cada cromossomo está preso pelos dois lados.' : m < 80 ? '<b>Anáfase.</b> As cópias se separam: 4 para cada lado.' : fim < 1 ? '<b>Telófase.</b> Voltam os núcleos. ' + (pl ? 'Uma <b>parede</b> nova cresce no meio.' : 'A cintura aperta.') : 'Duas células <b>iguais</b>, com 4 cromossomos cada, como a mãe.' };
  });
};
BW.ciclo = function (el) {
  cena(el, [{ id: 'h', r: 'hora', a: 0, b: 24, v: 0, st: .5, fmt: v => dec(v) + ' h' }], s => {
    const h = s.h, E = [[0, 11, '#8CB8E8', 'G1'], [11, 19, '#F5B700', 'S'], [19, 23, '#8CCB9B', 'G2'], [23, 24, VM, 'M']], p = (t, r) => [90 + r * Math.sin(t * Math.PI / 12), 84 - r * Math.cos(t * Math.PI / 12)]; let g = '';
    E.forEach(([a, b, c, n]) => { const u = p(a + .08, 56), v = p(b - .08, 56), t = p((a + b) / 2, 34); g += `<path d="M${u[0].toFixed(1)} ${u[1].toFixed(1)} A56 56 0 0 1 ${v[0].toFixed(1)} ${v[1].toFixed(1)}" fill="none" stroke="${c}" stroke-width="22"/>` + (n == 'M' ? '' : T(t[0], t[1] + 4, n, { fs: 13 })); }); const q = p(h, 68); g += Ln(90, 84, q[0], q[1], NV, 4) + C(90, 84, 6, NV) + T(84, 14, 'M', { fs: 12, c: VM });
    const dna = h < 11 ? 1 : h < 19 ? 1 + (h - 11) / 8 : h < 24 ? 2 : 1, e = h < 11 ? 0 : h < 19 ? 1 : h < 23 ? 2 : 3; if (h == 24) g += C(226, 48, 21, CEL, LJ, 2.6) + C(274, 48, 21, CEL, LJ, 2.6) + C(226, 48, 9, '#E6DBF6', RX, 2) + C(274, 48, 9, '#E6DBF6', RX, 2); else { const r = 21 + 9 * h / 24; g += e == 3 ? El(250, 48, r + 10, r - 4, CEL, LJ, 2.6) + [0, 1, 2].map(i => Cr(250, 32 + i * 16, 5, i % 2 ? VM : AZ, 1)).join('') : C(250, 48, r, CEL, LJ, 2.6) + C(250, 48, r * .45, '#E6DBF6', RX, 2); }
    g += T(250, 104, 'DNA na célula', { fs: 12, c: CZ }) + R(196, 112, 108, 18, '#EEF1F6', { r: 5 }) + R(196, 112, 54 * dna, 18, AZ, { r: 5 }) + T(250, 150, Math.round(dna * 46) + ' moléculas', { fs: 13 });
    return { f: [360, 164, g], n: h == 24 ? '<b>Duas células</b>, cada uma com 46. O relógio recomeça, ou para.' : ['<b>G1.</b> Cresce, trabalha e decide: dividir ou não?', '<b>S.</b> Copia o DNA, molécula por molécula.', '<b>G2.</b> Confere as cópias e conserta erros.', '<b>M.</b> Mitose: a hora mais curta e mais agitada.'][e] };
  });
};
BW.frasco = function (el) {
  cena(el, [{ id: 'a', r: 'homem: já fez', a: 0, b: 50, v: 40, st: 5 }, { id: 'c', r: 'mulher: já fez', a: 0, b: 50, v: 15, st: 5 }, { id: 'd', r: 'divisões depois', a: 0, b: 35, v: 0 }], s => {
    const da = Math.min(s.d, 50 - s.a), dc = Math.min(s.d, 50 - s.c), pa = 1 / (1 + 2 ** (dc - da)), n = Math.round(pa * 70); let g = Pa('M20 40 h30 v-22 h24 v22 h96 q16 0 16 16 v82 q0 14 -14 14 h-150 q-14 0 -14 -14 v-86 q0 -12 12 -12z', '#F4FAFE', NV, 2.4) + R(11, 60, 172, 90, '#FBE3E6', { r: 10 });
    for (let i = 0; i < 70; i++) { const x = 20 + (i % 10) * 16.5 + acaso(i) * 5, y = 70 + Math.floor(i / 10) * 11.4 + acaso(i + 90) * 3, m = (i * 29) % 70 < n; g += C(x, y, 4.6, m ? AZ : LJ, '#fff', .8); }
    const col = (x, v, c, t, u) => R(x, 24, 40, 100, '#EEF1F6', { r: 5 }) + R(x, 124 - v * 2, 40, v * 2, c, { r: 5 }) + T(x + 20, 140, t, { fs: 11.5 }) + T(x + 20, 156, u, { fs: 11, c: u == 'parou' ? VM : CZ }); g += col(218, s.a + da, AZ, 'homem', s.a + da >= 50 ? 'parou' : (s.a + da) + ' vezes') + col(290, s.c + dc, LJ, 'mulher', s.c + dc >= 50 ? 'parou' : (s.c + dc) + ' vezes') + Ln(210, 24, 340, 24, VM, 2, '5 4') + T(275, 17, 'limite: 50', { fs: 11, c: VM });
    return { f: [360, 164, g], n: `No frasco: <b>${pa > .995 ? '100' : pa < .005 ? '0' : Math.round(pa * 100)}% de homem</b> e ${pa > .995 ? '0' : pa < .005 ? '100' : 100 - Math.round(pa * 100)}% de mulher. ` + (s.a == s.c ? 'Mesma idade, mesmo destino: troque uma delas.' : da < s.d && dc == s.d ? 'As velhas pararam, no mesmo caldo em que as novas seguem.' : dc < s.d && da < s.d ? 'Todas chegaram ao limite.' : dc < s.d ? 'Agora as de mulher eram as velhas, e pararam.' : 'Por enquanto, todas dividem.') };
  });
};
BW.freio = function (el) {
  // modelo simplificado: cada defeito muda a taxa de crescimento
  let D = [0, 0, 0], tempo = 0; const N = ['acelerador preso', 'freio quebrado', 'mecânico em falta'];
  el.innerHTML = '<p style="margin:6px 0 4px"><b>Defeitos (toque para ligar)</b></p><div class="chips" id="df">' + N.map((n, i) => `<button type="button" data-v="${i}">${n}</button>`).join('') + '</div><div class="fig" id="fg"></div><div class="sl"><b>anos</b><input type="range" id="an" min="0" max="20" value="0" aria-label="anos"><span id="av">0</span></div><div class="nota" id="nt"></div>';
  const go = () => {
    const extra = D[2] ? Math.floor(tempo / 5) : 0, tot = D[0] + D[1] + (D[2] ? Math.min(3, extra) : 0), k = tot >= 3 ? .34 : tot == 2 ? .22 : tot == 1 ? .06 : 0, n = Math.min(150, Math.round(5 * Math.exp(k * tempo)) - 5); let g = '';
    for (let i = 0; i < 13; i++) g += R(18 + i * 25, 126, 23, 26, '#CFE3F7', { r: 5, s: AZ, w: 1.4 }) + C(29.5 + i * 25, 139, 5, RX); for (let i = 0, q = 0; q < n; i++) { const L = Math.floor((-1 + Math.sqrt(1 + 8 * i)) / 2); if (i > 400) break; const a = i * 2.39996, r = 8 * Math.sqrt(i), x = 180 + r * Math.cos(a) * 1.25, y = 122 - Math.abs(r * Math.sin(a)) * .98; if (y > 6) g += C(x, y, 6.6, '#F9C9A8', LJ, 1.2) + C(x, y, 2.6, VM); q++; }
    $('fg').innerHTML = SVG(360, 160, g); $('av').textContent = tempo;
    $('nt').innerHTML = tot == 0 ? (D[2] ? 'Sem conserto, os erros vão se juntando. Avance os anos.' : 'Tudo em ordem: a célula só repõe o que falta.') : tot == 1 ? '<b>Um defeito:</b> cresce pouco, e as outras peças seguram. Quase sempre é uma pinta ou um caroço benigno.' : tot == 2 ? '<b>Dois defeitos:</b> já escapa do controle.' : '<b>Três ou mais:</b> cresce depressa e pode invadir. ' + (D[2] ? 'Sem mecânico, os outros defeitos vieram sozinhos.' : '');
  };
  document.querySelectorAll('#df button').forEach(b => b.onclick = () => { const i = +b.dataset.v; D[i] ^= 1; b.classList.toggle('on', !!D[i]); go(); }); $('an').oninput = e => { tempo = +e.target.value; go(); }; go();
};
BW.meiose = function (el) {
  const E = ['início', 'copia o DNA', 'enfileira', '1ª separação', '2ª separação', 'no fim'];
  cena(el, [{ id: 'e', r: 'etapa', a: 0, b: 5, v: 0, fmt: v => E[v] }], s => {
    const e = s.e, d = e > 0; let g = T(90, 14, 'mitose', { fs: 14, c: AZ }) + T(270, 14, 'meiose', { fs: 14, c: LJ }) + Ln(180, 6, 180, 166, '#D7DCE5', 1.6, '4 4');
    const cel = (x, y, r, L, dd) => C(x, y, r, CEL, LJ, 2.4) + L.map(([i, a, b]) => Cr(x + a, y + b, Kr[i][1] * (r < 26 ? .62 : .9), Kr[i][0], dd)).join('');
    if (e < 2) for (const x of [90, 270]) g += cel(x, 92, 46, [[0, -24, 0], [1, -8, 0], [2, 9, 0], [3, 24, 0]], d); else if (e == 2) g += cel(90, 92, 50, [[0, 0, -34], [1, 0, -9], [2, 0, 14], [3, 0, 33]], 1) + cel(270, 92, 50, [[0, -8, -16], [1, 8, -16], [2, 8, 20], [3, -8, 20]], 1);
    else if (e == 3) g += cel(52, 92, 32, [[0, -16, 0], [1, -5, 0], [2, 6, 0], [3, 16, 0]], 0) + cel(128, 92, 32, [[0, -16, 0], [1, -5, 0], [2, 6, 0], [3, 16, 0]], 0) + cel(232, 92, 32, [[0, -9, 0], [3, 10, 0]], 1) + cel(308, 92, 32, [[1, -9, 0], [2, 10, 0]], 1);
    else { g += cel(52, 92, 32, [[0, -16, 0], [1, -5, 0], [2, 6, 0], [3, 16, 0]], 0) + cel(128, 92, 32, [[0, -16, 0], [1, -5, 0], [2, 6, 0], [3, 16, 0]], 0); for (const y of [56, 124]) g += cel(232, y, 25, [[0, -6, 0], [3, 7, 0]], 0) + cel(308, y, 25, [[1, -6, 0], [2, 7, 0]], 0); }
    if (e == 5) g += T(90, 146, '2 células, 4 cada', { fs: 12, c: AZ }) + T(270, 164, '4 células, 2 cada', { fs: 12, c: LJ });
    return { f: [360, 170, g], n: ['Duas células iguais, com 4 cromossomos: 2 da mãe (vermelho) e 2 do pai (azul).', 'As duas copiam o DNA. Até aqui, nenhuma diferença.', 'Na mitose, fila <b>única</b>. Na meiose, os cromossomos ficam <b>aos pares</b>, lado a lado.', 'Mitose: separam-se as <b>cópias</b>, e acabou. Meiose: separam-se os <b>pares</b>.', 'Só na meiose há uma segunda divisão, que separa as cópias.', 'Mitose: iguais à mãe, com <b>4</b>. Meiose: gametas diferentes, com <b>2</b>.'][e] };
  });
};
BW.sorteio = function (el) {
  const nv = s => { s.L = []; s.V = {}; s.rep = 0; }, tira = (s, k) => { for (let i = 0; i < k; i++) { const q = Array.from({ length: s.p }, () => rnd(0, 1)), c = q.join(''); if (s.V[c]) { if (!s.rep) s.rep = s.L.length + 1; } s.V[c] = 1; s.L.push(q); } };
  cena(el, [{ id: 'p', r: 'pares', a: 1, b: 23, v: 3, on: nv }, { id: 'um', bt: 'Sortear 1', on: s => { if (!s.V) nv(s); tira(s, 1); } }, { id: 'de', bt: 'Sortear 10', on: s => { if (!s.V) nv(s); tira(s, 10); } }, { id: 'ze', bt: 'Zerar', c: 'alt', on: nv }], s => {
    const L = s.L || [], n = 2 ** s.p, dif = Object.keys(s.V || {}).length; let g = ''; const p = s.p, w = Math.min(16, 300 / p); L.slice(-6).forEach((q, k) => { q.forEach((v, i) => g += R(30 + i * w, 10 + k * 24, w * .7, 18, v ? VM : AZ, { r: 3 })); g += T(22, 23 + k * 24, L.length - Math.min(6, L.length) + k + 1, { fs: 10, a: 'end', c: CZ }); }); if (!L.length) g += T(180, 84, 'Cada linha será um gameta.', { fs: 13, c: CZ });
    return { f: [360, 158, g], n: `Com ${p} ${p == 1 ? 'par' : 'pares'} há <b>${fmt(n)}</b> gametas possíveis. ` + (L.length ? `Sorteados: ${L.length}; diferentes: <b>${dif}</b>. ` + (s.rep ? `A primeira repetição veio no nº ${s.rep}.` : 'Nenhum se repetiu até agora.') : 'Vermelho veio da mãe; azul, do pai.') };
  });
};
BW.corrida = function (el) {
  // números aproximados: perdas em cada trecho
  const E = [['largada', 200000000, 'Todos juntos. Muitos já nascem com defeito e nem saem do lugar.'], ['colo do útero', 2000000, 'O meio ácido e o muco barram 99 em cada 100.'], ['útero', 100000, 'As contrações ajudam, mas as defesas do corpo atacam os visitantes.'], ['tuba certa', 1000, 'São duas tubas, e em geral só uma tem óvulo. Metade erra o caminho.'], ['perto do óvulo', 200, 'Muitos gastam suas enzimas abrindo a camada de fora.'], ['fecundação', 1, 'Um entra, e a porta <b>fecha</b> em segundos.']], X = [20, 82, 144, 206, 262, 318];
  cena(el, [{ id: 'e', r: 'caminho', a: 0, b: 5, v: 0, fmt: v => E[v][0] }], s => {
    const [n, q, t] = E[s.e]; let g = Pa('M4 74 h52 q12 0 16 -18 q60 -36 110 0 q10 18 30 18 h70 q10 -34 44 -34 q30 4 30 42 q0 40 -30 42 q-34 0 -44 -34 h-70 q-20 0 -30 18 q-50 36 -110 0 q-4 -18 -16 -18 h-52z', '#FDE9EC', '#E79AA8', 2); g += C(326, 82, 23, '#FBD3DA', VM, s.e == 5 ? 6 : 2) + C(330, 79, 7, '#fff', VM, 1.4);
    const k = [70, 44, 28, 14, 9, 1][s.e]; for (let i = 0; i < k; i++) { const x = s.e == 5 ? 318 : X[s.e] + (acaso(i) - .5) * (s.e == 4 ? 22 : 46), y = s.e == 5 ? 86 : 82 + (acaso(i + 50) - .5) * [12, 30, 44, 12, 40, 0][s.e]; g += Esp(x + 2 * Math.sin(s.t * .1 + i), y, s.e == 4 ? .5 : .55, s.e == 5 ? 0 : (acaso(i + 99) - .5) * 60); }
    g += T(180, 22, fmt(q), { fs: 18, c: AZ }) + T(180, 156, s.e ? `1 em cada ${fmt(200000000 / q)} chegou aqui` : 'aproximadamente', { fs: 11.5, c: CZ });
    return { f: [360, 164, g], n: t };
  }, true);
};
BW.gemeos = function (el) {
  cena(el, [{ id: 'o', r: 'Óvulos liberados', op: ['1 óvulo', '2 óvulos'] }, { id: 'p', r: 'O embrião se parte?', op: ['não', 'sim, o primeiro'] }, { id: 'so', bt: 'Sortear os gametas', on: s => { s.k = (s.k || 0) + 1; } }], s => {
    const CO = ['#8CB8E8', '#F7C59F', '#A9D67F', '#E3B8EE', '#F9E08B', '#9ADBD3'], k = s.k || 0, x1 = acaso(k * 7 + 1) < .5, x2 = acaso(k * 7 + 4) < .5, c1 = CO[(k * 2) % 6], c2 = CO[(k * 2 + 1) % 6], B = []; let g = '';
    [[x1, c1], [x2, c2]].slice(0, s.o + 1).forEach(([m, c], i) => { const y = s.o ? 44 + i * 76 : 82; g += C(76, y, 18, CEL, LJ, 2.4) + C(80, y - 3, 6, '#fff', VM, 1.4) + Esp(44, y, .9, 0, c) + seta(104, y, 132, y); if (!i && s.p) { g += C(160, y - 15, 11, CEL, LJ, 2) + C(160, y + 15, 11, CEL, LJ, 2) + seta(180, y, 208, y); B.push([m, c, y - (s.o ? 14 : 22)], [m, c, y + (s.o ? 20 : 26)]); } else { g += C(160, y, 15, CEL, LJ, 2.4) + seta(180, y, 208, y); B.push([m, c, y]); } });
    B.forEach(([m, c, y], i) => { const z = s.o && s.p ? .8 : 1.1, X = s.o && s.p && i < 2 ? 240 + i * 36 : 246, Y = s.o && s.p && i < 2 ? 44 : y; g += Bb(X, Y, c, z) + (s.o && s.p && i == 0 ? '' : T(s.o && s.p && i == 1 ? 296 : 266, Y + 6, m ? (s.o && s.p && i == 1 ? 'meninos' : 'menino') : (s.o && s.p && i == 1 ? 'meninas' : 'menina'), { fs: 12, a: 'start' })); });
    const n = B.length; return { f: [360, 164, g], n: n == 1 ? 'Um óvulo, um espermatozoide: <b>um bebê</b>. É o mais comum.' : n == 3 ? '<b>Trigêmeos:</b> dois idênticos e um fraterno. Acontece!' : s.p ? '<b>Idênticos:</b> um ovo que se partiu. Mesmo DNA, mesmo sexo.' : `<b>Fraternos:</b> dois encontros diferentes. São irmãos comuns, da mesma idade. ` + (x1 != x2 ? 'Desta vez, um casal.' : 'Desta vez, do mesmo sexo.') };
  });
};
BW.sexo = function (el) {
  const tira = (s, k) => { for (let i = 0; i < k; i++) { const m = rnd(0, 1); s.m = (s.m || 0) + m; s.n = (s.n || 0) + 1; s.U = (s.U || []).concat(m).slice(-20); } (s.H = s.H || []).push(s.m / s.n); };
  cena(el, [{ id: 'um', bt: '1 bebê', on: s => tira(s, 1) }, { id: 'de', bt: '10', on: s => tira(s, 10) }, { id: 'mi', bt: '1 000', on: s => tira(s, 1000) }, { id: 'ze', bt: 'Zerar', c: 'alt', on: s => { s.m = s.n = 0; s.U = s.H = []; s.H = []; } }], s => {
    const n = s.n || 0, p = n ? s.m / n : .5, u = s.U || []; let g = T(20, 20, 'últimos:', { fs: 11, a: 'start', c: CZ }); u.forEach((m, i) => g += R(74 + i * 14, 9, 12, 16, m ? AZ : LJ, { r: 3 }) + T(80 + i * 14, 21, m ? 'Y' : 'X', { fs: 9.5, c: '#fff' }));
    g += R(20, 44, 320, 34, LJ, { r: 8 }) + (n ? R(20, 44, 320 * p, 34, AZ, { r: 8 }) : R(20, 44, 320, 34, '#EEF1F6', { r: 8 })) + Ln(180, 36, 180, 86, NV, 2, '4 4') + T(20, 98, n ? `meninos ${dec(p * 100)}%` : 'meninos', { fs: 13, a: 'start', c: AZ }) + T(340, 98, n ? `meninas ${dec(100 - p * 100)}%` : 'meninas', { fs: 13, a: 'end', c: LJ }) + T(180, 124, `${fmt(n)} ${n == 1 ? 'bebê' : 'bebês'}`, { fs: 15 });
    return { f: [360, 134, g], n: !n ? 'Todo óvulo leva X. O espermatozoide sorteado leva X ou Y.' : n < 30 ? 'Com poucos, sai de tudo: até uma fila de iguais. O sorteio não tem memória.' : n < 500 ? 'Já se aproxima da metade, mas ainda balança.' : 'Com muitos, fica <b>perto de 50%</b>. Na vida real nascem uns 105 meninos para cada 100 meninas.' };
  });
};
BW.avos = function (el) {
  // sorteio com permuta: 23 pares, cada gameta troca de origem em pontos ao acaso
  const herda = s => { const g = s.g, N = 2 ** g; const f = (q, k) => { if (!q) return Array(120).fill(k); const a = f(q - 1, 2 * k), b = f(q - 1, 2 * k + 1), r = []; let w = rnd(0, 1); for (let i = 0; i < 120; i++) { if (i % 5 == 0 || rnd(1, 9) == 1) w = rnd(0, 1); r.push(w ? a[i] : b[i]); } return r; }; s.D = [f(g - 1, 0), f(g - 1, 1)].map((v, m) => v); s.N = N; };
  const nm = ['', 'pais', 'avós', 'bisavós', 'trisavós', 'tetravós'];
  cena(el, [{ id: 'g', r: 'geração', a: 1, b: 5, v: 2, fmt: v => nm[v], on: herda }, { id: 'so', bt: 'Sortear outro irmão', on: herda }], s => {
    if (!s.D || s.gg != s.g) { herda(s); s.gg = s.g; } const N = 2 ** s.g, cor = k => `hsl(${(k * 360 / N + (N > 8 ? (k % 2) * 8 : 0)).toFixed(0)} ${k % 2 ? 62 : 74}% ${k % 2 ? 46 : 62}%)`, ct = Array(N).fill(0); let g = '';
    // o pai usa a metade par da árvore; a mãe, a ímpar
    const m = N / 2, L = s.D.map((v, q) => v.map(k => s.g == 1 ? q : q * m + (((k % m) + m) % m))); L.forEach((v, q) => { v.forEach((k, i) => { ct[k]++; g += R(18 + i * 2.7, 14 + q * 32, 2.8, 24, cor(k)); }); g += R(18, 14 + q * 32, 324, 24, 'none', { s: NV, w: 1.6, r: 3 }); });
    const w = 324 / N; for (let k = 0; k < N; k++) { const h = ct[k] / 240 * 100 * (N > 8 ? 4 : N > 4 ? 2.6 : N > 2 ? 1.5 : 1); g += R(18 + k * w + 1, 142 - Math.min(52, h), w - 2, Math.min(52, h), cor(k), { r: 2 }) + (N < 17 ? T(18 + k * w + w / 2, 156, Math.round(ct[k] / 2.4) + (N < 9 ? '%' : ''), { fs: N < 9 ? 12 : 9.5 }) : ''); } g += Ln(18, 142, 342, 142, CZ, 1.4);
    const z = ct.filter(x => !x).length; return { f: [360, 162, g], n: `<b>${N} ${nm[s.g]}</b>, em média ${dec(100 / N, s.g < 3 ? 0 : 1)}% de cada. ` + (s.g == 1 ? 'Dos pais, sempre metade.' : z ? `Neste sorteio, <b>${z}</b> não ${z == 1 ? 'deixou' : 'deixaram'} nada nestes trechos.` : 'As barras não são iguais: a média é uma coisa, o sorteio é outra.') };
  });
};
BW.fiv = function (el) {
  const D = ['encontro', '2 células', '4 células', '8 células', 'uma amora', 'mais de 100 células'], sob = [1, .75, .72, .66, .5, .375];
  cena(el, [{ id: 'n', r: 'óvulos', a: 4, b: 24, v: 12, st: 4 }, { id: 'd', r: 'dia', a: 0, b: 5, v: 0 }], s => {
    const v = Math.round(s.n * sob[s.d]); let g = El(94, 84, 84, 70, '#EEF6FC', '#9CC7E4', 4); const e = s.d, X = 94, Y = 84;
    g += C(X, Y, 46, '#FDE9EC', VM, 2.4); if (e == 0) g += C(X + 6, Y - 4, 10, '#fff', VM, 1.8) + Esp(X - 48, Y, 1.3) + Esp(X - 30, Y - 48, 1.1, 60); else if (e < 4) { const k = 2 ** e, r = [0, 23, 18, 14][e]; for (let i = 0; i < k; i++) { const q = e == 3 && i > 3 ? 1 : 0, a = i * 2 * Math.PI / Math.min(k, 4) + q * .78, d = e == 1 ? 20 : e == 2 ? 21 : q ? 13 : 27; g += C(X + d * Math.cos(a), Y + d * Math.sin(a), r, CEL, LJ, 2); } } else if (e == 4) for (let i = 0; i < 22; i++) { const a = i * 2.4, d = 7.6 * Math.sqrt(i); g += C(X + d * Math.cos(a), Y + d * Math.sin(a), 8.6, CEL, LJ, 1.6); } else { for (let i = 0; i < 26; i++) { const a = i * Math.PI / 13; g += C(X + 40 * Math.cos(a), Y + 40 * Math.sin(a), 5, CEL, LJ, 1.4); } for (let i = 0; i < 14; i++) { const a = i * 2.4, d = 4.6 * Math.sqrt(i); g += C(X + 20 + d * Math.cos(a), Y + 16 + d * Math.sin(a), 5, '#F7C59F', LJ, 1.2); } }
    g += T(270, 22, e ? 'embriões que seguem' : 'óvulos na placa', { fs: 12, c: CZ }) + T(270, 48, v, { fs: 22 }); for (let i = 0; i < s.n; i++) g += C(206 + (i % 8) * 18, 72 + Math.floor(i / 8) * 20, 6.6, i < v ? LJ : '#E1E5EC'); g += T(270, 146, D[e], { fs: 13 });
    return { f: [360, 162, g], n: ['Cada óvulo encontra milhares de espermatozoides. Uns três quartos serão fecundados.', 'A primeira mitose. Foi o que Jean Purdy viu antes de todo mundo.', 'As células dobram, mas o conjunto <b>não cresce</b>.', 'Louise Brown foi transferida mais ou menos aqui, com 8 células.', 'As células se apertam, e os genes do próprio embrião já trabalham.', '<b>Dia 5:</b> o grupinho de dentro fará o bebê; a casca, a placenta. Hoje, muitas clínicas transferem neste dia.'][e] + (e == 5 ? '' : '') };
  });
};
BW.doador = function (el) {
  const nv = s => { s.F = []; s.B = 0; s.A = 0; };
  cena(el, [{ id: 'q', r: 'Onde procurar?', op: ['entre irmãos', 'no cadastro'], on: nv }, { id: 'um', bt: 'Testar', on: s => { if (!s.F) nv(s); if (s.q) { for (let i = 0; i < 100000; i++) if (Math.random() < 1e-5) s.A++; s.B += 100000; } else { s.F.push([rnd(0, 1), rnd(2, 3)]); if (s.F.length > 24) s.F.shift(); } } }, { id: 'ze', bt: 'Zerar', c: 'alt', on: nv }], s => {
    const F = s.F || [], CO = [AZ, '#8CB8E8', VM, '#F4A6B0'], bl = (x, y, a, b, k = 1) => R(x, y, 9 * k, 22 * k, CO[a], { r: 3 }) + R(x + 11 * k, y, 9 * k, 22 * k, CO[b], { r: 3 }); let g = '';
    if (!s.q) { g += T(52, 18, 'pai', { fs: 11.5 }) + bl(42, 24, 0, 1) + T(112, 18, 'mãe', { fs: 11.5 }) + bl(102, 24, 2, 3) + T(214, 14, 'Samuel, o paciente', { fs: 11.5 }) + bl(200, 24, 0, 2) + R(195, 20, 30, 30, 'none', { r: 6, s: LJ, w: 2.4 }) + Ln(12, 60, 348, 60, '#D7DCE5'); F.forEach(([a, b], i) => { const x = 20 + (i % 12) * 28, y = 72 + Math.floor(i / 12) * 44, ok = a == 0 && b == 2; g += (ok ? R(x - 4, y - 4, 28, 30, '#DDF3E1', { r: 6, s: VD, w: 2.4 }) : '') + bl(x, y, a, b); }); const k = F.filter(([a, b]) => a == 0 && b == 2).length;
      return { f: [360, 164, g], n: F.length ? `<b>${k} de ${F.length}</b> ${F.length == 1 ? 'irmão testado combina' : 'irmãos testados combinam'}. A chance de cada um é 1 em 4: um bloco do pai e um da mãe.` : 'Cada irmão recebe um bloco do pai e um da mãe. Para combinar, os dois têm de ser iguais aos de Samuel.' }; }
    const n = s.B || 0; for (let i = 0; i < 50; i++) g += R(20 + (i % 25) * 13, 20 + Math.floor(i / 25) * 26, 10, 20, i < n / 1e5 ? '#CFE3F7' : '#EEF1F6', { r: 3, s: i < n / 1e5 ? AZ : '#D7DCE5' }); g += T(180, 96, `${fmt(n)} pessoas comparadas`, { fs: 14 }) + T(180, 122, `${s.A || 0} ${s.A == 1 ? 'combina' : 'combinam'}`, { fs: 18, c: VD }) + T(180, 146, 'cada quadrinho: 100 mil pessoas', { fs: 11, c: CZ });
    return { f: [360, 160, g], n: n ? 'Cada toque compara mais 100 mil. Às vezes vem um, às vezes nenhum. Por isso, <b>cada cadastro conta</b>.' : 'Fora da família, a chance é de cerca de 1 em 100 mil. Toque em Testar.' };
  });
};
