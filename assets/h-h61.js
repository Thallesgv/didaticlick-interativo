// DidatiClick · História H61: simulações próprias (terra61, conta61, pardal61, papel61, carga61, aula61, periodo61, pacto61, dilema61)
const gente61 = (x, y, c, h, k, p) => C(x, y - 42 * h, 8 * h, p || '#E8B98C', NV, 1.2) + `<path d="M${x - 8 * h} ${y - 43 * h} a${8 * h} ${8 * h} 0 0 1 ${16 * h} 0z" fill="${k || '#1C120B'}"/><path d="M${x - 11 * h} ${y} L${x - 8 * h} ${y - 34 * h} H${x + 8 * h} L${x + 11 * h} ${y}Z" fill="${c}" stroke="${NV}" stroke-width="1.2"/>`;

HW.terra61 = function (el) {
  cena(el, [{ id: 'd', r: 'Campos do dono', a: 0, b: 90, v: 60, st: 10 }, { id: 'a', r: 'Aluguel', a: 0, b: 70, v: 50, st: 10, fmt: v => v + '%' }], s => {
    const cada = 100 / 99, prop = (100 - s.d) / 99, arr = s.d / 99, come = Math.round((prop + arr * (1 - s.a / 100)) / cada * 100), dono = Math.round(s.d * s.a / 100); let g = R(0, 0, 360, 160, '#EAF1E2');
    for (let i = 0; i < 100; i++) g += R(12 + (i % 10) * 15, 6 + Math.floor(i / 10) * 15, 14, 14, i < s.d ? '#C2562E' : '#8FBF6A', { s: '#fff', w: 1 });
    g += R(178, 14, 14, 14, '#C2562E') + T(198, 26, 'de um dono', { fs: 11.5, a: 'start' }) + R(178, 34, 14, 14, '#8FBF6A') + T(198, 46, 'das 99 famílias', { fs: 11.5, a: 'start' }) + T(262, 78, 'cada família fica com', { fs: 11 }) + R(186, 88, 152, 16, '#fff', { s: NV, w: 1.2 }) + R(186, 88, 1.52 * come, 16, come < 60 ? VM : VD) + T(262, 126, come + '% da colheita', { fs: 14, c: come < 60 ? VM : VD }) + T(262, 148, 'o dono recebe ' + dono + ' campos de arroz', { fs: 10.5 });
    return { f: [360, 160, g], n: (s.d == 0 ? '<b>Terra repartida.</b> Todos têm um campo. É pequeno, e ninguém ao lado cobra.' : dono >= 30 ? '<b>Uma casa come por muitas.</b> Num ano ruim, pede-se arroz emprestado a quem o levou.' : s.a == 0 ? '<b>Um dono que não cobra.</b> Procure outro igual.' : '<b>Dá para viver.</b> Se não chover demais, nem de menos.') + ' <span class="muted">Aldeia inventada: cem famílias, cem campos iguais, uma delas dona.</span>' };
  });
};

HW.conta61 = function (el) {
  const D = [12500, 10000, 6000];
  cena(el, [{ id: 'd', r: 'Distância', op: ['12 500 km', '10 000 km', '6 000 km'], v: 1 }, { id: 'p', r: 'Dias parados', a: 0, b: 200, v: 40, st: 20 }], s => {
    const n = 368 - s.p, k = D[s.d] / n, h = k / 4; let g = R(0, 0, 360, 140, '#DCE6EE') + `<path d="M0 104 L60 50 L104 88 L160 26 L216 84 L268 44 L360 100 V140 H0Z" fill="#9AA88F" stroke="${NV}" stroke-width="1.2"/><path d="M160 26 L146 42 L158 46 L166 40 L176 45Z M60 50 L48 62 L62 64 L71 60Z" fill="#fff"/>` + R(0, 116, 360, 24, '#B7A27E');
    for (let i = 0; i < 6; i++) g += gente61(30 + i * 30, 130, '#6E7A8A', .72, '#3E4654'); g += R(222, 6, 130, 60, '#fff', { s: NV, w: 1.2, r: 6 }) + T(287, 24, 'por dia de marcha', { fs: 10.5 }) + T(287, 46, fmt(Math.round(k * 10) / 10) + ' km', { fs: 19, c: k > 40 ? VM : AZ }) + T(287, 60, 'umas ' + fmt(Math.round(h * 10) / 10) + ' h andando', { fs: 10 });
    return { f: [360, 140, g], n: (k > 45 ? '<b>Mais que uma maratona por dia.</b> Com fome, com rio, com tiro. Desconfie da distância ou dos descansos.' : k > 27 ? '<b>Possível e terrível.</b> Quem para para tirar uma pedra do sapato perde o grupo. Sapato é modo de dizer.' : '<b>Uma caminhada longa.</b> Todos os dias, por um ano.') + ' <span class="muted">Mao falava em 12 500 km. Dois ingleses refizeram o caminho e acharam cerca de 6 000. Conta com 4 km por hora.</span>' };
  });
};

