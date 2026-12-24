// DidatiClick · História H20: simulações próprias (guindaste20, persp20, dilema20, custo20, portas20)
HW.guindaste20 = function (el) {
  const M = [['lenta', 12, 1], ['média', 6, 2], ['rápida', 3, 4]];
  cena(el, [{ id: 'm', r: 'Marcha', op: M.map(x => x[0]), v: 0 }, { id: 'c', r: 'Carga', a: 100, b: 2000, v: 800, st: 100, u: 'kg' }, { id: 'b', r: 'Bois', a: 1, b: 4, v: 1 }], s => {
    const m = M[s.m], f = s.b * 60 * m[1], ok = f >= s.c, y = ok ? 46 : 118; let g = R(0, 0, 360, 170, '#CFE3F4') + R(0, 142, 360, 28, '#B9CFA0') + R(250, 40, 96, 102, '#F7F2E6', { s: NV, w: 1.8 }) + Ln(214, 20, 214, 142, '#7A5230', 6) + Ln(196, 20, 240, 20, '#7A5230', 6) + Ln(234, 20, 234, y, NV, 1.6) + R(234 - 15, y, 30, 22, '#C9603A', { s: NV, w: 1.5 }) + Ln(214, 22, 178, 104, NV, 1.6);
    g += C(178, 114, [22, 16, 11][s.m], '#D9A441', NV, 2) + C(178, 114, 4, NV); for (let i = 0; i < s.b; i++) { const x = 16 + i * 36; g += R(x, 116, 27, 15, '#8E5A2A', { s: NV, w: 1.3, r: 5 }) + C(x + 29, 116, 6, '#8E5A2A', NV, 1.3) + [3, 9, 18, 24].map(k => Ln(x + k, 131, x + k, 142, NV, 2.4)).join('') + Ln(x + 28, 110, x + 33, 105, NV, 1.6); }
    g += Ln(8, 124, 158, 124, '#5B3A1E', 1.6, '3 3');
    return { f: [360, 170, g], n: ok ? `<b>Subiu!</b> Marcha ${m[0]}: a pedra leva ${fmt(Math.round(40 / m[2]))} minutos até o alto. Mais força, menos velocidade.` : `<b>Não sai do chão.</b> Estes bois, nesta marcha, erguem até ${fmt(f)} kg. Mude a marcha ou chame mais um.`, };
  });
  el.insertAdjacentHTML('beforeend', '<p class="muted">Modelo simplificado: cada boi puxa 60 kg de força, e a engrenagem multiplica por 12, 6 ou 3. O guindaste de Brunelleschi tinha três velocidades.</p>');
};
HW.persp20 = function (el) {
  cena(el, [{ id: 'x', r: 'Lado', a: 60, b: 300, v: 180, st: 5, fmt: v => v < 150 ? 'esquerda' : v > 210 ? 'direita' : 'centro' }, { id: 'y', r: 'Altura dos olhos', a: 20, b: 130, v: 70, st: 5, fmt: v => v < 50 ? 'gigante' : v > 100 ? 'criança' : 'adulto' }, { id: 'g', r: 'Linhas de ajuda', a: 0, b: 1, v: 1, fmt: v => v ? 'sim' : 'não' }], s => {
    const vx = s.x, vy = s.y, H = 190, P = (x, y, k) => [vx + (x - vx) * k, vy + (y - vy) * k], K = [1, .72, .54, .42, .34, .28]; let g = R(0, 0, 360, H, '#EAF1F8') + Pg([[0, 0], [360, 0], P(360, 0, .28), P(0, 0, .28)], '#F6EBD2') + Pg([[0, H], [360, H], P(360, H, .28), P(0, H, .28)], '#E3D2AE') + Pg([[0, 0], [0, H], P(0, H, .28), P(0, 0, .28)], '#EFE3CB') + Pg([[360, 0], [360, H], P(360, H, .28), P(360, 0, .28)], '#E8DABD');
    for (let x = 0; x <= 360; x += 45) { const a = P(x, H, 1), b = P(x, H, .28); g += Ln(a[0], a[1], b[0].toFixed(1), b[1].toFixed(1), '#B98A5A', 1.2); }
    K.forEach(k => { const a = P(0, H, k), b = P(360, H, k); g += Ln(a[0], a[1], b[0], b[1], '#B98A5A', 1.2); });
    [.85, .62, .47, .37].forEach(k => [0, 360].forEach(X => { const t = P(X, 0, k), b = P(X, H, k); g += Ln(t[0].toFixed(1), t[1].toFixed(1), b[0].toFixed(1), b[1].toFixed(1), '#8C6A46', 9 * k); }));
    const a = P(0, 0, .28), b = P(360, H, .28); g += R(a[0], a[1], b[0] - a[0], b[1] - a[1], '#CFE3F4', { s: NV, w: 1.5 });
    if (s.g) g += [[0, 0], [360, 0], [0, H], [360, H]].map(q => Ln(q[0], q[1], vx, vy, VM, 1.3, '5 4')).join('') + Ln(0, vy, 360, vy, AZ, 1.3, '2 4'); g += C(vx, vy, 5, VM, '#fff', 1.5);
    return { f: [360, H, g], n: `O <b>ponto de fuga</b> fica na altura dos olhos de quem vê. ` + (vy < 50 ? 'Bem alto: vemos muito chão, como um gigante.' : vy > 100 ? 'Bem baixo: o teto cresce, e a sala parece enorme. É o olhar de uma criança.' : 'Altura comum: chão e teto se equilibram.') + (vx < 150 ? ' Você está encostado na parede da esquerda.' : vx > 210 ? ' Você está encostado na parede da direita.' : '') };
  });
};
HW.dilema20 = function (el, p) {
  cena(el, [{ id: 'q', r: 'Caso', op: p.casos.map(x => x[0]), v: 0 }, { id: 'v', r: 'Seu peso', a: 0, b: 10, v: 5, fmt: v => v < 5 ? 'lado A' : v > 5 ? 'lado B' : 'em dúvida' }], s => {
    const c = p.casos[s.q], a = (s.v - 5) * 3.2 * Math.PI / 180, L = 120, dx = L * Math.cos(a), dy = L * Math.sin(a), pr = (x, y, t, k) => Ln(x, y, x - 24, y + 42, NV, 1.4) + Ln(x, y, x + 24, y + 42, NV, 1.4) + `<path d="M${x - 32} ${y + 42} Q${x} ${y + 66} ${x + 32} ${y + 42}Z" fill="${k}" stroke="${NV}" stroke-width="1.6"/>` + T(x, y + 56, t, { fs: 13, c: '#fff' });
    return { f: [360, 150, R(0, 0, 360, 150, '#F4F1E8') + Ln(180, 40, 180, 136, '#7A5230', 6) + Ln(148, 138, 212, 138, '#7A5230', 6) + Ln(180 - dx, 40 - dy, 180 + dx, 40 + dy, '#7A5230', 5) + C(180, 40, 6, '#D9A441', NV, 1.5) + pr(180 - dx, 40 - dy, 'A', AZ) + pr(180 + dx, 40 + dy, 'B', LR)], n: `<b>${c[1]}</b><br><b style="color:${AZ}">A.</b> ${c[2]}<br><b style="color:#B4570A">B.</b> ${c[3]}<br><span class="muted">Não há gabarito. Diga o seu lado e o argumento do outro que mais incomoda você.</span>` };
  });
};
HW.custo20 = function (el) {
  cena(el, [{ id: 'n', r: 'Cópias', a: 10, b: 300, v: 60, st: 10 }, { id: 'f', r: 'Preço dos tipos', a: 300, b: 2400, v: 1200, st: 100 }], s => {
    const mx = 4200, X = v => 44 + v / 300 * 300, Y = v => 142 - v / mx * 124, m = s.n * 14, p = s.f + s.n * 2, e = s.f / 12, l = (y0, k, c) => Ln(X(0), Y(y0), X(300), Y(y0 + 300 * k), c, 3.5); let g = R(0, 0, 360, 174, '#F4F1E8') + Ln(44, 142, 350, 142, NV, 1.6) + Ln(44, 142, 44, 12, NV, 1.6) + l(0, 14, VM) + l(s.f, 2, AZ) + Ln(X(s.n), 142, X(s.n), Y(Math.max(m, p)), LR, 1.6, '4 3') + C(X(s.n), Y(m), 5.5, VM, '#fff', 1.5) + C(X(s.n), Y(p), 5.5, AZ, '#fff', 1.5) + T(X(e), 158, fmt(Math.round(e)), { fs: 12, c: VD }) + C(X(e), Y(e * 14), 5, VD, '#fff', 1.5) + T(50, 24, 'custo', { a: 'start', fs: 12 }) + T(350, 170, 'cópias', { a: 'end', fs: 12 });
    return { f: [360, 174, g], n: `<b style="color:${VM}">À mão:</b> ${fmt(m)} moedas. <b style="color:${AZ}">Na prensa:</b> ${fmt(p)}. ` + (m < p ? 'Para tão poucas cópias, chame o copista.' : m == p ? 'Empate!' : `A prensa ganha: cada livro sai por ${fmt(Math.round(p / s.n * 10) / 10)}.`) + ` O empate é com ${fmt(Math.round(e))} cópias. <span class="muted">Valores inventados: 14 por cópia à mão, 2 na prensa.</span>` };
  });
};
HW.portas20 = function (el) {
  const D = ['Aprender a ler', 'Entrar na universidade', 'Assinar a obra', 'Votar na cidade', 'Dispor da própria vida'], L = [['Filho de banqueiro', [2, 2, 2, 2, 2], 'O “homem” dos livros humanistas costuma ser ele.'], ['Filha de nobre', [2, 0, 1, 0, 1], 'Sofonisba conseguiu assinar. O pai decidia o casamento.'], ['Aprendiz pobre', [1, 0, 1, 0, 1], 'Se virar mestre, talvez assine. Preso ao contrato da oficina por anos.'], ['Camponesa', [0, 0, 0, 0, 1], 'Sustentava a cidade com trigo e aluguel.'], ['Escravizado', [1, 0, 0, 0, 0], 'Juan Latino abriu quase todas estas portas. Foi exceção.'], ['Judeu de Florença', [2, 1, 1, 0, 1], 'Pádua aceitou alunos judeus em medicina. Podia ser expulso da cidade a qualquer mudança de governo.']], N = ['fechada', 'entreaberta', 'aberta'], K = ['#7A5230', LR, VD];
  cena(el, [{ id: 'l', r: 'Pessoa', op: L.map(x => x[0]), v: 0 }], s => {
    const d = L[s.l]; let g = R(0, 0, 360, 196, '#F4F1E8'); D.forEach((q, i) => { const y = 8 + i * 37, v = d[1][i]; g += R(10, y, 340, 32, '#fff', { r: 6 }) + R(18, y + 3, 20, 26, v ? '#CFE3F4' : K[0], { s: NV, w: 1.4 }) + (v == 1 ? Pg([[18, y + 3], [31, y + 7], [31, y + 25], [18, y + 29]], '#B98A5A', NV, 1.2) : v == 2 ? Pg([[18, y + 3], [23, y + 8], [23, y + 24], [18, y + 29]], '#B98A5A', NV, 1.2) : C(34, y + 17, 1.8, '#D9A441')) + T(48, y + 21, q, { a: 'start', fs: 13 }) + R(256, y + 6, 88, 20, K[v], { r: 10 }) + T(300, y + 20, N[v], { fs: 11.5, c: '#fff' }); });
    return { f: [360, 196, g], n: `<b>${d[0]}.</b> ${d[2]} <span class="muted">Resumo simplificado de cidades europeias entre 1450 e 1600.</span>` };
  });
};
