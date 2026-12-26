// DidatiClick · História H63: simulações próprias (pop63, voto63, rota63, fita63, petro63, leite63, termo63, dilema63)
HW.pop63 = function (el) {
  const A = [[1922, 757, 11, 10, 78], [1931, 1036, 17, 9, 73], [1945, 1765, 31, 8, 60]];
  cena(el, [{ id: 'a', r: 'Ano', op: ['1922', '1931', '1945'], v: 0 }, { id: 'q', r: 'Mostrar', op: ['cada cem', 'todos, em escala'], v: 0 }], s => {
    const [ano, tot, j, c, m] = A[s.a], mil = Math.round(tot * j / 100), k = s.q ? Math.sqrt(tot / 1765) : 1; let g = R(0, 0, 360, 170, '#F4EEDD'), t = '';
    for (let i = 0; i < 100; i++) { const f = i < m ? '#2F8F5B' : i < m + c ? '#8FC3A0' : i < m + c + j ? AZ : '#B9B2A4'; t += C(20 + (i % 10) * 17, 14 + Math.floor(i / 10) * 15.6, 5.8, f, '#fff', .8); }
    g += `<g transform="translate(${96 * (1 - k)} ${84 * (1 - k)}) scale(${k})">` + t + '</g>'; [['muçulmanos', m, '#2F8F5B'], ['cristãos', c, '#8FC3A0'], ['judeus', j, AZ]].forEach(([n, v, f], i) => g += C(208, 24 + i * 22, 6, f) + T(222, 28 + i * 22, `${n}: ${v}%`, { fs: 11.5, a: 'start' }));
    g += T(276, 112, fmt(tot) + ' mil', { fs: 21, c: NV }) + T(276, 130, 'moradores em ' + ano, { fs: 11 }) + T(276, 152, `judeus: ${fmt(mil)} mil`, { fs: 12, c: AZ });
    return { f: [360, 170, g], n: ['<b>Cinco anos depois da carta.</b> O funcionário inglês faz o censo e confere duas vezes.', '<b>A cor azul cresce.</b> A verde também. As duas coisas aparecem no mesmo desenho; cada lado aponta uma.', '<b>Quase um terço.</b> A guerra acabou na Europa. Muitos dos que faltam aqui não chegaram a embarcar.'][s.a] + ' <span class="muted">Censos de 1922 e 1931 e estimativa de 1945, arredondados.</span>' };
  });
};

HW.voto63 = function (el) {
  cena(el, [{ id: 's', r: 'Sim', a: 0, b: 45, v: 28 }, { id: 'n', r: 'Não', a: 0, b: 30, v: 15 }], s => {
    const v = s.s + s.n, ab = 56 - v, min = Math.ceil(2 * v / 3), ok = v > 0 && s.s >= min; if (ab < 0) return { f: [360, 130, R(0, 0, 360, 130, '#E4EBEF') + T(180, 60, 'Só há 56 países na sala.', { fs: 14, c: VM }) + T(180, 82, 'Diminua um dos lados.', { fs: 12 })], n: '<b>Votos demais.</b> Alguém votou duas vezes.' };
    let g = R(0, 0, 360, 130, '#E4EBEF'); for (let i = 0; i < 56; i++) { const f = i < s.s ? VD : i < v ? VM : '#C9CFD4'; g += C(22 + (i % 14) * 16, 22 + Math.floor(i / 14) * 19, 6.4, f, NV, .9); }
    g += T(126, 108, `sim ${s.s} · não ${s.n} · sem voto ${ab}`, { fs: 11.5 }) + T(300, 34, 'precisa de', { fs: 11 }) + T(300, 60, min, { fs: 25 }) + R(256, 76, 88, 28, ok ? VD : VM, { r: 5 }) + T(300, 95, ok ? 'PASSA' : 'NÃO PASSA', { fs: 12, c: '#fff' });
    return { f: [360, 130, g], n: (s.s == 33 && s.n == 13 ? '<b>Foi assim em 29 de novembro de 1947.</b> Dois votos de sobra.' : ok ? (s.s - min < 3 ? '<b>Passa raspando.</b> Bata o martelo antes que alguém peça a palavra.' : '<b>Passa com folga.</b> Quem perdeu continua morando lá.') : min - s.s <= 4 ? `<b>${min - s.s == 1 ? 'Falta 1 voto' : 'Faltam ' + (min - s.s) + ' votos'}.</b> O presidente pode adiar a sessão. Que horas são?` : '<b>Não passa.</b> A maioria simples, aqui, não basta.') + ' <span class="muted">Regra real: dois terços dos que votam sim ou não.</span>' };
  });
};