HW.pardal61 = function (el) {
  cena(el, [{ id: 'm', r: 'Pardais mortos', a: 0, b: 100, v: 80, st: 10, fmt: v => v + '%' }, { id: 'a', r: 'Anos depois', a: 0, b: 3, v: 1 }, { id: 'c', r: 'Tempo', op: ['bom', 'seca'], v: 0 }], s => {
    const f = s.m / 100, gaf = Math.round(4 + 76 * f * s.a / 3), grao = s.a == 0 ? 0 : 5 * f, col = Math.max(8, Math.round((100 + grao - gaf * .6 + 2.4) * (s.c ? .7 : 1))), viv = Math.round(10 * (1 - f)); let g = R(0, 0, 360, 140, s.c ? '#F1E3BE' : '#D8EAF2') + R(0, 100, 250, 40, s.c ? '#B99B62' : '#8E7A48');
    for (let i = 0; i < 24; i++) { const x = 8 + i * 10, h = 10 + col * .26 + (i % 3) * 3; g += Ln(x, 104, x + (i % 2 ? 2 : -2), 104 - h, s.c ? '#B0903A' : '#6E9E3F', 2) + (col > 45 ? C(x + (i % 2 ? 2 : -2), 102 - h, 2.6, '#E3BC4A', NV, .5) : ''); }
    for (let i = 0; i < viv; i++) { const x = 16 + i * 23, y = 14 + (i % 3) * 11; g += `<path d="M${x} ${y} q5 -6 11 0 l5 -2 l-3 5 q-8 6 -13 -3z" fill="#8E6338" stroke="${NV}" stroke-width=".8"/>`; } for (let i = 0; i < Math.round(gaf / 3); i++) { const x = 8 + (i * 37) % 236, y = 108 + (i * 17) % 26; g += `<path d="M${x} ${y} h7 l3 -4 l1 4 l-3 2 h-8z" fill="#7BC043" stroke="${NV}" stroke-width=".6"/>`; }
    g += R(276, 20, 30, 92, '#fff', { s: NV, w: 1.4 }) + R(276, 112 - Math.min(92, col * .85), 30, Math.min(92, col * .85), col < 60 ? VM : VD) + Ln(270, 27, 312, 27, NV, 1.6, '4 3') + T(332, 31, 'normal', { fs: 10 }) + T(291, 130, 'colheita ' + col, { fs: 12 });
    return { f: [360, 140, g], n: (s.a == 0 ? '<b>Silêncio no campo.</b> Contam os pássaros mortos e batem palmas.' : f == 0 ? '<b>Os pardais comem um pouco do grão.</b> E comem os gafanhotos, sem que ninguém lhes agradeça.' : col < 60 ? '<b>O campo ficou para os gafanhotos.</b> Em 1960 pararam de matar pardais e escolheram outro inimigo: o percevejo.' : '<b>Sobra algum grão, por enquanto.</b> Olhe para baixo das folhas.') + ' <span class="muted">Modelo inventado. Na fome de verdade pesaram mais as ordens, o grão levado e a mentira.</span>' };
  });
};

