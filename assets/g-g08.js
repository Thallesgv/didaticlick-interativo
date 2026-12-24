// Simulações do volume G08 · Tempo e Clima. Usa g-w.js e g-mapas.js. Dados das cidades: médias de 30 anos (INMET, NOAA, Met Office).
const TAU = 2 * Math.PI, RAD = Math.PI / 180;
const CID = {"manaus":{"n":"Manaus","c":"clima equatorial","x":"quente o ano todo, muita chuva e quase nenhuma diferença entre os meses.","t":[26.6,26.6,26.6,26.7,27.0,27.3,27.5,28.2,28.6,28.5,28.0,27.2],"p":[305.6,296.8,320.9,331.0,233.3,117.2,67.1,56.1,79.0,113.9,188.0,253.5]},"brasilia":{"n":"Brasília","c":"clima tropical","x":"chuva no verão do Sul e seca de maio a setembro.","t":[21.9,21.9,21.8,21.6,20.3,19.3,19.3,21.0,22.8,23.1,21.7,21.7],"p":[206.0,179.5,226.0,145.2,26.9,3.3,1.5,16.3,38.1,141.8,253.1,241.1]},"portoalegre":{"n":"Porto Alegre","c":"clima subtropical","x":"mês mais frio em julho (hemisfério Sul), quatro estações e chuva bem distribuída.","t":[25.0,24.7,23.5,20.7,17.2,14.8,14.1,15.7,17.2,19.7,21.7,24.0],"p":[120.7,110.8,103.3,114.4,112.8,130.4,163.5,120.1,147.8,153.2,105.5,115.7]},"petrolina":{"n":"Petrolina","c":"clima semiárido","x":"quente o ano todo e com pouca chuva, quase toda de dezembro a abril.","t":[28.2,28.1,28.0,27.6,26.6,25.2,24.6,25.2,26.9,28.5,28.8,28.6],"p":[83.5,78.1,83.6,45.8,11.0,5.7,4.5,1.7,2.3,9.2,46.5,47.1]},"recife":{"n":"Recife","c":"tropical úmido do litoral","x":"quente, com a maior chuva de abril a julho.","t":[27.1,27.3,27.2,26.6,25.8,24.8,24.2,24.2,25.2,26.1,26.7,27.1],"p":[106.6,127.0,197.2,268.9,317.1,390.5,314.8,186.7,93.3,52.8,39.0,61.6]},"campos":{"n":"Campos do Jordão","c":"tropical de altitude","x":"verão chuvoso e ameno, inverno frio, por causa da altitude.","t":[17.6,17.7,17.0,15.3,12.6,10.4,10.3,11.4,13.5,15.2,16.4,17.0],"p":[253.1,206.0,196.7,85.5,82.5,38.0,45.9,38.3,85.8,133.0,160.6,240.0]},"rio":{"n":"Rio de Janeiro","c":"clima tropical","x":"quente, com mais chuva no verão.","t":[27.8,28.3,27.6,26.5,24.3,23.0,22.6,23.1,23.2,24.7,25.9,26.8],"p":[137.1,130.4,135.8,94.9,69.8,42.7,41.9,44.5,53.6,86.5,97.8,134.2]},"curitiba":{"n":"Curitiba","c":"clima subtropical","x":"mês mais frio em julho, verão ameno e chuva o ano todo.","t":[21.3,21.4,20.8,18.5,15.5,14.3,13.8,14.9,16.0,17.7,18.9,20.7],"p":[226.3,188.7,151.3,87.9,95.6,111.6,105.8,81.5,143.3,160.7,125.6,152.4]},"cairo":{"n":"Cairo","c":"clima desértico","x":"quase não chove, e o verão do Norte é muito quente.","t":[14.4,15.6,18.3,21.8,25.6,28.2,29.1,29.2,27.6,24.6,20.0,15.9],"p":[4.8,3.8,6.3,1.3,0.2,0,0,0,0,0.7,4.3,3.4]},"londres":{"n":"Londres","c":"temperado oceânico","x":"frio suave em janeiro, verão fresco e chuva parecida todos os meses.","t":[5.6,5.8,7.9,10.5,13.7,16.8,19.0,18.7,15.9,12.3,8.4,5.9],"p":[58.8,45.0,38.8,42.3,45.9,47.3,45.8,52.8,49.6,65.1,66.6,57.1]},"moscou":{"n":"Moscou","c":"temperado continental","x":"inverno abaixo de zero, verão ameno: amplitude enorme, longe do mar.","t":[-6.2,-5.9,-0.7,6.9,13.6,17.3,19.7,17.6,11.9,5.8,-0.5,-4.4],"p":[53,44,39,37,61,78,84,78,66,70,52,51]},"mumbai":{"n":"Mumbai","c":"tropical de monção","x":"quente sempre, com chuva gigante de junho a setembro.","t":[24.6,25.3,27.6,28.8,30.2,29.3,27.9,27.8,27.9,29.0,28.0,25.8],"p":[0.2,0.2,0.1,0.1,7.3,526.3,919.9,560.8,383.5,91.3,11.0,1.6]},"lisboa":{"n":"Lisboa","c":"clima mediterrâneo","x":"verão seco e inverno chuvoso.","t":[11.8,12.8,14.9,16.3,18.8,21.5,23.2,23.8,22.1,19.1,15.0,12.4],"p":[103.8,77.8,68.7,71.8,57.8,14.1,2.6,5.4,38.6,110.6,133.9,108.5]},"alasca":{"n":"Utqiagvik (Alasca)","c":"clima polar","x":"nenhum mês chega a 10 °C.","t":[-24.2,-24.4,-23.6,-15.6,-5.2,2.2,5.4,4.3,0.9,-6.0,-14.6,-21.3],"p":[3.6,5.3,4.6,4.6,7.1,11,25,28,20,14,9.4,5.6]}};
const mil = (x, d = 0) => nf(x, d).replace(/\./g, ' ');
const relo = h => { const m = Math.round(h * 60) % 1440; return `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, '0')}`; };
const rot = (c, t) => G.tx(c, 400, 30, t, { fs: 17 });
const termo = (c, x, y, h, t, a = -10, b = 40) => { ret(c, x - 11, y - h, 22, h, '#fff', 3, 11); G.bola(c, x, y + 6, 20, CR); const u = clamp((t - a) / (b - a), 0, 1) * (h - 24); ret(c, x - 5, y - 8 - u, 10, u + 8, CR); G.tx(c, x, y - h - 12, nf(t) + ' °C', { fs: 17, c: CR }); };
const barco = (c, x, y, k = 1) => { poly(c, [[x - 26 * k, y], [x + 26 * k, y], [x + 17 * k, y + 13 * k], [x - 17 * k, y + 13 * k]], '#8B5A2B', 2); poly(c, [[x, y - 40 * k], [x, y - 3], [x + 24 * k, y - 6 * k]], '#fff', 2); poly(c, [[x - 4 * k, y - 32 * k], [x - 4 * k, y - 3], [x - 20 * k, y - 6 * k]], CF, 2); };
const toque = (me, f) => { const v = $(me.k + '_cv'); v.style.cursor = 'pointer'; v.onclick = e => { const r = v.getBoundingClientRect(), K = 800 / r.width; f((e.clientX - r.left) * K, (e.clientY - r.top) * K); me.draw(); }; };