HW.rota63 = function (el) {
  cena(el, [{ id: 'c', r: 'O canal', op: ['aberto', 'fechado'], v: 0 }, { id: 'v', r: 'Quilômetros por dia', a: 400, b: 900, v: 600, st: 100 }, { id: 'g', r: 'A carga', op: ['carvão', 'laranjas'], v: 1 }], s => {
    const km = s.c ? 20000 : 12000, d = Math.round(km / s.v), ruim = s.g && d > 25; let g = R(0, 0, 360, 170, '#BFDCEB') + Pg([[92, 8], [150, 14], [176, 4], [196, 20], [150, 34], [104, 30]], '#D9C9A8', NV, 1.2) + Pg([[96, 48], [150, 44], [178, 50], [204, 84], [186, 100], [172, 142], [148, 152], [134, 116], [98, 86]], '#E3BC7A', NV, 1.4) + Pg([[186, 48], [232, 52], [226, 80], [208, 82]], '#D9B06A', NV, 1.2) + C(182, 46, 6, s.c ? VM : VD, NV, 1.3);
    g += s.c ? `<path d="M238 92 Q214 104 200 138 Q160 172 126 146 Q76 100 72 60 Q70 36 90 32" fill="none" stroke="${LR}" stroke-width="3" stroke-dasharray="7 4"/>` : `<path d="M238 92 Q214 96 206 82 L182 46 Q150 38 122 40 Q86 46 80 34 L90 28" fill="none" stroke="${VD}" stroke-width="3" stroke-dasharray="7 4"/>`;
    g += T(300, 34, d + ' dias', { fs: 22, c: s.c ? VM : AZ }) + T(300, 54, fmt(km) + ' km', { fs: 11.5 }); for (let i = 0; i < 8; i++) g += C(262 + (i % 4) * 24, 118 + Math.floor(i / 4) * 24, 9, s.g ? (ruim ? '#8C8A5A' : LR) : '#3E4654', NV, 1); return { f: [360, 170, g], n: (ruim ? '<b>As laranjas não esperaram.</b> No porto, alguém abre a porta do porão e a fecha de novo.' : s.c ? '<b>A volta toda.</b> Combustível, salários, comida: a conta aparece no preço do que vem dentro.' : '<b>Pelo atalho.</b> De cada lado do canal, a poucos metros, um soldado boceja.') + ' <span class="muted">Mapa esquemático. Distâncias supostas, e as laranjas aguentam 25 dias.</span>' };
  });
};

HW.fita63 = function (el) {
  cena(el, [{ id: 'c', r: 'Cópias por fita', a: 1, b: 5, v: 3 }, { id: 's', r: 'Semanas', a: 0, b: 6, v: 3 }, { id: 'p', r: 'A polícia apreende', op: ['nada', 'metade', 'quase todas'], v: 0 }], s => {
    const f = [1, .5, .1][s.p]; let n = 1, tot = 1; for (let i = 0; i < s.s; i++) { n = Math.round(n * s.c * f); tot += n; } const mostra = Math.min(60, n); let g = R(0, 0, 360, 140, '#EFE6D4'); for (let i = 0; i < mostra; i++) { const x = 12 + (i % 10) * 22, y = 12 + Math.floor(i / 10) * 20; g += R(x, y, 18, 13, '#3E4654', { s: NV, w: .8, r: 2 }) + C(x + 5.5, y + 7, 2.2, '#fff') + C(x + 12.5, y + 7, 2.2, '#fff'); }
    g += T(296, 40, fmt(n), { fs: 25, c: n == 0 ? VM : AZ }) + T(296, 58, 'fitas novas', { fs: 11 }) + T(296, 74, 'na última semana', { fs: 11 }) + T(296, 108, 'no total: ' + fmt(tot), { fs: 11.5 }) + (n > 60 ? T(120, 136, 'e mais ' + fmt(n - 60), { fs: 10.5 }) : '');
    return { f: [360, 140, g], n: (n == 0 ? '<b>A corrente se quebrou.</b> Alguém ainda sabe de cor o que a fita dizia.' : s.s == 0 ? '<b>Uma fita, numa mala.</b> Por enquanto é só um velho falando numa sala.' : s.c == 1 && !s.p ? '<b>Uma por uma.</b> Não cresce, mas não morre.' : n > 200 ? '<b>Já não há quem recolha.</b> Um policial leva uma para casa. Para examinar.' : '<b>Passa de mão em mão.</b> Cada um acha que é o único a tê-la.') + ' <span class="muted">Modelo inventado. As fitas de Khomeini foram copiadas às centenas e vendidas na rua.</span>' };
  });
};

