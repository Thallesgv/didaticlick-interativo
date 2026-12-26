// DidatiClick · História H67: simulações próprias (licenca67, treino67, assina67, boicote67, jornal67, empate67, rede67, cadeiras67, dilema67)
HW.licenca67 = function (el) {
  const P = ['trabalhar fora', 'aceitar uma herança', 'ser chefe da família'];
  cena(el, [{ id: 'a', r: 'Ano', a: 1916, b: 2026, v: 1950, st: 2, fmt: v => String(v) }, { id: 'p', r: 'Ela quer', op: P, v: 0 }, { id: 'c', r: 'Estado civil', op: ['solteira', 'casada'], v: 1 }], s => {
    const chefe = s.p == 2, r = !s.c ? 2 : chefe ? (s.a >= 1990 ? 2 : 0) : s.a >= 1964 ? 2 : 1, K = ['NÃO', 'COM LICENÇA', 'SIM'][r]; let g = R(0, 0, 360, 160, '#F1EBDD') + R(24, 24, 150, 116, '#fff', { s: NV, w: 1.6, r: 3 }) + T(99, 44, 'Pedido', { fs: 13 }) + T(99, 64, P[s.p], { fs: 11.5 }) + T(99, 82, s.c ? 'casada' : 'solteira', { fs: 11.5 }) + Ln(40, 124, 158, 124, '#9AA3AD', 1.3) + T(99, 135, 'assinatura do marido', { fs: 9.5, c: r == 1 ? VM : '#B9BEC6' }) + (r != 1 ? Ln(44, 134, 154, 130, '#B9BEC6', 1) : '');
    g += T(268, 48, s.a, { fs: 28 }) + `<g transform="rotate(-6 268 96)">` + R(198, 76, 140, 36, [VM, LR, VD][r], { r: 5 }) + T(268, 100, K, { fs: 15, c: '#fff' }) + '</g>';
    return { f: [360, 160, g], n: (!s.c ? '<b>Solteira, pode.</b> Se casar na semana que vem, volte com o marido.' : r == 0 ? '<b>Não.</b> Chefe é ele. Está escrito, e ninguém riu ao escrever.' : r == 1 ? '<b>Com licença dele.</b> Que ele pode retirar numa quinta-feira de mau humor.' : s.a < 1990 ? '<b>Pode.</b> Desde 1962. O chefe da família ainda é ele.' : '<b>Pode.</b> O funcionário nem levanta a cabeça.') + ' <span class="muted">Resumo do Código Civil de 1916, da lei de agosto de 1962 e da Constituição de outubro de 1988, na idade adulta. O controle anda de dois em dois anos.</span>' };
  });
};

HW.treino67 = function (el) {
  cena(el, [{ id: 'a', r: 'Anos', a: 0, b: 42, v: 10 }, { id: 't', r: 'Treinos por semana', a: 1, b: 6, v: 4 }, { id: 'p', r: 'Para o time B', op: ['proibido', 'permitido'], v: 0 }], s => {
    const A = s.a * s.t * 50, B = s.p ? A : Math.round(s.a * Math.min(1, s.t) * 50 * .3), h = v => v / 12600 * 104; let g = R(0, 0, 360, 164, '#DCEBD3') + Ln(20, 134, 220, 134, NV, 1.5) + R(44, 134 - h(A), 56, h(A), AZ, { s: NV, w: 1.2 }) + R(136, 134 - h(B), 56, h(B), LR, { s: NV, w: 1.2 }) + T(72, 150, 'Time A', { fs: 11.5 }) + T(164, 150, 'Time B', { fs: 11.5 }) + T(72, 127 - h(A), fmt(A), { fs: 12 }) + T(164, 127 - h(B), fmt(B), { fs: 12 });
    g += T(290, 44, s.a, { fs: 28 }) + T(290, 60, s.a == 1 ? 'ano' : 'anos', { fs: 11 }) + R(238, 82, 104, 30, s.p ? VD : VM, { r: 5 }) + T(290, 102, s.p ? 'PODE JOGAR' : 'PROIBIDA', { fs: 12, c: '#fff' });
    return { f: [360, 164, g], n: (!s.a ? '<b>Ninguém treinou.</b> Hoje empatariam, tropeçando.' : s.p ? '<b>Treinam igual.</b> Agora sim, ponha a bola no meio e veja.' : s.a >= 40 ? '<b>Quarenta anos.</b> As que começaram já são avós. Alguém na arquibancada diz: elas não têm jeito.' : '<b>O time B treina escondido, quando dá.</b> Depois marcam um amistoso e chamam isso de comparação.') + ' <span class="muted">Treinos somados, com 50 semanas por ano. Supõe-se que, proibido, o time B só consiga um treino a cada três semanas.</span>' };
  });
};

