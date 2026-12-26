// DidatiClick · História H70: simulações próprias (caixa70, lo70, preco70, receita70, agua70, lampada70, boato70, trabalho70, dilema70)
HW.caixa70 = function (el) {
  cena(el, [{ id: 'm', r: 'Carregar', op: ['no braço', 'com contêiner'], v: 0 }, { id: 't', r: 'Carga', a: 1, b: 20, v: 5, fmt: v => v + ' mil toneladas' }, { id: 's', r: 'Salário no cais', a: 1, b: 4, v: 1, fmt: v => v == 1 ? 'o de 1956' : v + ' vezes maior' }], s => {
    const p = s.m ? .16 * (1 + (s.s - 1) * .5) : 5.86 * s.s, c = p * s.t * 1000, d = s.m ? Math.max(1, Math.round(s.t * .1)) : Math.round(s.t * 1.6); let g = R(0, 0, 360, 164, '#DCEBF2') + R(0, 128, 360, 36, '#6FA8CC') + Pg([[20, 104], [214, 104], [196, 140], [40, 140]], '#26375F', { s: NV, w: 1.6 });
    for (let i = 0; i < s.t; i++) { const x = 34 + (i % 10) * 17, y = 90 - Math.floor(i / 10) * 14; g += s.m ? R(x, y, 16, 13, ['#D9694A', '#1F7A5C', '#D9A441'][i % 3], { s: NV, w: 1 }) : C(x + 8, y + 6, 6.5, '#D9C49A', NV, 1); }
    g += T(288, 40, fmt(Math.round(c)), { fs: 21, c: s.m ? VD : VM }) + T(288, 56, 'dólares', { fs: 11.5 }) + T(288, 90, d + (d == 1 ? ' dia' : ' dias'), { fs: 17 }) + T(288, 106, 'no porto', { fs: 11.5 });
    return { f: [360, 164, g], n: (!s.m ? (s.s > 2 ? '<b>O dono do navio faz contas.</b> Começa a gostar de caixas.' : '<b>Vai no braço.</b> Conhecem-se todos pelo nome. As costas também se conhecem.') : s.s > 2 ? '<b>Paga-se melhor a menos gente.</b> Foi mais ou menos o acordo a que chegaram.' : '<b>O guindaste não almoça.</b> Os homens olham, com as mãos nos bolsos.') + ' <span class="muted">Os preços por tonelada de 1956 (5,86 e 0,16) são de fonte; os dias e o efeito do salário são inventados.</span>' };
  });
};

HW.lo70 = function (el) {
  const W = ['LOGIN', 'SOCORRO', 'OI'];
  cena(el, [{ id: 'w', r: 'Palavra', op: W, v: 0 }, { id: 'v', r: 'Quem manda', op: ['10 letras/s', '100 letras/s', '5 mil letras/s'], v: 2 }, { id: 'r', r: 'Quem lê', op: ['10 letras/s', '100 letras/s', '5 mil letras/s'], v: 0 }], s => {
    const p = W[s.w], d = s.v - s.r, k = d <= 0 ? p.length : Math.min(p.length, d == 2 ? 2 : 3), ok = k == p.length; let g = R(0, 0, 360, 160, '#E4E2D6') + R(14, 34, 84, 62, '#22222C', { s: NV, w: 1.6, r: 5 }) + R(262, 34, 84, 62, '#22222C', { s: NV, w: 1.6, r: 5 }) + T(56, 70, p, { fs: 13, c: '#7FE0A0' }) + T(304, 70, p.slice(0, k), { fs: 17, c: ok ? '#7FE0A0' : '#F6C445' }) + T(56, 114, 'Los Angeles', { fs: 11 }) + T(304, 114, 'a 600 km', { fs: 11 }) + Ln(100, 66, 260, 66, NV, 2);
    [...p].forEach((c, i) => { const x = 114 + i * 132 / Math.max(1, p.length - 1); g += C(x, 66, 10, i < k ? '#5DBB7A' : '#D9694A', NV, 1.2) + T(x, 70, c, { fs: 11, c: '#fff' }); });
    g += T(180, 142, ok ? 'chegou inteira' : 'caiu', { fs: 16, c: ok ? VD : VM });
    return { f: [360, 160, g], n: (ok ? (p == 'OI' && d > 0 ? '<b>Coube antes da queda.</b> Convém ser breve.' : '<b>Chegou.</b> Do outro lado alguém lê e não sabe o que responder.') : s.w == 1 ? '<b>Chegou ' + p.slice(0, k) + '.</b> Não vão perceber que era urgente.' : k == 2 ? '<b>LO.</b> Assim começou. Pelo telefone disseram que sim, tinham visto o O.' : '<b>LOG.</b> Quase. O computador ficou parado, com a boca aberta.') + ' <span class="muted">As velocidades de 5 mil e de 10 letras por segundo são as de 1969; os outros casos são inventados.</span>' };
  });
};