// ---------- M1 · estação do tempo ----------
const DIA = (h, a, b) => h >= 6 && h <= 15 ? a + (b - a) * (1 - Math.cos(Math.PI * (h - 6) / 9)) / 2 : b - (b - a) * (1 - Math.cos(Math.PI * (h > 15 ? h - 15 : h + 9) / 15)) / 2;
const ES = t => 6.11 * Math.pow(10, 7.5 * t / (237.3 + t));
const EST = {
  sol: { T: h => DIA(h, 17, 31), P: h => 1016 - 1.5 * Math.sin((h - 10) / 12 * TAU), U: 92 }, nub: { T: h => DIA(h, 20, 24), P: h => 1012 - 1.2 * Math.sin((h - 10) / 12 * TAU), U: 96 },
  fre: { T: h => { const a = DIA(h, 19, 30); return h < 16 ? a : a + (14 - a) * clamp((h - 16) / 3, 0, 1); }, P: h => h < 16 ? 1012 - 7 * h / 16 : 1005 + 9 * (h - 16) / 8, U: 90 }
};
const umid = (m, h) => { const e = EST[m], k = ES(e.T(6)) * e.U / 100; return m === 'fre' && h > 16 ? Math.min(97, 60 + 14 * (h - 16)) : Math.min(98, k / ES(e.T(h)) * 100); };
F.estacao = el => {
  const M = s => EST[s.d];
  cena(el, {
    h: 560, sel: [['d', 'Que dia é hoje?', [['sol', 'Dia de sol'], ['nub', 'Dia nublado'], ['fre', 'Chega uma frente fria']]]], bt: [['go', '▶ Passar o dia'], ZERA], init(s) { s.h = 0; }, step(s, dt) { s.h += dt * 2.4; if (s.h >= 24) { s.h = 24; s.run = false; } },
    ler: s => { const P = []; for (let h = 0; h <= s.h + .01; h += .25) P.push(M(s).T(h)); const n = s.h < .3; return [['Hora', relo(s.h)], ['Agora', nf(M(s).T(s.h)) + ' °C'], ['Mínima até agora', n ? '–' : nf(Math.min(...P)) + ' °C'], ['Máxima até agora', n ? '–' : nf(Math.max(...P)) + ' °C'], ['Umidade', nf(umid(s.d, s.h), 0) + '%'], ['Pressão', mil(M(s).P(s.h)) + ' hPa']]; },
    draw(c, s) {
      const h = s.h, dia = clamp(Math.sin((h - 6) / 12 * Math.PI) * 2.2, 0, 1), chuva = s.d === 'fre' && h > 15.6 && h < 20.5, nubl = s.d === 'nub' ? 1 : s.d === 'fre' ? clamp((h - 13) / 2.5, 0, 1) : 0;
      ret(c, 0, 0, 800, 230, mescla('#1B2550', nubl > .6 ? '#C9D3E0' : '#CFE6FB', dia)); if (h > 6 && h < 18) solz(c, 60 + (h - 6) / 12 * 680, 170 - 120 * Math.sin((h - 6) / 12 * Math.PI), 24);
      if (nubl > 0) for (let i = 0; i < 5; i++) { const x = s.d === 'fre' ? 90 + i * 160 - (1 - nubl) * 900 : 90 + i * 160; nuvem(c, x, 60 + (i % 2) * 22, 1.35, s.d === 'fre' ? '#7F8BA3' : '#AEB8C8'); } if (chuva) pingos(c, 20, 90, 760, 110, s.h, 40);
      ret(c, 0, 226, 800, 34, '#CFE3C8'); for (const x of [250, 310]) G.ln(c, x, 180, x, 240, NV, 5); ret(c, 236, 120, 88, 66, '#fff', 3, 4); poly(c, [[228, 122], [280, 98], [332, 122]], '#fff'); for (let k = 0; k < 4; k++) G.ln(c, 244, 134 + k * 13, 316, 134 + k * 13, CH, 3);
      ret(c, 430, 196, 26, 42, '#DCEBFA', 3, 2); const mm = s.d === 'fre' ? clamp((h - 16) / 4.5, 0, 1) * 26 : 0; ret(c, 432, 236 - mm, 22, mm, CP); G.tx(c, 443, 256, 'pluviômetro', { fs: 11 });
      G.ln(c, 580, 240, 580, 110, NV, 5); const v = s.d === 'fre' ? (h > 15 ? 1.4 : .6) : .3 + .3 * dia; for (let k = 0; k < 3; k++) { const a = h * 9 * v + k * TAU / 3; G.ln(c, 580, 110, 580 + 34 * Math.cos(a), 110 + 9 * Math.sin(a), NV, 4); G.bola(c, 580 + 34 * Math.cos(a), 110 + 9 * Math.sin(a), 8, CF); } G.tx(c, 580, 256, 'anemômetro', { fs: 11 }); G.tx(c, 280, 256, 'termômetro à sombra', { fs: 11 });
      const P = []; for (let q = 0; q <= h; q += .25) P.push([q, M(s).T(q)]); G.graf(c, { x: 80, y: 320, w: 690, h: 190, xm: 24, ym: 35, y0: 10, xl: 'hora', yl: 'temperatura (°C)' }, P);
      if (s.d === 'fre' && h > 16) { const x = 80 + 16 / 24 * 690; G.ln(c, x, 320, x, 510, CP, 3, [8, 6]); G.tx(c, x + 8, 346, 'a frente passou', { a: 'left', fs: 14, c: CP }); }
    }
  });
};
F.tempoclima = el => escolha(el, [
  ['“Hoje à tarde caiu um temporal em Belém.”', 0, 'É um fato de um dia: tempo.'], ['“Belém costuma ter chuva em quase todos os meses do ano.”', 1, '“Costuma” indica um padrão de muitos anos: clima.'], ['“Quito é fresca porque fica a mais de 2 800 metros de altura.”', 2, 'A altitude é uma causa: fator do clima.'],
  ['“A mínima desta madrugada foi de 4 °C.”', 0, 'Uma medida de uma noite: tempo.'], ['“A média de julho em Curitiba, em 30 anos, é de 13,8 °C.”', 1, 'Média de 30 anos: clima.'], ['“O mar suaviza as temperaturas do litoral.”', 2, 'A distância do mar é uma causa: fator do clima.'],
  ['“O sábado será de sol, com vento fraco.”', 0, 'Previsão para um dia: tempo.'], ['“No Sertão, as chuvas se concentram em poucos meses.”', 1, 'Descreve o comportamento de todos os anos: clima.'], ['“Perto dos polos, a luz do Sol chega muito inclinada.”', 2, 'É a latitude agindo: fator do clima.'],
  ['“O aeroporto fechou às 7 h por causa da neblina.”', 0, 'Aconteceu numa manhã: tempo.'], ['“O verão de Lisboa é seco.”', 1, 'Vale para os verões em geral: clima.'], ['“Uma corrente fria passa ao lado do deserto do Atacama.”', 2, 'A corrente marítima é uma causa: fator do clima.'],
  ['“Esta foi a semana mais quente do ano.”', 0, 'Uma semana ainda é tempo.'], ['“Manaus tem pouca diferença de temperatura entre os meses.”', 1, 'É um padrão de muitos anos: clima.'], ['“A serra barra os ventos úmidos.”', 2, 'O relevo é uma causa: fator do clima.']], ['Tempo', 'Clima', 'Fator do clima']);

// ---------- M2 · Sol, latitude, estações ----------
const decl = m => 23.44 * Math.sin(TAU * (284 + 15 + 30.4 * m) / 365);
const horas = (la, m) => { const x = -Math.tan(la * RAD) * Math.tan(decl(m) * RAD); return x <= -1 ? 24 : x >= 1 ? 0 : 2 * Math.acos(x) / RAD / 15; };
const latT = la => Math.abs(la) < .5 ? '0°' : `${nf(Math.abs(la), 0)}° ${la < 0 ? 'Sul' : 'Norte'}`;
const LUZ = [['Macapá', 0, -51], ['Quito', 0, -78.5], ['Porto Alegre', -30, -51.2], ['Buenos Aires', -34.6, -58.4], ['Lisboa', 38.7, -9.1], ['Londres', 51.5, 0], ['Oslo', 60, 10.7]];
F.feixe = el => cena(el, {
  h: 470, sel: [['d', 'Mês', [[0, 'Março'], [23.4, 'Junho'], [-23.4, 'Dezembro']]]], ctl: [['la', 'Latitude Norte', 0, 80, 1, 0, '°', 0]], muda() { },
  ler: s => { const a = 90 - Math.abs(s.la - s.d); return a <= 1 ? [['Sol ao meio-dia', a <= 0 ? 'não nasce' : 'no horizonte'], ['Energia', 'quase zero']] : [['Altura do Sol ao meio-dia', nf(a, 0) + '°'], ['Chão que o feixe cobre', nf(1 / Math.sin(a * RAD), 2) + ' m²'], ['Energia em cada m²', nf(Math.sin(a * RAD) * 100, 0) + '%']]; },
  draw(c, s) {
    const a = 90 - Math.abs(s.la - s.d), y = 380, W = 90;
    ret(c, 0, 0, 800, y, a <= 0 ? '#1B2550' : '#EAF4FD'); ret(c, 0, y, 800, 90, '#CFE3C8'); G.ln(c, 0, y, 800, y, NV, 3);
    if (a > 1) { const q = a * RAD, f = W / Math.sin(q), x = 330, ux = Math.cos(q), uy = -Math.sin(q), L = 700; c.fillStyle = 'rgba(255,200,61,.5)'; c.beginPath(); c.moveTo(x - f / 2, y); c.lineTo(x + f / 2, y); c.lineTo(x + f / 2 + ux * L, y + uy * L); c.lineTo(x - f / 2 + ux * L, y + uy * L); c.fill(); const n = 5; for (let k = 0; k < n; k++) { const x0 = x - f / 2 + f * k / (n - 1); G.seta(c, x0 + ux * 260, y + uy * 260, -ux * 252, -uy * 252, '#E59A00', '', { w: 4 }); } G.ln(c, Math.max(4, x - f / 2), y + 8, Math.min(796, x + f / 2), y + 8, CR, 10); G.tx(c, 330, y + 48, `a mesma luz cobre ${nf(1 / Math.sin(q), 2)} m² de chão`, { c: CR, fs: 18 }); } else G.tx(c, 330, y + 48, 'a luz não chega ao chão', { c: CR, fs: 18 });
    // planeta com a cidade; a luz vem da direita
    const R = 78, X = 690, Y = 128; ret(c, X - 108, Y - 112, 214, 236, '#fff', 3, 10); c.save(); c.translate(X - 6, Y + 6); c.rotate(s.d * RAD); G.bola(c, 0, 0, R, '#BFDDF7'); G.ln(c, -R, 0, R, 0, CR, 3); G.ln(c, 0, -R - 12, 0, R + 12, CZ, 3, [6, 5]); const p = s.la * RAD; G.bola(c, R * Math.cos(p), -R * Math.sin(p), 9, CF); c.restore(); for (let k = -1; k < 2; k++) G.seta(c, X + 104, Y + 6 + k * 34, -16, 0, '#E59A00', '', { w: 4 }); G.tx(c, X - 2, Y - 88, 'luz do Sol →'.replace('→', ''), { fs: 13 });
  }
});
const insol = (la, m) => { const d = decl(m) * RAD, p = la * RAD, H = horas(la, m) * 7.5 * RAD; return H * Math.sin(p) * Math.sin(d) + Math.cos(p) * Math.cos(d) * Math.sin(H); };
F.zonas = el => cena(el, {
  h: 520, ctl: [['mes', 'Mês', 1, 12, 1, 1, '', 0]], bt: [['go', '▶ Passar o ano'], ZERA], muda(s, id, me) { s.run = false; s.q = s.mes - 1; }, init(s) { s.q = s.mes - 1; s.n = 0; },
  step(s, dt, me) { s.n += dt * 1.5; s.q = (s.q + dt * 1.5) % 12; me.set_mes(Math.floor(s.q) + 1); if (s.n >= 12) { s.run = false; s.q = s.mes - 1; } },
  ler: s => [['Mês', MESES[s.mes - 1]], ...[0, 2, 5].map(i => ['Dia em ' + LUZ[i][0], nf(horas(LUZ[i][1], s.mes - 1)) + ' h'])],
  draw(c, s) {
    rot(c, `Energia do Sol em ${MESES[s.mes - 1]}`); const b = { x: 10, y: 50, w: 780, h: 390, la0: -80, la1: 82 }, m = s.mes - 1, f = (X, Y) => { for (let l = -80; l < 82; l += 2) { c.fillStyle = corT(insol(l + 1, m) * 40 - 8, -8, 38); c.fillRect(b.x, Y(l + 2), b.w, Y(l) - Y(l + 2) + 1); } };
    const M = MP.mundo(c, b, { antes: f, terra: 'rgba(14,35,84,.16)', borda: NV }); const d = decl(m), yd = M.Y(d); G.ln(c, b.x, yd, b.x + b.w, yd, '#fff', 5); [[23.4, 'trópico de Câncer'], [0, 'Equador'], [-23.4, 'trópico de Capricórnio']].forEach(p => MP.par(c, b, M, p[0], p[1], NV)); ret(c, 556, yd - 15, 230, 30, '#fff', 2, 8); G.tx(c, 671, yd + 7, 'Sol a pino ao meio-dia', { fs: 12.5 });
    [0, 2, 5].forEach(i => { const L = LUZ[i], x = M.X(L[2]), y = M.Y(L[1]); G.bola(c, x, y, 9, '#fff'); G.tx(c, x + 14, y + (i ? 6 : 26), L[0], { a: 'left', fs: 14 }); });
    for (let i = 0; i < 120; i++) { c.fillStyle = corT(-8 + 46 * i / 120, -8, 38); c.fillRect(280 + i * 2, 466, 2.5, 18); } G.tx(c, 270, 482, 'pouca', { a: 'right', fs: 14 }); G.tx(c, 530, 482, 'muita energia', { a: 'left', fs: 14 });
  }
});
F.des.dialongo = {
  h: 330, ...PARA(3), draw(c, s) {
    const o = s.o, H = o.c.map(i => horas(LUZ[i][1], o.m)), u = s.v ? clamp(s.t / 2.5, 0, 1) : 0, r = s.v ? H.indexOf(o.l ? Math.max(...H) : Math.min(...H)) : -1; rot(c, MESES[o.m][0].toUpperCase() + MESES[o.m].slice(1) + ': as 24 horas do dia');
    o.c.forEach((i, k) => { const y = 74 + k * 84; G.tx(c, 20, y + 34, LUZ[i][0], { a: 'left', fs: 17, c: k === r && u >= 1 ? CN : NV }); G.tx(c, 20, y + 58, latT(LUZ[i][1]), { a: 'left', fs: 13, c: CZ }); ret(c, 220, y, 480, 50, s.v ? '#26315F' : '#EEF1F6', 3, 4); if (s.v) { const w = H[k] * 20 * u; ret(c, 460 - w / 2, y + 3, w, 44, '#FFD95A'); G.tx(c, 710, y + 34, nf(H[k] * u) + ' h', { a: 'left', fs: 17 }); } else G.tx(c, 460, y + 34, '?', { fs: 22, c: CZ }); });
  }
};
// ---------- M1 · desafio ----------
F.des.boletim = {
  h: 400, ...PARA(3), draw(c, s) {
    const T = s.o.t, a = Math.min(...T), b = Math.max(...T), y0 = Math.floor((a - 3) / 5) * 5, ym = Math.ceil((b + 3) / 5) * 5, H = [6, 12, 15, 21], B = { x: 80, y: 50, w: 680, h: 290, xm: 24, ym, y0, xl: 'hora', yl: 'temperatura (°C)' }; G.graf(c, B, null, (X, Y) => {
      if (s.v) { const u = clamp(s.t / 2, 0, 1), m = T.reduce((p, q) => p + q, 0) / 4; linha(c, H.map((h, i) => [X(h), Y(T[i])]), CR, 4); G.ln(c, X(1), Y(m), X(1 + 22 * u), Y(m), CN, 4, [10, 7]); if (u >= 1) G.tx(c, X(1), Y(m) - 10, 'média ' + nf(m, 2) + ' °C', { a: 'left', fs: 15, c: CN }); G.ln(c, X(23), Y(a), X(23), Y(a + (b - a) * u), CP, 5); G.ln(c, X(22.6), Y(a), X(23.4), Y(a), CP, 4); if (u >= 1) { G.ln(c, X(22.6), Y(b), X(23.4), Y(b), CP, 4); G.tx(c, X(22.4), Y(b) + 6, 'amplitude ' + nf(b - a) + ' °C', { a: 'right', fs: 15, c: CP }); } }
      H.forEach((h, i) => { G.bola(c, X(h), Y(T[i]), 9, CF); if (!s.v || s.t < 2) G.tx(c, X(h), Y(T[i]) - 18, nf(T[i]) + ' °C', { fs: 15 }); });
    });
  }
};

