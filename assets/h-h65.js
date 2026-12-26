// DidatiClick · História H65: simulações próprias (ano65, corte65, papel65, multidao65, bolo65, estrada65, voz65, dilema65)
HW.ano65 = function (el) {
  cena(el, [{ id: 'a', r: 'Fim do ano de', a: 1963, b: 1985, v: 1963, fmt: v => String(v) }], s => {
    const a = s.a, L = [['Votar para presidente', a < 1964], ['Vários partidos', a < 1965 || a >= 1979], ['Congresso aberto', a != 1968], ['Juiz examina prisão política', a < 1968 || a >= 1979], ['Governador eleito pelo povo', a < 1966 || a >= 1982]], n = L.filter(x => x[1]).length;
    let g = R(0, 0, 360, 160, n < 3 ? '#4A5160' : n < 5 ? '#A9B0B8' : '#F1EEE6'); const c = n < 3 ? '#fff' : NV;
    L.forEach(([t, on], i) => { const y = 24 + i * 28; g += C(30, y, 9, on ? '#F6C445' : '#22222C', NV, 1.4) + (on ? '' : Ln(24, y - 6, 36, y + 6, '#E8C9BD', 1.6)) + T(48, y + 4, t, { fs: 12, a: 'start', c }); });
    g += T(300, 74, a, { fs: 30, c }) + T(300, 96, n + ' de 5 acesas', { fs: 11, c });
    const N = { 1963: 'Ninguém repara numa luz acesa.', 1964: 'O golpe foi em 1º de abril. Disseram que era por pouco tempo.', 1965: 'Os partidos foram extintos. Permitiram dois.', 1966: 'Também os governadores passaram a ser escolhidos sem a rua.', 1968: 'AI-5, em 13 de dezembro. Numa noite, duas luzes.', 1969: 'O Congresso reabriu em outubro, para confirmar um general já escolhido.', 1979: 'O AI-5 acabou no primeiro dia do ano. Em agosto, a anistia; em dezembro, outra vez vários partidos.', 1982: 'O povo volta a escolher governadores.', 1984: 'Milhões pedem a primeira luz. Faltam 22 votos.', 1985: 'Acaba a ditadura. A primeira luz só acende em 1989.' };
    return { f: [360, 160, g], n: '<b>' + a + '.</b> ' + (N[a] || (a < 1968 ? 'As mesmas luzes. A gente se acostuma ao escuro aos poucos.' : a < 1979 ? 'O Congresso funciona, sob ameaça. As outras luzes seguem apagadas.' : 'Reacendem devagar, e não por gentileza.')) + ' <span class="muted">Cada luz mostra como estava o direito em 31 de dezembro.</span>' };
  });
};