HW.preco70 = function (el) {
  cena(el, [{ id: 'q', r: 'Salário de quem costura', a: 1, b: 5, v: 1, fmt: v => v == 1 ? 'o de sempre' : v + ' vezes maior' }, { id: 'z', r: 'Prazo', op: ['para ontem', 'com folga'], v: 0 }, { id: 'g', r: 'Vistoria do prédio', op: ['não', 'sim'], v: 0 }], s => {
    const P = [['loja e aluguel', 30, '#8E9AA8'], ['marca e anúncio', 14, '#D9A441'], ['pano e viagem', 14 + s.z, '#8CC5EC'], ['costura', 2 * s.q, '#D9694A'], ['prédio seguro', s.g ? 1 : 0, '#1F7A5C']], tot = P.reduce((a, b) => a + b[1], 0); let g = R(0, 0, 360, 168, '#EFE9DD'), y = 154; P.forEach(([n, v, c], i) => { const h = v * 1.95; y -= h; if (v) g += R(24, y, 66, h, c, { s: NV, w: 1 }); g += R(108, 20 + i * 24, 13, 13, c, { s: NV, w: 1 }) + T(180, 31 + i * 24, n, { fs: 11.5 }) + T(248, 31 + i * 24, v + ',00', { fs: 12 }); });
    g += T(312, 60, 'R$ ' + tot, { fs: 20 }) + T(312, 78, 'a camisa', { fs: 11 }) + (s.z || s.g ? '' : T(312, 108, 'rachadura', { fs: 12, c: VM }));
    return { f: [360, 168, g], n: (s.q == 1 && !s.z && !s.g ? '<b>Sessenta reais.</b> Dois são de quem costurou. O prédio não aparece na conta.' : s.g && s.q > 1 ? `<b>Custou mais ${tot - 60} reais.</b> Você notaria? Ela notaria.` : s.g ? '<b>Um real por camisa.</b> São muitas camisas; dá para um engenheiro.' : s.q > 2 ? '<b>Ela ganha melhor, no mesmo prédio.</b> Vale olhar o teto.' : '<b>Mudou pouco na loja.</b> Lá em cima, no andar, mudou o dia.') + ' <span class="muted">Preço e divisão inventados, para pensar. Procure a divisão real de uma peça sua.</span>' };
  });
};