// ---------- M3 · altitude, mar ----------
const VEG = t => t > 18 ? ['floresta tropical', '#2F8F4E'] : t > 10 ? ['floresta fresca', '#77B255'] : t > 4 ? ['campos e arbustos', '#C9CF7A'] : t > 0 ? ['pedra e musgo', '#B4AFA6'] : ['neve e gelo', '#F4F8FF'];
F.subir = el => cena(el, {
  h: 520, ctl: [['b', 'Temperatura no nível do mar', 0, 34, 1, 26, '°C', 0], ['al', 'Altitude', 0, 6000, 50, 0, 'm', 0]], bt: [['go', '▶ Subir sozinho'], ZERA], muda(s) { s.run = false; s.z = 0; }, init(s, me) { s.z = 0; if (me.set_al) me.set_al(0); },
  step(s, dt, me) { s.z = Math.min(6000, Math.max(s.z || 0, s.al) + dt * 900); me.set_al(Math.floor(s.z / 50) * 50); if (s.z >= 6000) { s.run = false; s.z = 0; } },
  ler: s => { const t = s.b - s.al * .0065; return [['Altitude', mil(s.al) + ' m'], ['Temperatura', nf(t) + ' °C'], ['Paisagem', VEG(t)[0]], ['Neve acima de', s.b <= 0 ? '0 m' : mil(s.b / .0065) + ' m']]; },
  draw(c, s) {
    const Y = h => 470 - h * .068, w = h => 300 * (1 - h / 6200) + 8, X = 330; ret(c, 0, 0, 800, 470, '#CFE6FB'); ret(c, 0, 470, 800, 50, '#BBD9F5');
    for (let h = 0; h < 6000; h += 60) { c.fillStyle = VEG(s.b - (h + 30) * .0065)[1]; const e = q => 9 * Math.sin(q * .004) + 6 * Math.sin(q * .011); c.beginPath(); c.moveTo(X - w(h) + e(h), Y(h) + 1); c.lineTo(X + w(h) + e(h + 900), Y(h) + 1); c.lineTo(X + w(h + 60) + e(h + 960), Y(h + 60)); c.lineTo(X - w(h + 60) + e(h + 60), Y(h + 60)); c.fill(); }
    for (let h = 0; h <= 6000; h += 1000) { G.ln(c, 610, Y(h), 620, Y(h), NV, 3); G.tx(c, 627, Y(h) + 6, mil(h) + ' m', { a: 'left', fs: 13 }); } G.ln(c, 610, Y(0), 610, Y(6000), NV, 3);
    if (s.b > 0 && s.b / .0065 < 6000) { const y = Y(s.b / .0065); G.ln(c, 20, y, 610, y, CP, 3, [10, 7]); G.tx(c, 24, y - 8, '0 °C', { a: 'left', fs: 15, c: CP }); }
    G.gente(c, X - w(s.al) + 14, Y(s.al) + 2, 48, NV); G.ln(c, X - w(s.al) + 14, Y(s.al), 610, Y(s.al), CF, 2, [5, 5]); termo(c, 755, 300, 150, s.b - s.al * .0065);
  }
});
F.mar = el => cena(el, {
  h: 480, ctl: [['d', 'Distância do mar', 0, 2000, 50, 0, 'km', 0]], bt: [['go', '▶ Passar o ano'], ZERA], init(s) { s.n = 0; }, step(s, dt) { s.n += dt * 2.6; if (s.n >= 11) { s.n = 11; s.run = false; s.ant = s.d; } },
  ler: s => { const A = F.mar.amp(s.d); return [['Mês mais quente', nf(11 + A / 2) + ' °C'], ['Mês mais frio', nf(11 - A / 2) + ' °C'], ['Amplitude do ano', nf(A) + ' °C']]; },
  draw(c, s) {
    const A = F.mar.amp(s.d), T = (m, a = A) => 11 - a / 2 * Math.cos(TAU * m / 12); ret(c, 0, 0, 800, 120, '#EAF4FD'); ret(c, 0, 100, 150, 40, '#7DB3EA'); ret(c, 150, 100, 650, 40, '#CFE3C8'); const x = 185 + s.d * .28; casa(c, x, 102, 44); G.seta(c, 40, 60, 90, 0, CP, '', { w: 5 }); G.tx(c, 84, 44, 'ar do mar', { fs: 13, c: CP }); G.tx(c, x, 130, s.d ? mil(s.d) + ' km' : 'praia', { fs: 13 });
    G.graf(c, { x: 80, y: 190, w: 690, h: 235, xm: 11, ym: 30, y0: -10, xl: '', yl: 'temperatura média do mês (°C)' }, null, (X, Y) => { ret(c, 70, 428, 720, 26, '#fff'); MES.forEach((m, i) => G.tx(c, X(i), 450, m, { fs: 14 })); const L = (n, a) => { const P = []; for (let m = 0; m <= n + 1e-6; m += .1) P.push([X(m), Y(T(m, a))]); return P; }; if (s.ant !== undefined && s.ant !== s.d) { linha(c, L(11, F.mar.amp(s.ant)), '#F3B8B0', 4, [8, 6]); G.tx(c, 764, 214, `tracejado: a ${mil(s.ant)} km`, { a: 'right', fs: 13, c: CZ }); } if (s.n > 0) linha(c, L(s.n), CR, 5); G.bola(c, X(s.n), Y(T(s.n)), 9, corT(T(s.n))); });
    G.tx(c, 400, 474, 'Modelo simplificado, para uma cidade a 45° Norte', { fs: 13, c: CZ, w: 500 });
  }
});
F.mar.amp = d => 8 + 24 * (1 - Math.exp(-d / 800));
F.des.teleferico = {
  h: 400, ...PARA(4), draw(c, s) {
    const o = s.o, u = s.v ? clamp(s.t / 3.5, 0, 1) : 0, Y = h => 350 - h * .068, h = o.a + (o.b - o.a) * u, x = 170 + 420 * u, t = o.t - (h - o.a) * .0065; ret(c, 0, 0, 800, 400, '#EAF4FD'); poly(c, [[0, 400], [0, Y(o.a)], [250, Y(o.a)], [560, Y(o.b)], [700, Y(o.b)], [800, Y(o.b) + 60], [800, 400]], '#B9D9B0'); casa(c, 60, Y(o.a) + 2, 56); predio(c, 640, Y(o.b) + 2, 34, 48, '#FDE9D8');
    G.ln(c, 170, Y(o.a) - 50, 590, Y(o.b) - 50, NV, 3); G.ln(c, 170, Y(o.a), 170, Y(o.a) - 50, NV, 5); G.ln(c, 590, Y(o.b), 590, Y(o.b) - 50, NV, 5); G.ln(c, x, Y(h) - 50, x, Y(h) - 36, NV, 3); ret(c, x - 24, Y(h) - 36, 48, 30, CF, 3, 6); G.tx(c, 60, Y(o.a) + 34, mil(o.a) + ' m', { fs: 15 }); G.tx(c, 650, Y(o.b) + 34, mil(o.b) + ' m', { fs: 15 }); G.tx(c, 60, Y(o.a) - 68, o.t + ' °C', { fs: 17, c: CR }); if (s.v) termo(c, 400, 180, 96, t); else G.tx(c, 650, Y(o.b) - 58, '? °C', { fs: 17, c: CR });
  }
};

