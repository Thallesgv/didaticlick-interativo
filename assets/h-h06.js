// DidatiClick · História H06: simulações próprias (túnel, copista, púrpura, letras, volta da África, couro, correio)
HW.tunel = function (el) {
  cena(el, [{ id: 'g', r: 'Como se guiam?', op: ['no palpite', 'pela fenda da rocha', 'pelo som, no fim'], v: 0 }, { id: 'd', r: 'Dias de trabalho', a: 0, b: 600, v: 0, st: 10 }], s => {
    const A = [20, 100], B = [340, 84], m = Math.min(1, s.d / 533), erro = [34, 12, 12][s.g], y1 = t => 100 + Math.sin(t * 9) * 10 - t * erro, y2 = t => 84 + Math.sin(t * 8) * 9 + t * erro * .8; const P = (f, x0, dir) => { const p = []; const n = Math.round(m * 40); for (let i = 0; i <= n; i++) { const t = i / 40; let y = f(t); if (s.g == 2 && t > .75) y += (92 - y) * (t - .75) * 4; p.push([x0 + dir * t * 160, y]); } return p; };
    const a = P(y1, 20, 1), b = P(y2, 340, -1), L = p => `<polyline points="${p.map(q => q.map(z => z.toFixed(1)).join()).join(' ')}" fill="none" stroke="#3E2F1E" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>`, fa = Math.abs(a[a.length - 1][1] - b[b.length - 1][1]);
    const fim = m >= 1, ok = fim && fa < 7;
    return { f: [360, 170, R(0, 0, 360, 170, '#D8BE90') + (s.g == 1 ? Ln(20, 100, 180, 92, '#B07A45', 2, '4 4') + Ln(180, 92, 340, 84, '#B07A45', 2, '4 4') : '') + L(a) + L(b) + (ok ? L([...a, ...b.slice().reverse()]).replace('#3E2F1E', '#3B82C4').replace('"12"', '"7"') : '') + C(...a[a.length - 1], 5, LR) + C(...b[b.length - 1], 5, AZ) + T(30, 24, 'nascente', { a: 'start' }) + T(330, 24, 'tanque', { a: 'end' })], n: `Cada equipe cavou <b>${fmt(Math.min(266, s.d / 2))} m</b>. ` + (!fim ? 'Avance os dias até 533 ou mais.' : ok ? 'Picareta contra picareta: <b>a água corre!</b>' : `Passaram uma longe da outra. ${s.g ? 'Faltou o ajuste final: tente pelo som.' : 'No escuro, palpite não basta.'}`) + ' <span class="muted">Meio metro por dia é suposição nossa.</span>' };
  });
};
HW.copista = function (el) {
  const F = 'o pastor jogou uma pedra na caverna e ouviu um pote quebrar no escuro'.split(' '), S = { pastor: 'pastorzinho', jogou: 'atirou', pedra: 'pedrinha', caverna: 'gruta', ouviu: 'escutou', pote: 'jarro', quebrar: 'partir', escuro: 'fundo', uma: 'a', um: 'o' }; let cop = 0, cui = 1, tx = F.slice(), seed = 0;
  el.innerHTML = '<div class="nota" id="cp"></div><p style="margin:6px 0 4px"><b>Cuidado do copista</b></p>' + chipsQ('cq', ['distraído', 'cuidadoso', 'confere letra por letra'], 1) + '<div class="row" style="margin-top:8px"><button type="button" class="or" id="cb">Fazer mais uma cópia</button> <button type="button" id="cz">Recomeçar</button></div><p class="muted" id="cn"></p>';
  const go = () => { let d = 0; $('cp').innerHTML = `<b>Cópia ${cop}:</b> “` + tx.map((w, i) => w == F[i] ? w : (d++, `<b style="color:${VM}">${w || '[pulou]'}</b>`)).join(' ') + '”'; $('cn').innerHTML = cop ? `${d} de ${F.length} palavras mudaram em ${cop} ${cop > 1 ? 'cópias' : 'cópia'}. ` + (d == 0 ? 'Igual ao original.' : d < 4 ? 'O sentido continua o mesmo.' : 'Já parece outra versão do texto.') : 'Este é o original.'; };
  chipsOn('cq', v => { cui = v; }); $('cb').onclick = () => { cop++; const p = [.16, .04, .006][cui]; tx = tx.map((w, i) => w && Math.random() < p ? (S[w] || (w.length < 3 ? '' : w)) : w); go(); }; $('cz').onclick = () => { cop = 0; tx = F.slice(); go(); }; go();
};
HW.purpura = function (el) {
  const P = [['barra de uma túnica', 1.4], ['lenço', 4.2], ['túnica inteira', 14], ['manto de rei', 28]], K = ['#E3B7D0', '#B65C92', '#7B1E5B', '#3C0E2D'];
  cena(el, [{ id: 'p', r: 'Peça', op: P.map(x => x[0]), v: 0 }, { id: 'm', r: 'Imersões', a: 1, b: 4, v: 2 }], s => {
    const g = P[s.p][1] * s.m / 2, n = Math.round(g / 1.4 * 12000), c = K[s.m - 1], f = v => v.toFixed(1).replace('.', ',');
    const d = [R(70, 40, 80, 100, '#F5EFE2', { s: NV, w: 2 }) + R(70, 124, 80, 16, c), R(70, 60, 80, 60, c, { s: NV, w: 2 }), Pg([[80, 30], [140, 30], [164, 62], [146, 74], [146, 146], [74, 146], [74, 74], [56, 62]], c, NV, 2), Pg([[90, 24], [130, 24], [176, 150], [44, 150]], c, NV, 2)][s.p];
    return { f: [360, 166, R(0, 0, 360, 166, '#F7F9FD') + d + Array.from({ length: Math.min(40, Math.round(n / 6000)) }, (_, i) => `<path d="M${206 + i % 8 * 18} ${26 + Math.floor(i / 8) * 24} q8 -12 14 0 q-2 8 -12 10z" fill="#E9CFA6" stroke="${NV}"/>`).join('') + T(270, 158, 'cada concha = 6 mil', { fs: 11 })], n: `Corante: <b>${f(g)} g</b>. Caramujos: <b>${fmt(n)}</b>. ` + (n > 1e5 ? `A 500 conchas por dia, uma pessoa levaria ${fmt(Math.round(n / 500))} dias.` : 'E isto é só um detalhe na roupa.') + ' <span class="muted">Gramas por peça: estimativa simples.</span>' };
  });
};
HW.letras = function (el, p) {
  const X = p.L, I = {}; X.forEach((l, i) => { if (l[2]) I[l[2]] = i; }); Object.assign(I, { K: I.C, W: I.V, Y: I.J, F: I.P, X: I.S });
  el.innerHTML = '<input id="lt" maxlength="24" value="SOFIA" aria-label="Seu nome" style="font-size:20px;padding:8px;width:100%;box-sizing:border-box"><div class="fig" id="fg"></div><div class="nota" id="nt"></div>';
  const go = () => {
    const w = $('lt').value.toUpperCase().normalize('NFD').replace(/Ç/g, 'S').replace(/[^A-Z]/g, ''), c = [...w].filter(z => z in I), n = c.length, L = Math.max(1, Math.ceil(n / 8)); let g = R(0, 0, 360, 20 + L * 62, '#F4E4C4', { r: 10 });
    c.forEach((z, i) => { const x = 318 - i % 8 * 42, y = 14 + Math.floor(i / 8) * 62; g += `<path d="${X[I[z]][3]}" transform="translate(${x} ${y}) scale(1.3)" fill="none" stroke="${NV}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>` + T(x + 13, y + 46, z, { fs: 11, c: '#6B7280' }); });
    $('fg').innerHTML = SVG(360, 20 + L * 62, g); $('nt').innerHTML = n ? c.map(z => `<b>${X[I[z]][0]}</b> (${X[I[z]][1]})`).join(', ') + `. De ${w.length} letras ficaram ${n}. Comece a ler pela direita.` : 'Só há vogais. Em fenício, não sobraria nada para escrever!';
  }; $('lt').oninput = go; go();
};
HW.volta = function (el, p) {
  const N = p.rota.length - 1;
  cena(el, [{ id: 'k', r: 'Viagem', a: 0, b: 36, v: 0, fmt: v => v == 0 ? 'partida' : `mês ${v}` }], s => {
    const u = s.k / 36 * N, i = Math.min(N - 1, Math.floor(u)), t = u - i, A = p.rota[i], B = p.rota[i + 1], x = A[0] + (B[0] - A[0]) * t, y = A[1] + (B[1] - A[1]) * t, la = A[2] + (B[2] - A[2]) * t, no = la < 0, oe = B[0] < A[0] - 4;
    const [w, h, b] = p.svg, ct = p.rota.slice(0, i + 1).map(q => q[0] + ',' + q[1]).join(' ') + ` ${x},${y}`;
    return { f: [w, h, b + Ln(0, p.eq || h * (40 / 78), w, p.eq || h * (40 / 78), '#9AA5BD', 1.4, '5 5') + `<polyline points="${ct}" fill="none" stroke="#7B1E5B" stroke-width="3"/>` + C(x, y, 7, LR, '#fff', 2) + C(x, y + (no ? -34 : 34), 9, '#F5B700', '#C98A00', 1.5) + Ln(x, y + (no ? -24 : 24), x, y + (no ? -11 : 11), '#C98A00', 2, '3 3')], n: (Math.abs(la) < 3 ? 'Perto do equador, o sol passa quase em cima da cabeça.' : `O sol do meio-dia está ao <b>${no ? 'norte' : 'sul'}</b>.`) + (no && la < -28 && oe ? ' O navio vai para oeste: o sol fica <b>à direita</b>. Foi nisso que Heródoto não acreditou!' : '') + (s.k == 36 ? ' De volta ao Egito, três anos depois.' : '') + ' <span class="muted">Sol visto em março ou setembro.</span>' };
  });
};
HW.couro = function (el) {
  cena(el, [{ id: 'l', r: 'Largura da tira', a: 1, b: 50, v: 50, u: 'mm' }], s => {
    const c = 4 / (s.l / 1000), r = c / 2 / Math.PI, a = Math.PI * r * r / 2, R0 = Math.min(150, 6 + r * .23 * 1);
    return { f: [360, 176, R(0, 0, 360, 176, '#CFE3F3') + R(0, 0, 360, 150, '#E7D8AE') + `<path d="M${180 - R0} 150 A${R0} ${R0} 0 0 1 ${180 + R0} 150Z" fill="#9CC38A" stroke="#8A4B1E" stroke-width="3"/>` + T(180, 168, 'praia', { fs: 12 })], n: `Um couro de 4 m² cortado em tiras de ${s.l} mm dá <b>${fmt(Math.round(c))} m</b> de cordão. Em meia-lua junto ao mar, cerca <b>${fmt(Math.round(4 * 1 && Math.pow(c / Math.PI, 2) * Math.PI / 2))} m²</b>` + (s.l <= 2 ? ': mais que muitos campos de futebol juntos!' : '.') + ' <span class="muted">Tamanho do couro suposto. A história é lenda; a geometria, não.</span>' };
  });
};
HW.correio = function (el) {
  cena(el, [{ id: 'm', r: 'Como viaja', op: ['a pé', 'um só cavalo', 'cavalos trocados em 111 postos'], v: 0 }, { id: 'd', r: 'Dias', a: 0, b: 90, v: 0 }], s => {
    const v = [30, 60, 300][s.m], k = Math.min(2700, v * s.d), x = 24 + k / 2700 * 312, q = Math.ceil(2700 / v);
    return { f: [360, 120, R(0, 0, 360, 120, '#F6E7C6') + Ln(24, 70, 336, 70, '#B07A45', 6) + (s.m == 2 ? Array.from({ length: 28 }, (_, i) => R(23 + i * 11.6, 60, 3, 8, NV)).join('') : '') + C(24, 70, 6, NV) + C(336, 70, 6, NV) + T(24, 98, 'Susa', { a: 'start' }) + T(336, 98, 'Sardes', { a: 'end' }) + C(x, 70, 9, LR, '#fff', 2) + T(Math.max(40, Math.min(320, x)), 44, `${fmt(k)} km`, { fs: 14 })], n: (k >= 2700 ? `Chegou! Viagem de <b>${q} dias</b>. ` : `Faltam ${fmt(2700 - k)} km. `) + ['Trinta quilômetros por dia já cansam.', 'O cavalo precisa comer e dormir. Rende o dobro de quem anda.', 'O cavalo cansa, a mensagem não. Cada um corre uns 24 km.'][s.m] + (s.m == 1 ? ' <span class="muted">60 km por dia é suposição.</span>' : '') };
  });
};