HW.petro63 = function (el) {
  cena(el, [{ id: 'p', r: 'Preço do barril', a: 3, b: 20, v: 3, fmt: v => v + ' dól.' }, { id: 'i', r: 'Vem de fora', a: 0, b: 100, v: 70, st: 10, fmt: v => v + '%' }, { id: 'a', r: 'Álcool no tanque', a: 0, b: 40, v: 0, st: 10, fmt: v => v + '%' }], s => {
    const b = Math.round(s.i * (1 - s.a / 100)), conta = b * s.p, res = Math.max(0, 1000 - conta), W = 230; let g = R(0, 0, 360, 150, '#EAF0E6') + T(14, 22, 'o que o país ganhou vendendo fora: 1 000', { fs: 11, a: 'start' }) + R(14, 30, W, 24, VD, { s: NV, w: 1.2 }) + R(14, 30, Math.min(W, conta / 1000 * W), 24, VM) + T(14, 74, 'petróleo: ' + fmt(conta), { fs: 13, a: 'start', c: VM }) + T(14, 94, conta > 1000 ? 'falta: ' + fmt(conta - 1000) : 'sobra para o resto: ' + fmt(res), { fs: 13, a: 'start', c: conta > 1000 ? VM : VD });
    for (let i = 0; i < Math.round(b / 10); i++) g += R(266 + (i % 4) * 21, 18 + Math.floor(i / 4) * 30, 17, 24, '#3E4654', { s: NV, w: 1, r: 3 }) + Ln(266 + (i % 4) * 21, 30 + Math.floor(i / 4) * 30, 283 + (i % 4) * 21, 30 + Math.floor(i / 4) * 30, '#fff', 1); for (let i = 0; i < s.a / 10 * 3; i++) g += Ln(20 + i * 17, 142, 24 + i * 17, 108, '#7E9A3E', 4) + `<path d="M${24 + i * 17} 110 q-9 -6 -10 4 M${24 + i * 17} 112 q9 -6 10 4" fill="none" stroke="#4E8B4A" stroke-width="2"/>`;
    return { f: [360, 150, g], n: (conta > 1000 ? '<b>Não fecha.</b> O governo pede emprestado. Os juros chegam no ano que vem, com outro ministro.' : s.a >= 30 ? '<b>O carro cheira a cana.</b> O feijão mudou de lugar; perguntem ao feijão.' : s.p >= 10 && s.i >= 50 ? '<b>Postos fechados no domingo.</b> O ministro pede calma e vai de carona.' : s.i == 0 ? '<b>Petróleo próprio.</b> Todos descobrem que são seus parentes.' : '<b>Ninguém pensa em petróleo.</b> É assim quando ele está barato.') + ' <span class="muted">País inventado: usa 100 barris e recebe 1 000 dólares do que vende. O salto de 3 para quase 12 dólares foi real.</span>' };
  });
};

HW.leite63 = function (el) {
  cena(el, [{ id: 'v', r: 'Vacas', a: 1, b: 18, v: 18 }, { id: 'f', r: 'Famílias à espera', a: 20, b: 200, v: 100, st: 10 }, { id: 'b', r: 'Buscas do exército', op: ['nenhuma', 'de dia', 'dia e noite'], v: 1 }], s => {
    const l = s.v * [10, 7, 4][s.b], at = Math.min(s.f, Math.floor(l / 2)); let g = R(0, 0, 360, 150, '#EDE0BC'); for (let i = 0; i < 18; i++) { const x = 14 + (i % 6) * 30, y = 14 + Math.floor(i / 6) * 32; if (i < s.v) g += `<g opacity="${s.b == 2 ? .45 : 1}">` + R(x, y, 20, 12, '#fff', { s: NV, w: 1, r: 4 }) + C(x + 7, y + 5, 3, '#22222C') + R(x + 17, y - 4, 8, 8, '#fff', { s: NV, w: 1, r: 2 }) + Ln(x + 4, y + 12, x + 4, y + 18, NV, 2) + Ln(x + 16, y + 12, x + 16, y + 18, NV, 2) + '</g>'; }
    g += R(14, 116, 180, 16, '#fff', { s: NV, w: 1 }) + R(14, 116, 180 * at / s.f, 16, VD) + T(104, 145, 'famílias com leite', { fs: 10.5 }) + R(238, 34, 28, 64, '#fff', { s: NV, w: 1.6, r: 5 }) + R(240, 98 - l / 180 * 62, 24, l / 180 * 62, '#DDEBF5') + T(252, 116, l + ' litros', { fs: 11.5 }) + T(318, 62, at, { fs: 25, c: at < s.f ? VM : VD }) + T(318, 80, `de ${s.f}`, { fs: 12 });
    return { f: [360, 150, g], n: (s.b == 2 ? '<b>As vacas mudam de esconderijo de madrugada.</b> Vaca assustada dá pouco leite.' : at < s.f ? `<b>${s.f - at} famílias tomam chá.</b> Dizem que preferem.` : '<b>Dá para todos.</b> E alguém fez queijo.') + ' <span class="muted">As dezoito vacas e as buscas são reais. Os litros e as famílias, inventados: dois litros para cada uma.</span>' };
  });
};