// ---------- M4 · vento ----------
const BRI = h => ({ t: 24.5 + 6.5 * Math.cos((h - 14) / 24 * TAU), m: 24 + .8 * Math.cos((h - 17) / 24 * TAU) });
F.brisa = el => cena(el, {
  h: 440, ctl: [['h', 'Hora', 0, 24, .5, 9, 'h', 1]], bt: [['go', '▶ Passar o dia'], ['pa', '■ Parar', 'alt']], muda(s) { s.run = false; }, init(s) { s.x = 0; }, on: { pa(s) { s.run = false; }, go(s, me) { s.f = 0; me.go(); } },
  step(s, dt, me) { const d = BRI(s.h).t - BRI(s.h).m; s.x += d * dt * 26; s.f = (s.f || 0) + dt * 1.6; s.q = (s.f % .5); while (s.f >= .5) { s.f -= .5; s.k = (s.k || 0) + 1; me.set_h((s.h + .5) % 24.5); } if (s.k >= 49) { s.k = 0; s.run = false; } },
  ler: s => { const b = BRI(s.h), d = b.t - b.m; return [['Hora', relo(s.h)], ['Areia e ar da terra', nf(b.t) + ' °C'], ['Ar sobre o mar', nf(b.m) + ' °C'], ['Vento', Math.abs(d) < .7 ? 'quase parado' : d > 0 ? 'brisa do mar' : 'brisa da terra']]; },
  draw(c, s) {
    const b = BRI(s.h), d = b.t - b.m, dia = clamp(Math.sin((s.h - 6) / 12 * Math.PI) * 2, 0, 1), q = Math.abs(d) < .7 ? 0 : Math.sign(d); ret(c, 0, 0, 800, 340, mescla('#1B2550', '#D6EAFB', dia)); const nt = dia < .45 ? '#fff' : NV; if (s.h > 6 && s.h < 18) solz(c, 60 + (s.h - 6) / 12 * 680, 130 - 90 * Math.sin((s.h - 6) / 12 * Math.PI), 22);
    ret(c, 0, 330, 420, 110, '#5B9BE0'); poly(c, [[400, 440], [430, 332], [800, 318], [800, 440]], corT(b.t, 5, 42), 0); arv(c, 740, 322, 70); casa(c, 650, 326, 60); barco(c, 190, 318);
    const cor = q > 0 ? CP : CF, w = clamp(Math.abs(d) * 1.6, 3, 11); if (q) { G.seta(c, q > 0 ? 270 : 560, 280, q * 290, 0, cor, '', { w }); G.seta(c, q > 0 ? 600 : 230, 250, 0, -90, CR, '', { w: 6 }); G.seta(c, q > 0 ? 230 : 600, 160, 0, 90, CP, '', { w: 6 }); G.seta(c, q > 0 ? 570 : 260, 130, -q * 300, 0, nt, '', { w: 4 }); }
    for (let i = 0; i < 9 && q; i++) { const x = ((i * 97 + s.x) % 860 + 860) % 860 - 30; G.ln(c, x, 296 + (i % 3) * 9, x - q * 26, 296 + (i % 3) * 9, '#fff', 3); }
    G.tx(c, 415, 215, q > 0 ? 'sopra do mar para a terra' : q ? 'sopra da terra para o mar' : 'o vento parou: está virando', { fs: 17, c: nt }); G.tx(c, 200, 400, nf(b.m) + ' °C', { fs: 20, c: '#fff' }); G.tx(c, 620, 400, nf(b.t) + ' °C', { fs: 20 });
  }
});
const ROTA = {
  costa: { p: [[-9.8, 38.5], [-11.5, 33], [-18.6, 22], [-19, 14.5], [-14.5, 8], [-8, 3], [3, 3.5], [8, 2], [7.5, -3], [11, -9], [10.5, -18], [14, -28], [17.6, -34.8]], v: la => la > 12 ? 190 : la > -2 ? 60 : 55 },
  volta: { p: [[-9.8, 38.5], [-17, 29], [-25, 16], [-27, 6], [-31, -5], [-36, -15], [-34, -26], [-20, -35.5], [0, -38], [17.6, -35.4]], v: la => la > 10 ? 190 : la > 0 ? 80 : 190 }
};
for (const k in ROTA) { const r = ROTA[k]; r.L = []; r.T = 0; for (let i = 1; i < r.p.length; i++) { const [a, b] = [r.p[i - 1], r.p[i]], l = Math.hypot((b[0] - a[0]) * Math.cos((a[1] + b[1]) / 2 * RAD), b[1] - a[1]) * 111; r.L.push(l); r.T += l; } }
const ondeR = (r, d) => { let i = 0; while (i < r.L.length - 1 && d > r.L[i]) d -= r.L[i++]; const u = clamp(d / r.L[i], 0, 1); return [r.p[i][0] + (r.p[i + 1][0] - r.p[i][0]) * u, r.p[i][1] + (r.p[i + 1][1] - r.p[i][1]) * u, i]; };
F.caravela = el => cena(el, {
  h: 640, sel: [['r', 'Rota até o Cabo da Boa Esperança', [['costa', 'Colada na costa'], ['volta', 'Volta do mar']]]], bt: [['go', '▶ Zarpar'], ZERA], init(s) { s.d = 0; s.n = 0; s.fim = s.fim || {}; },
  step(s, dt) { const r = ROTA[s.r], q = dt * 14, la = ondeR(r, s.d)[1]; s.n += q; s.d += r.v(la) * q; if (s.d >= r.T) { s.d = r.T; s.run = false; s.fim[s.r] = s.n; } },
  ler: s => { const r = ROTA[s.r], v = r.v(ondeR(r, s.d)[1]), f = k => s.fim[k] ? nf(s.fim[k], 0) + ' dias' : '–'; return [['Dias no mar', nf(s.n, 0)], ['Distância', mil(s.d) + ' km'], ['Ritmo', v > 150 ? 'vento a favor' : v > 58 ? 'calmaria' : 'vento contra'], ['Pela costa', f('costa')], ['Volta do mar', f('volta')]]; },
  draw(c, s) {
    const b = { x: 60, y: 10, w: 680, h: 590, lo0: -62, lo1: 30, la0: -45, la1: 45 }, r = ROTA[s.r], M = MP.mundo(c, b); const V = [[27, -28, -.6, 1], [20, -36, -.75, .9], [14, -46, -.9, .5], [-10, -12, -1, -.45], [-16, -4, -.8, -.7], [-22, 3, -.4, -1], [-18, -24, -1, -.2], [-27, -38, -.15, 1], [-39, -30, 1, .1], [-40, -8, 1, 0], [-39, 12, 1, 0], [40, -34, 1, 0]];
    V.forEach(v => G.seta(c, M.X(v[1]), M.Y(v[0]), v[2] * 44, v[3] * 44, '#6FA0EE', '', { w: 4 })); c.fillStyle = 'rgba(247,130,31,.22)'; c.fillRect(b.x, M.Y(8), M.X(-14) - b.x - 200, 0); G.tx(c, M.X(-21), M.Y(1.5), 'calmarias', { fs: 14, c: '#C2560C' });
    for (const k in ROTA) linha(c, ROTA[k].p.map(p => [M.X(p[0]), M.Y(p[1])]), k === s.r ? '#C9B8E4' : '#E1DCEB', 4, [9, 7]); const o = ondeR(r, s.d); linha(c, [...r.p.slice(0, o[2] + 1), o].map(p => [M.X(p[0]), M.Y(p[1])]), CT, 6); [[-9.1, 38.7, 'Lisboa'], [18.5, -34, 'Cabo da Boa Esperança', 'right']].forEach(p => { G.bola(c, M.X(p[0]), M.Y(p[1]), 7, CF); G.tx(c, M.X(p[0]) + (p[3] ? 30 : 12), M.Y(p[1]) + (p[3] ? -14 : 0), p[2], { a: p[3] || 'left', fs: 14 }); });
    barco(c, M.X(o[0]), M.Y(o[1]), .9); G.tx(c, 400, 628, 'Modelo simplificado: os dias são uma estimativa', { fs: 13, c: CZ, w: 500 });
  }
});
const VENTOS = ['norte', 'sul', 'leste', 'oeste'], VD4 = [[0, -1], [0, 1], [1, 0], [-1, 0]];
F.des.vento = {
  h: 420, ...PARA(5), draw(c, s) {
    const o = s.o, [dx, dy] = VD4[o.d], X = 400, Y = 210, ax = X + dx * 285, ay = Y + dy * 142, bx = X - dx * 285, by = Y - dy * 142; ret(c, 0, 0, 800, 420, '#EEF5EA'); const e = (x, y, k, cor) => [70, 92].slice(0, k).forEach(r => { c.strokeStyle = cor; c.lineWidth = 3; c.beginPath(); c.ellipse(x, y, r * 1.15, r * .7, 0, 0, 7); c.stroke(); });
    if (s.v) for (let i = 0; i < 16; i++) { const u = (sorte(i) + s.t * .3) % 1, k = (sorte(i + 40) - .5) * 150, x = ax + (bx - ax) * u + (dy ? k : 0), y = ay + (by - ay) * u + (dx ? k * .7 : 0); G.seta(c, x, y, -dx * 40, -dy * 40, '#6FA0EE', '', { w: 4 }); }
    e(ax, ay, 2, CP); e(bx, by, 2, CR); G.tx(c, ax, ay + 4, 'A', { fs: 24, c: CP }); G.tx(c, ax, ay + 28, o.a + ' hPa', { fs: 14, c: CP }); G.tx(c, bx, by + 4, 'B', { fs: 24, c: CR }); G.tx(c, bx, by + 28, o.b + ' hPa', { fs: 14, c: CR }); casa(c, X, Y + 24, 50); G.tx(c, X, Y + 52, 'cidade', { fs: 14 });
    G.seta(c, 740, 70, 0, -44, NV, '', { w: 4 }); G.tx(c, 740, 96, 'norte', { fs: 13 });
  }
};