HW.papel61 = function (el) {
  const N = ['colheita', 'aldeia', 'comuna', 'distrito', 'província', 'capital'];
  cena(el, [{ id: 'e', r: 'Cada chefe aumenta', a: 0, b: 60, v: 30, st: 5, fmt: v => v + '%' }, { id: 'p', r: 'Parte do Estado', a: 10, b: 50, v: 25, st: 5, fmt: v => v + '%' }], s => {
    const V = N.map((_, i) => 100 * Math.pow(1 + s.e / 100, i)), leva = Math.min(100, V[5] * s.p / 100), fica = Math.round(100 - leva), M = Math.max(200, V[5]); let g = R(0, 0, 360, 150, '#F4F1E8');
    V.forEach((v, i) => { const x = 10 + i * 57, h = v / M * 92; g += R(x + 6, 118 - h, 38, h, i ? '#E3BC4A' : '#8FBF6A', { s: NV, w: 1.2 }) + T(x + 25, 112 - h, fmt(Math.round(v)), { fs: 11 }) + T(x + 25, 132, N[i], { fs: 10.5 }); });
    return { f: [360, 150, g], n: (s.e == 0 ? '<b>Ninguém mente.</b> ' : `A capital lê <b>${fmt(Math.round(V[5]))}</b>. Havia 100. `) + `O Estado leva ${fmt(Math.round(leva))} e deixa <b>${fica}</b>. ` + (fica <= 0 ? 'Levam até a semente. Os depósitos estão cheios, e há guardas na porta.' : fica < 50 ? 'Come-se casca. Nos jornais, a safra é recorde.' : 'A aldeia aperta o cinto e passa o inverno.') + ' <span class="muted">Modelo inventado: cinco relatórios, um em cima do outro.</span>' };
  });
};

HW.carga61 = function (el) {
  cena(el, [{ id: 'g', r: 'Pessoas', a: 0, b: 90, v: 82 }, { id: 'c', r: 'Combustível', a: 1, b: 8, v: 6, fmt: v => v + ' t' }, { id: 'm', r: 'Mar', op: ['calmo', 'bravo'], v: 1 }], s => {
    const t = s.g * .08 + s.c + 1.5, bor = Math.round(Math.max(0, 120 - t * 5.2)), onda = [20, 55][s.m], agua = onda > bor, atraso = Math.round(Math.max(0, (t - 6) * .16 + s.m * .8) * 10) / 10, pane = s.c < 4 + s.m, y = 100 - bor * .36; let g = R(0, 0, 360, 140, s.m ? '#8A99AB' : '#DCECF5') + `<path d="M70 ${y} H286 L262 ${y + 46} H92Z" fill="#fff" stroke="${NV}" stroke-width="2"/>` + R(140, y - 26, 80, 26, '#F3EBDA', { s: NV, w: 1.4, r: 4 });
    const n = Math.min(30, Math.ceil(s.g / 3)); for (let i = 0; i < n; i++) g += C(i > 14 ? 143 + ((i - 15) % 8) * 10.5 : 80 + i * 14, y - (i > 22 ? 40 : i > 14 ? 31 : 5), 5, ['#E8B98C', '#A9713F', '#EFCFA8'][i % 3], NV, .8); const a = s.m ? 9 : 3; let d = 'M0 104'; for (let i = 0; i < 9; i++) d += ` q10 ${-a * 2} 20 0 t20 0`; g += `<path d="${d} V140 H0Z" fill="#2F6F8F" fill-opacity=".9" stroke="${NV}" stroke-width="1"/>` + T(180, 132, `borda a ${bor} cm da água`, { fs: 12, c: '#fff' });
    return { f: [360, 140, g], n: (pane ? '<b>O motor cala.</b> Combustível de menos. O barco vai aonde o mar quer.' : agua ? '<b>Entra água.</b> Tiram-na com baldes. Alguém pergunta quem sabe nadar.' : s.g <= 12 ? '<b>Viagem de passeio.</b> Chegam doze, com fotografias.' : '<b>Vai fundo e devagar.</b> Dorme-se em pé.') + (pane ? '' : ` Atraso: uns ${fmt(atraso)} dias.`) + (s.g == 82 && s.m ? ' O Granma fez isto.' : '') + ' <span class="muted">Números do barco inventados; as pessoas e o atraso de dois dias são reais.</span>' };
  });
};