HW.receita70 = function (el) {
  cena(el, [{ id: 'c', r: 'Cortar gastos', a: 0, b: 100, v: 50, st: 10, fmt: v => v + '%' }, { id: 'a', r: 'Abrir o comércio', a: 0, b: 100, v: 50, st: 10, fmt: v => v + '%' }, { id: 'p', r: 'Proteção a quem perde', op: ['nenhuma', 'seguro e escola'], v: 0 }], s => {
    const i = Math.round(Math.max(2, 100 - s.c * .55 - s.a * .43)), e = Math.round(Math.min(95, 12 + s.c * .22 + s.a * .28 - (s.p ? 12 : 0))), d = Math.round(Math.max(3, 14 + e * .7 - (s.p ? 18 : 0) + i * .15)), B = [['preços subindo', i, i < 30 ? VD : i < 65 ? LR : VM], ['sem emprego', e, e < 20 ? VD : e < 40 ? LR : VM], ['aperto em casa', d, d < 25 ? VD : d < 42 ? LR : VM]]; let g = R(0, 0, 360, 160, '#F4F1E8'); B.forEach(([n, v, c], k) => { const y = 24 + k * 44; g += T(66, y + 15, n, { fs: 12 }) + R(128, y, 200, 22, '#fff', { s: NV, w: 1.2, r: 4 }) + R(128, y, 2 * v, 22, c, { r: 4 }); });
    return { f: [360, 160, g], n: (!s.c && !s.a ? '<b>Nada muda.</b> O pão da tarde é mais caro que o da manhã.' : i < 25 && !s.p ? '<b>Os preços pararam.</b> É bom. Agora a loja está cheia e a rua também.' : i < 25 ? '<b>Os preços pararam e há uma rede por baixo.</b> Custa dinheiro, que se tinha prometido cortar.' : s.p ? '<b>Vai-se devagar.</b> Os impacientes já escrevem nos jornais.' : '<b>Metade da receita.</b> Quem a escreveu dirá que faltou a outra metade. Quem a comeu dirá que sobrou esta.') + ' <span class="muted">Modelo inventado. Os economistas discordam sobre o tamanho de cada efeito.</span>' };
  });
};

HW.agua70 = function (el) {
  cena(el, [{ id: 'a', r: 'Aumento da conta', a: 0, b: 200, v: 35, st: 5, fmt: v => v + '%' }, { id: 'p', r: 'Gente na praça', a: 0, b: 100, v: 20, st: 5, fmt: v => v + ' de cada 100' }, { id: 'd', r: 'Dias', a: 0, b: 30, v: 4 }], s => {
    const c = Math.round(14.8 * (1 + s.a / 100)), f = s.p * s.d, ok = f >= 700; let g = R(0, 0, 360, 164, '#E9E2D0'); for (let i = 0; i < 100; i++) g += R(16 + (i % 10) * 14, 16 + Math.floor(i / 10) * 13, 12, 11, i < c ? '#3F9BD8' : '#fff', { s: NV, w: .8 });
    g += T(85, 160, 'cada quadro, um dólar', { fs: 10.5 }) + T(262, 34, c + ' dólares', { fs: 19, c: c < 16 ? VD : c < 25 ? LR : VM }) + T(262, 50, 'de água, num salário de 100', { fs: 10.8 }) + R(196, 78, 132, 14, '#fff', { s: NV, w: 1.1, r: 4 }) + R(196, 78, Math.min(132, f / 700 * 132), 14, ok ? VD : LR, { r: 4 }) + T(262, 72, 'força da praça', { fs: 11 }) + T(262, 122, ok ? 'contrato desfeito' : 'contrato de pé', { fs: 14, c: ok ? VD : NV });
    return { f: [360, 164, g], n: (ok ? '<b>A empresa sai.</b> A torneira continua como estava. Agora é preciso comprar canos.' : !s.a ? '<b>A conta de antes.</b> Metade da cidade nem conta tem, porque não tem água.' : s.p > 50 ? '<b>Cheia, a praça.</b> O governo espera que cansem. É preciso levar comida.' : c > 25 ? '<b>Água ou almoço.</b> Fazem as duas coisas pela metade.' : '<b>Resmungam na fila.</b> É assim que começa, ou que acaba.') + ' <span class="muted">Modelo inventado. Em Cochabamba o aumento médio foi de 35% e a conta chegou a uns 20 dólares.</span>' };
  });
};