// ---------- M5 · chuvas e massas ----------
F.chuvas = el => {
  const orv = u => { const e = ES(28) * u / 100, k = Math.log10(e / 6.11); return 237.3 * k / (7.5 - k); }, TOP = { conv: 3000, oro: 1300, fro: 2400 }, base = s => 125 * (28 - orv(s.u)), Tz = (s, z) => z < base(s) ? 28 - z * .01 : 28 - base(s) * .01 - (z - base(s)) * .006;
  const chove = s => base(s) < Math.min(TOP[s.q] - 200, 1700);
  cena(el, {
    h: 520, sel: [['q', 'Quem levanta o ar?', [['conv', 'O calor do chão'], ['oro', 'Uma serra'], ['fro', 'Uma frente fria']]]], ctl: [['u', 'Umidade do ar no chão', 30, 95, 5, 75, '%', 0]], bt: [['go', '▶ Soltar o ar'], ZERA], init(s) { s.z = 0; s.c = 0; },
    step(s, dt) { if (s.z < TOP[s.q]) s.z = Math.min(TOP[s.q], s.z + dt * 700); else { s.c += dt; if (s.c > 4) s.run = false; } },
    ler: s => [['Altura da bolha', mil(s.z) + ' m'], ['Temperatura dela', nf(Tz(s, s.z)) + ' °C'], ['Umidade dentro dela', nf(s.z >= base(s) ? 100 : Math.min(100, ES(orv(s.u) - s.z * .0018) / ES(Tz(s, s.z)) * 100), 0) + '%'], ['A nuvem começa a', mil(base(s)) + ' m'], ['Resultado', s.c > 0 ? (chove(s) ? 'chuva ' + { conv: 'convectiva', oro: 'orográfica', fro: 'frontal' }[s.q] : s.z >= base(s) ? 'nuvem, sem chuva' : 'nem nuvem') : '…']],
    draw(c, s) {
      const Y = z => 450 - z * .108, u = clamp(s.z / TOP[s.q], 0, 1); ret(c, 0, 0, 800, 520, '#EAF4FD'); let x = 400; ret(c, 0, 450, 800, 70, '#CFE3C8');
      if (s.q === 'conv') { solz(c, 700, 70, 28); for (let k = 0; k < 6; k++) { const q = (k / 6 + s.t * .35) % 1; G.seta(c, 280 + k * 48, 446 - q * 50, 0, -30, '#F0A08F', '', { w: 4 }); } }
      if (s.q === 'oro') { ret(c, 0, 450, 130, 70, '#7DB3EA'); poly(c, [[170, 450], [430, Y(1250)], [520, 450]], '#A9C79F'); x = 90 + 340 * u; G.seta(c, 40, 410, 120, 0, CP, '', { w: 6 }); G.tx(c, 300, 490, 'lado úmido', { fs: 15 }); G.tx(c, 640, 490, 'sombra de chuva', { fs: 15, c: '#C2560C' }); }
      if (s.q === 'fro') { const f = Math.min(260, 20 + s.t * 45); c.fillStyle = '#BFD3F5'; c.beginPath(); c.moveTo(0, 450); c.lineTo(0, 200); c.quadraticCurveTo(f + 60, 220, f + 120, 450); c.fill(); G.tx(c, 70, 410, 'ar frio', { fs: 16, c: CP }); G.tx(c, 680, 410, 'ar quente', { fs: 16, c: CR }); x = f + 160 - 30 * u; G.seta(c, 30, 430, 90, 0, CP, '', { w: 6 }); }
      const yb = Y(base(s)); if (yb > 20) { G.ln(c, 0, yb, 800, yb, CH, 2, [9, 7]); G.tx(c, 790, yb - 8, 'aqui o vapor vira gotas', { a: 'right', fs: 13, c: CZ }); }
      const y = Y(s.z) - 22; if (s.z >= base(s)) { const k = .7 + clamp(s.c / 2, 0, 1) * 1.2; nuvem(c, x, y, k, chove(s) ? '#8D99B0' : '#D5DCE6'); if (chove(s) && s.c > .5) pingos(c, x - 80, y + 26, 150, Math.max(20, 430 - y - 26), s.c, 22); } else { G.bola(c, x, y, 26 + u * 10, 'rgba(255,255,255,.85)'); for (let i = 0; i < 9; i++) { const a = i * 2.4 + s.t, r = 5 + 2 * i; c.fillStyle = CP; if (i < s.u / 10) c.fillRect(x + r * Math.cos(a) - 2, y + r * Math.sin(a) - 2, 4, 4); } }
    }
  });
};
const MAS = {
  ver: { m: { mEc: [-60, -8, 15, 11, CR], mEa: [-36, 4, 8, 6, CR], mTa: [-36, -24, 11, 10, CR], mTc: [-60, -26, 6, 5, CF], mPa: [-55, -41, 12, 4, CP] }, c: { Manaus: ['mEc', 'quente e úmido, com muita chuva'], Brasília: ['mEc', 'quente e úmido: é a estação das chuvas'], Cuiabá: ['mEc', 'quente e úmido, com temporais à tarde'], Recife: ['mTa', 'quente, com vento úmido do mar'], 'São Paulo': ['mTa e mEc', 'quente e úmido, com temporais'], 'Porto Alegre': ['mTa e mTc', 'quente, com algumas frentes frias'] } },
  inv: { m: { mEc: [-66, -1, 9, 6, CR], mEa: [-38, 4, 9, 6, CR], mTa: [-37, -15, 11, 8, CR], mTc: [-57, -18, 6, 6, CF], mPa: [-54, -33, 12, 10, CP] }, c: { Manaus: ['mEc', 'quente; chove menos que no verão'], Brasília: ['mTa, já seca', 'dias de sol, noites frescas e ar muito seco'], Cuiabá: ['mTc', 'quente e seco; às vezes chega uma friagem'], Recife: ['mTa e restos da mPa', 'ameno e chuvoso'], 'São Paulo': ['mPa e mTa', 'frio e seco, com frentes frias'], 'Porto Alegre': ['mPa', 'frio, com chuva das frentes'] } }
};
const LOC = { Manaus: [-60, -3.1], Brasília: [-47.9, -15.8], Cuiabá: [-56.1, -15.6], Recife: [-34.9, -8.05], 'São Paulo': [-46.6, -23.5], 'Porto Alegre': [-51.2, -30] };
F.massas = el => {
  let M; const me = cena(el, {
    h: 660, sel: [['e', 'Estação', [['ver', 'Verão'], ['inv', 'Inverno']]], ['q', 'Cidade', Object.keys(LOC).map(k => [k, k])]], init(s) { s.g = s.e === 'ver' ? 0 : 1; }, muda(s, id, m) { if (id === 'e') { s.t = 0; m.go(); } },
    step(s, dt) { const a = s.e === 'ver' ? 0 : 1; s.g += clamp(a - s.g, -dt, dt); if (Math.abs(a - s.g) < 1e-3) { s.g = a; s.run = false; } }, ler: s => { const r = MAS[s.e].c[s.q]; return [['Quem manda em ' + s.q, r[0]], ['Tempo mais comum', r[1]]]; },
    draw(c, s) {
      M = MP.mundo(c, { x: 60, y: 10, w: 680, h: 640, lo0: -84, lo1: -24, la0: -46, la1: 11 }, { terra: '#EDF1E6' }); MP.poli(c, [MAPAS.br], M.X, M.Y, '#D3E6CC', NV, 3);
      for (const k in MAS.ver.m) { const a = MAS.ver.m[k], b = MAS.inv.m[k], q = i => a[i] + (b[i] - a[i]) * s.g, x = M.X(q(0)), y = M.Y(q(1)); c.globalAlpha = .34; c.fillStyle = a[4]; c.beginPath(); c.ellipse(x, y, q(2) * 11.3, q(3) * 11.2, 0, 0, 7); c.fill(); c.globalAlpha = 1; G.tx(c, clamp(x, 100, 700), clamp(y, 40, 630) + 8, k, { fs: 20, c: a[4] === CF ? '#B45309' : a[4], w: 700 }); }
      for (const k in LOC) MP.pino(c, M.X(LOC[k][0]), M.Y(LOC[k][1]), k, k === s.q ? NV : '#fff', { fs: 13, a: ['Recife', 'Cuiabá', 'São Paulo'].includes(k) ? 'right' : 'left', r: k === s.q ? 11 : 7 });
    }
  }); toque(me, (x, y) => { let b, d = 70; for (const k in LOC) { const r = Math.hypot(x - M.X(LOC[k][0]), y - M.Y(LOC[k][1])); if (r < d) { d = r; b = k; } } if (b) $(me.k + 'q').children[Object.keys(LOC).indexOf(b)].click(); });
};
F.des.cisterna = {
  h: 400, ...PARA(4), draw(c, s) {
    const o = s.o, u = s.v ? clamp(s.t / 3.5, 0, 1) : 0, L = o.mm * o.a, w = 200 + o.a * .8; ret(c, 0, 0, 800, 350, '#EAF4FD'); ret(c, 0, 350, 800, 50, '#CFE3C8'); const x = 220; [0, 1, 2].forEach(i => nuvem(c, 110 + i * 120, 46 + (i % 2) * 14, 1.1, '#8D99B0')); if (s.v && u < 1) pingos(c, x - w / 2, 80, w, 90, s.t, 34);
    ret(c, x - w * .4, 230, w * .8, 120, '#FDE9D8', 3); poly(c, [[x - w / 2, 232], [x - w * .34, 176], [x + w * .34, 176], [x + w / 2, 232]], '#C96A4A'); G.tx(c, x, 214, `telhado: ${o.a} m²`, { fs: 16, c: '#fff' }); linha(c, [[x + w / 2, 236], [482, 236], [482, 262]], '#7F8BA3', 8);
    ret(c, 460, 200 + 62, 170, 88, '#fff', 4, 8); const h = 80 * u * clamp(L / 16000, .06, 1); ret(c, 464, 346 - h, 162, h, '#6FA0EE'); G.tx(c, 572, 248, s.v ? mil(L * u) + ' L' : '? L', { fs: 20, c: CP }); G.tx(c, 545, 384, 'cisterna', { fs: 14 });
    const n = L / 100; if (s.v && u >= 1) { const e = [1, 2, 5, 10].find(q => n / q <= 20), k = Math.round(n / e); for (let i = 0; i < k; i++) G.gente(c, 660 + (i % 5) * 28, 180 + Math.floor(i / 5) * 54, 44, CN); G.tx(c, 716, 104, `${nf(n)} pessoas`, { fs: 15, c: CN }); if (e > 1) G.tx(c, 790, 128, `cada boneco: ${e}`, { a: 'right', fs: 12, c: CZ }); } G.tx(c, 480, 60, `chuva: ${o.mm} mm`, { a: 'left', fs: 18, c: CP });
  }
};

