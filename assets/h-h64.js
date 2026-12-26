// DidatiClick · História H64: simulações próprias (voto64, preco64, sala64, prazo64, peso64, caixa64, apura64, dilema64)
HW.voto64 = function (el) {
  cena(el, [{ id: 'l', r: 'Não sabem ler', a: 10, b: 80, v: 50, st: 10 }, { id: 'e', r: 'Destes, querem escola', a: 50, b: 100, v: 80, st: 10, fmt: v => v + '%' }, { id: 'r', r: 'A regra', op: ['só vota quem lê', 'votam todos'], v: 0 }], s => {
    const n = s.l, lê = 100 - n, eN = Math.round(n * s.e / 100), eL = Math.round(lê * .3), esc = eL + (s.r ? eN : 0), pr = (lê - eL) + (s.r ? n - eN : 0), g1 = esc > pr; let g = R(0, 0, 360, 170, '#F1EEE6');
    for (let i = 0; i < 100; i++) { const le = i < lê, q = le ? i < eL : i - lê < eN, dentro = le || s.r, x = 18 + (i % 10) * 17, y = 14 + Math.floor(i / 10) * 15.6; g += C(x, y, 5.8, dentro ? (q ? AZ : LR) : '#fff', le ? NV : '#9AA3AD', 1); }
    g += T(272, 30, 'mais escolas', { fs: 11.5, c: AZ }) + T(272, 54, esc, { fs: 24, c: AZ }) + T(272, 82, 'mais avenidas', { fs: 11.5, c: LR }) + T(272, 106, pr, { fs: 24, c: LR }) + R(206, 122, 136, 28, esc == pr ? '#5B6470' : g1 ? AZ : LR, { r: 5 }) + T(274, 141, esc == pr ? 'EMPATE' : g1 ? 'GANHA A ESCOLA' : 'GANHA A AVENIDA', { fs: 11.5, c: '#fff' });
    return { f: [360, 170, g], n: (s.r ? '<b>Votam os cem.</b> A apuração demora mais. O resultado também dura mais.' : g1 ? '<b>Quase todos leem.</b> A regra já não decide nada, e ninguém a apaga.' : `<b>${n} pessoas esperam do lado de fora.</b> A cidade decide sobre a escola delas.`) + ' <span class="muted">Cidade inventada: entre os que leem, 30% querem mais escolas. Os brancos são quem não pode votar.</span>' };
  });
};

HW.preco64 = function (el) {
  cena(el, [{ id: 'i', r: 'Inflação no ano', a: 0, b: 80, v: 20, st: 5, fmt: v => v + '%' }, { id: 'm', r: 'Mês', a: 0, b: 12, v: 12 }, { id: 'r', r: 'Aumento no mês 6', a: 0, b: 60, v: 0, st: 5, fmt: v => v + '%' }], s => {
    const p = m => Math.pow(1 + s.i / 100, m / 12), sal = m => m >= 6 ? 1 + s.r / 100 : 1, c = m => sal(m) / p(m) * 100, a = c(s.m), X = m => 30 + m * 18, Y = v => 128 - v * .7; let g = R(0, 0, 360, 160, '#F6F2E8') + Ln(30, Y(100), 246, Y(100), '#9AA3AD', 1.2) + Ln(30, 128, 246, 128, NV, 1.4); let d = '';
    for (let m = 0; m <= s.m; m += .25) d += (m ? 'L' : 'M') + X(m).toFixed(1) + ' ' + Y(c(m)).toFixed(1); g += `<path d="${d}" fill="none" stroke="${a < 90 ? VM : VD}" stroke-width="3"/>` + C(X(s.m), Y(a), 5, a < 90 ? VM : VD, '#fff', 1.4); for (let m = 0; m <= 12; m += 3) g += T(X(m), 144, m, { fs: 10.5 }); g += T(138, 157, 'meses', { fs: 10.5 });
    const n = Math.round(a / 10); for (let i = 0; i < Math.max(10, n); i++) g += R(272 + (i % 4) * 19, 50 + Math.floor(i / 4) * 24, 15, 19, i < n ? '#8E4630' : '#fff', { s: NV, w: 1, r: 3 }); g += T(306, 36, Math.round(a) + '%', { fs: 20, c: a < 90 ? VM : VD }) + T(306, 14, 'da feira de antes', { fs: 10.5 });
    return { f: [360, 160, g], n: (a > 105 ? '<b>Sobra um pouco.</b> Compram carne no domingo e não contam a ninguém.' : a >= 95 ? '<b>Empatou.</b> Correram o ano todo para ficar no mesmo lugar.' : a >= 75 ? '<b>Encolheu.</b> O pacote é igual. Dentro, menos feijão.' : '<b>É outra feira.</b> Escolhe-se o que deixar. Primeiro a fruta.') + ' <span class="muted">Modelo com preços que sobem por igual. Inflação real: 19% em 1956, 31% em 1960, 81% em 1963.</span>' };
  });
};

