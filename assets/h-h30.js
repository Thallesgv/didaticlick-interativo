// DidatiClick · História H30: simulações próprias (precos30, caminhos30, bateia30, quinto30, posse30, olhar30, fluxo30, lama30, dilema30)
HW.precos30 = function (el) {
  const O = [['uma galinha', 1, 24], ['um queijo', 1, 20], ['um saco de farinha', 2, 60], ['um boi', 16, 400]];
  cena(el, [{ id: 'l', r: 'Onde', op: ['no litoral', 'nas minas'], v: 0 }, { id: 'k', r: 'Compra', op: O.map(x => x[0]), v: 0 }, { id: 'd', r: 'Dias cavando', a: 1, b: 30, v: 6 }], s => {
    const g0 = s.d * 4, p = O[s.k][1 + s.l], n = Math.floor(g0 / p); let g = R(0, 0, 360, 140, '#F4F1E8') + R(20, 30, 320, 24, '#fff', { r: 5, s: NV }) + R(20, 30, 320 * Math.min(1, g0 / 120), 24, '#D9A441', { r: 5 }) + T(180, 22, 'ouro juntado', { fs: 12.5 }) + T(180, 47, fmt(g0) + ' grãos', { fs: 13 }) + T(180, 76, 'preço', { fs: 12.5 });
    g += R(20, 84, 320, 24, '#fff', { r: 5, s: NV }) + R(20, 84, Math.max(4, 320 * Math.min(1, p / 120)), 24, VM, { r: 5 }) + T(180, 101, fmt(p) + (p > 120 ? ' grãos: nem cabe na barra' : ' grãos'), { fs: 13 }) + T(180, 130, n ? `dá para ${fmt(n)}` : 'não dá', { fs: 15, c: n ? VD : VM });
    return { f: [360, 140, g], n: `<b>${O[s.k][0][0].toUpperCase() + O[s.k][0].slice(1)}, ${s.l ? 'nas minas' : 'no litoral'}:</b> ${fmt(p)} grãos de ouro. ` + (s.l ? `Vinte vezes ou mais o preço do litoral. ${n ? 'Dá para comer, e o ouro vai embora.' : 'Cave mais, com fome.'}` : 'Barato. Mas no litoral não há ouro no ribeirão.') + ' <span class="muted">Números inventados. Antonil dá listas de preços absurdos nas minas.</span>' };
  });
};
HW.caminhos30 = function (el, p) {
  const D = [['Velho', 'de Paraty, pela serra e por Taubaté', 'até três meses, contando as paradas', 'Usado desde o começo. Sobe a serra, desce, sobe de novo.'], ['Novo', 'do Rio de Janeiro, direto', 'uns 10 a 12 dias', 'Aberto por Garcia Rodrigues Pais a partir de 1698. Virou a estrada do ouro.'], ['da Bahia', 'de Salvador, pelo rio São Francisco', 'por rios e pelo sertão, em etapas', 'Por ele vinham boiadas e escravizados. No caminho, postos cobravam imposto em ouro por pessoa e por boi.']];
  cena(el, [{ id: 'k', r: 'Caminho', op: D.map(x => x[0]), v: 1 }], s => {
    let g = p.base; p.rt.forEach((l, i) => { g += `<polyline points="${l.map(x => x.join(',')).join(' ')}" fill="none" stroke="${i == s.k ? LR : '#8E9AA8'}" stroke-width="${i == s.k ? 4.5 : 2}" stroke-linejoin="round"${i == s.k ? '' : ' stroke-dasharray="5 4"'}/>`; }); const f = p.rt[0][p.rt[0].length - 1]; g += C(f[0], f[1], 8, '#D9A441', NV, 1.6) + T(f[0] - 13, f[1] - 8, 'Vila Rica', { a: 'end', fs: 13 }); [['Paraty', 0, 'end', -8, 16], ['Rio de Janeiro', 1, 'start', 8, 15], ['Salvador', 2, 'end', -9, -8]].forEach(c => { const q = p.rt[c[1]][0]; g += C(q[0], q[1], 4.5, NV, '#fff', 1.2) + T(q[0] + c[3], q[1] + c[4], c[0], { a: c[2], fs: 12 }); });
    return { f: [340, p.h, g], n: `<b>Caminho ${D[s.k][0].replace(/^[VN]/, c => c.toLowerCase())}:</b> ${D[s.k][1]}. <b>Tempo:</b> ${D[s.k][2]}. ${D[s.k][3]} <span class="muted">Traçados e tempos aproximados.</span>` };
  });
};
HW.bateia30 = function (el) {
  cena(el, [{ id: 'v', r: 'Voltas', a: 0, b: 40, v: 0 }, { id: 'f', r: 'Força do giro', op: ['leve', 'certa', 'bruta'], v: 1 }], s => {
    const ar = Math.round(90 * Math.exp(-s.v * [.03, .09, .16][s.f])), ou = s.f == 2 ? Math.max(1, 12 - Math.floor(s.v / 4)) : 12; let g = R(0, 0, 360, 160, '#8CC5EC') + `<ellipse cx="180" cy="80" rx="150" ry="70" fill="#8E6338" stroke="${NV}" stroke-width="2"/><ellipse cx="180" cy="80" rx="132" ry="58" fill="#6E4A2A"/>`;
    for (let i = 0; i < ar; i++) { const a = i * 2.4 + s.v * .3, d = Math.sqrt((i + 1) / 90); g += C(180 + 122 * d * Math.cos(a), 80 + 50 * d * Math.sin(a), 5, i % 3 ? '#D9C49A' : '#B8A27A', '#8C7A52', .6); } for (let i = 0; i < ou; i++) { const a = i * 2.4, d = Math.sqrt(i / 12) * (1 - s.v / 60), y = 84 + 40 * d * Math.sin(a); if (ar < 70 || i % 3 == 0) g += C(180 + 100 * d * Math.cos(a), y, 4, '#F6C445', '#7A5230', 1); }
    return { f: [360, 160, g], n: `Areia: <b>${ar} grãos</b>. Ouro: <b>${ou} de 12</b>. ` + (s.v == 0 ? 'Mal se vê o ouro. Gire.' : ou < 12 ? '<b>Força demais!</b> A água levou ouro junto com a areia.' : ar < 8 ? '<b>Pronto.</b> O leve foi embora; o pesado ficou.' : s.f == 0 ? 'Devagar assim, o dia acaba antes da areia.' : 'Continue: o ouro desce para o fundo, a areia sai pela borda.') + ' <span class="muted">Modelo. O ouro é umas sete vezes mais denso que a areia.</span>' };
  });
};
HW.quinto30 = function (el) {
  cena(el, [{ id: 'q', r: 'Imposto', a: 5, b: 50, v: 20, st: 5, u: '%' }, { id: 'g', r: 'Guardas na estrada', a: 0, b: 40, v: 10, st: 5 }], s => {
    const co = Math.max(3, Math.min(92, Math.round(s.q * 1.9 - s.g * .9))), pa = 100 - co, im = pa * s.q / 100, cu = s.g * .25, li = Math.round((im - cu) * 10) / 10; let g = R(0, 0, 360, 150, '#F4F1E8'); for (let i = 0; i < 100; i++) { const x = 16 + (i % 20) * 16.6, y = 16 + Math.floor(i / 20) * 20, t = i < Math.round(im) ? VM : i < pa ? '#D9A441' : '#5B6B7F'; g += R(x, y, 13, 11, t, { r: 2, s: NV, w: .7 }); }
    g += [[VM, 'rei'], ['#D9A441', 'minerador'], ['#5B6B7F', 'contrabando']].map((e, i) => C(48 + i * 98, 134, 6, e[0], NV, 1) + T(59 + i * 98, 139, e[1], { a: 'start', fs: 12.5 })).join('');
    return { f: [360, 150, g], n: `De 100 barras, <b>${co}</b> somem na estrada. O rei recebe <b>${fmt(Math.round(im * 10) / 10)}</b>, gasta ${fmt(cu)} com guardas e fica com <b>${fmt(li)}</b>. ` + (s.q >= 40 ? 'Imposto alto demais: compensa arriscar o pescoço.' : s.q <= 10 ? 'Quase ninguém foge, mas entra pouco.' : s.g >= 30 ? 'Muita guarda. E quem vigia o guarda?' : 'Procure o ponto em que ele ganha mais.') + ' <span class="muted">Modelo inventado: contrabando cresce com o imposto e cai com a guarda.</span>' };
  });
};
HW.posse30 = function (el) {
  const D = [['casa de forro pobre', 0, 'A maioria dos libertos não tinha ninguém. Tinha dívida.'], ['casa comum', 4, 'Muitos donos tinham poucos escravizados, na lavra ou no balcão.'], ['Chica da Silva', 104, 'Pelo menos 104 ao longo da vida, segundo os registros. Muito acima do comum.'], ['contratador', 600, 'Limite oficial na extração de diamantes. Às vezes, ultrapassado.']];
  cena(el, [{ id: 'k', r: 'Casa', op: D.map(x => x[0]), v: 1 }], s => {
    const n = D[s.k][1], cl = n > 200 ? 40 : 20, dx = 332 / cl, r = n > 200 ? 3 : 5; let g = R(0, 0, 360, 146, '#F4F1E8'); for (let i = 0; i < n; i++) g += C(14 + (i % cl) * dx + dx / 2, 14 + Math.floor(i / cl) * (n > 200 ? 8.400 : 21), r, '#6B4028', NV, .7); if (!n) g += T(180, 78, 'ninguém', { fs: 16 });
    return { f: [360, 146, g], n: `<b>${D[s.k][0][0].toUpperCase() + D[s.k][0].slice(1)}: ${n}.</b> ${D[s.k][2]} <span class="muted">Cada ponto, uma pessoa. A casa comum é um exemplo.</span>` };
  });
};
HW.olhar30 = function (el) {
  cena(el, [{ id: 'h', r: 'Altura do pedestal', a: 0, b: 8, v: 5, u: ' m' }, { id: 'd', r: 'Distância do olho', a: 2, b: 14, v: 4, u: ' m' }, { id: 'c', r: 'Cabeça', op: ['proporção normal', 'aumentada'], v: 0 }], s => {
    const A = y => Math.atan2(s.h + y - 1.6, s.d), hc = s.c ? .52 : .32, tot = 2, ap = A(tot) - A(0), cb = A(tot) - A(tot - hc), fr = cb / ap, H = 104, ch = H * fr, y0 = 126, by = 126 - s.h * 9; let g = R(0, 0, 360, 150, '#CFE3F4') + Ln(10, 132, 350, 132, '#7A5230', 3), x = 110 + s.d * 8;
    x = 24 + s.d * 11; g += C(24, 114, 5, '#6B4028', NV) + R(20, 119, 8, 13, '#B4232A') + R(x, 132 - s.h * 9, 16, s.h * 9, '#A9A295', { s: NV }) + R(x + 3, 132 - s.h * 9 - 18, 10, 18, '#8C867A', { s: NV }) + Ln(27, 113, x + 6, 132 - s.h * 9 - 17, LR, 1.5, '4 3'); g += R(228, 8, 124, 134, '#fff', { r: 6, s: NV }) + T(290, 24, 'o que se vê', { fs: 12 });
    const top = 32, bot = top + H - 2, hy = top + ch; g += `<path d="M268 ${bot} L276 ${hy} H304 L312 ${bot}Z" fill="#A9A295" stroke="${NV}" stroke-width="1.5"/><ellipse cx="290" cy="${top + ch / 2}" rx="${s.c ? 12 : 8.5}" ry="${ch / 2}" fill="#C9C3B5" stroke="${NV}" stroke-width="1.5"/>`;
    const pc = Math.round(fr * 100); return { f: [360, 150, g], n: `Vista daqui, a cabeça ocupa <b>${pc}%</b> da figura. Numa pessoa de pé à sua frente, ocupa uns 13 a 16%. ` + (pc < 13 ? 'Parece pequena demais: de baixo, o que está no alto encolhe.' : pc > 19 ? 'Parece cabeçudo! Afaste-se menos ou suba o pedestal.' : '<b>Parece natural.</b>') + ' <span class="muted">Não sabemos se foi essa a intenção em Congonhas. É uma das hipóteses.</span>' };
  });
};
HW.fluxo30 = function (el) {
  const D = [['Vila Rica', [100, 0, 0, 0], 'Cem gramas de pó. Só aqui houve alguém com os pés na água.'], ['fundição', [55, 16, 0, 29], 'Uma parte nem chega: contrabando. Do que chega, o rei tira um quinto.'], ['comércio', [15, 16, 40, 29], 'Comida, pano, ferro e, sobretudo, escravizados: o minerador paga tudo em ouro.'], ['Lisboa', [15, 6, 54, 25], 'O rei gasta: Mafra, sinos, festas. O dinheiro passa ao fornecedor.'], ['Londres', [15, 5, 80, 0], 'Tecidos, trigo, navios. Boa parte do ouro termina em mãos de comerciantes, muitos deles ingleses.']], N = ['minerador', 'Coroa', 'comerciantes', 'contrabando'], K = ['#D9A441', '#B4232A', '#2457D6', '#5B6B7F'];
  cena(el, [{ id: 'k', r: 'Parada', op: D.map(x => x[0]), v: 0 }], s => {
    let g = R(0, 0, 360, 150, '#F4F1E8'); D[s.k][1].forEach((v, i) => { g += T(112, 28 + i * 34, N[i], { a: 'end', fs: 12.5 }) + R(120, 13 + i * 34, 196, 22, '#fff', { r: 4, s: '#CBD3DE' }) + R(120, 13 + i * 34, 1.96 * v, 22, K[i], { r: 4 }) + T(338, 29 + i * 34, v + ' g', { fs: 13 }); });
    return { f: [360, 150, g], n: `<b>${D[s.k][0][0].toUpperCase() + D[s.k][0].slice(1)}.</b> ${D[s.k][2]} <span class="muted">Divisão inventada, só para mostrar o movimento. Quem cavou não aparece em nenhuma barra.</span>` };
  });
};
HW.lama30 = function (el) {
  cena(el, [{ id: 'g', r: 'Peso da aliança', a: 1, b: 10, v: 5, u: ' g' }, { id: 't', r: 'Ouro por tonelada', op: ['0,5 g', '1 g', '5 g'], v: 1 }], s => {
    const t = s.g / [.5, 1, 5][s.t], n = Math.ceil(t); let g = R(0, 0, 360, 150, '#CFE3F4') + R(0, 134, 360, 16, '#8FB574') + `<circle cx="52" cy="104" r="${10 + s.g * 1.4}" fill="none" stroke="#D9A441" stroke-width="6"/>`; for (let i = 0; i < n; i++) g += R(110 + (i % 10) * 23, 112 - Math.floor(i / 10) * 23, 21, 21, '#8E6338', { s: NV, w: 1, r: 3 });
    return { f: [360, 150, g], n: `Uma aliança de <b>${s.g} g</b> pede <b>${fmt(Math.round(t * 10) / 10)} tonelada${t >= 2 ? 's' : ''}</b> de terra ou rocha. ` + (t >= 10 ? 'Mais que um caminhão pequeno.' : t >= 2 ? 'Mais que um carro inteiro.' : 'E isso é terra rica, cada vez mais rara.') + ' Para onde vai o resto? <span class="muted">Cada bloco: uma tonelada. Teores de exemplo; não conta água nem produtos químicos.</span>' };
  });
};
HW.dilema30 = function (el, p) {
  cena(el, [{ id: 'q', r: 'Caso', op: p.casos.map(x => x[0]), v: 0 }, { id: 'v', r: 'Seu peso', a: 0, b: 10, v: 5, fmt: v => v < 5 ? 'lado A' : v > 5 ? 'lado B' : 'em dúvida' }], s => {
    const c = p.casos[s.q], a = (s.v - 5) * 3.2 * Math.PI / 180, L = 120, dx = L * Math.cos(a), dy = L * Math.sin(a), pr = (x, y, t, k) => Ln(x, y, x - 24, y + 42, NV, 1.4) + Ln(x, y, x + 24, y + 42, NV, 1.4) + `<path d="M${x - 32} ${y + 42} Q${x} ${y + 66} ${x + 32} ${y + 42}Z" fill="${k}" stroke="${NV}" stroke-width="1.6"/>` + T(x, y + 56, t, { fs: 13, c: '#fff' });
    return { f: [360, 150, R(0, 0, 360, 150, '#F4F1E8') + Ln(180, 40, 180, 136, '#7A5230', 6) + Ln(148, 138, 212, 138, '#7A5230', 6) + Ln(180 - dx, 40 - dy, 180 + dx, 40 + dy, '#7A5230', 5) + C(180, 40, 6, '#D9A441', NV, 1.5) + pr(180 - dx, 40 - dy, 'A', AZ) + pr(180 + dx, 40 + dy, 'B', LR)], n: `<b>${c[1]}</b><br><b style="color:${AZ}">A.</b> ${c[2]}<br><b style="color:#B4570A">B.</b> ${c[3]}<br><span class="muted">Não há gabarito. Diga o seu lado e o argumento do outro que mais incomoda você.</span>` };
  });
};