// ---------- M6 · climogramas ----------
const seco = (d, i) => d.p[i] < 2 * d.t[i], secos = d => d.p.filter((_, i) => seco(d, i)).length, COD = Object.keys(CID);
F.climog = el => {
  const B = { x: 90, y: 90, w: 620, h: 300 }, me = cena(el, {
    h: 450, sel: [['k', 'Cidade', COD.map(k => [k, CID[k].n])]], ctl: [['m', 'Mês', 1, 12, 1, 1, '', 0]], bt: [['go', '▶ Desenhar o ano'], ZERA], init(s) { s.n = 12; }, on: { go(s, m) { s.n = 0; m.go(); } }, muda(s, id) { if (id === 'k') { s.n = 12; s.run = false; } },
    step(s, dt) { s.n += dt * 4; if (s.n >= 12) { s.n = 12; s.run = false; } }, ler: s => { const d = CID[s.k], i = s.m - 1; return [['Em ' + MESES[i], `${nf(d.t[i])} °C e ${nf(d.p[i])} mm`], ['Esse mês é', seco(d, i) ? 'seco' : 'úmido'], ['Chuva no ano', mil(CLI.tot(d)) + ' mm'], ['Média do ano', nf(CLI.med(d)) + ' °C'], ['Amplitude', nf(CLI.amp(d)) + ' °C'], ['Meses secos', secos(d)]]; },
    draw(c, s) { rot(c, CID[s.k].n + ': ' + CID[s.k].c); CLI.graf(c, B, CID[s.k], { n: Math.floor(s.n), sel: s.m - 1 }); CID[s.k].p.forEach((_, i) => { if (i < s.n && seco(CID[s.k], i)) ret(c, B.x + (i + .5) * B.w / 12 - 16, 420, 32, 8, CF, 0, 3); }); G.tx(c, 400, 446, 'faixa laranja: mês seco', { fs: 13, c: '#C2560C' }); }
  }); toque(me, x => { const i = Math.floor((x - B.x) / B.w * 12); if (i >= 0 && i < 12) me.set_m(i + 1); });
};
const GRU = [['manaus'], ['brasilia'], ['portoalegre'], ['petrolina'], ['cairo'], ['londres'], ['moscou'], ['mumbai'], ['lisboa'], ['alasca']].map(x => x[0]);
F.misterio = el => {
  let ord = [], ac = 0, tt = 0, sel = -1, ops, ok; const me = cena(el, { h: 440, draw(c, s) { if (!s.k) return; rot(c, ok ? CID[s.k].n : 'Que cidade é esta?'); CLI.graf(c, { x: 90, y: 90, w: 620, h: 290 }, CID[s.k]); } });
  const d = document.createElement('div'); d.innerHTML = '<div class="placar" id="mp"></div><div id="mo"></div><div class="row" style="margin-top:8px"><button class="or" id="mk">OK</button><button class="alt" id="mn">Próxima</button></div><div id="mm"></div>'; el.appendChild(d);
  const novo = () => { if (!ord.length) ord = shuffle(GRU.slice()); const k = ord.pop(); me.s.k = k; ok = false; sel = -1; ops = shuffle([k, ...shuffle(GRU.filter(x => x !== k)).slice(0, 3)]); $('mp').textContent = `Acertos: ${ac} de ${tt}`; msg('mm', ''); $('mo').innerHTML = ops.map(x => `<button class="opt">${CID[x].n}: ${CID[x].c}</button>`).join(''); [...$('mo').children].forEach((b, i) => b.onclick = () => { if (ok) return; sel = i; [...$('mo').children].forEach((x, j) => x.classList.toggle('sel', i === j)); }); me.draw(); };
  $('mk').onclick = () => { if (ok) return; if (sel < 0) return msg('mm', 'Escolha uma cidade e toque em OK.', 'info'); ok = true; tt++; const r = ops.indexOf(me.s.k), y = sel === r; if (y) ac++; $('mo').children[r].classList.add('right'); if (!y) $('mo').children[sel].classList.add('wrong'); $('mp').textContent = `Acertos: ${ac} de ${tt}`; msg('mm', (y ? 'Certo! ' : 'Ainda não. ') + `É ${CID[me.s.k].n}: ${CID[me.s.k].x}`, y ? 'ok' : 'bad'); me.draw(); }; $('mn').onclick = novo; novo();
};
F.des.climisterio = { h: 440, init(s) { s.n = 12; }, step(s, dt) { if (s.t > 1) s.run = false; }, draw(c, s) { rot(c, s.v ? CID[s.o.r].n + ': ' + CID[s.o.r].c : 'Que cidade é esta?'); CLI.graf(c, { x: 90, y: 90, w: 620, h: 290 }, CID[s.o.r]); } };