HW.sala64 = function (el) {
  cena(el, [{ id: 't', r: 'Aparelhos na rua', a: 1, b: 10, v: 2 }, { id: 'v', r: 'Pessoas em cada um', a: 1, b: 12, v: 9 }, { id: 'a', r: 'O anúncio vende', op: ['sabão', 'geladeira'], v: 0 }], s => {
    const n = Math.min(100, s.t * s.v), comp = Math.round(n * (s.a ? .02 : .3)), gasto = comp * (s.a ? 100 : 1); let g = R(0, 0, 360, 160, '#EFE6D4'); for (let i = 0; i < s.t; i++) { const x = 12 + (i % 5) * 44, y = 12 + Math.floor(i / 5) * 72; g += R(x + 5, y, 28, 20, '#8E6338', { s: NV, w: 1.2, r: 3 }) + R(x + 8, y + 3, 17, 14, '#CFE6F2', { r: 3 }); for (let j = 0; j < s.v; j++) g += C(x + 5 + (j % 4) * 9.4, y + 30 + Math.floor(j / 4) * 11, 4, ['#7A5230', '#F1C7A2', '#C98F62'][(i + j) % 3], NV, .8); }
    g += T(296, 34, n, { fs: 26, c: AZ }) + T(296, 52, 'pessoas veem', { fs: 11 }) + T(296, 90, comp, { fs: 22, c: LR }) + T(296, 107, s.a ? 'compram geladeira' : 'compram sabão', { fs: 10.5 }) + T(296, 138, 'a loja recebe ' + gasto, { fs: 10.5 });
    return { f: [360, 160, g], n: (s.v >= 9 ? '<b>Sala cheia.</b> A dona da casa serve café e conta as xícaras.' : s.v <= 2 && s.t >= 6 ? '<b>Cada um na sua sala.</b> A rua ficou mais quieta. Alguém estranha.' : s.t == 1 ? '<b>Um só aparelho.</b> Quem mora ali escolhe o programa de todos.' : '<b>A rua assiste.</b> No dia seguinte, falam da mesma coisa.') + (s.a && !comp ? ' Ninguém comprou. Todos passaram a querer.' : '') + ' <span class="muted">Rua inventada de cem moradores. De cada cem que veem, 30 compram sabão e 2, geladeira, que custa cem vezes mais.</span>' };
  });
};