HW.assina67 = function (el) {
  cena(el, [{ id: 'p', r: 'Pessoas na rua', a: 10, b: 2000, v: 500, st: 10 }, { id: 'n', r: 'Nomes por tarde, cada uma', a: 5, b: 60, v: 20, st: 5 }, { id: 't', r: 'Tardes', a: 1, b: 100, v: 40 }], s => {
    const N = s.p * s.n * s.t, m = 1300000, k = Math.min(1, N / m), f = Math.ceil(N / 20), H = f / 100 / 100; let g = R(0, 0, 360, 160, '#F3EBDA') + R(20, 116, 320, 18, '#fff', { s: NV, w: 1.3, r: 4 }) + R(20, 116, 320 * k, 18, k >= 1 ? VD : LR, { r: 4 }) + T(336, 148, '1,3 milhão', { fs: 10.5, a: 'end' }) + T(110, 44, fmt(N), { fs: 26, c: k >= 1 ? VD : AZ }) + T(110, 62, 'assinaturas', { fs: 11 }) + T(110, 92, fmt(f) + ' folhas', { fs: 12.5 });
    const hh = Math.min(84, H * 9); g += R(246, 104 - hh, 46, hh, '#fff', { s: NV, w: 1.2 }); for (let y = 104; y > 104 - hh; y -= 4) g += Ln(246, y, 292, y, '#C9C2B0', .7); g += T(269, 16, H.toFixed(H < 1 ? 2 : 1).replace('.', ',') + ' m de papel', { fs: 11 });
    return { f: [360, 160, g], n: (k >= 1 ? '<b>Chegaram lá.</b> Agora é levar ao governo e bater à porta. Pode não haver ninguém.' : N < 20000 ? '<b>Uma sacola de folhas.</b> Já dá para reclamar do posto de saúde.' : `<b>${Math.floor(k * 100)}% do caminho.</b> Muda mais ter gente nova do que falar mais depressa.`) + ' <span class="muted">Modelo simples: folhas de 20 nomes, 100 folhas por centímetro. O desenho da pilha para em nove metros.</span>' };
  });
};