HW.lampada70 = function (el) {
  cena(el, [{ id: 'h', r: 'Dura', a: 500, b: 5000, v: 2500, st: 250, fmt: v => fmt(v) + ' horas' }, { id: 'u', r: 'Acesa por dia', a: 1, b: 12, v: 5, fmt: v => v + ' h' }, { id: 'p', r: 'Preço', a: 2, b: 20, v: 5, fmt: v => 'R$ ' + v }], s => {
    const n = Math.ceil(s.u * 3650 / s.h), b = Math.max(.35, 1.15 - s.h / 6000); let g = R(0, 0, 360, 160, '#2A2E40') + `<circle cx="60" cy="66" r="${46 * b}" fill="#F6E3A0" opacity=".45"/>` + C(60, 66, 20, '#F6B93B', '#fff', 1.4) + R(52, 84, 16, 14, '#C9CED4', { s: NV, w: 1 }) + T(60, 134, 'uma', { fs: 12, c: '#fff' }); const m = Math.min(60, n); for (let i = 0; i < m; i++) g += C(134 + (i % 12) * 18, 20 + Math.floor(i / 12) * 18, 6, '#8E9AA8', '#fff', .8);
    g += T(234, 128, n + (n == 1 ? ' lâmpada' : ' lâmpadas') + ' em 10 anos', { fs: 15, c: '#fff' }) + T(234, 148, 'R$ ' + fmt(n * s.p), { fs: 14, c: '#F6C445' });
    return { f: [360, 160, g], n: (s.h <= 1000 ? '<b>Mil horas ou menos.</b> Brilha mais. Em Genebra, sorriem.' : s.h > 2500 ? '<b>Dura demais.</b> Vai chegar uma carta com uma multa. Repare que ilumina menos.' : '<b>Uma lâmpada honesta.</b> Ninguém pensa nela.') + ' <span class="muted">Preços inventados. A lâmpada antiga de vida longa dava mesmo menos luz com a mesma energia. As de hoje são de outro tipo.</span>' };
  });
};

HW.boato70 = function (el) {
  cena(el, [{ id: 'm', r: 'Cada um manda para', a: 1, b: 8, v: 4 }, { id: 'c', r: 'Conferem e param', a: 0, b: 100, v: 10, st: 5, fmt: v => v + '%' }, { id: 'r', r: 'Rodadas', a: 0, b: 8, v: 4 }], s => {
    const k = s.m * (1 - s.c / 100); let tot = 0; for (let i = 0; i <= s.r; i++) tot += Math.pow(k, i); const n = Math.round(tot), v = Math.min(120, n); let g = R(0, 0, 360, 164, '#EEF1F6'); for (let i = 0; i < 120; i++) g += C(20 + (i % 15) * 15, 22 + Math.floor(i / 15) * 17, 5.4, i < v ? '#D9694A' : '#fff', i < v ? NV : '#B8C0CC', .9);
    g += T(300, 64, fmt(n), { fs: n > 99999 ? 17 : 23, c: n < 20 ? VD : n < 500 ? LR : VM }) + T(300, 82, n == 1 ? 'pessoa sabe' : 'pessoas sabem', { fs: 11 }) + T(300, 112, n > 120 ? 'não cabem aqui' : '', { fs: 11 });
    return { f: [360, 164, g], n: (!s.r ? '<b>Só você.</b> O dedo está no botão.' : k < 1 ? '<b>Morre sozinho.</b> Não houve herói. Houve gente que não mandou.' : n < 100 ? '<b>Corre pela rua.</b> Na padaria já tem mais um detalhe.' : n < 5000 ? '<b>Chegou à pessoa de quem se fala.</b> Ela é a última a saber.' : '<b>Uma cidade inteira.</b> Desmentir agora leva anos, e ninguém manda o desmentido adiante.') + ' <span class="muted">Modelo inventado: cada um manda sempre a gente nova. Quando cada pessoa passa para menos de uma, o boato acaba.</span>' };
  });
};

