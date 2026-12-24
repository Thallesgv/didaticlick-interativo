// DidatiClick · História H26: simulações próprias (engenho26, mapa26, transicao26, denuncia26, imposto26, semana26, favor26, cubos26, dilema26)
HW.engenho26 = function (el) {
  cena(el, [{ id: 'f', r: 'Força', op: ['bois', 'água'], v: 1 }, { id: 'c', r: 'Carros de cana', a: 5, b: 40, v: 28 }, { id: 'l', r: 'Lenha', a: 0, b: 30, v: 25, u: 'carros' }], s => {
    const cap = s.f ? 30 : 16, mo = Math.min(s.c, cap), co = Math.min(mo, s.l), az = s.c - mo, pe = mo - co, p = co * 2; let g = R(0, 0, 360, 160, '#F4F1E8');
    const barra = (i, t, v, c) => T(108, 28 + i * 34, t, { a: 'end', fs: 12.5 }) + R(116, 13 + i * 34, 200, 22, '#fff', { r: 4, s: '#CBD3DE', w: 1 }) + R(116, 13 + i * 34, 5 * v, 22, c, { r: 4 }) + T(336, 29 + i * 34, v + '', { fs: 13 });
    g += barra(0, 'cana cortada', s.c, '#6FA24A') + barra(1, 'moída a tempo', mo, '#D9A441') + barra(2, 'caldo cozido', co, '#F0781E') + T(108, 130, 'pães', { a: 'end', fs: 12.5 }); for (let i = 0; i < Math.ceil(p / 4); i++) g += `<path d="M${118 + i * 14} 142 l4 -20 q1.500 -3 3 0 l4 20z" fill="#fff" stroke="${NV}" stroke-width="1.1"/>`;
    return { f: [360, 160, g], n: `Saem <b>${p} pães</b> de açúcar em 24 horas. ` + (az ? `${az} carros de cana azedaram: a moenda não deu conta. ` : '') + (pe ? `Faltou lenha para o caldo de ${pe} carros. ` : '') + (!az && !pe ? 'Nada perdido. O mestre sorri; quem trabalhou a noite toda, não.' : 'Tudo precisa andar no mesmo passo.') + ' <span class="muted">Modelo: moenda de água até 30 carros por dia; de bois, 16; um carro de lenha por carro de cana. Cada pão desenhado vale 4.</span>' };
  });
};
HW.mapa26 = function (el, p) {
  const D = [['1570', 23, 18, 60], ['1583', 66, 36, 115], ['1612', 90, 50, 192], ['1629', 150, 80, 350]];
  cena(el, [{ id: 'k', r: 'Ano', op: D.map(x => x[0]), v: 0 }], s => {
    const d = D[s.k], o = d[3] - d[1] - d[2], B = (q, n, c) => C(q[0], q[1], Math.sqrt(n) * 2.7, c, NV, 1.2, .8); let g = '<g transform="translate(40,0)">' + p.base; p.ou.forEach(q => { g += C(q[0], q[1], Math.sqrt(o / 5) * 2.7, '#8CB8E0', NV, 1); });
    g += `<g opacity=".88">` + B(p.pe, d[1], '#F0781E') + B(p.ba, d[2], '#D9A441') + '</g>' + T(p.pe[0], p.pe[1] + 4, d[1] + '', { fs: 13 }) + T(p.ba[0], p.ba[1] + 4, d[2] + '', { fs: 13 }) + T(p.pe[0] - 38, p.pe[1] + 4, 'Pernambuco', { fs: 12, a: 'end' }) + T(p.ba[0] - 32, p.ba[1] + 4, 'Bahia', { fs: 12, a: 'end' });
    return { f: [340, p.h, g + '</g>'], n: `<b>${d[0]}: ${s.k == 3 ? 'cerca de ' : ''}${d[3]} engenhos.</b> Pernambuco tem ${Math.round(d[1] / d[3] * 100)}%; a Bahia, ${Math.round(d[2] / d[3] * 100)}%. Os outros ${o} se espalham pelo resto da costa. ` + ['Trabalho quase todo indígena.', 'Quase o dobro em treze anos.', 'Repare: nenhum longe do mar.', 'No ano seguinte, os holandeses atacam Pernambuco. Agora se sabe por quê.'][s.k] + ' <span class="muted">Contagens de cronistas da época. Os círculos azuis dividem o resto em partes iguais, só para ver.</span>' };
  });
};
HW.transicao26 = function (el) {
  const D = [['1574', 7, 'Quase todos indígenas, capturados ou “comprados”. Muitos não aguentam as epidemias.'], ['1591', 37, 'Os dois grupos trabalham juntos. Africanos aparecem mais nos serviços técnicos, perto da caldeira.'], ['1638', 100, 'Só africanos e filhos deles. O tráfico virou máquina.']];
  cena(el, [{ id: 'k', r: 'Ano', op: D.map(x => x[0]), v: 0 }], s => {
    const d = D[s.k]; let g = R(0, 0, 360, 150, '#F4F1E8'); for (let i = 0; i < 100; i++) { const x = 22 + (i % 20) * 16.6, y = 20 + Math.floor(i / 20) * 27, a = i < d[1], c = a ? '#6B4028' : '#D98A4A'; g += C(x, y, 4.6, c, NV, 1) + `<path d="M${x - 5} ${y + 16} L${x - 3} ${y + 5} H${x + 3} L${x + 5} ${y + 16}Z" fill="${c}" stroke="${NV}" stroke-width="1"/>`; }
    return { f: [360, 150, g], n: `<b>${d[0]}.</b> De cada 100 escravizados, <b>${d[1]}</b> ${d[1] == 100 ? 'eram africanos ou descendentes' : `eram africanos e <b>${100 - d[1]}</b>, indígenas`}. ${d[2]} <span class="muted">Engenho Sergipe do Conde, Bahia. Marrom-escuro: africanos. Laranja: indígenas.</span>` };
  });
};
HW.denuncia26 = function (el) {
  cena(el, [{ id: 'k', r: 'Nomes por pessoa', a: 0, b: 4, v: 2 }, { id: 'n', r: 'Rodadas', a: 1, b: 4, v: 1 }], s => {
    let g = R(0, 0, 360, 180, '#F4F1E8'), prev = [[180, 18]], tot = 0; const pts = [[180, 18, 0]];
    for (let r = 1; r <= s.n; r++) { const q = s.k ** r, cur = []; for (let i = 0; i < q; i++) { const x = 180 + (i - (q - 1) / 2) * Math.min(60, 344 / q), y = 18 + r * 38, pa = prev[Math.floor(i / s.k)]; g += Ln(pa[0], pa[1], x, y, '#B9A98A', 1); cur.push([x, y]); pts.push([x, y, r]); } tot += q; prev = cur; if (!q) break; }
    pts.forEach(p => { g += C(p[0], p[1], p[2] == 4 && s.k > 3 ? 1.6 : p[2] > 2 && s.k > 2 ? 2.6 : 5.5, p[2] ? LR : NV, NV, .8); });
    return { f: [360, 180, g], n: s.k == 0 ? '<b>Silêncio.</b> Ninguém entrega ninguém. A visita acaba logo.' : `Depois de ${s.n} ${s.n > 1 ? 'rodadas' : 'rodada'}: <b>${tot} ${tot > 1 ? 'pessoas denunciadas' : 'pessoa denunciada'}</b>. ` + (tot > 200 ? 'Numa vila como Olinda, já é boa parte dos adultos.' : s.k == 1 ? 'Um fio fino que não para.' : 'Cada medo puxa outros medos.') + ' <span class="muted">Modelo: todos falam e ninguém é citado duas vezes.</span>' };
  });
};
HW.imposto26 = function (el) {
  cena(el, [{ id: 'i', r: 'Imposto', a: 0, b: 100, v: 40, st: 10, u: '%' }, { id: 'v', r: 'Preço do vinho', a: 10, b: 30, v: 20, st: 2 }, { id: 'f', r: 'Fiscais', op: ['poucos', 'muitos'], v: 0 }], s => {
    const base = 8, p = base * (1 + s.i / 100), leg = Math.max(0, Math.min(1, (s.v - p) / 14)), fuga = Math.min(1, s.i / 100 * (s.f ? .5 : 1.1)), L = Math.round(100 * leg * (1 - fuga)), K = Math.round(100 * leg * fuga + (s.i > 50 && !s.f ? 5 : 0)), V = Math.max(0, 100 - L - K), arr = Math.round(L * base * s.i / 100), ra = Math.round(Math.min(100, s.i * .8 + (s.f ? 22 : 0) * (s.i > 0))); let g = R(0, 0, 360, 146, '#F4F1E8');
    [['cachaça com imposto', L, '#1F7A5C'], ['cachaça escondida', K, '#7A4BB5'], ['vinho do reino', V, '#B4232A'], ['raiva', ra, '#F0781E']].forEach((b, i) => { g += T(138, 27 + i * 33, b[0], { a: 'end', fs: 12 }) + R(146, 12 + i * 33, 170, 21, '#fff', { r: 4, s: '#CBD3DE', w: 1 }) + R(146, 12 + i * 33, 1.7 * b[1], 21, b[2], { r: 4 }) + T(338, 28 + i * 33, b[1] + '', { fs: 13 }); });
    return { f: [360, 146, g], n: `O governo arrecada <b>${arr}</b>. ` + (ra >= 70 ? '<b>Barcos na baía!</b> A raiva passou do ponto.' : ra >= 40 ? 'Conversas baixas na fazenda dos Barbalho.' : 'Resmungos, nada mais.') + (K > L ? ' Mais gente vende escondido do que às claras.' : '') + ' <span class="muted">Números inventados, em partes de 100 bebedores, para ver a lógica.</span>' };
  });
};
HW.semana26 = function (el) {
  cena(el, [{ id: 'd', r: 'Sexta e sábado livres', op: ['não', 'sim'], v: 0 }, { id: 'c', r: 'Cota de cana', op: ['6 mãos', '5 mãos'], v: 0 }, { id: 'r', r: 'Rede e canoa', op: ['não', 'sim'], v: 0 }], s => {
    const N = ['seg', 'ter', 'qua', 'qui', 'sex', 'sáb', 'dom'], h = s.c ? 12.5 : 15; let liv = 0, g = R(0, 0, 360, 168, '#F4F1E8');
    N.forEach((n, i) => { const f = i == 6 || (s.d && i > 3), t = f ? 0 : h, so = 6, l = 24 - t - so; liv += l; const x = 14 + i * 48, H = 5.4; g += T(x + 21, 16, n, { fs: 12.5 }) + R(x, 22, 42, so * H, '#26375F') + R(x, 22 + so * H, 42, t * H, '#B4232A') + R(x, 22 + (so + t) * H, 42, l * H, s.r && f ? '#2F9FB5' : '#6FA24A') + R(x, 22, 42, 24 * H, 'none', { s: NV, w: 1.2 }); });
    const ant = 6 * 3 + 18; return { f: [360, 168, g], n: `Horas para si na semana: <b>${fmt(liv)}</b>` + (liv > ant ? `, contra ${ant} antes.` : '.') + ' ' + (s.d && s.c && s.r ? 'Tudo aceito: dá para plantar, pescar, vender, cantar. O senhor não cumpriu.' : s.d ? 'Com dois dias, uma roça vira comércio.' : s.c ? 'Uma mão a menos por dia: mais fôlego.' : 'Quase nada, e cansado.') + (s.r ? ' A pesca melhora a comida.' : '') + ' <span class="muted">Azul-escuro: sono. Vermelho: trabalho. Verde: tempo próprio. Azul: pesca e roça. Horas supostas.</span>' };
  });
};
HW.favor26 = function (el) {
  const F = []; for (let i = 0; i < 24; i++) F.push({ v: [3, 9, 6, 8, 2, 5, 10, 4, 6, 8, 1, 7, 5, 3, 9, 6, 2, 8, 4, 7, 3, 10, 6, 5][i], a: [0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 1][i], p: [1, 1, 1, 0, 0, 1, 1, 0, 1, 1, 0, 1, 1, 1, 0, 1, 0, 1, 0, 1, 0, 1, 1, 0][i] });
  cena(el, [{ id: 'm', r: 'Regra', op: ['favor de um chefe', '8 filhos ou mais', 'todos os que precisam'], v: 0 }], s => {
    let g = R(0, 0, 360, 176, '#F4F1E8'), r = 0, np = 0, er = 0; F.forEach((f, i) => { const x = 28 + (i % 8) * 43.500, y = 38 + Math.floor(i / 8) * 54, ok = s.m == 0 ? f.a : s.m == 1 ? f.v >= 8 : f.p; r += ok; np += f.p; er += f.p && !ok ? 1 : 0; g += R(x - 16, y - 12, 32, 26, ok ? '#F6C445' : '#E6E2D2', { s: NV, w: 1.3 }) + Pg([[x - 20, y - 11], [x, y - 27], [x + 20, y - 11]], f.p ? '#B4232A' : '#8E9AA8', NV, 1.2) + T(x, y + 6, f.v + '', { fs: 13 }); });
    return { f: [360, 176, g], n: `Recebem <b>${r} famílias</b>. De ${np} que precisam, <b>${er}</b> ficam sem nada. ` + ['Recebe quem é amigo, afilhado ou eleitor. E fica devendo.', 'Regra clara, igual para todos. Mas foi ela que negou o abono a Luzia: 6 filhos vivos.', 'Custa mais e exige conferir. Ninguém precisa agradecer: pode cobrar.'][s.m] + ' <span class="muted">Telhado vermelho: família que precisa. Amarelo: recebeu. Número: filhos vivos. Exemplo inventado.</span>' };
  });
};
HW.cubos26 = function (el) {
  cena(el, [{ id: 'l', r: 'Latas de refrigerante', a: 0, b: 4, v: 1 }, { id: 's', r: 'Sucos de caixinha', a: 0, b: 4, v: 0 }, { id: 'c', r: 'Colheres no café', a: 0, b: 10, v: 2 }, { id: 'b', r: 'Bolachas recheadas', a: 0, b: 12, v: 3 }], s => {
    const t = s.l * 37 + s.s * 20 + s.c * 5 + s.b * 5, n = Math.round(t / 5); let g = R(0, 0, 360, 146, '#F4F1E8'); const cols = 20; for (let i = 0; i < Math.min(n, 80); i++) g += R(18 + (i % cols) * 16.400, 14 + Math.floor(i / cols) * 24, 13.500, 13.500, '#fff', { s: i < 5 ? VD : i < 10 ? LR : VM, w: 2.4, r: 2 });
    g += R(18, 116, 13, 13, '#fff', { s: VD, w: 2.4, r: 2 }) + T(38, 127, 'ideal', { a: 'start', fs: 12 }) + R(110, 116, 13, 13, '#fff', { s: LR, w: 2.4, r: 2 }) + T(130, 127, 'até o limite', { a: 'start', fs: 12 }) + R(238, 116, 13, 13, '#fff', { s: VM, w: 2.4, r: 2 }) + T(258, 127, 'passou', { a: 'start', fs: 12 });
    return { f: [360, 146, g], n: `<b>${t} gramas</b>, uns ${n} cubos de 5 g. ` + (t <= 25 ? 'Dentro do ideal.' : t <= 50 ? 'Dentro do limite, acima do ideal.' : `É ${fmt(Math.round(t / 5) / 10)} vezes o limite de 50 g.`) + (n > 80 ? ' Nem coube no desenho!' : '') + ' <span class="muted">Valores médios: lata 37 g, caixinha 20 g, colher 5 g, bolacha 5 g. Olhe o rótulo do seu.</span>' };
  });
};
HW.dilema26 = function (el, p) {
  cena(el, [{ id: 'q', r: 'Caso', op: p.casos.map(x => x[0]), v: 0 }, { id: 'v', r: 'Seu peso', a: 0, b: 10, v: 5, fmt: v => v < 5 ? 'lado A' : v > 5 ? 'lado B' : 'em dúvida' }], s => {
    const c = p.casos[s.q], a = (s.v - 5) * 3.2 * Math.PI / 180, L = 120, dx = L * Math.cos(a), dy = L * Math.sin(a), pr = (x, y, t, k) => Ln(x, y, x - 24, y + 42, NV, 1.4) + Ln(x, y, x + 24, y + 42, NV, 1.4) + `<path d="M${x - 32} ${y + 42} Q${x} ${y + 66} ${x + 32} ${y + 42}Z" fill="${k}" stroke="${NV}" stroke-width="1.6"/>` + T(x, y + 56, t, { fs: 13, c: '#fff' });
    return { f: [360, 150, R(0, 0, 360, 150, '#F4F1E8') + Ln(180, 40, 180, 136, '#7A5230', 6) + Ln(148, 138, 212, 138, '#7A5230', 6) + Ln(180 - dx, 40 - dy, 180 + dx, 40 + dy, '#7A5230', 5) + C(180, 40, 6, '#D9A441', NV, 1.5) + pr(180 - dx, 40 - dy, 'A', AZ) + pr(180 + dx, 40 + dy, 'B', LR)], n: `<b>${c[1]}</b><br><b style="color:${AZ}">A.</b> ${c[2]}<br><b style="color:#B4570A">B.</b> ${c[3]}<br><span class="muted">Não há gabarito. Diga o seu lado e o argumento do outro que mais incomoda você.</span>` };
  });
};