HW.boicote67 = function (el) {
  cena(el, [{ id: 'd', r: 'Dias', a: 1, b: 382, v: 30 }, { id: 'a', r: 'Adesão', a: 0, b: 100, v: 90, st: 5, fmt: v => v + '%' }, { id: 'c', r: 'Caronas', op: ['organizadas', 'nenhuma'], v: 0 }], s => {
    const cai = s.c ? Math.max(.1, 1 - s.d / 120) : Math.max(.85, 1 - s.d / 3000), ad = s.a * cai, fora = 75 * ad / 100, r = 100 - fora, n = Math.round(r / 100 * 24); let g = R(0, 0, 360, 164, '#DCE3EA') + R(16, 26, 214, 92, '#D9A441', { s: NV, w: 1.8, r: 8 }); for (let i = 0; i < 24; i++) g += C(34 + (i % 8) * 25.5, 46 + Math.floor(i / 8) * 26, 8, i < n ? '#26375F' : '#F4E3B8', NV, 1); g += C(60, 122, 13, '#22222C') + C(186, 122, 13, '#22222C');
    const perde = Math.round(15000 / 75 * fora * .1 * s.d); g += T(294, 44, Math.round(r) + '%', { fs: 26, c: r < 50 ? VM : VD }) + T(294, 60, 'do caixa de antes', { fs: 10.5 }) + T(294, 94, 'US$ ' + fmt(perde), { fs: 13.5 }) + T(294, 110, 'perdidos ao todo', { fs: 10.5 }) + T(123, 154, s.d == 1 ? '1 dia' : s.d + ' dias', { fs: 13 });
    return { f: [360, 164, g], n: (s.d >= 380 && r < 50 ? '<b>Mais de um ano.</b> Sentam-se onde querem. O motorista diz bom dia.' : s.c && s.d > 60 ? '<b>Os pés não aguentam.</b> A vontade é a mesma. Faltou quem desse carona.' : s.a < 30 ? '<b>A empresa nem reparou.</b> Pensa que é a chuva.' : r < 50 ? '<b>O ônibus passa vazio.</b> Gasta o mesmo combustível e muito mais paciência.' : '<b>Dói um pouco.</b> A empresa pede calma. Pedir calma é um bom sinal.') + ' <span class="muted">Três em cada quatro passageiros eram negros e a passagem custava 10 centavos. As 20 000 viagens por dia e o cansaço são suposições.</span>' };
  });
};

HW.jornal67 = function (el) {
  cena(el, [{ id: 'e', r: 'Exemplares', a: 20, b: 500, v: 200, st: 20 }, { id: 'l', r: 'Leitoras de cada um', a: 1, b: 8, v: 4 }, { id: 'b', r: 'O bar', op: ['proíbe', 'permite'], v: 0 }], s => {
    const v = Math.round(s.e * (s.b ? 1 : .3)), L = v * s.l, n = Math.round(L / 20); let g = R(0, 0, 360, 168, '#3B2C3F'); for (let i = 0; i < 200; i++) g += C(18 + (i % 25) * 9, 20 + Math.floor(i / 25) * 17, 3.4, i < n ? '#F6C445' : '#5E4C63'); g += T(302, 44, fmt(L), { fs: 27, c: '#F6C445' }) + T(302, 61, 'leitoras', { fs: 11, c: '#fff' }) + T(302, 92, v + ' vendidos', { fs: 12, c: '#fff' }) + T(302, 110, s.e - v + ' na sacola', { fs: 12, c: '#fff' }) + T(126, 158, 'cada ponto são vinte leitoras', { fs: 10.5, c: '#fff' });
    return { f: [360, 168, g], n: (s.b ? (s.l >= 6 ? '<b>Passa de mão em mão até rasgar.</b> A última lê com fita adesiva.' : '<b>Vende-se na mesa, ao lado da cerveja.</b> Não aconteceu nada de terrível.') : s.l >= 6 ? '<b>Proibiram a venda, não o empréstimo.</b> Lê-se no ônibus, dentro de uma revista de receitas.' : '<b>Quase tudo volta na sacola.</b> Alguém em casa acha que é a única no mundo.') + ' <span class="muted">Números inventados. Com a proibição, supõe-se que três em cada dez exemplares ainda se vendam.</span>' };
  });
};