// ---------- M7 · Brasil ----------
const BRC = { manaus: [-60, -3.1, '#15803D'], brasilia: [-47.9, -15.8, CF], petrolina: [-40.5, -9.4, CR, 'right'], recife: [-34.9, -8.05, CP], campos: [-45.6, -22.7, CT], portoalegre: [-51.2, -30, TL], rio: [-43.2, -22.9, '#B45309'], curitiba: [-49.3, -25.4, NV, 'right'] };
F.brasil = el => {
  let M; const K = Object.keys(BRC), me = cena(el, {
    h: 800, sel: [['a', 'Primeira cidade', K.map(k => [k, CID[k].n])], ['b', 'Segunda cidade', K.map(k => [k, CID[k].n])]], muda() { }, init() { },
    ler: s => ['a', 'b'].flatMap(q => { const d = CID[s[q]]; return [[d.n, `${nf(CLI.med(d))} °C · ${mil(CLI.tot(d))} mm`], ['Meses secos', secos(d)]]; }),
    draw(c, s) { M = MP.brasil(c, { x: 190, y: 14, h: 440 }); K.forEach(k => { const b = BRC[k], on = k === s.a || k === s.b; MP.pino(c, M.X(b[0]), M.Y(b[1]), k === 'rio' ? 'Rio' : k === 'campos' ? '' : CID[k].n, on ? b[2] : '#fff', { r: on ? 12 : 8, a: b[3], fs: 14 }); if (k === 'campos') G.tx(c, M.X(b[0]) - 14, M.Y(b[1]) - 4, 'C. do Jordão', { a: 'right', fs: 14 }); }); [s.a, s.b].forEach((k, i) => { const x = 60 + i * 400; G.tx(c, x + 130, 500, CID[k].n, { fs: 17, c: BRC[k][2] }); G.tx(c, x + 130, 526, CID[k].c, { fs: 13, c: CZ }); CLI.graf(c, { x, y: 560, w: 262, h: 180 }, CID[k], { pm: 400, t0: 0, t1: 30, lim: 1 }); }); G.tx(c, 60, 792, 'azul: chuva (mm)', { a: 'left', fs: 13, c: CP }); G.tx(c, 740, 792, 'vermelho: temperatura (°C)', { a: 'right', fs: 13, c: CR }); }
  }); let v = 1; $(me.k + 'b').children[3].click(); toque(me, (x, y) => { let b = -1, d = 50; K.forEach((k, i) => { const r = Math.hypot(x - M.X(BRC[k][0]), y - M.Y(BRC[k][1])); if (r < d) { d = r; b = i; } }); if (b >= 0) { v = 1 - v; $(me.k + (v ? 'b' : 'a')).children[b].click(); } });
};
F.friagem = el => {
  const P = [[-58, -44], [-58, -34], [-58, -26], [-58.5, -18], [-62.5, -12.5], [-68, -9]], L = [0]; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); const FR = { 1: 13, 2: 26, 3: 36 }, W = [4, 3.5, 3], C3 = { 'Porto Alegre': [-51.2, -30, 9, [18, 9, 5, 2], 1], Cuiabá: [-56.1, -15.6, 27, [31, 31, 17, 12], 0], 'Rio Branco': [-67.8, -10, 36, [31, 31, 29, 16], 0] };
  const T = (s, k) => { const q = C3[k], u = clamp((s.d - q[2] + 5) / 5, 0, 1); return q[3][0] + (q[3][s.f] - q[3][0]) * u; };
  cena(el, {
    h: 620, sel: [['f', 'Força da massa polar', [[1, 'Fraca'], [2, 'Média'], [3, 'Muito forte']]]], bt: [['go', '▶ Soltar a frente'], ZERA], init(s) { s.d = 0; }, step(s, dt) { s.d += dt * 6; if (s.d >= FR[s.f]) { s.d = FR[s.f]; s.run = false; } }, ler: s => [['Dia', nf(1 + s.d / 9, 0)], ...Object.keys(C3).map(k => [k, `${nf(T(s, k), 0)} °C (queda de ${nf(C3[k][3][0] - T(s, k), 0)})`])],
    draw(c, s) {
      const M = MP.mundo(c, { x: 60, y: 10, w: 680, h: 580, lo0: -80, lo1: -28, la0: -40, la1: 6 }, { terra: '#F6E3D2' }), Q = []; MP.poli(c, [MAPAS.br], M.X, M.Y, '#F3CDB0', NV, 3); let d = s.d; for (let i = 0; i < P.length; i++) { Q.push(P[i]); if (i + 1 < P.length && d < L[i + 1]) { const u = (d - L[i]) / (L[i + 1] - L[i]); Q.push([P[i][0] + (P[i + 1][0] - P[i][0]) * u, P[i][1] + (P[i + 1][1] - P[i][1]) * u]); break; } }
      c.save(); c.beginPath(); c.rect(60, 10, 680, 580); c.clip(); c.globalAlpha = .5; c.lineCap = 'round'; linha(c, Q.map(p => [M.X(p[0]), M.Y(p[1])]), CP, 165); c.lineCap = 'butt'; c.globalAlpha = 1; c.restore(); c.strokeStyle = NV; c.lineWidth = 2; c.strokeRect(60, 10, 680, 580); MP.poli(c, [MAPAS.br], M.X, M.Y, null, NV, 3);
      for (const k in C3) { const q = C3[k]; MP.pino(c, M.X(q[0]), M.Y(q[1]), '', corT(T(s, k), 0, 34), { r: 14 }); G.tx(c, M.X(q[0]) + 20, M.Y(q[1]) + 6, `${k}: ${nf(T(s, k), 0)} °C`, { a: 'left', fs: 15 }); } G.tx(c, 400, 612, 'Temperaturas de exemplo', { fs: 13, c: CZ, w: 500 });
    }
  });
};
F.des.seca = {
  h: 440, ...PARA(3), draw(c, s) {
    const o = s.o, d = CID[o.k], B = { x: 90, y: 90, w: 620, h: 290 }, u = s.v ? clamp(s.t / 2, 0, 1) : 0, S = d.p.slice(o.i, o.i + o.n).reduce((a, b) => a + b, 0), T = CLI.tot(d); rot(c, d.n); CLI.graf(c, B, d); if (s.v) { const w = B.w / 12; c.fillStyle = 'rgba(247,130,31,.28)'; c.fillRect(B.x + o.i * w, B.y, w * o.n * u, B.h); }
    ret(c, 90, 414, 620, 20, '#DCE6FB', 2, 4); if (s.v) { ret(c, 90, 414, 620 * S / T * u, 20, CF, 0, 4); G.tx(c, 718, 432, nf(S / T * 100) + '%', { a: 'left', fs: 15, c: '#C2560C' }); } 
  }
};

// ---------- M8 · ilha de calor ----------
const ILH = (v, p, h) => (1.6 + 5.2 * (1 - v / 60) + 1.1 * (p - 1)) * (.35 + .65 * (1 + Math.cos((h - 24) / 24 * TAU)) / 2);
F.ilha = el => {
  const cp = h => DIA(h, 20, 32), pf = x => { const e = Math.exp(-(((x - 390) / 190) ** 4)); return e - .5 * Math.exp(-(((x - 540) / 45) ** 2)) * e; };
  cena(el, {
    h: 520, ctl: [['h', 'Hora', 0, 23, 1, 22, 'h', 0], ['v', 'Área verde', 5, 60, 5, 10, '%', 0], ['p', 'Altura dos prédios', 1, 3, 1, 2, '', 0]], muda() { }, ler: s => { const i = ILH(s.v, s.p, s.h); return [['Campo', nf(cp(s.h)) + ' °C'], ['Centro', nf(cp(s.h) + i) + ' °C'], ['Ilha de calor', nf(i) + ' °C']]; },
    draw(c, s) {
      const I = ILH(s.v, s.p, s.h), dia = clamp(Math.sin((s.h - 6) / 12 * Math.PI) * 2, 0, 1), b = 480, Y = d => 230 - d * 17, P = []; ret(c, 0, 0, 800, 480, mescla('#26315F', '#DDEEFB', dia)); const nt = dia < .45 ? '#fff' : NV; ret(c, 0, 480, 800, 40, '#B9D9B0'); ret(c, 170, 480, 440, 40, '#9AA3B2'); if (s.h > 6 && s.h < 18) solz(c, 60 + (s.h - 6) / 12 * 680, 90 - 50 * Math.sin((s.h - 6) / 12 * Math.PI), 18);
      for (let x = 10; x <= 790; x += 6) P.push([x, Y(I * pf(x))]); c.fillStyle = 'rgba(247,130,31,.35)'; c.beginPath(); c.moveTo(10, Y(0)); P.forEach(p => c.lineTo(p[0], p[1])); c.lineTo(790, Y(0)); c.fill(); G.ln(c, 10, Y(0), 790, Y(0), nt, 2, [8, 6]); linha(c, P, dia < .45 ? '#FF9C7A' : CR, 6);
      G.tx(c, 20, Y(0) + 30, nf(cp(s.h)) + ' °C', { a: 'left', fs: 17, c: nt }); G.tx(c, 370, Y(I) - 14, nf(cp(s.h) + I) + ' °C', { fs: 19, c: nt }); G.tx(c, 540, Y(0) + 30, 'parque', { fs: 14, c: nt });
      [40, 85, 130, 680, 725, 770].forEach((x, i) => arv(c, x, b + 4, 62 - (i % 2) * 12)); [200, 245, 575].forEach(x => casa(c, x, b + 2, 42)); [295, 345, 395, 445].forEach((x, i) => predio(c, x, b + 2, 40, [60, 90, 100, 70][i] * (.45 + s.p * .3))); [515, 540, 565].forEach(x => arv(c, x, b + 4, 54)); const n = Math.round(s.v / 7); for (let i = 0; i < n; i++) arv(c, [222, 320, 420, 270, 370, 470, 180, 600, 490][i % 9], b + 6, 36); G.tx(c, 60, 510, 'campo', { fs: 14 }); G.tx(c, 380, 510, 'centro', { fs: 14, c: '#fff' });
    }
  });
};
F.quadra = el => {
  const N = 5, Q0 = 'RPRPRRRRRRRPRPRRRRRRRPRPR'.split('').map((x, i) => x === 'P' ? 'p' : 'a'), PRO = { a: ['g', 1], g: ['t', 1], t: ['a', -2], p: ['c', 1], c: ['v', 1], v: ['p', -2] }, NOM = { g: 'gramado', t: 'árvore', a: 'asfalto', c: 'telhado claro', v: 'telhado verde', p: 'telhado escuro' }, PT = 12;
  Q0[0] = Q0[4] = Q0[20] = Q0[24] = 'p'; const viz = i => [i % N ? i - 1 : -1, i % N < N - 1 ? i + 1 : -1, i - N, i + N].filter(j => j >= 0 && j < 25), tel = x => 'pcv'.includes(x);
  const T = s => 36.5 - s.q.reduce((a, x, i) => a + ({ g: .35, c: .5, v: .85 }[x] || (x === 't' ? .8 + .2 * Math.min(3, viz(i).filter(j => tel(s.q[j])).length) : 0)), 0), gasto = s => s.q.reduce((a, x) => a + ({ g: 1, t: 2, c: 1, v: 2 }[x] || 0), 0);
  const me = cena(el, {
    h: 560, bt: [['zera', '↺ Recomeçar', 'alt']], init(s) { s.q = Q0.slice(); s.u = ''; }, ler: s => [['Temperatura às 14 h', nf(T(s)) + ' °C'], ['Pontos usados', `${gasto(s)} de ${PT}`], ['Última troca', s.u || 'toque num quadrado']],
    draw(c, s) {
      const z = 104; s.q.forEach((x, i) => { const X = 20 + i % N * z, Y = 20 + Math.floor(i / N) * z, m = X + z / 2, n = Y + z / 2; ret(c, X, Y, z - 4, z - 4, { a: '#6E7686', g: '#A9D49A', t: '#A9D49A', p: '#6E7686', c: '#6E7686', v: '#6E7686' }[x], 2, 6); if (x === 'a') G.ln(c, X + 14, n, X + z - 18, n, '#fff', 4, [14, 10]); if (tel(x)) { ret(c, X + 12, Y + 12, z - 28, z - 28, { p: '#3A3F4D', c: '#FDFDFD', v: '#4FA768' }[x], 3, 4); if (x === 'v') for (let k = 0; k < 4; k++) G.bola(c, m - 20 + k % 2 * 34, n - 20 + (k >> 1) * 34, 8, '#8FD19E'); } if (x === 't') { G.bola(c, m - 2, n - 2, 38, '#2F8F4E'); G.bola(c, m - 12, n - 12, 14, '#5BB575'); } if (x === 'g') for (let k = 0; k < 6; k++) G.ln(c, X + 18 + k * 13, Y + 30 + (k % 3) * 18, X + 22 + k * 13, Y + 20 + (k % 3) * 18, '#4F9A4A', 3); });
      termo(c, 640, 440, 300, T(s), 26, 38); const y = 440 - 8 - clamp((30 - 26) / 12, 0, 1) * 276; G.ln(c, 655, y, 690, y, CN, 4); G.tx(c, 696, y + 6, 'meta 30', { a: 'left', fs: 14, c: CN }); if (T(s) <= 30) G.tx(c, 660, 520, 'Meta alcançada!', { fs: 17, c: CN });
    }
  });
  toque(me, (x, y) => { const i = Math.floor((x - 20) / 104), j = Math.floor((y - 20) / 104), s = me.s; if (i < 0 || j < 0 || i >= N || j >= N) return; const k = j * N + i, [n, custo] = PRO[s.q[k]]; if (gasto(s) + custo > PT) { s.u = 'faltam pontos'; me.msg('Acabaram os pontos. Toque de novo em um quadrado já trocado para desfazer.', 'info'); return; } me.msg(''); const a = T(s); s.q[k] = n; s.u = `${NOM[n]}: ${T(s) > a ? '+' : '−'}${nf(Math.abs(T(s) - a), 2)} °C`; });
  const L = document.createElement('p'); L.className = 'muted'; L.innerHTML = 'Rua: 1 toque põe gramado (1 ponto); 2 toques, árvore (2 pontos); 3 toques desfazem. Telhado: 1 toque pinta de claro (1 ponto); 2 toques fazem telhado verde (2 pontos); 3 toques desfazem. As quedas são valores de exemplo.'; el.appendChild(L);
};
F.des.plantar = {
  h: 380, ...PARA(3.2), draw(c, s) {
    const o = s.o, u = s.v ? clamp(s.t / 3, 0, 1) : 0, v = o.v + (o.w - o.v) * u, t = o.t - (v - o.v) / 10 * o.k; ret(c, 0, 0, 800, 320, '#E6F1FC'); ret(c, 0, 320, 800, 60, '#9AA3B2'); ret(c, 0, 320, 560 * v / 100, 60, '#8CC68A'); [70, 190, 310, 430, 530].forEach((x, i) => (i % 2 ? predio(c, x, 322, 52, 120 + i * 14) : casa(c, x, 322, 74))); const n = Math.round(v / 5); for (let i = 0; i < n; i++) { const novo = i >= o.v / 5, k = novo ? clamp(u * 2 - .2, .2, 1) : 1; arv(c, 20 + (i * 83) % 530, 332 + (i % 3) * 5, 66 * k); }
    G.tx(c, 280, 366, `verde: ${nf(v, 0)}%`, { fs: 17 }); termo(c, 640, 300, 200, t, 20, 40); if (!s.v) G.tx(c, 640, 356, 'cidade', { fs: 15 }); else G.tx(c, 640, 356, u >= 1 ? 'nova' : 'cidade', { fs: 15 }); termo(c, 740, 300, 200, o.r, 20, 40); G.tx(c, 740, 356, 'campo', { fs: 15 });
  }
};