HW.termo63 = function (el) {
  cena(el, [{ id: 'a', r: 'Alvo', op: ['pessoas comuns', 'soldados'], v: 0 }, { id: 'f', r: 'Para quê', op: ['assustar e obrigar', 'roubar', 'sem querer'], v: 0 }, { id: 'q', r: 'Quem ataca', op: ['um grupo', 'um Estado'], v: 0 }], s => {
    const sim = s.a == 0 && s.f == 0, cor = sim ? (s.q ? LR : VM) : '#5B6470', L = [['alvo comum', s.a == 0], ['quer assustar', s.f == 0], ['é um grupo', s.q == 0]]; let g = R(0, 0, 360, 130, '#F1EEE6'); L.forEach(([t, o], i) => { const y = 20 + i * 34; g += R(18, y, 22, 22, o ? VM : '#fff', { s: NV, w: 1.5, r: 3 }) + (o ? `<path d="M23 ${y + 11} l5 6 l9 -12" fill="none" stroke="#fff" stroke-width="2.6"/>` : '') + T(50, y + 16, t, { fs: 12.5, a: 'start' }); });
    g += R(176, 30, 168, 62, cor, { r: 8 }) + T(260, 57, sim ? (s.q ? 'DISCUTIDO' : 'TERRORISMO') : 'OUTRO NOME', { fs: 15, c: '#fff' }) + T(260, 77, sim ? (s.q ? 'os países não concordam' : 'pela proposta de 2004') : (s.f == 2 ? 'pode ser crime mesmo assim' : s.f == 1 ? 'crime comum' : 'ato de guerra ou de rebelião'), { fs: 10, c: '#fff' });
    return { f: [360, 130, g], n: (sim ? (s.q ? '<b>Aqui a ONU para.</b> Uns dizem terrorismo de Estado; outros, crime de guerra. Os mortos são os mesmos.' : '<b>Cabe na palavra.</b> Mesmo que a causa seja justa. Esta é a parte difícil.') : s.f == 2 ? '<b>Ninguém queria.</b> Diga isso à família, e responda por não ter tomado cuidado.' : s.f == 1 ? '<b>É crime, e basta.</b> Nem tudo que assusta é terrorismo.' : '<b>Contra soldados</b>, chamam de guerra, guerrilha ou atentado. A lei pune do mesmo jeito em muitos casos.') + ' <span class="muted">Regra tirada da proposta de um grupo da ONU em 2004, que os países não aprovaram.</span>' };
  });
};

HW.dilema63 = function (el, p) {
  cena(el, [{ id: 'q', r: 'Caso', op: p.casos.map(x => x[0]), v: 0 }, { id: 'v', r: 'Seu peso', a: 0, b: 10, v: 5, fmt: v => v < 5 ? 'lado A' : v > 5 ? 'lado B' : 'em dúvida' }], s => {
    const c = p.casos[s.q], a = (s.v - 5) * 3.2 * Math.PI / 180, L = 120, dx = L * Math.cos(a), dy = L * Math.sin(a), pr = (x, y, t, k) => Ln(x, y, x - 24, y + 42, NV, 1.4) + Ln(x, y, x + 24, y + 42, NV, 1.4) + `<path d="M${x - 32} ${y + 42} Q${x} ${y + 66} ${x + 32} ${y + 42}Z" fill="${k}" stroke="${NV}" stroke-width="1.6"/>` + T(x, y + 56, t, { fs: 13, c: '#fff' });
    return { f: [360, 150, R(0, 0, 360, 150, '#F4F1E8') + Ln(180, 40, 180, 136, '#7A5230', 6) + Ln(148, 138, 212, 138, '#7A5230', 6) + Ln(180 - dx, 40 - dy, 180 + dx, 40 + dy, '#7A5230', 5) + C(180, 40, 6, '#D9A441', NV, 1.5) + pr(180 - dx, 40 - dy, 'A', AZ) + pr(180 + dx, 40 + dy, 'B', LR)], n: `<b>${c[1]}</b><br><b style="color:${AZ}">A.</b> ${c[2]}<br><b style="color:#B4570A">B.</b> ${c[3]}<br><span class="muted">Não há gabarito. Diga o seu lado e o argumento do outro que mais incomoda você.</span>` };
  });
};