HW.prazo64 = function (el) {
  cena(el, [{ id: 'o', r: 'Operários', a: 10, b: 60, v: 30, st: 5, fmt: v => v + ' mil' }, { id: 't', r: 'Turnos por dia', a: 1, b: 3, v: 2 }, { id: 'd', r: 'Folga', op: ['nenhuma', 'um dia por semana'], v: 0 }], s => {
    const ritmo = s.o * [0, 1, 1.8, 2.4][s.t] * (s.d ? 6 / 7 : 1), pct = Math.min(100, Math.round(ritmo * 41 / 2214 * 100)), meses = Math.ceil(2214 / ritmo), risco = s.t + (s.d ? 0 : 1) + (s.o > 45 ? 1 : 0), H = 96 * pct / 100; let g = R(0, 0, 360, 150, s.t == 3 ? '#26375F' : '#BFDCEB') + R(0, 124, 360, 26, '#C9764A'); [[60, 0], [82, 0]].forEach(([x]) => g += R(x, 28, 16, 96, 'none', { s: '#9AA3AD', w: 1 }) + R(x, 124 - H, 16, H, '#fff', { s: NV, w: 1.2 }));
    g += R(20, 116, 140, 8, pct > 10 ? '#fff' : 'none', { s: NV, w: 1 }) + (pct > 40 ? `<path d="M26 116 Q40 96 54 116Z" fill="#fff" stroke="${NV}"/>` : '') + (pct > 70 ? `<path d="M108 104 Q128 126 148 104Z" fill="#fff" stroke="${NV}"/>` : ''); const c = s.t == 3 ? '#fff' : NV; g += T(262, 40, pct + '%', { fs: 28, c: pct == 100 ? (s.t == 3 ? '#9BE0B8' : VD) : (s.t == 3 ? '#FFB38A' : VM) }) + T(262, 58, 'pronto em 41 meses', { fs: 11, c }) + T(262, 80, 'termina em ' + meses + ' meses', { fs: 11, c }) + T(262, 106, 'risco', { fs: 10.5, c }); for (let i = 0; i < 5; i++) g += R(217 + i * 19, 111, 15, 9, i < risco ? VM : '#fff', { s: NV, w: 1, r: 2 });
    return { f: [360, 150, g], n: (pct == 100 ? (risco >= 4 ? '<b>Pronto no prazo.</b> No discurso falam em milagre. Milagre não assina ponto.' : '<b>Pronto no prazo, e com gente inteira.</b> Foi preciso mais gente ou mais folga. Alguém achou caro.') : pct > 80 ? '<b>Falta pouco.</b> Inauguram assim mesmo; tapam a parede com uma bandeira.' : '<b>Não vai dar.</b> A data já está impressa nos convites.') + ' <span class="muted">Modelo inventado. O prazo de 41 meses é real; em 1959 o censo contou uns 64 mil moradores.</span>' };
  });
};

HW.peso64 = function (el) {
  cena(el, [{ id: 'k', r: 'Quilos de papel', a: 0, b: 60, v: 30, st: 5 }, { id: 'c', r: 'O dia', op: ['seco', 'chuva'], v: 0 }, { id: 'p', r: 'Preço do pão', a: 5, b: 20, v: 10, st: 5 }], s => {
    const paga = s.c ? 1 : 2, g0 = s.k * paga; let r = g0; const L = [['pão', s.p, '#D9A15C'], ['feijão', 25, '#8E4630'], ['leite', 15, '#fff'], ['sabão', 10, '#8CC5EC'], ['caneta', 12, AZ]], ok = L.map(x => r >= x[1] ? (r -= x[1], 1) : 0), n = ok.reduce((a, b) => a + b, 0); let g = R(0, 0, 360, 150, s.c ? '#C3CDD4' : '#F0E6CF') + R(20, 128 - s.k * 1.5, 70, s.k * 1.5, '#D9C08C', { s: NV, w: 1.4, r: 6 }) + Ln(14, 128, 98, 128, NV, 2) + T(56, 144, s.k + ' kg', { fs: 12 }); if (s.c) for (let i = 0; i < 16; i++) g += Ln(8 + i * 22, 6 + (i % 3) * 8, 4 + i * 22, 18 + (i % 3) * 8, AZ, 1.3);
    g += T(154, 60, 'recebe', { fs: 11 }) + T(154, 86, g0, { fs: 25, c: AZ }) + T(154, 112, 'sobra ' + r, { fs: 11.5 }); L.forEach(([t, v, f], i) => { const y = 14 + i * 26; g += R(214, y, 20, 18, ok[i] ? f : '#EDEDED', { s: NV, w: 1.2, r: 3 }) + T(242, y + 14, `${t}: ${v}`, { fs: 12, a: 'start', c: ok[i] ? NV : '#9AA3AD' }) + (ok[i] ? '' : Ln(212, y + 20, 236, y - 2, VM, 2)); });
    return { f: [360, 150, g], n: (n == 5 ? '<b>Deu para tudo.</b> Até para a caneta. Hoje se escreve.' : s.k == 0 ? '<b>Nenhum papel.</b> As crianças perguntam sem perguntar.' : ok[0] && ok[1] ? '<b>Há jantar.</b> O caderno espera; a tinta não faz falta a ninguém, dizem.' : ok[0] ? '<b>Pão.</b> Reparte-se em quatro, e a mãe diz que já comeu.' : '<b>Nem pão.</b> Dorme-se cedo.') + ' <span class="muted">Preços inventados. Compra-se de cima para baixo, enquanto o dinheiro dá.</span>' };
  });
};

