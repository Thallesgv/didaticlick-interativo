// DidatiClick · História H15: simulações próprias (rede, cem15, colheita, moinho, condicao, rotacao, roda)
HW.rede = function (el) {
  cena(el, [{ id: 'v', r: 'Vassalos do duque', a: 2, b: 8, v: 5 }, { id: 'c', r: 'Cavaleiros de cada um', a: 1, b: 8, v: 4 }, { id: 'f', r: 'Vassalos que faltam', a: 0, b: 4, v: 0 }], s => {
    const f = Math.min(s.f, s.v), w = 340 / s.v; let g = R(0, 0, 360, 180, '#F4F1E8') + C(180, 26, 15, '#F7821F', NV, 2) + T(202, 31, 'duque', { a: 'start' });
    for (let i = 0; i < s.v; i++) { const x = 10 + w * (i + .5), ok = i < s.v - f; g += Ln(180, 41, x, 82, ok ? NV : '#C3CAD8', ok ? 2 : 1.4, ok ? '' : '4 5') + C(x, 92, 10, ok ? AZ : '#D5DAE5', ok ? NV : '#C3CAD8', 1.6); for (let k = 0; k < s.c; k++) { const a = x + (k % 4 - 1.5) * Math.min(9, w / 4.6), b = 126 + Math.floor(k / 4) * 16; g += C(a, b, 4, ok ? VD : '#D5DAE5'); } }
    const n = (s.v - f) * (1 + s.c); return { f: [360, 180, g + T(180, 170, `azul: vassalos · verde: cavaleiros`, { fs: 12 })], n: `Vieram <b>${n}</b> combatentes de ${s.v * (1 + s.c)}. ` + (f ? `Cada vassalo que falta leva junto os seus ${s.c}. Os cavaleiros dele não juraram nada ao duque!` : 'Todos cumpriram o juramento. Aproveite: era raro.') };
  });
};
HW.cem15 = function (el) {
  const Q = [['Camponeses com lote', 41, '#8E5A2A', 'Os “vilões”: tinham lote, deviam dias de trabalho e não podiam ir embora.'], ['Com pouca terra', 32, '#D9A441', 'Uma horta, uma cabana. Trabalhavam na terra dos outros para completar.'], ['Livres', 14, '#1F7A5C', 'Podiam mudar de senhor ou vender a terra. Eram mais comuns no leste.'], ['Escravizados', 10, '#B4232A', 'Pertenciam ao senhor. Em poucas gerações, sumiram dos registros ingleses.'], ['Outros', 3, '#2457D6', 'Padres, moradores de cidade, artesãos.']];
  cena(el, [{ id: 'k', op: Q.map(q => q[0]), v: 0 }], s => {
    let g = R(0, 0, 360, 190, '#F4F1E8'), n = 0; Q.forEach((q, i) => { for (let j = 0; j < q[1]; j++, n++) { const x = 27 + n % 20 * 16.1, y = 26 + Math.floor(n / 20) * 34; g += `<g opacity="${i == s.k ? 1 : .22}">${C(x, y, 5, q[2])}<path d="M${x - 6} ${y + 18} q0 -12 6 -12 q6 0 6 12z" fill="${q[2]}"/></g>`; } });
    return { f: [360, 190, g], n: `<b>${Q[s.k][0]}: umas ${Q[s.k][1]} em cada 100 famílias.</b> ${Q[s.k][3]} <span class="muted">Valores aproximados.</span>` };
  });
};
HW.colheita = function (el) {
  cena(el, [{ id: 'r', r: 'Grãos por semente', a: 2, b: 8, v: 4 }, { id: 't', r: 'Parte do senhor', a: 0, b: 50, v: 20, st: 5, u: '%' }, { id: 'd', r: 'Dízimo', op: ['paga (10%)', 'não paga'], v: 0 }], s => {
    const tot = 10 * s.r, dz = s.d ? 0 : tot * .1, sr = tot * s.t / 100, se = 10, p = Math.max(0, tot - dz - sr - se), P = [['semente', se, '#8E5A2A'], ['Igreja', dz, '#7A4BB5'], ['senhor', sr, VM], ['família', p, VD]]; let x = 20, g = R(0, 0, 360, 170, '#F4F1E8') + T(180, 24, `Colheita: ${tot} sacos`, { fs: 14 }); const k = 320 / Math.max(tot, dz + sr + se + p);
    P.forEach(q => { g += R(x, 38, q[1] * k, 44, q[2], { s: '#fff' }); x += q[1] * k; });
    g += P.map((q, i) => R(24 + i % 2 * 166, 102 + Math.floor(i / 2) * 28, 14, 14, q[2], { r: 3 }) + T(44 + i % 2 * 166, 114 + Math.floor(i / 2) * 28, `${q[0]}: ${fmt(q[1])}`, { a: 'start', fs: 13 })).join('');
    return { f: [360, 170, g], n: `Foram semeados 10 sacos. Sobram <b>${fmt(p)}</b> para comer. ` + (p < 12 ? 'Fome antes da primavera! Alguém vai pedir emprestado e dever mais.' : p < 24 ? 'Dá para atravessar o inverno, com aperto.' : 'Sobra para vender na feira. Ano de sorte.') + ' <span class="muted">Modelo: a família precisa de uns 24 sacos.</span>' };
  });
};
HW.moinho = function (el) {
  cena(el, [{ id: 'k', r: 'Grão', a: 5, b: 100, v: 40, st: 5, u: 'kg' }, { id: 't', r: 'Taxa', op: ['1/16', '1/20', '1/24'], v: 0 }, { id: 'm', r: 'Onde moer', op: ['em casa, na mão', 'no moinho do senhor'], v: 0 }], s => {
    const q = [16, 20, 24][s.t], tx = s.m ? s.k / q : 0, h = s.m ? s.k / 60 : s.k / 4; let g = R(0, 0, 360, 160, '#EEF3E2');
    if (s.m) { for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + s.k / 40; g += Ln(76, 80, 76 + 56 * Math.cos(a), 80 + 56 * Math.sin(a), '#6B4A2A', 5); } g += C(76, 80, 44, 'none', '#6B4A2A', 5) + C(76, 80, 8, '#6B4A2A') + R(20, 138, 112, 10, '#7FB3D5'); } else g += `<ellipse cx="76" cy="100" rx="48" ry="17" fill="#A9A295" stroke="${NV}" stroke-width="2"/><ellipse cx="76" cy="84" rx="48" ry="17" fill="#C9C2B6" stroke="${NV}" stroke-width="2"/>` + C(76, 82, 6, NV) + Ln(108, 80, 108, 44, '#5B3A1E', 7);
    const H = Math.min(1, h / 25); g += T(160, 34, 'horas de trabalho', { a: 'start', fs: 12 }) + R(160, 42, 180, 18, '#fff', { s: '#C9BFA8', r: 4 }) + R(160, 42, 180 * H, 18, LR, { r: 4 }) + T(160, 92, 'farinha para você', { a: 'start', fs: 12 }) + R(160, 100, 180, 18, '#fff', { s: '#C9BFA8', r: 4 }) + R(160, 100, 180 * (s.k - tx) / 100, 18, VD, { r: 4 }) + R(160 + 180 * (s.k - tx) / 100, 100, 180 * tx / 100, 18, VM);
    return { f: [360, 160, g], n: s.m ? `Pronto em cerca de <b>${fmt(Math.max(1, Math.round(h * 60)))} minutos</b>, fora a fila. O senhor fica com <b>${fmt(Math.round(tx * 10) / 10)} kg</b>.` : `Umas <b>${fmt(Math.round(h * 10) / 10)} horas</b> girando pedra. Nada de taxa. Mas, em Saint Albans, era proibido!` + ' <span class="muted">Ritmos aproximados.</span>' };
  });
};
HW.condicao = function (el) {
  const N = ['escravizado em Roma', 'servo medieval', 'trabalhador livre'], P = ['Pode sair?', 'Pode ser vendido?', 'Tem lote?', 'Pode casar?'], A = [[0, 'Não. Fugir era crime, com castigo duro.', 'Não sem licença. Muitos fugiam para as cidades.', 'Sim. Às vezes, saía por falta de trabalho.'], [1, 'Sim, como coisa, até longe da família.', 'Não sozinho. Quando a terra mudava de dono, ele ficava nela.', 'Não.'], [2, 'Em geral, não. Alguns juntavam dinheiro e compravam a liberdade.', 'Sim, e o passava aos filhos, pagando taxa.', 'Depende: podia ter, alugar ou não ter nada.'], [3, 'A lei não reconhecia o casamento.', 'Sim, mas pagava se a noiva fosse de outra aldeia.', 'Sim.']], V = [[0, 0, 2], [2, 1, 0], [0, 2, 1], [0, 1, 2]];
  cena(el, [{ id: 'c', r: 'Condição', op: N, v: 0 }, { id: 'p', r: 'Pergunta', op: P, v: 0 }], s => {
    const cor = (p, c) => { const k = p == 1 ? 2 - V[p][c] : V[p][c]; return [VM, LR, VD][k]; }; let g = R(0, 0, 360, 170, '#F4F1E8');
    N.forEach((n, i) => g += T(170 + i * 72, 22, n.split(' ')[0], { fs: 11, c: i == s.c ? NV : '#6B7686' }));
    P.forEach((q, j) => { g += T(12, 54 + j * 34, q, { a: 'start', fs: 12, c: j == s.p ? NV : '#6B7686' }); N.forEach((n, i) => { const on = i == s.c && j == s.p; g += C(170 + i * 72, 50 + j * 34, on ? 13 : 9, cor(j, i), on ? NV : '#fff', on ? 3 : 1.5); }); });
    return { f: [360, 170, g], n: `<b>${P[s.p]}</b> ${A[s.p][s.c + 1]} <span class="muted">Verde: mais direitos. Vermelho: menos. Variava com a época e o lugar.</span>` };
  });
};
HW.rotacao = function (el) {
  cena(el, [{ id: 'n', r: 'Sistema', op: ['dois campos', 'três campos'], v: 1 }, { id: 'a', r: 'Ano', a: 1, b: 6, v: 1 }, { id: 'h', r: 'Terra da aldeia', a: 60, b: 300, v: 180, st: 30, u: 'ha' }], s => {
    const k = s.n + 2, U = s.n ? [['cereal de inverno', '#E3C56B'], ['cereal ou fava', '#8DB35A'], ['descanso', '#B98F5A']] : [['cereal', '#E3C56B'], ['descanso', '#B98F5A']], w = 336 / k; let g = R(0, 0, 360, 150, '#EEF3E2');
    for (let i = 0; i < k; i++) { const u = U[(i + s.a - 1) % k], x = 12 + i * w; g += R(x, 14, w - 6, 100, u[1], { s: NV, w: 1.5, r: 5 }); const d = u[0] == 'descanso'; for (let r = 0; r < 4; r++)for (let c = 0; c < 6; c++) { const a = x + 14 + c * (w - 34) / 5, b = 34 + r * 20; g += d ? (r % 2 == 0 && c % 3 == 1 ? `<ellipse cx="${a}" cy="${b}" rx="8" ry="5" fill="#fff" stroke="${NV}"/>` + C(a + 8, b - 2, 3, NV) : '') : Ln(a, b + 6, a, b - 6, '#5E7A2A', 2) + C(a, b - 7, 2.6, u[1] == '#E3C56B' ? '#A8641A' : '#3F7A44'); } g += T(x + w / 2 - 3, 134, u[0], { fs: 12 }); }
    const pl = Math.round(s.h * (k - 1) / k); return { f: [360, 150, g], n: `Ano ${s.a}: planta-se em <b>${pl} hectares</b> e descansam ${s.h - pl}. ` + (s.n ? `Com dois campos seriam ${s.h / 2}. E, com duas colheitas no ano, uma pode salvar a outra.` : `Com três campos seriam ${Math.round(s.h * 2 / 3)}.`) + ' Os bichos adubam o campo que descansa.' };
  });
};
HW.roda = function (el) {
  cena(el, [{ id: 'p', r: 'Pessoas na roda', a: 1, b: 3, v: 1 }, { id: 'd', r: 'Largura da roda', a: 2, b: 5, v: 4, u: 'm' }, { id: 'c', r: 'Bloco', a: 100, b: 1500, v: 400, st: 50, u: 'kg' }], s => {
    const m = s.d / .3, F = Math.round(s.p * 40 * m / 10) * 10, ok = F >= s.c, r = 14 + s.d * 10, y = ok ? 40 : 128, L = 14 + Math.sqrt(s.c) * .75; let g = R(0, 0, 360, 180, '#DCEBF7') + R(0, 156, 360, 24, '#C9B27A') + C(94, 152 - r, r, '#F0E6CC', '#6B4A2A', 6);
    for (let i = 0; i < 10; i++)g += Ln(94, 152 - r, 94 + r * .94 * Math.cos(i * .628), 152 - r + r * .94 * Math.sin(i * .628), '#C9A779', 2);
    g += C(94, 152 - r, 6, '#6B4A2A'); for (let i = 0; i < s.p; i++) { const x = 94 + (i - (s.p - 1) / 2) * 13; g += C(x, 121, 5, '#E9C9A6', NV, 1.2) + `<path d="M${x - 5} 146 L${x - 3.5} 127 H${x + 3.5} L${x + 5} 146Z" fill="${AZ}" stroke="${NV}"/>`; }
    g += Ln(94, 152 - r, 262, 20, '#5B3A1E', 6) + Ln(262, 20, 262, y, '#8A6A2E', 2.4) + R(262 - L / 2, y, L, L * .7, '#A9A295', { s: NV, w: 2, r: 2 }) + T(262, Math.min(174, y + L * .7 + 15), s.c + ' kg', { fs: 12 });
    return { f: [360, 180, g], n: ok ? `Sobe! A roda aguentaria até <b>${fmt(F)} kg</b>. Para subir 5 m, é preciso andar uns <b>${Math.round(5 * m)} m</b> lá dentro.` : `Não sai do chão. Com essa roda, o limite é <b>${fmt(F)} kg</b>. Chame mais gente ou aumente a roda.` + ' <span class="muted">Modelo sem atrito, eixo de 30 cm.</span>' };
  });
};