HW.corte65 = function (el) {
  cena(el, [{ id: 'c', r: 'Notícias cortadas', a: 0, b: 12, v: 4 }, { id: 'p', r: 'No lugar entra', op: ['outra notícia', 'poema', 'receita'], v: 1 }, { id: 'd', r: 'Dias seguidos', a: 1, b: 30, v: 1 }], s => {
    const f = [0, 3, 2][s.p], nota = Math.min(100, Math.round(s.c * f * Math.sqrt(s.d) * 1.1)); let g = R(0, 0, 360, 170, '#E4DAC6') + R(20, 8, 150, 154, '#fff', { s: NV, w: 1.4 }) + T(95, 24, 'O JORNAL', { fs: 12 });
    for (let i = 0; i < 12; i++) { const x = 28 + (i % 3) * 46, y = 32 + Math.floor(i / 3) * 32, k = [2, 7, 10, 4, 0, 9, 5, 11, 1, 8, 3, 6][i] < s.c; g += R(x, y, 40, 27, k && s.p ? ['', '#DCE8F2', '#F6E3C4'][s.p] : '#F4F2EC', { s: k && s.p ? AZ : '#9AA3AD', w: 1 }); for (let j = 0; j < 4; j++) g += Ln(x + (k && s.p == 1 ? 8 : 4), y + 6 + j * 5, x + (k && s.p ? 20 + (j * 7) % 13 : 36), y + 6 + j * 5, '#5B6470', 1.2); }
    g += T(268, 24, 'de cem leitores,', { fs: 11 }) + T(268, 52, nota, { fs: 28, c: nota ? AZ : VM }) + T(268, 70, 'desconfiam', { fs: 11 }); for (let i = 0; i < 100; i++) g += C(196 + (i % 20) * 7.7, 90 + Math.floor(i / 20) * 13, 2.9, i < nota ? AZ : '#fff', NV, .7);
    return { f: [360, 170, g], n: (!s.c ? '<b>Nada cortado.</b> Ou o censor dormiu, ou o jornalista já cortara antes, em casa.' : !s.p ? '<b>Página perfeita.</b> Ninguém sente falta do que não sabe que houve.' : nota >= 60 ? '<b>Já é um sinal.</b> Conta-se o que está fora do lugar para saber quanto falta.' : s.p == 2 ? '<b>Uma receita na primeira página.</b> Alguém a faz. O bolo não cresce.' : '<b>Um poema fora do lugar.</b> Alguns viram a folha, procurando o resto.') + ' <span class="muted">Modelo inventado: poema desperta mais suspeita que receita, e a repetição aumenta.</span>' };
  });
};

HW.papel65 = function (el) {
  const D = [['Vladimir Herzog', 1975, [[1975, 'suicídio', 0], [1978, 'suicídio (no papel)', 1, 'Um juiz responsabilizou a União. A certidão ficou como estava.'], [2013, 'lesões e maus-tratos', 2]]], ['Zuzu Angel', 1976, [[1976, 'acidente de carro', 0], [1998, 'acidente (no papel)', 1, 'Uma comissão oficial reconheceu a culpa do Estado. A certidão ficou como estava.'], [2019, 'violenta, pelo Estado', 2]]], ['Rubens Paiva', 1971, [[1971, 'nenhum papel', 0], [1996, 'certidão sem a verdade', 1, 'Vinte e cinco anos por uma folha. Ela dizia que estava morto; não dizia como.'], [2026, 'violenta, pelo Estado', 2]]]];
  cena(el, [{ id: 'p', r: 'Pessoa', op: ['Herzog', 'Zuzu', 'Paiva'], v: 0 }, { id: 'a', r: 'Ano', a: 1970, b: 2026, v: 1976, fmt: v => String(v) }], s => {
    const [nome, m, L] = D[s.p], at = L.filter(x => x[0] <= s.a).pop(), v = at ? at[2] : -1, X = a => 24 + (a - 1970) * 5.57; let g = R(0, 0, 360, 170, '#EFE6D4') + R(70, 10, 220, 104, '#fff', { s: NV, w: 1.6 }) + T(180, 30, 'O QUE DIZ O PAPEL', { fs: 10.5 }) + T(180, 54, nome, { fs: 15 }) + Ln(90, 62, 270, 62, '#9AA3AD', 1) + T(180, 86, at ? at[1] : 'vive', { fs: 14, c: v == 2 ? VD : v < 0 ? AZ : VM }) + T(180, 105, at && s.a > m ? (s.a - m) + (s.a - m == 1 ? ' ano depois' : ' anos depois') : at ? 'no mesmo ano' : '', { fs: 10.5 });
    g += Ln(24, 140, 336, 140, NV, 2); L.forEach(x => g += C(X(x[0]), 140, 6, x[0] <= s.a ? [VM, LR, VD][x[2]] : '#fff', NV, 1.3)); g += Pg([[X(s.a) - 6, 124], [X(s.a) + 6, 124], [X(s.a), 133]], AZ) + T(X(s.a), 160, s.a, { fs: 11 });
    return { f: [360, 170, g], n: (v < 0 ? '<b>Ainda não há papel.</b> Há aniversários, contas, uma viagem marcada.' : v == 0 ? '<b>' + (s.p == 2 ? 'Sem papel, não há morto nem viúva.' : 'O papel mente e tem carimbo.') + '</b> Quem sabe a verdade é convidado a calar-se.' : v == 1 ? '<b>Metade.</b> ' + at[3] : '<b>O papel e a verdade coincidem.</b> Levou ' + (at[0] - m) + ' anos.') + ' <span class="muted">Resumo do que constava em cada época.</span>' };
  });
};