HW.empate67 = function (el) {
  cena(el, [{ id: 'a', r: 'Anos', a: 0, b: 30, v: 10 }, { id: 'u', r: 'O uso da terra', op: ['pasto', 'reserva'], v: 0 }, { id: 'e', r: 'Empates por ano', a: 0, b: 6, v: 1 }], s => {
    const tx = s.u ? .003 : .14 * (1 - s.e / 6 * .75), n = Math.round(1000 * Math.pow(1 - tx, s.a)), k = Math.round(n / 10); let g = R(0, 0, 360, 168, '#EFE6CC'); for (let i = 0; i < 100; i++) { const x = 18 + (i % 20) * 11, y = 26 + Math.floor(i / 20) * 26, q = (i * 37) % 100 < k; g += q ? R(x - 1, y + 3, 2, 8, '#6B4B2E') + C(x, y, 5, '#3F7A4A', NV, .7) : R(x - 2, y + 8, 4, 3, '#A9825A'); }
    g += T(300, 46, fmt(n), { fs: 27, c: n > 700 ? VD : n > 300 ? LR : VM }) + T(300, 63, 'de mil árvores', { fs: 11 }) + T(300, 98, s.a + (s.a == 1 ? ' ano' : ' anos'), { fs: 14 }) + T(124, 160, 'cada desenho são dez árvores', { fs: 10.5 });
    return { f: [360, 168, g], n: (!s.a ? '<b>A floresta antes.</b> Quem mora nela não diz floresta. Diz a minha estrada.' : s.u ? '<b>A borracha sai, a árvore fica.</b> É devagar. Dá para os netos.' : s.e >= 5 ? '<b>O trator volta para casa.</b> Todo mês. Cansa os dois lados, e um tem salário.' : n < 200 ? '<b>Boi.</b> Um boi, outro boi, e uma castanheira que ninguém pôde aproveitar.' : '<b>Vai caindo.</b> De um ano para outro quase não se nota. É assim que cai.') + ' <span class="muted">Modelo inventado: o pasto derruba 14% por ano, menos com empates; a reserva perde 0,3%.</span>' };
  });
};

HW.rede67 = function (el) {
  const F = [['ciúme e senha', 1], ['isolamento', 2], ['ameaça', 3], ['agressão', 4]];
  cena(el, [{ id: 'f', r: 'O que acontece', op: F.map(x => x[0]), v: 0 }, { id: 'p', r: 'Pessoas com quem ela fala', a: 0, b: 6, v: 1 }], s => {
    const urg = s.f >= 2, N = ['amiga', 'mãe', 'vizinha', 'professora', 'médica', 'colega'], g0 = R(0, 0, 360, 170, '#F1ECF4'); let g = g0; for (let i = 0; i < 6; i++) { const a = -Math.PI / 2 + i * Math.PI / 3, x = 120 + 84 * Math.cos(a), y = 86 + 58 * Math.sin(a), on = i < s.p; g += Ln(120, 86, x, y, on ? VD : '#D3CBD9', on ? 3 : 1) + C(x, y, 13, on ? '#9BC49A' : '#fff', on ? NV : '#C3BACB', 1.3) + T(x, i ? y + 25 : y - 17, N[i], { fs: 9.5, c: on ? NV : '#A79DB0' }); } g += C(120, 86, 16, '#D9694A', NV, 1.6) + T(120, 90, 'ela', { fs: 11, c: '#fff' });
    for (let i = 0; i < 4; i++) g += R(262, 116 - i * 24, 66, 20, i <= s.f ? ['#F6C445', '#E9A03B', '#D9694A', '#A83232'][i] : '#fff', { s: NV, w: 1, r: 3 }); g += T(295, 156, urg ? 'Ligue 180' : 'Fale com alguém', { fs: 12.5, c: urg ? VM : AZ });
    return { f: [360, 170, g], n: (!s.p ? '<b>Ninguém.</b> Isolar é a primeira coisa que ele faz. Por isso a mensagem de uma amiga pesa tanto.' : s.f == 0 ? '<b>Parece pouco.</b> É a hora mais fácil de dizer: não gostei disso.' : urg ? '<b>Não é briga de casal.</b> Alguém da rede acompanha, liga 180 e, em perigo, 190.' : '<b>Há quem note.</b> Uma falta num aniversário, um telefone que não atende. Bata à porta.') + ' <span class="muted">Os quatro degraus são um esquema: a violência pode pular qualquer um. Quem agride é o culpado, com rede ou sem ela.</span>' };
  });
};