HW.aula61 = function (el) {
  cena(el, [{ id: 'p', r: 'Professores', a: 20, b: 300, v: 268, st: 1, fmt: v => v + ' mil' }, { id: 'a', r: 'Alunos por professor', a: 1, b: 6, v: 3 }, { id: 'n', r: 'Noites de aula', a: 10, b: 120, v: 80, st: 10 }], s => {
    const al = Math.min(980, s.p * s.a), ap = Math.min(.95, Math.max(0, (s.n - 10) / 80) / Math.pow(s.a, .16)), q = Math.round(al * ap); let g = R(0, 0, 360, 128, '#1F2A44'); const k = Math.round(q / 980 * 60); for (let i = 0; i < 60; i++) { const x = 14 + (i % 15) * 23, y = 12 + Math.floor(i / 15) * 24, on = i < k; g += (on ? C(x + 6, y + 8, 10, '#F6C445').replace('/>', ' fill-opacity=".3"/>') : '') + Pg([[x - 2, y + 8], [x + 6, y], [x + 14, y + 8]], '#B98A52', NV, .8) + R(x, y + 8, 12, 9, on ? '#F6E27A' : '#3E4654', { s: NV, w: .8 }); }
    g += T(180, 122, fmt(q) + ' mil aprenderam', { fs: 14, c: '#F6C445' });
    return { f: [360, 128, g], n: (s.n < 40 ? '<b>Poucas noites.</b> Dá para escrever o nome. Já é alguma coisa num contrato.' : q > 650 && q < 760 ? '<b>Perto do que aconteceu:</b> 707 mil.' : q >= 760 ? '<b>Mais do que houve.</b> Você não contou os mosquitos nem a colheita.' : '<b>Faltam casas acesas.</b> Mande mais gente, ou fique mais noites.') + ' <span class="muted">Cada casinha vale uns 16 mil alunos. Modelo inventado; reais são os 268 mil professores e os 707 mil que aprenderam.</span>' };
  });
};

HW.periodo61 = function (el) {
  cena(el, [{ id: 'p', r: 'Petróleo que chega', a: 10, b: 100, v: 10, st: 10, fmt: v => v + '%' }, { id: 'b', r: 'Bicicletas', a: 0, b: 2, v: 0, st: .5, fmt: v => fmt(v) + ' mi' }, { id: 'h', r: 'Hortas na cidade', op: ['nenhuma', 'algumas', 'em todo canto'], v: 0 }], s => {
    const an = Math.min(100, Math.round(s.p * .9 + s.b * 22)), co = Math.min(100, Math.round(38 + s.p * .55 + s.h * 9)), luz = s.p; let g = R(0, 0, 360, 140, s.p < 40 ? '#4A5570' : '#DCECF5') + R(0, 106, 360, 34, '#8E8A86');
    for (let i = 0; i < 5; i++) { const x = 6 + i * 36, h = 44 + (i * 17) % 26; g += R(x, 106 - h, 32, h, ['#E9B7A0', '#EAD9A0', '#A9CDB8', '#C9B8DC', '#E9D9B8'][i], { s: NV, w: 1 }); for (let j = 0; j < 6; j++) g += R(x + 4 + (j % 3) * 9, 113 - h + (j > 2) * 15, 6, 9, (i * 6 + j) * 3.4 < luz ? '#F6C445' : '#22222C'); if (i < s.h * 2.5) for (let j = 0; j < 4; j++) g += C(x + 5 + j * 7, 104 - h, 3.6, '#5F9E58', NV, .6); }
    for (let i = 0; i < Math.round(s.b * 3); i++) { const x = 14 + i * 28; g += C(x, 128, 6, 'none', NV, 1.6) + C(x + 14, 128, 6, 'none', NV, 1.6) + `<path d="M${x} 128 L${x + 5} 119 H${x + 12} L${x + 14} 128 M${x + 5} 119 L${x + 8} 128 H${x}" fill="none" stroke="${VM}" stroke-width="1.6"/>`; }
    const bar = (y, n, v) => R(196, y - 2, 156, 38, '#fff', { r: 5 }) + T(274, y + 11, n + ' ' + v, { fs: 11.5 }) + R(204, y + 17, 140, 11, '#EDE6D6', { s: NV, w: 1 }) + R(204, y + 17, 1.4 * v, 11, v < 50 ? VM : v < 75 ? '#D9A441' : VD); g += bar(8, 'andar pela cidade', an) + bar(54, 'comida na mesa', co);
    return { f: [360, 140, g], n: (s.p >= 80 ? '<b>Como antes de 1991.</b> Ninguém repara nos ônibus.' : s.b >= 1.5 && s.h == 2 ? '<b>A cidade se ajeita.</b> Pernas fortes, barriga funda. No telhado, alguém conta as alfaces antes de dormir.' : s.b == 0 ? '<b>Esperam o ônibus.</b> Ele também espera.' : '<b>Pedalam.</b> Chegam com mais fome do que saíram.') + ' <span class="muted">Modelo inventado. Reais: o petróleo caiu a um décimo e vieram 1,2 milhão de bicicletas da China.</span>' };
  });
};