HW.multidao65 = function (el) {
  cena(el, [{ id: 'c', r: 'Comprimento', a: 100, b: 2000, v: 1000, st: 100, fmt: v => fmt(v) + ' m' }, { id: 'l', r: 'Largura', a: 10, b: 60, v: 20, st: 5, fmt: v => v + ' m' }, { id: 'd', r: 'Pessoas por m²', a: 1, b: 6, v: 4 }], s => {
    const n = s.c * s.l * s.d, w = 40 + s.c / 2000 * 280, h = 14 + s.l * .9; let g = R(0, 0, 360, 160, '#D6D2C6') + R(20, 74 - h / 2 - 20, 320, h + 40, '#A9A396') + R(20, 74 - h / 2, w, h, '#5B6470', { s: NV, w: 1.2 }); const k = Math.min(420, Math.round(w * h * s.d / 110)); for (let i = 0; i < k; i++) g += C(23 + ((i * 61.8) % (w - 6)), 74 - h / 2 + 3 + ((i * 37.7) % (h - 6)), 1.9, ['#F1C7A2', '#7A5230', '#C98F62', '#fff'][i % 4], NV, .3);
    g += R(0, 134, 360, 26, '#fff') + T(180, 152, fmt(s.c) + ' × ' + s.l + ' × ' + s.d + ' = ' + fmt(n) + ' pessoas', { fs: 14, c: AZ });
    return { f: [360, 160, g], n: (s.d >= 6 ? '<b>Não se levanta um braço.</b> Assim, ninguém marcha. Desconfie de quem multiplica por seis a rua inteira.' : s.d == 5 ? '<b>Muito apertado.</b> Vai-se para onde vão os outros.' : s.d >= 3 ? '<b>Cheio.</b> Ouve-se o vizinho cantar errado.' : '<b>Há espaço.</b> Na fotografia de baixo parece multidão. Na de cima, não.') + ' <span class="muted">O governo conta com um aperto; os organizadores, com outro. A rua é a mesma.</span>' };
  });
};

HW.bolo65 = function (el) {
  cena(el, [{ id: 'c', r: 'O bolo cresce', a: 0, b: 100, v: 60, st: 10, fmt: v => v + '%' }, { id: 'p', r: 'Parte dos cinco mais pobres', a: 5, b: 50, v: 12, st: 1, fmt: v => v + '%' }], s => {
    const t = 100 + s.c, a = t * s.p / 100, r = Math.sqrt(t) * 4.6, an = s.p / 100 * 2 * Math.PI, x = 96, y = 82, px = x + r * Math.sin(an), py = y - r * Math.cos(an); let g = R(0, 0, 360, 170, '#F6EFE0') + C(x, y, 46, 'none', '#9AA3AD', 1.2) + C(x, y, r, '#D9A15C', NV, 1.5) + `<path d="M${x} ${y} L${x} ${y - r} A${r} ${r} 0 0 1 ${px} ${py}Z" fill="${AZ}" stroke="${NV}" stroke-width="1.4"/>` + T(96, 164, 'círculo fino: o bolo de antes', { fs: 10 });
    const B = [['antes', 20, '#9AA3AD'], ['agora', a, a >= 20 ? VD : VM]]; B.forEach(([n, v, c], i) => { const X = 226 + i * 58, h = v * .95; g += R(X, 122 - h, 34, h, c, { s: NV, w: 1.2 }) + T(X + 17, 116 - h, String(Math.round(v * 10) / 10).replace('.', ','), { fs: 12 }) + T(X + 17, 137, n, { fs: 11 }); }); g += T(272, 156, 'fatia dos cinco mais pobres', { fs: 10 });
    return { f: [360, 170, g], n: (Math.abs(a - 20) < .5 ? '<b>Igual.</b> O bolo cresceu inteiro para o outro lado da mesa.' : a < 20 ? '<b>Encolheu.</b> ' + (s.c > 0 ? 'E o jornal diz, com razão, que o país cresceu.' : 'Sem bolo novo, alguém comeu o velho.') : s.p >= 40 ? '<b>Partido quase por igual.</b> Há quem chame isso de impossível. Está na mesa.' : '<b>Cresceu também para eles.</b> Menos que para os outros, mas cresceu.') + ' <span class="muted">Mesa inventada, de dez pessoas. Antes, o bolo valia 100 e os cinco mais pobres comiam 20.</span>' };
  });
};