HW.caixa64 = function (el) {
  cena(el, [{ id: 'c', r: 'Cada família dá', a: 1, b: 10, v: 3 }, { id: 'e', r: 'Enterros no ano', a: 0, b: 20, v: 8 }, { id: 'p', r: 'Um caixão custa', a: 200, b: 600, v: 400, st: 100 }], s => {
    const ano = s.c * 140 * 12, max = Math.floor(ano / s.p), pag = Math.min(max, s.e), sob = ano - pag * s.p; let g = R(0, 0, 360, 150, '#EFE4C6'); for (let i = 0; i < 140; i++) g += Pg([[12 + (i % 14) * 13, 20 + Math.floor(i / 14) * 12], [16.5 + (i % 14) * 13, 15 + Math.floor(i / 14) * 12], [21 + (i % 14) * 13, 20 + Math.floor(i / 14) * 12], [21 + (i % 14) * 13, 24 + Math.floor(i / 14) * 12], [12 + (i % 14) * 13, 24 + Math.floor(i / 14) * 12]], '#B4573A', '#fff', .5);
    g += T(103, 146, '140 famílias', { fs: 11 }); for (let i = 0; i < s.e; i++) { const x = 214 + (i % 5) * 28, y = 14 + Math.floor(i / 5) * 18; g += Pg([[x, y + 3], [x + 5, y], [x + 22, y + 2], [x + 22, y + 9], [x + 5, y + 11], [x, y + 8]], i < pag ? '#8E6338' : '#fff', i < pag ? NV : VM, 1.2); } g += T(282, 104, 'juntam ' + fmt(ano), { fs: 12, c: AZ }) + T(282, 123, 'sobram ' + fmt(sob), { fs: 12, c: VD }) + T(282, 142, `próprios: ${pag} de ${s.e}`, { fs: 11.5 });
    return { f: [360, 150, g], n: (s.e == 0 ? '<b>Ninguém morreu.</b> A lista continua a correr, por via das dúvidas.' : pag < s.e ? `<b>${s.e - pag == 1 ? 'Um caixão ainda é emprestado' : (s.e - pag) + ' caixões ainda são emprestados'}.</b> Discutem quem. Ninguém quer ser o primeiro a falar.` : sob > 15000 ? '<b>Sobra muito.</b> Alguém diz a palavra advogado.' : sob > 4000 ? '<b>Sobra.</b> Podem comprar semente, ou pagar uma professora. A reunião se alonga.' : '<b>Cada um no seu.</b> Era isso.') + ' <span class="muted">As 140 famílias são reais. Os valores, por mês e em cruzeiros, são inventados.</span>' };
  });
};