HW.trabalho70 = function (el) {
  cena(el, [{ id: 'm', r: 'A máquina faz', a: 0, b: 90, v: 50, st: 10, fmt: v => v + '%' }, { id: 'g', r: 'O ganho vai para', op: ['menos gente', 'menos horas', 'mais serviço'], v: 0 }], s => {
    const f = s.m / 10, fica = s.g == 0 ? 10 - f : 10, h = s.g == 1 ? 8 * (1 - s.m / 100) : 8, pr = s.g == 2 ? Math.round(100 / (1 - s.m / 100)) : 100; let g = R(0, 0, 360, 160, '#E2E6EA') + R(284, 22, 58, 52, '#22222C', { s: NV, w: 1.6, r: 6 }) + R(290, 28, 46, 32, '#7FE0A0') + T(313, 49, s.m + '%', { fs: 13 }); for (let i = 0; i < 10; i++) { const x = 32 + (i % 5) * 48, y = 28 + Math.floor(i / 5) * 58, on = i < fica; g += C(x, y, 8, on ? '#C68A5E' : '#fff', on ? NV : '#9AA3AD', 1.2) + R(x - 9, y + 9, 18, 22, on ? ['#D9A441', '#3E5C80', '#1F7A5C', '#D9694A'][i % 4] : '#fff', { s: on ? NV : '#9AA3AD', w: 1.2, r: 4 }); }
    g += T(66, 148, fica + (fica == 1 ? ' pessoa' : ' pessoas'), { fs: 12.5, c: fica < 6 ? VM : NV }) + T(176, 148, String(+h.toFixed(1)).replace('.', ',') + ' h por dia', { fs: 12.5, c: h < 6 ? VD : NV }) + T(296, 148, 'serviço: ' + pr, { fs: 12.5 });
    return { f: [360, 160, g], n: (!s.m ? '<b>Dez pessoas, oito horas.</b> A máquina ainda está na caixa.' : s.g == 0 ? (s.m > 60 ? '<b>Sobraram poucos.</b> Eles trabalham o mesmo e têm mais medo.' : '<b>Alguns vão embora com uma caixa de papelão.</b> Dentro, uma planta.') : s.g == 1 ? (s.m > 60 ? '<b>Às dez da manhã estão todos na rua.</b> Alguém terá de pagar por essa manhã. Discute-se quem.' : '<b>Saem mais cedo.</b> Uns vão buscar os filhos. Outros não sabem o que fazer com as mãos.') : '<b>Faz-se muito mais no mesmo tempo.</b> Será preciso que alguém queira tudo isso.') + ' <span class="muted">Modelo inventado: a máquina não decide. Repare que o controle dela é um e a escolha é outro.</span>' };
  });
};

HW.dilema70 = function (el, p) {
  cena(el, [{ id: 'q', r: 'Caso', op: p.casos.map(x => x[0]), v: 0 }, { id: 'v', r: 'Seu peso', a: 0, b: 10, v: 5, fmt: v => v < 5 ? 'lado A' : v > 5 ? 'lado B' : 'em dúvida' }], s => {
    const c = p.casos[s.q], a = (s.v - 5) * 3.2 * Math.PI / 180, L = 120, dx = L * Math.cos(a), dy = L * Math.sin(a), pr = (x, y, t, k) => Ln(x, y, x - 24, y + 42, NV, 1.4) + Ln(x, y, x + 24, y + 42, NV, 1.4) + `<path d="M${x - 32} ${y + 42} Q${x} ${y + 66} ${x + 32} ${y + 42}Z" fill="${k}" stroke="${NV}" stroke-width="1.6"/>` + T(x, y + 56, t, { fs: 13, c: '#fff' });
    return { f: [360, 150, R(0, 0, 360, 150, '#F4F1E8') + Ln(180, 40, 180, 136, '#7A5230', 6) + Ln(148, 138, 212, 138, '#7A5230', 6) + Ln(180 - dx, 40 - dy, 180 + dx, 40 + dy, '#7A5230', 5) + C(180, 40, 6, '#D9A441', NV, 1.5) + pr(180 - dx, 40 - dy, 'A', AZ) + pr(180 + dx, 40 + dy, 'B', LR)], n: `<b>${c[1]}</b><br><b style="color:${AZ}">A.</b> ${c[2]}<br><b style="color:#B4570A">B.</b> ${c[3]}<br><span class="muted">Não há gabarito. Diga o seu lado e o argumento do outro que mais incomoda você.</span>` };
  });
};