HW.estrada65 = function (el) {
  const V = [[70, 0], [120, 14], [165, -8], [205, 26], [250, -20], [290, 6]];
  cena(el, [{ id: 'd', r: 'Desvio da linha reta', a: 0, b: 50, v: 0, st: 5, fmt: v => v + ' km' }, { id: 'q', r: 'Antes de traçar', op: ['não perguntam', 'perguntam'], v: 0 }], s => {
    const km = Math.round(2 * Math.hypot(50, s.d)), h = s.d * 1.2, yy = x => 92 - h * (x < 180 ? (x - 20) / 160 : (340 - x) / 160), hit = V.map(([x, d]) => Math.abs(yy(x) - (92 + d)) < 17), n = hit.filter(Boolean).length; let g = R(0, 0, 360, 160, '#6E9E5C'); for (let i = 0; i < 60; i++) g += C((i * 53) % 360, (i * 37) % 134, 6, i % 2 ? '#5F8F50' : '#7FAE6A');
    g += `<path d="M20 92 L180 ${92 - h} L340 92" fill="none" stroke="#B4573A" stroke-width="7"/>` + C(20, 92, 8, '#fff', NV, 1.5) + C(340, 92, 8, '#fff', NV, 1.5); V.forEach(([x, d], i) => { const v = s.q || hit[i]; g += Pg([[x - 9, 92 + d], [x, 80 + d], [x + 9, 92 + d]], v ? (hit[i] ? VM : '#F6C445') : 'none') + (v ? R(x - 7, 92 + d, 14, 8, hit[i] ? VM : '#D9A15C', { s: NV, w: 1 }) : ''); });
    g += R(0, 134, 360, 26, '#fff') + T(92, 152, km + ' km de estrada', { fs: 12.5 }) + T(262, 152, n + (n == 1 ? ' aldeia atingida' : ' aldeias atingidas'), { fs: 12.5, c: n ? VM : VD });
    return { f: [360, 160, g], n: (n == 0 ? `<b>Passa ao largo.</b> Custa ${km - 100} km a mais. Alguém no gabinete chama isso de atraso.` : s.q ? '<b>Perguntaram.</b> Agora sabem o nome de cada aldeia que vão atravessar.' : '<b>No mapa não havia nada.</b> As casas só aparecem quando o trator chega.') + ' <span class="muted">Mapa inventado. A linha reta tem 100 km. Mesmo passando longe, a estrada traz gente e doença.</span>' };
  });
};

