// DidatiClick · História H19: simulações próprias (forca19, correio19, quadros19, linhagem19, relogio19, estado19)
HW.forca19 = function (el) {
  const cas = (x, y, c) => R(x - 14, y - 16, 28, 16, c, { s: NV, w: 1.3 }) + [-18, 9].map(a => R(x + a, y - 25, 9, 25, c, { s: NV, w: 1.3 })).join('') + R(x - 3, y - 9, 6, 9, '#5B3A1E');
  cena(el, [{ id: 'i', r: 'Impostos', a: 0, b: 10, v: 3 }, { id: 's', r: 'Soldados pagos', a: 0, b: 10, v: 2 }, { id: 'f', r: 'Funcionários', a: 0, b: 10, v: 1 }], s => {
    const cx = s.i * 3 + 4 - s.s * 2 - s.f, rv = s.i > s.f + s.s * .5 + 4, q = cx < 0 ? 1 : 2 + s.s * .6 + s.f * .5, ob = Math.max(1, Math.min(12, Math.round(rv ? q / 2 : q)));
    let g = R(0, 0, 360, 170, '#CFE0B8'); for (let k = 0; k < 12; k++) g += cas(38 + (k % 6) * 57, 58 + (k / 6 | 0) * 52, k < ob ? '#8FB4EA' : '#D8CFBE');
    g += T(12, 20, `obedecem ao rei: ${ob} de 12`, { a: 'start', fs: 14 }) + R(12, 138, 336, 20, '#fff', { r: 5 }) + R(180, 138, Math.max(0, Math.min(34, cx)) / 34 * 168, 20, VD) + R(180 - Math.max(0, Math.min(26, -cx)) / 26 * 168, 138, Math.max(0, Math.min(26, -cx)) / 26 * 168, 20, VM) + Ln(180, 134, 180, 162, NV, 2) + T(18, 153, 'dívida', { a: 'start', fs: 12 }) + T(342, 153, 'cofre cheio', { a: 'end', fs: 12 });
    return { f: [360, 170, g], n: (cx < 0 ? '<b>Sem dinheiro.</b> O soldado que não recebe vai embora ou saqueia.' : rv ? '<b>Revolta!</b> Imposto alto demais, sem gente do rei para cobrar e explicar.' : ob > 9 ? '<b>Reino centralizado.</b> Levou séculos na vida real. E o camponês, o que acha da conta?' : ob > 5 ? '<b>O rei cresce.</b> Os nobres começam a preferir um cargo na corte.' : '<b>Rei fraco.</b> Cada senhor faz a lei no próprio castelo.') + ' <span class="muted">Modelo inventado para pensar, sem números reais.</span>' };
  });
};
HW.correio19 = function (el) {
  cena(el, [{ id: 'd', r: 'Distância', a: 100, b: 900, v: 500, st: 50, u: 'km' }, { id: 'p', r: 'Postos', a: 0, b: 30, v: 10 }], s => {
    const tr = s.d / (s.p + 1), v = tr <= 30 ? 10 : tr <= 60 ? 7 : 0, h = v ? s.d / v : s.d / 50 * 24, h1 = s.d / 50 * 24, X = t => 26 + t * 308;
    let g = R(0, 0, 360, 130, '#E4EDD6') + Ln(26, 70, 334, 70, '#A98650', 7); for (let k = 1; k <= s.p; k++) g += R(X(k / (s.p + 1)) - 3, 58, 6, 12, '#B4232A', { s: NV, w: 1 });
    g += C(26, 70, 8, NV) + C(334, 70, 8, LR) + T(26, 98, 'fronteira', { a: 'start', fs: 12 }).replace('x="26"', 'x="14"') + T(346, 98, 'rei', { a: 'end', fs: 12 }) + T(180, 34, s.p ? `um cavalo novo a cada ${fmt(Math.round(tr))} km` : 'um cavalo só, o caminho todo', { fs: 13 });
    const dias = x => fmt(Math.round(x / 24 * 10) / 10);
    return { f: [360, 130, g], n: `A notícia chega em <b>${dias(h)} dias</b>. Com um cavalo só, dormindo à noite: ${dias(h1)} dias. ` + (v == 10 ? 'Galope quase sem parar, dia e noite.' : v == 7 ? 'Trechos longos cansam o cavalo.' : 'Postos longe demais: o cavalo precisa parar e dormir.') + ' <span class="muted">Estimativa: 10 km/h com trechos curtos, 7 km/h com trechos até 60 km, 50 km por dia com um cavalo só.</span>' };
  });
};
HW.quadros19 = function (el, p) { cena(el, [{ id: 'q', r: 'Por volta de', op: p.q.map(x => x[0]), v: 0 }], s => ({ f: p.q[s.q][1], n: p.q[s.q][2] + ' <span class="muted">Fronteiras aproximadas.</span>' })); };
HW.linhagem19 = function (el) {
  const f = [1, 1, 1, 1, 1, 0], N = ['Ana de York, irmã do rei', 'filha 1', 'geração 2', 'geração 3', 'geração 4', 'geração 5', 'geração 6'];
  el.innerHTML = '<div class="fig" id="fg"></div><div class="chips" id="lg"></div><div class="nota" id="nt"></div>';
  const go = () => {
    const q = f.findIndex((x, i) => !x && i < 5), ate = q < 0 ? 6 : q + 1; let g = R(0, 0, 360, 130, '#F4F1E8');
    for (let i = 0; i <= 6; i++) { const x = 28 + i * 50.6, m = i == 0 || f[i - 1], tem = i <= ate, c = tem ? LR : '#D5DAE5'; if (i) g += Ln(x - 34, 62, x - 16, 62, i <= ate ? LR : '#B8C0D0', 4); g += m ? C(x, 62, 15, c, NV, 2) : R(x - 14, 48, 28, 28, c, { s: NV, w: 2 }); g += T(x, 66, i, { fs: 13, c: tem ? '#fff' : NV }); }
    g += T(10, 24, 'círculo: mulher · quadrado: homem', { a: 'start', fs: 12 }) + T(10, 108, 'irmã do rei', { a: 'start', fs: 12 }) + T(350, 108, 'pessoa de hoje', { a: 'end', fs: 12 });
    $('fg').innerHTML = SVG(360, 130, g); $('lg').innerHTML = f.map((x, i) => `<button type="button" data-i="${i}">${i + 1}: ${x ? 'mulher' : 'homem'}</button>`).join('');
    document.querySelectorAll('#lg button').forEach(b => b.onclick = () => { f[+b.dataset.i] ^= 1; go(); });
    $('nt').innerHTML = q < 0 ? `<b>O DNA chegou!</b> Esse pedaço de DNA passa da mãe para todos os filhos. ${f[5] ? 'E a pessoa 6 ainda pode passá-lo adiante.' : 'O último pode ser homem, como o marceneiro Michael. Mas nos filhos dele a linha para.'}` : `<b>Parou na pessoa ${q + 1}.</b> Ele recebeu da mãe, mas pai não passa esse DNA. Os netos são parentes do rei do mesmo jeito, só que esse teste não mostra.`;
  }; go();
};
HW.relogio19 = function (el) {
  const E = [[8.5, 'Despertar', 'Médico, cirurgião e uns cem homens. Penteiam, barbeiam, vestem. No café, um caldo.', '#F6D27A'], [10, 'Missa', 'Cortejo pela Galeria dos Espelhos. É a hora de entregar um bilhete ao rei. Missa de meia hora.', '#F2C04E'], [11, 'Conselho', 'Ministros, guerra, dinheiro. Aqui o rei trabalha de verdade.', '#F0B63A'], [13, 'Almoço', 'Come sozinho à mesa, no quarto. Os outros ficam olhando.', '#F2C04E'], [14, 'Passeio ou caça', 'Nos jardins ou no mato. Quem é convidado conta para todo mundo.', '#F6D27A'], [18, 'Papéis', 'Assina cartas e estuda com um secretário. Às vezes há festa no palácio.', '#9A8BC4'], [22, 'Jantar', 'Em público, com a família. A sala enche.', '#4A4C86'], [23.5, 'Deitar', 'Tudo ao contrário da manhã. Alguém é escolhido para segurar o castiçal.', '#2C2F63'], [24.5, 'Fim', '', '#1D2048']];
  const hr = v => `${Math.floor(v)}h${v % 1 ? '30' : ''}`;
  cena(el, [{ id: 'h', r: 'Hora', a: 8.5, b: 24, v: 8.5, st: .5, fmt: v => v == 24 ? 'meia-noite' : hr(v) }], s => {
    let k = 0; E.forEach((e, i) => { if (s.h >= e[0]) k = i; }); const e = E[k], es = k > 5, a = (s.h % 12) / 12 * 2 * Math.PI, m = (s.h % 1) * 2 * Math.PI, P = (r, t) => [180 + r * Math.sin(t), 78 - r * Math.cos(t)]; let g = R(0, 0, 360, 170, e[3]) + C(180, 78, 60, '#FFF9EC', '#B98A2E', 6);
    for (let i = 1; i <= 12; i++) { const q = P(47, i * Math.PI / 6); g += T(q[0].toFixed(1), (q[1] + 4).toFixed(1), i, { fs: 12 }); }
    const A = P(28, a), M = P(40, m); g += Ln(180, 78, A[0], A[1], NV, 5) + Ln(180, 78, M[0], M[1], LR, 3) + C(180, 78, 4, NV) + T(180, 160, e[1], { fs: 16, c: es ? '#fff' : NV });
    return { f: [360, 170, g], n: `<b>${s.h == 24 ? 'Meia-noite' : hr(s.h)}: ${e[1].toLowerCase()}.</b> ${e[2]} <span class="muted">Horários do palácio de Versalhes; variavam com o dia e a idade do rei.</span>` };
  });
};
HW.estado19 = function (el) {
  const P = [['Território', 'Um lugar definido, mesmo pequeno: Mônaco tem 2 km².'], ['Povo', 'Gente que vive ali sempre.'], ['Governo', 'Alguém que decide e é obedecido.'], ['Relações com outros países', 'Tratados, embaixadas, reconhecimento.'], ['Bandeira e hino', 'Emocionam. Não bastam.'], ['Rei', 'Não é necessário!']], on = new Set([4, 5]); let u = 4;
  el.innerHTML = '<div class="chips" id="pp"></div><div class="fig" id="fg"></div><div class="nota" id="nt"></div>';
  const go = () => {
    $('pp').innerHTML = P.map((p, i) => `<button type="button" data-i="${i}" class="${on.has(i) ? 'on' : ''}">${p[0]}</button>`).join('');
    document.querySelectorAll('#pp button').forEach(b => b.onclick = () => { u = +b.dataset.i; on.has(u) ? on.delete(u) : on.add(u); go(); });
    const n = [0, 1, 2, 3].filter(i => on.has(i)).length; let g = R(0, 0, 360, 150, '#CFE3F4') + R(0, 112, 360, 38, '#5E93C4');
    if (on.has(0)) g += `<path d="M50 122 Q90 82 180 86 Q280 82 312 122Z" fill="#8FB56F" stroke="${NV}" stroke-width="2"/>`;
    if (on.has(1)) for (let i = 0; i < 7; i++) g += C(110 + i * 15, 82 + (i % 2) * 6, 5, '#E9C9A6', NV, 1.2) + Pg([[104 + i * 15, 102 + (i % 2) * 6], [108 + i * 15, 88 + (i % 2) * 6], [112 + i * 15, 88 + (i % 2) * 6], [116 + i * 15, 102 + (i % 2) * 6]], ['#2457D6', '#B4232A', '#1F7A5C'][i % 3], NV, 1);
    if (on.has(2)) g += R(222, 62, 54, 34, '#EFE9DC', { s: NV, w: 1.6 }) + Pg([[216, 62], [249, 42], [282, 62]], '#EFE9DC', NV, 1.6) + [230, 244, 258].map(x => R(x, 68, 7, 28, '#C9B48C')).join('');
    if (on.has(3)) g += Pg([[14, 128], [66, 128], [58, 140], [22, 140]], '#7A5230', NV, 1.5) + Ln(40, 128, 40, 98, NV, 2) + Pg([[40, 98], [62, 106], [40, 114]], '#fff', NV, 1.2);
    if (on.has(4)) g += Ln(92, 96, 92, 34, NV, 2.4) + Pg([[92, 34], [126, 42], [92, 52]], LR, NV, 1.4);
    if (on.has(5)) g += Pg([[300, 40], [297, 22], [306, 31], [314, 18], [322, 31], [331, 22], [328, 40]], '#D9A441', NV, 1.6);
    $('fg').innerHTML = SVG(360, 150, g);
    $('nt').innerHTML = `<b>${P[u][0]}${on.has(u) ? '' : ' (desligado)'}.</b> ${P[u][1]}<br>` + (n == 4 ? '<b>Os quatro critérios estão aí.</b> Isso é um Estado, com ou sem coroa.' : n == 3 ? 'Quase. Há lugares reais nessa situação, e a discussão é séria.' : 'Ainda não é um Estado. Parece mais uma festa à fantasia.');
  }; go();
};
