// DidatiClick · História H22: simulações próprias (volta22, astro22, terra22, linha22, frotas22, dia22, desvio22, dilema22)
HW.volta22 = function (el, p) {
  cena(el, [{ id: 'w', r: 'Afastar da costa', a: 0, b: 10, v: 1, fmt: v => v < 3 ? 'pouco' : v < 7 ? 'médio' : 'muito' }], s => {
    const [x0, y0] = p.a, [x1, y1] = p.b, k = s.w / 10, cx = x0 - 20 - 260 * k, cy = (y0 + y1) / 2 - 20, d = s.w < 3 ? 70 : s.w < 7 ? 45 : 28; let g = p.base;
    for (let y = 150; y < p.h - 20; y += 42) for (let x = 40; x < 190; x += 50) g += Ln(x + 12, y - 12, x - 4, y + 8, '#fff', 2.2) + Pg([[x - 7, y + 12], [x + 1, y + 7], [x - 7, y + 3]], '#fff');
    for (let x = 30; x < 230; x += 50) g += Ln(x, 52, x + 22, 46, '#fff', 2.2) + Pg([[x + 29, 44], [x + 21, 41], [x + 23, 50]], '#fff');
    g += `<path d="M${x0} ${y0} Q${cx} ${cy} ${x1} ${y1}" fill="none" stroke="${s.w < 3 ? VM : LR}" stroke-width="3.4" stroke-dasharray="7 5"/>` + C(x0, y0, 5, NV, '#fff', 1.5) + C(x1, y1, 5, NV, '#fff', 1.5) + T(x1 + 10, y1 - 8, 'Lisboa', { a: 'start', fs: 13 }) + T(x0 + 9, y0 + 5, 'Bojador', { a: 'start', fs: 13 });
    return { f: [340, p.h, g], n: s.w < 3 ? `<b>Contra o vento.</b> Pela costa são menos quilômetros e uns ${d} dias de luta. Muitos não chegavam.` : s.w < 7 ? `<b>Melhorou.</b> Uns ${d} dias. Falta alcançar o vento que sopra para leste.` : `<b>Volta do mar!</b> Você se afasta, sobe até o vento bom e chega em uns ${d} dias. O caminho mais longo é o mais rápido.`, };
  });
  el.insertAdjacentHTML('beforeend', '<p class="muted">Setas: ventos médios, em esquema. Os dias são só para comparar.</p>');
};
HW.astro22 = function (el) {
  const L = [['Lisboa', 38.7], ['Cabo Verde', 15], ['São Tomé', 0.2], ['Londres', 51.5]];
  cena(el, [{ id: 'l', r: 'Lugar', op: L.map(x => x[0]), v: 0 }, { id: 'o', r: 'Balanço', a: 0, b: 6, v: 2, fmt: v => '± ' + v + '°' }], s => {
    const la = L[s.l][1], h = 90 - la, m = h + s.o * .8, a = m * Math.PI / 180, z = v => (Math.round(v * 10) / 10).toString().replace('.', ','); let g = R(0, 0, 360, 190, '#CFE3F4') + R(0, 172, 360, 18, '#B98A5A');
    const X = 150, Y = 100, sx = X + 150 * Math.cos(h * Math.PI / 180), sy = Y - 88 * Math.sin(h * Math.PI / 180) ; g += C(X, Y, 62, '#D9A441', NV, 2) + C(X, Y, 47, '#EAF3FB', NV, 1.4) + Ln(X - 55, Y, X + 55, Y, '#D9A441', 9) + Ln(X, Y - 55, X, Y + 55, '#D9A441', 9);
    for (let i = 0; i <= 180; i += 10) g += Ln(X + 50 * Math.cos(i * Math.PI / 180), Y - 50 * Math.sin(i * Math.PI / 180), X + 60 * Math.cos(i * Math.PI / 180), Y - 60 * Math.sin(i * Math.PI / 180), NV, 1.4);
    g += Ln(X - 58 * Math.cos(a), Y + 58 * Math.sin(a), X + 58 * Math.cos(a), Y - 58 * Math.sin(a), VM, 5) + Ln(X + 58 * Math.cos(a), Y - 58 * Math.sin(a), X + 88 * Math.cos(a), Y - 88 * Math.sin(a), LR, 2, '4 4') + R(250, 22, 96, 54, '#fff', { r: 8, s: NV, w: 1.2 }) + T(298, 43, 'altura', { fs: 12 }) + T(298, 65, z(m) + '°', { fs: 17, c: VM });
    const e = Math.abs(m - h) * 111;
    return { f: [360, 190, g], n: `Ao meio-dia do equinócio: 90 − ${z(m)} = <b>${z(90 - m)}°</b> de latitude. A verdadeira é ${z(la)}°. ` + (e < 1 ? 'Em terra firme, dá certo.' : `O balanço enganou você em <b>${fmt(Math.round(e))} km</b>.`) + ' Por isso os pilotos desembarcavam para medir na praia.' };
  });
};
HW.terra22 = function (el) {
  cena(el, [{ id: 'k', r: 'Tamanho da Terra', a: 60, b: 100, v: 75, st: 5, u: '%' }, { id: 'd', r: 'Água para', a: 20, b: 130, v: 35, st: 5, u: 'dias' }], s => {
    const D = 4400 + (19600 - 4400) * Math.max(0, (s.k - 60) / 40), al = s.d * 160, X = v => 34 + v / 20800 * 300, ok = al >= D; let g = R(0, 0, 360, 170, '#D6E8F7') + R(0, 104, 360, 66, '#5EA0DA') + R(0, 92, 34, 78, '#E3C27A', { s: NV, w: 1.4 }) + T(17, 84, 'Canárias', { fs: 11, a: 'start' }).replace('x="17"', 'x="4"') + R(X(D), 92, 360 - X(D), 78, '#E3C27A', { s: NV, w: 1.4 }) + T(Math.min(X(D) + 4, 306), 84, 'Japão', { fs: 12, a: 'start' });
    const am = X(6000); if (s.k == 100) g += R(am, 96, 34, 74, '#8CC08A', { s: NV, w: 1.4 }) + T(am + 17, 84, 'América', { fs: 11 });
    const nx = X(Math.min(al, D, s.k == 100 ? Math.min(6000, al) : 1e9)); g += Ln(34, 116, X(Math.min(al, 20800)), 116, '#fff', 4, '2 7') + Pg([[nx - 24, 100], [nx, 100], [nx - 5, 110], [nx - 19, 110]], '#7A5230', NV, 1.2) + Pg([[nx - 13, 98], [nx - 13, 74], [nx, 96]], '#fff', NV, 1.2) + T(180, 26, 'até o Japão: ' + fmt(Math.round(D / 100) * 100) + ' km', { fs: 15 }) + T(180, 48, 'a água chega a: ' + fmt(al) + ' km', { fs: 13, c: ok ? VD : VM });
    return { f: [360, 170, g], n: s.k == 100 ? (al >= 6000 ? '<b>Terra de verdade.</b> O Japão está longe demais. Mas há um continente que ninguém pôs na conta, e ele salva você.' : 'A água acaba antes até da América. Colombo levou para bem mais.') : ok ? '<b>Nesta Terra encolhida, dá!</b> Era a conta de Colombo. Os sábios diziam: está errada.' : 'A água acaba no meio do mar. Aumente o estoque ou encolha a Terra, como fez Colombo.' };
  });
  el.insertAdjacentHTML('beforeend', '<p class="muted">Modelo simplificado: 160 km por dia; a distância cresce de 4 400 km (conta de Colombo) a 19 600 km (real).</p>');
};
HW.linha22 = function (el, p) {
  cena(el, [{ id: 'l', r: 'Léguas', a: 0, b: 700, v: 100, st: 10 }], s => {
    const gr = s.l / 16.7, lo = -25.3 - gr, x = p.k[0] + (p.k[1] - p.k[0]) * gr, g = p.base + `<rect x="${x.toFixed(1)}" y="0" width="${Math.max(0, 340 - x).toFixed(1)}" height="${p.h}" fill="${VD}" opacity=".2"/><rect x="0" y="0" width="${x.toFixed(1)}" height="${p.h}" fill="${LR}" opacity=".16"/>` + Ln(x.toFixed(1), 0, x.toFixed(1), p.h, VM, 3) + C(p.k[0], 0 + p.h * .115, 4.5, NV, '#fff', 1.4) + T(p.k[0] - 4, p.h * .115 - 10, 'Cabo Verde', { fs: 12 }) + C(p.c[0], p.c[1], 4.5, NV, '#fff', 1.4) + T(p.c[0] + 9, p.c[1] + 5, 'Porto Seguro', { fs: 12, a: 'start' }) + (x > 70 ? T(x - 10, p.h - 14, 'Espanha', { fs: 13, a: 'end', c: '#9A4A06' }) : '') + (x < 270 ? T(x + 10, p.h - 14, 'Portugal', { fs: 13, a: 'start', c: VD }) : '');
    return { f: [340, p.h, g], n: `<b>${s.l} léguas</b>, uns ${fmt(s.l * 6)} km. ` + (lo > -34.8 ? 'Só mar: nenhuma ponta do Brasil fica do lado português.' : lo > -39 ? 'Portugal ganha uma beirada do Nordeste.' : lo > -45 ? 'Porto Seguro já está do lado português.' : lo > -49.5 ? 'É mais ou menos a linha de 1494: do Pará a Santa Catarina.' : lo > -60 ? 'Mais do que se combinou. Na prática, colonos e bandeirantes passaram da linha.' : 'Quase o Brasil de hoje! Só com outro tratado, em 1750.') };
  });
};
HW.frotas22 = function (el) {
  const F = [['Zheng He, 1405', 317, 28000, 'Médicos, intérpretes, cavalos e presentes.'], ['Colombo, 1492', 3, 90, 'Um navio encalhou no Natal. Voltaram dois.'], ['Gama, 1497', 4, 170, 'Um dos navios era só de mantimentos.'], ['Magalhães, 1519', 5, 270, 'Gente de vários países. Voltou um navio.']];
  cena(el, [{ id: 'f', r: 'Frota', op: F.map(x => x[0]), v: 0 }], s => {
    const f = F[s.f]; let g = R(0, 0, 360, 178, '#D6E8F7'), n = f[1]; const cols = n > 10 ? 24 : 5, k = n > 10 ? 1 : 3;
    for (let i = 0; i < n; i++) { const x = (n > 10 ? 12 : 40) + i % cols * (n > 10 ? 14.6 : 64), y = (n > 10 ? 14 : 74) + Math.floor(i / cols) * 11.6; g += `<path d="M${x - 5 * k} ${y} h${10 * k} l${-2 * k} ${3 * k} h${-6 * k}z" fill="#7A3B2A"/><path d="M${x} ${y - 1} v${-6 * k} l${4 * k} ${5 * k}z" fill="${s.f ? '#fff' : '#C9482F'}" stroke="${NV}" stroke-width=".5"/>`; }
    return { f: [360, 178, g], n: `<b>${f[0]}:</b> ${fmt(n)} navios, uns ${fmt(f[2])} tripulantes, média de ${fmt(Math.round(f[2] / n))} por navio. ${f[3]} ` + (s.f ? `Caberiam ${fmt(Math.round(28000 / f[2]))} frotas destas na de Zheng He.` : '') };
  });
};
HW.dia22 = function (el) {
  const W = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
  cena(el, [{ id: 'r', r: 'Rumo', op: ['oeste', 'leste'], v: 0 }, { id: 'g', r: 'Volta feita', a: 0, b: 360, v: 90, st: 15, u: '°' }], s => {
    const sg = s.r ? 1 : -1, a = (-90 + sg * s.g) * Math.PI / 180, h = s.g / 15, X = 100, Y = 92; let g = R(0, 0, 360, 184, '#EAF1F8') + C(X, Y, 66, '#5EA0DA', NV, 2) + `<path d="M${X - 40} ${Y - 30} q20 -20 44 -10 q14 12 -4 26 q-10 24 -26 10 q-18 -8 -14 -26z M${X + 18} ${Y + 12} q20 -8 26 6 q-4 22 -22 20 q-12 -10 -4 -26z" fill="#8CC08A"/>` + T(X, Y - 74, 'porto', { fs: 11 }) + C(X, Y - 66, 4, NV);
    if (s.g) { let d = ''; for (let i = 0; i <= s.g; i += 5) { const b = (-90 + sg * i) * Math.PI / 180; d += (i ? 'L' : 'M') + (X + 72 * Math.cos(b)).toFixed(1) + ' ' + (Y + 72 * Math.sin(b)).toFixed(1); } g += `<path d="${d}" fill="none" stroke="${LR}" stroke-width="3.5"/>`; }
    g += C(+(X + 72 * Math.cos(a)).toFixed(1), +(Y + 72 * Math.sin(a)).toFixed(1), 7, VM, '#fff', 1.6);
    const bo = s.g == 360 ? W[(4 + (s.r ? 1 : -1)) % 7] : null; g += R(196, 16, 152, 66, '#fff', { r: 8, s: NV, w: 1.3 }) + T(272, 38, 'no porto', { fs: 12 }) + T(272, 64, 'quinta', { fs: 18 }) + R(196, 98, 152, 72, '#fff', { r: 8, s: bo ? VM : LR, w: 2 }) + T(272, 120, 'relógio do Sol a bordo', { fs: 11.5 }) + T(272, 150, bo ? bo : (h ? (s.r ? '+' : '−') + h + ' h' : 'igual'), { fs: 19, c: bo ? VM : LR });
    return { f: [360, 184, g], n: s.g == 360 ? (s.r ? '<b>Volta completa pelo leste.</b> A bordo já é sexta: vocês contaram um dia a mais. É o truque do livro A volta ao mundo em 80 dias.' : '<b>Volta completa pelo oeste.</b> No diário é quarta; no porto, quinta. Foi o susto do Victoria em 1522.') : `Cada 15° de caminho muda o meio-dia em 1 hora. Já são <b>${h} ${h == 1 ? 'hora' : 'horas'}</b> de diferença, e ninguém percebe, porque vem aos pouquinhos.` };
  });
};
HW.desvio22 = function (el, p) {
  const K = [['Suez', 19600, p.s, AZ], ['Cabo', 25600, p.c, LR]];
  cena(el, [{ id: 'q', r: 'Rota', op: ['por Suez', 'pelo cabo da Boa Esperança'], v: 0 }, { id: 'v', r: 'Quilômetros por hora', a: 20, b: 45, v: 30 }], s => {
    const dd = K.map(k => Math.round(k[1] / (s.v * 24))), g = p.base + K.map((k, i) => `<polyline points="${k[2].map(q => q.join(',')).join(' ')}" fill="none" stroke="${k[3]}" stroke-width="${i == s.q ? 4 : 1.6}" stroke-linejoin="round" ${i == s.q ? '' : 'opacity=".45"'}/>`).join('') + [p.s[0], p.s[p.s.length - 1]].map((q, i) => C(q[0], q[1], 5, VM, '#fff', 1.5) + T(q[0] + (i ? 10 : -2), q[1] + (i ? 4 : -10), i ? 'Roterdã' : 'Xangai', { fs: 12, a: i ? 'start' : 'middle' })).join('') + C(p.s[10][0], p.s[10][1], 4, NV, '#fff', 1.3) + T(p.s[10][0] + 8, p.s[10][1] + 2, 'Suez', { fs: 12, a: 'start' });
    return { f: [360, p.h, g], n: `<b>${s.q ? 'Contornando a África' : 'Pelo canal de Suez'}:</b> uns ${fmt(K[s.q][1])} km, ${dd[s.q]} dias sem parar. Diferença entre as rotas: <b>${dd[1] - dd[0]} dias</b>. ` + (s.v > 38 ? 'Correr gasta muito mais combustível.' : 'Cada dia a mais custa combustível e salário.') };
  });
};
HW.dilema22 = function (el, p) {
  cena(el, [{ id: 'q', r: 'Caso', op: p.casos.map(x => x[0]), v: 0 }, { id: 'v', r: 'Seu peso', a: 0, b: 10, v: 5, fmt: v => v < 5 ? 'lado A' : v > 5 ? 'lado B' : 'em dúvida' }], s => {
    const c = p.casos[s.q], a = (s.v - 5) * 3.2 * Math.PI / 180, L = 120, dx = L * Math.cos(a), dy = L * Math.sin(a), pr = (x, y, t, k) => Ln(x, y, x - 24, y + 42, NV, 1.4) + Ln(x, y, x + 24, y + 42, NV, 1.4) + `<path d="M${x - 32} ${y + 42} Q${x} ${y + 66} ${x + 32} ${y + 42}Z" fill="${k}" stroke="${NV}" stroke-width="1.6"/>` + T(x, y + 56, t, { fs: 13, c: '#fff' });
    return { f: [360, 150, R(0, 0, 360, 150, '#F4F1E8') + Ln(180, 40, 180, 136, '#7A5230', 6) + Ln(148, 138, 212, 138, '#7A5230', 6) + Ln(180 - dx, 40 - dy, 180 + dx, 40 + dy, '#7A5230', 5) + C(180, 40, 6, '#D9A441', NV, 1.5) + pr(180 - dx, 40 - dy, 'A', AZ) + pr(180 + dx, 40 + dy, 'B', LR)], n: `<b>${c[1]}</b><br><b style="color:${AZ}">A.</b> ${c[2]}<br><b style="color:#B4570A">B.</b> ${c[3]}<br><span class="muted">Não há gabarito. Diga o seu lado e o argumento do outro que mais incomoda você.</span>` };
  });
};