HW.cadeiras67 = function (el) {
  cena(el, [{ id: 'a', r: 'Eleição', a: 2018, b: 2090, v: 2026, st: 4, fmt: v => String(v) }, { id: 'm', r: 'A mais por eleição', a: 0, b: 40, v: 16, st: 2 }], s => {
    const n = s.a <= 2018 ? 77 : s.a == 2022 ? 91 : Math.min(513, 109 + (s.a - 2026) / 4 * s.m), k = Math.round(n / 513 * 171), fut = s.a > 2026, q = s.m ? 2026 + Math.ceil(148 / s.m) * 4 : 0; const A = []; for (let f = 0; f < 6; f++) { const r = 46 + f * 12, c = 19 + Math.round(f * 3.8); for (let i = 0; i < c; i++) { const a = Math.PI * (i + .5) / c; A.push([a, 122 - r * Math.cos(a), 134 - r * Math.sin(a)]); } } A.sort((x, y) => x[0] - y[0]); const tot = A.length, kk = Math.round(n / 513 * tot); let g = R(0, 0, 360, 160, '#F2EDE0'); A.forEach((p, i) => g += C(p[1], p[2], 3.6, i < kk ? '#D9694A' : '#B7BEC8', NV, .6));
    g += T(300, 40, s.a, { fs: 17 }) + T(300, 76, n, { fs: 30, c: n >= 257 ? VD : LR }) + T(300, 93, 'de 513', { fs: 11 }) + T(300, 120, (n / 513 * 100).toFixed(1).replace('.', ',') + '%', { fs: 15 }) + T(122, 150, fut ? 'suposição' : 'resultado da eleição', { fs: 10.5 });
    return { f: [360, 160, g], n: (!fut ? (s.a == 2018 ? '<b>Setenta e sete.</b> Cabiam em dois ônibus.' : s.a == 2022 ? '<b>Noventa e uma.</b> Disseram: que avanço.' : '<b>Cento e nove.</b> O recorde. Uma cadeira em cada cinco.') : n >= 257 ? '<b>Metade.</b> Um dia alguém perguntará por que se contava.' : '<b>Ainda não.</b> Quem nasce hoje já vota.') + (fut || s.a == 2026 ? (q ? ` Neste ritmo, a metade chega na eleição de ${q}.` : ' Neste ritmo, nunca.') : '') + ' <span class="muted">2022: outra contagem dá 90. Depois de 2026 tudo é suposição sua.</span>' };
  });
};

HW.dilema67 = function (el, p) {
  cena(el, [{ id: 'q', r: 'Caso', op: p.casos.map(x => x[0]), v: 0 }, { id: 'v', r: 'Seu peso', a: 0, b: 10, v: 5, fmt: v => v < 5 ? 'lado A' : v > 5 ? 'lado B' : 'em dúvida' }], s => {
    const c = p.casos[s.q], a = (s.v - 5) * 3.2 * Math.PI / 180, L = 120, dx = L * Math.cos(a), dy = L * Math.sin(a), pr = (x, y, t, k) => Ln(x, y, x - 24, y + 42, NV, 1.4) + Ln(x, y, x + 24, y + 42, NV, 1.4) + `<path d="M${x - 32} ${y + 42} Q${x} ${y + 66} ${x + 32} ${y + 42}Z" fill="${k}" stroke="${NV}" stroke-width="1.6"/>` + T(x, y + 56, t, { fs: 13, c: '#fff' });
    return { f: [360, 150, R(0, 0, 360, 150, '#F4F1E8') + Ln(180, 40, 180, 136, '#7A5230', 6) + Ln(148, 138, 212, 138, '#7A5230', 6) + Ln(180 - dx, 40 - dy, 180 + dx, 40 + dy, '#7A5230', 5) + C(180, 40, 6, '#D9A441', NV, 1.5) + pr(180 - dx, 40 - dy, 'A', AZ) + pr(180 + dx, 40 + dy, 'B', LR)], n: `<b>${c[1]}</b><br><b style="color:${AZ}">A.</b> ${c[2]}<br><b style="color:#B4570A">B.</b> ${c[3]}<br><span class="muted">Não há gabarito. Diga o seu lado e o argumento do outro que mais incomoda você.</span>` };
  });
};