// ---------- M9 · previsão ----------
F.chance = el => cena(el, {
  h: 470, ctl: [['p', 'Chance de chuva na previsão', 0, 100, 10, 70, '%', 0]], bt: [['go', '▶ Rodar 100 dias'], ZERA], init(s) { s.q = []; }, on: { go(s, me) { s.q = []; me.go(); } }, step(s, dt) { if (s.q.length < 100 && s.t * 40 > s.q.length) s.q.push(Math.random() * 100 < s.p); if (s.q.length >= 100) { s.run = false; } if (s.q.length === 1) s.t = Math.min(s.t, .05); },
  ler: s => [['Dias', s.q.length], ['Choveu em', s.q.filter(Boolean).length + ' dias'], ['Esperado', s.q.length ? 'cerca de ' + nf(s.p * s.q.length / 100, 0) : '–']],
  draw(c, s) { for (let i = 0; i < 100; i++) { const x = 20 + i % 10 * 76, y = 14 + Math.floor(i / 10) * 45, q = s.q[i]; ret(c, x, y, 70, 39, q === undefined ? '#F1F4F9' : q ? '#C9D9F6' : '#FFF1C9', 0, 6); if (q === undefined) continue; if (q) { nuvem(c, x + 35, y + 16, .3, '#7F8BA3');[-9, 0, 9].forEach(d => G.ln(c, x + 35 + d, y + 26, x + 32 + d, y + 35, CP, 3)); } else G.bola(c, x + 35, y + 20, 10, '#FFC83D'); } }
});
F.radar = el => {
  const nova = s => { s.vv = pick([24, 30, 36, 42, 48, 60]); s.d0 = s.vv * pick([2, 2.5, 3]) ; s.m = 0; s.alvo = 0; s.a = rnd(0, 7) * TAU / 8 + .3; }, dist = s => Math.max(0, s.d0 - s.vv * s.m / 60), R = s => 190 / Math.max(60, Math.ceil(s.d0 / 30) * 30);
  const me = cena(el, {
    h: 460, bt: [['go', '▶ Rodar 10 minutos'], ['nv', 'Outra tempestade', 'alt']], init(s) { if (!s.d0) nova(s); }, on: { go(s, m) { if (s.run || dist(s) <= 0) return; s.alvo = s.m + 10; m.go(); }, nv(s) { s.run = false; nova(s); limpa.forEach(f => f()); } }, step(s, dt) { s.m += dt * 5; if (s.m >= s.alvo) { s.m = s.alvo; s.run = false; } if (dist(s) <= 0) s.run = false; },
    ler: s => [['Relógio', nf(s.m, 0) + ' min'], ['Distância da cidade', nf(dist(s)) + ' km'], ['Situação', dist(s) <= 0 ? 'chegou à cidade' : 'aproximando']],
    draw(c, s) { ret(c, 0, 0, 800, 460, '#0F1B3A'); const X = 400, Y = 230, k = R(s), M = 190 / k; for (let i = 1; i <= 3; i++) { c.strokeStyle = '#3E7F6A'; c.lineWidth = 2; c.beginPath(); c.arc(X, Y, 190 * i / 3 * 1.1, 0, 7); c.stroke(); G.tx(c, X + 6, Y - 190 * i / 3 * 1.1 + 20, nf(M * i / 3 * 1.1, 0) + ' km', { a: 'left', fs: 13, c: '#8FE0C0' }); } const q = s.t * 1.6; G.ln(c, X, Y, X + 209 * Math.cos(q), Y + 209 * Math.sin(q), '#4FD39B', 3); const d = dist(s) * k, x = X + d * Math.cos(s.a), y = Y + d * Math.sin(s.a);[[46, '#3E9B5B'], [30, '#E8C93A'], [16, '#DC2626']].forEach(p => { c.fillStyle = p[1]; c.globalAlpha = .85; c.beginPath(); c.ellipse(x, y, p[0], p[0] * .72, s.a, 0, 7); c.fill(); }); c.globalAlpha = 1; G.bola(c, X, Y, 9, '#fff'); G.tx(c, X, Y + 34, 'cidade', { fs: 15, c: '#fff' }); }
  });
  const limpa = [['v', 'Velocidade:', 'km/h', () => me.s.vv, q => `Em 10 minutos ela anda ${nf(q / 6)} km; em 60, seis vezes mais.`, 1.5], ['c', 'Chega em (a partir de agora):', 'min', () => dist(me.s) / me.s.vv * 60, q => `Distância dividida pela velocidade, vezes 60: ${nf(q, 0)} minutos.`, 3]].map(p => perg(el, { k: me.k + p[0], o: {}, s: me.s }, p[1], p[2], p[3], p[4], p[5]));
};
F.des.alarme = {
  h: 330, init() { }, step(s, dt) { if (s.t >= 5) { s.t = 5; s.run = false; } }, draw(c, s) {
    const o = s.o, m = o.d / o.v * 60, u = s.v ? clamp(s.t / 4.6, 0, 1) : 0, x0 = 80, x1 = 680, x = x0 + (x1 - x0) * u; ret(c, 0, 0, 800, 330, '#E6F1FC'); ret(c, 0, 240, 800, 90, '#CFE3C8'); [650, 690, 730].forEach((X, i) => predio(c, X, 242, 32, 60 + (i % 2) * 24)); nuvem(c, x, 90, 1.5, '#6E7A94'); pingos(c, x - 70, 124, 130, 100, s.t, 18); G.ln(c, x0, 270, x1, 270, NV, 4); G.tx(c, 180, 262, `${nf(o.d)} km`, { fs: 16 });
    const xa = x1 - (x1 - x0) * o.e / m; if (s.v) { G.ln(c, xa, 254, xa, 286, CR, 6); G.tx(c, clamp(xa, 130, 640), 316, 'último minuto para o alarme', { fs: 14, c: CR }); G.tx(c, 400, 36, `${nf(m * u, 0)} min`, { fs: 20 }); if (u >= 1) G.tx(c, 690, 150, 'chegou', { fs: 15, c: CR }); } else G.tx(c, 400, 36, `${o.v} km/h`, { fs: 18 });
  }
};