HW.voz65 = function (el) {
  cena(el, [{ id: 'f', r: 'Vezes que repetem', a: 1, b: 12, v: 6 }, { id: 'p', r: 'Palavras na frase', a: 3, b: 24, v: 12 }, { id: 'c', r: 'O tempo', op: ['seco', 'chuva'], v: 1 }], s => {
    const perde = (s.c ? .06 : .03) * (s.p > 10 ? 1.5 : 1), q = i => Math.round(s.p * Math.pow(1 - perde, i)), fim = q(s.f), seg = Math.round(s.f * (s.p / 2.5 + 1)); let g = R(0, 0, 360, 160, s.c ? '#B7C2CC' : '#DCEBF2') + R(0, 118, 360, 42, '#7E9E6A'); if (s.c) for (let i = 0; i < 24; i++) g += Ln(8 + i * 15, 6 + (i * 29) % 90, 5 + i * 15, 18 + (i * 29) % 90, '#6E8AA8', 1.2);
    g += R(10, 112, 34, 8, '#8E6338', { s: NV, w: 1 }) + C(27, 84, 7, '#F1C7A2', NV, 1.2) + R(20, 92, 14, 20, AZ, { s: NV, w: 1, r: 3 }); for (let i = 1; i <= s.f; i++) { const x = 40 + i * 25, h = q(i) * 3; g += R(x - 7, 110 - h, 14, h, LR, { s: NV, w: .9 }) + C(x, 126, 5.5, ['#7A5230', '#F1C7A2', '#C98F62'][i % 3], NV, 1) + R(x - 5, 133, 10, 13, '#3E5C80', { s: NV, w: .8, r: 2 }); }
    g += R(196, 6, 158, 26, '#fff', { s: NV, w: 1, r: 4 }) + T(275, 24, fim + ' de ' + s.p + ' palavras, ' + seg + ' s', { fs: 11.5, c: fim < s.p * .7 ? VM : VD });
    return { f: [360, 160, g], n: (fim == s.p ? '<b>Chegou inteira.</b> Frase curta anda bem.' : fim >= s.p * .7 ? '<b>Chegou quase toda.</b> O que faltou, a última fila inventou, e não ficou pior.' : '<b>Chegou outra frase.</b> Lá atrás aplaudem uma coisa que ninguém disse.') + ' <span class="muted">Modelo inventado. Cada barra é o número de palavras que ainda restam.</span>' };
  });
};

HW.dilema65 = function (el, p) {
  cena(el, [{ id: 'q', r: 'Caso', op: p.casos.map(x => x[0]), v: 0 }, { id: 'v', r: 'Seu peso', a: 0, b: 10, v: 5, fmt: v => v < 5 ? 'lado A' : v > 5 ? 'lado B' : 'em dúvida' }], s => {
    const c = p.casos[s.q], a = (s.v - 5) * 3.2 * Math.PI / 180, L = 120, dx = L * Math.cos(a), dy = L * Math.sin(a), pr = (x, y, t, k) => Ln(x, y, x - 24, y + 42, NV, 1.4) + Ln(x, y, x + 24, y + 42, NV, 1.4) + `<path d="M${x - 32} ${y + 42} Q${x} ${y + 66} ${x + 32} ${y + 42}Z" fill="${k}" stroke="${NV}" stroke-width="1.6"/>` + T(x, y + 56, t, { fs: 13, c: '#fff' });
    return { f: [360, 150, R(0, 0, 360, 150, '#F4F1E8') + Ln(180, 40, 180, 136, '#7A5230', 6) + Ln(148, 138, 212, 138, '#7A5230', 6) + Ln(180 - dx, 40 - dy, 180 + dx, 40 + dy, '#7A5230', 5) + C(180, 40, 6, '#D9A441', NV, 1.5) + pr(180 - dx, 40 - dy, 'A', AZ) + pr(180 + dx, 40 + dy, 'B', LR)], n: `<b>${c[1]}</b><br><b style="color:${AZ}">A.</b> ${c[2]}<br><b style="color:#B4570A">B.</b> ${c[3]}<br><span class="muted">Não há gabarito. Diga o seu lado e o argumento do outro que mais incomoda você.</span>` };
  });
};