HW.apura64 = function (el) {
  cena(el, [{ id: 'n', r: 'Votos no rinoceronte', a: 0, b: 90, v: 20, st: 5, fmt: v => v + '%' }, { id: 'a', r: 'Partido A, dos válidos', a: 20, b: 80, v: 45, st: 5, fmt: v => v + '%' }], s => {
    const v = 1000 * (100 - s.n) / 100, A = Math.round(v * s.a / 100), B = Math.round(v - A), cad = Math.round(s.a / 10), W = 330; let g = R(0, 0, 360, 150, '#EAEFF2') + T(16, 18, 'mil eleitores', { fs: 11, a: 'start' }) + R(15, 25, W * A / 1000, 28, AZ) + R(15 + W * A / 1000, 25, W * B / 1000, 28, LR) + R(15 + W * v / 1000, 25, W * s.n / 100, 28, '#8C8C90') + R(15, 25, W, 28, 'none', { s: NV, w: 1.4 });
    g += T(16, 72, `A: ${A}`, { fs: 12, a: 'start', c: AZ }) + T(120, 72, `B: ${B}`, { fs: 12, a: 'start', c: LR }) + T(214, 72, `rinoceronte: ${s.n * 10}`, { fs: 12, a: 'start', c: '#5B6470' }) + T(16, 100, 'as dez cadeiras da câmara', { fs: 11, a: 'start' }); for (let i = 0; i < 10; i++) g += R(16 + i * 32, 108, 24, 22, i < cad ? AZ : LR, { s: NV, w: 1.2, r: 4 }) + R(16 + i * 32, 130, 24, 5, NV);
    const m = Math.max(A, B); return { f: [360, 150, g], n: (s.n == 0 ? '<b>Ninguém protestou.</b> Ou ninguém achou graça.' : s.n * 10 > m ? '<b>O rinoceronte ganhou.</b> As dez cadeiras são ocupadas assim mesmo. Nenhuma é reforçada.' : '<b>As cadeiras não se mexem.</b> O protesto aparece no jornal, e não no plenário.') + ' <span class="muted">Eleição inventada. Voto nulo não conta para dividir as cadeiras: a parte de cada partido é calculada só entre os válidos.</span>' };
  });
};

HW.dilema64 = function (el, p) {
  cena(el, [{ id: 'q', r: 'Caso', op: p.casos.map(x => x[0]), v: 0 }, { id: 'v', r: 'Seu peso', a: 0, b: 10, v: 5, fmt: v => v < 5 ? 'lado A' : v > 5 ? 'lado B' : 'em dúvida' }], s => {
    const c = p.casos[s.q], a = (s.v - 5) * 3.2 * Math.PI / 180, L = 120, dx = L * Math.cos(a), dy = L * Math.sin(a), pr = (x, y, t, k) => Ln(x, y, x - 24, y + 42, NV, 1.4) + Ln(x, y, x + 24, y + 42, NV, 1.4) + `<path d="M${x - 32} ${y + 42} Q${x} ${y + 66} ${x + 32} ${y + 42}Z" fill="${k}" stroke="${NV}" stroke-width="1.6"/>` + T(x, y + 56, t, { fs: 13, c: '#fff' });
    return { f: [360, 150, R(0, 0, 360, 150, '#F4F1E8') + Ln(180, 40, 180, 136, '#7A5230', 6) + Ln(148, 138, 212, 138, '#7A5230', 6) + Ln(180 - dx, 40 - dy, 180 + dx, 40 + dy, '#7A5230', 5) + C(180, 40, 6, '#D9A441', NV, 1.5) + pr(180 - dx, 40 - dy, 'A', AZ) + pr(180 + dx, 40 + dy, 'B', LR)], n: `<b>${c[1]}</b><br><b style="color:${AZ}">A.</b> ${c[2]}<br><b style="color:#B4570A">B.</b> ${c[3]}<br><span class="muted">Não há gabarito. Diga o seu lado e o argumento do outro que mais incomoda você.</span>` };
  });
};