HW.pacto61 = function (el) {
  cena(el, [{ id: 'g', r: 'Guardam da sobra', a: 0, b: 80, v: 0, st: 10, fmt: v => v + '%' }, { id: 'r', r: 'Chuva', op: ['pouca', 'boa'], v: 1 }], s => {
    const esf = 30 + s.g * .8, col = Math.round(esf * (s.r ? 1 : .7)), cota = 20, fic = Math.round(Math.max(0, col - cota) * s.g / 100 + 8), H = Math.round(10 - esf / 94 * 5); let g = R(0, 0, 360, 140, '#EAF1E2') + C(316, 24, 13, '#F6C445') + R(0, 92, 230, 48, '#9A7A48'); const n = Math.round(col / 94 * 40); for (let i = 0; i < 40; i++) { const x = 10 + (i % 20) * 11, y = 106 + (i > 19) * 24; g += i < n ? Ln(x, y, x, y - 15, '#6E9E3F', 2) + C(x, y - 16, 2.8, '#E3BC4A', NV, .5) : Ln(x, y, x + 3, y - 5, '#7A6A3A', 1.4); }
    for (let i = 0; i < Math.round(esf / 20); i++) g += gente61(26 + i * 42, 90, ['#3E5C80', '#7A2A2A', '#5B6470', '#1F7A5C', '#D9A441'][i], .85); g += T(296, 62, 'colheita ' + col, { fs: 13 }) + T(296, 84, 'em casa ' + fic, { fs: 13, c: fic < 20 ? VM : VD }) + T(296, 108, `chegam às ${H}h`, { fs: 11.5 });
    return { f: [360, 140, g], n: (s.g == 0 ? '<b>Tudo é de todos.</b> O sino toca, vão ao campo e esperam o sino tocar de volta.' : s.g < 50 ? '<b>Já vale a pena arrancar o mato.</b>' : '<b>Levantam antes do sino.</b> Foi o que se viu em Xiaogang, em 1979: a maior colheita em muitos anos.') + ' <span class="muted">Modelo inventado. Quem discorda dele lembra o adubo, a semente nova e a chuva, que também contaram na China daqueles anos.</span>' };
  });
};

HW.dilema61 = function (el, p) {
  cena(el, [{ id: 'q', r: 'Caso', op: p.casos.map(x => x[0]), v: 0 }, { id: 'v', r: 'Seu peso', a: 0, b: 10, v: 5, fmt: v => v < 5 ? 'lado A' : v > 5 ? 'lado B' : 'em dúvida' }], s => {
    const c = p.casos[s.q], a = (s.v - 5) * 3.2 * Math.PI / 180, L = 120, dx = L * Math.cos(a), dy = L * Math.sin(a), pr = (x, y, t, k) => Ln(x, y, x - 24, y + 42, NV, 1.4) + Ln(x, y, x + 24, y + 42, NV, 1.4) + `<path d="M${x - 32} ${y + 42} Q${x} ${y + 66} ${x + 32} ${y + 42}Z" fill="${k}" stroke="${NV}" stroke-width="1.6"/>` + T(x, y + 56, t, { fs: 13, c: '#fff' });
    return { f: [360, 150, R(0, 0, 360, 150, '#F4F1E8') + Ln(180, 40, 180, 136, '#7A5230', 6) + Ln(148, 138, 212, 138, '#7A5230', 6) + Ln(180 - dx, 40 - dy, 180 + dx, 40 + dy, '#7A5230', 5) + C(180, 40, 6, '#D9A441', NV, 1.5) + pr(180 - dx, 40 - dy, 'A', AZ) + pr(180 + dx, 40 + dy, 'B', LR)], n: `<b>${c[1]}</b><br><b style="color:${AZ}">A.</b> ${c[2]}<br><b style="color:#B4570A">B.</b> ${c[3]}<br><span class="muted">Não há gabarito. Diga o seu lado e o argumento do outro que mais incomoda você.</span>` };
  });
};
