// DidatiClick · História H33: simulações próprias (casas33, carta33, enciclo33, poder33, inocula33, despota33, livre33, wiki33, dilema33)
HW.casas33 = function (el) {
  cena(el, [{ id: 'f', r: 'Força do tremor', a: 0, b: 10, v: 6 }, { id: 'g', r: 'Casas com gaiola de madeira', a: 0, b: 20, v: 0, st: 2 }], s => {
    const lim = i => 2.5 + (i * 7 % 10) * .55; let ca = 0, g = R(0, 0, 360, 150, '#DCE5EC'); for (let i = 0; i < 20; i++) { const o = (i * 13) % 20, gm = o < s.g, d = s.f > lim(i) + (gm ? 3.6 : 0), x = 12 + (i % 10) * 34, y = 10 + Math.floor(i / 10) * 60; if (d) { ca++; g += `<path d="M${x - 2} ${y + 48} L${x + 5} ${y + 34} L${x + 12} ${y + 42} L${x + 20} ${y + 32} L${x + 30} ${y + 48}Z" fill="#A98F7C" stroke="${NV}" stroke-width="1.3"/>`; } else g += R(x, y + 18, 26, 30, '#F3EBDA', { s: NV, w: 1.3 }) + `<path d="M${x - 3} ${y + 19} L${x + 13} ${y + 5} L${x + 29} ${y + 19}Z" fill="${LR}" stroke="${NV}" stroke-width="1.3"/>` + (gm ? Ln(x, y + 18, x + 26, y + 48, '#7A5230', 2.4) + Ln(x + 26, y + 18, x, y + 48, '#7A5230', 2.4) : ''); }
    return { f: [360, 150, g + T(180, 143, `de pé: ${20 - ca} · no chão: ${ca}`, { fs: 14 })], n: (s.f == 0 ? 'Terra quieta.' : ca == 0 ? 'Nenhuma casa caiu.' : `Caíram <b>${ca} de 20</b>.`) + ' O X é a <b>gaiola</b>: madeira cruzada dentro da parede, que balança sem quebrar. ' + (s.g == 0 && s.f > 5 ? 'Reconstrua com gaiola e repita o tremor.' : s.g == 20 ? 'Lisboa foi refeita assim.' : '') + ' <span class="muted">Modelo inventado.</span>' };
  });
};
HW.carta33 = function (el) {
  cena(el, [{ id: 'c', r: 'Cartas por semana', a: 0, b: 30, v: 5, st: 5 }, { id: 'l', r: 'Livro sobre o caso', op: ['não', 'sim'], v: 0 }, { id: 'g', r: 'Gravura da família', op: ['não', 'sim'], v: 0 }, { id: 't', r: 'Meses', a: 0, b: 36, v: 6, st: 3 }], s => {
    const p = Math.min(100, Math.round((s.c * .055 + s.l * .8 + s.g * .6) * s.t)); let g = R(0, 0, 360, 110, '#E3D6BC') + R(20, 48, 320, 28, '#fff', { r: 5, s: NV }) + R(20, 48, Math.max(3, 3.2 * p), 28, p >= 80 ? VD : LR, { r: 5 }) + Ln(276, 40, 276, 84, VM, 3) + T(276, 102, 'o rei recebe a família', { fs: 13, c: VM }) + T(180, 32, `opinião pública: ${p}`, { fs: 16 });
    return { f: [360, 110, g], n: (s.c == 0 && !s.l && !s.g ? '<b>Silêncio.</b> A sentença fica como está.' : p >= 80 ? `<b>Em ${s.t} meses</b>, o caso é assunto de reis e barbeiros. O processo reabre.` : 'O caso anda, mas o tribunal de Toulouse não cede.') + ' Levou três anos, na vida real. <span class="muted">Modelo inventado.</span>' };
  });
};
HW.enciclo33 = function (el) {
  const D = [['1751', 1, 0, 'Sai o primeiro volume. Verbetes em ordem alfabética: rei e rolha lado a lado.'], ['1752', 2, 0, 'O rei suspende a obra: ela ensinaria “independência e revolta”.'], ['1759', 7, 0, 'Proibida de novo. A equipe continua, em segredo.'], ['1765', 17, 4, 'Saem dez volumes de uma vez. Na capa, uma cidade suíça, para disfarçar.'], ['1772', 17, 11, 'Fim. Mais de vinte anos de trabalho e 28 volumes.']];
  cena(el, [{ id: 'k', r: 'Ano', op: D.map(x => x[0]), v: 0 }], s => {
    const d = D[s.k]; let g = R(0, 0, 360, 130, '#8E6338') + R(8, 8, 344, 96, '#4A3018'); for (let i = 0; i < 28; i++) { const tx = i < 17, on = tx ? i < d[1] : i - 17 < d[2]; g += R(12 + i * 12.1, 14, 10.500, 88, on ? (tx ? '#7A2A2A' : '#1F7A5C') : '#5E4128', { s: on ? NV : '#6E4F33', w: 1, r: 1 }) + (on ? R(13 + i * 12.1, 28, 8.500, 9, '#D9A441') : ''); }
    return { f: [360, 130, g + T(180, 123, `${d[1]} de texto · ${d[2]} de gravuras`, { fs: 14, c: '#fff' })], n: `<b>${d[0]}.</b> ${d[3]} ` + (s.k == 3 ? '<span class="muted">Volumes de gravuras nessa data: número aproximado.</span>' : '') };
  });
};
HW.poder33 = function (el) {
  const Q = ['o rei', 'a assembleia', 'os juízes'];
  cena(el, [{ id: 'a', r: 'Faz a lei', op: Q, v: 0 }, { id: 'b', r: 'Executa', op: Q, v: 0 }, { id: 'c', r: 'Julga', op: Q, v: 0 }], s => {
    const v = [s.a, s.b, s.c], n = new Set(v).size, N = ['lei', 'execução', 'julgamento'], K = ['#7A4BB5', '#1F7A5C', LR]; let g = R(0, 0, 360, 140, '#F4F1E8'); Q.forEach((q, i) => { const x = 62 + i * 118, m = v.map((e, j) => e == i ? N[j] : 0).filter(Boolean); g += R(x - 52, 100, 104, 28, K[i], { r: 6 }) + T(x, 119, q, { fs: 14, c: '#fff' }); m.forEach((e, j) => g += R(x - 48, 72 - j * 28, 96, 25, '#fff', { r: 4, s: K[i], w: 2 }) + T(x, 89 - j * 28, e, { fs: 13 })); });
    const bom = s.a == 1 && s.b == 0 && s.c == 2;
    return { f: [360, 140, g], n: n == 1 ? `<b>Tudo com ${Q[s.a]}.</b> Quem faz a lei prende e julga. Você reclama com quem?` + (s.a == 1 ? ' Uma multidão também pode ser tirana.' : '') : n == 2 ? '<b>Duas mãos.</b> Um deles acumula. Procure o que ele pode fazer sem ninguém barrar.' : '<b>Três mãos.</b> ' + (bom ? 'O desenho de Montesquieu: um poder segura o outro.' : 'Separados, mas em lugares estranhos. Funcionaria?') };
  });
};
HW.inocula33 = function (el) {
  cena(el, [{ id: 'p', r: 'Inoculados', a: 0, b: 100, v: 0, st: 10, u: ' em 100' }, { id: 'a', r: 'Dos outros, pegam a doença', a: 0, b: 100, v: 50, st: 10, u: '%' }], s => {
    const mi = s.p * 4 * .02, do_ = (400 - s.p * 4) * s.a / 100, mn = do_ * .15, m = Math.round(mi + mn); let g = R(0, 0, 360, 150, '#F4F1E8'); for (let i = 0; i < 400; i++) { const q = (i * 157) % 400, x = 10 + (q % 40) * 8.7, y = 12 + Math.floor(q / 40) * 12.500; g += C(x, y, 3.4, i < m ? NV : i < m + Math.round(do_ - mn) ? '#E08A7A' : i < m + Math.round(do_ - mn) + Math.round(s.p * 4 - mi) ? VD : '#CBD3DE'); }
    g += [[NV, 'morrem'], ['#E08A7A', 'adoecem'], [VD, 'inoculados'], ['#CBD3DE', 'escapam']].map((e, i) => C(16 + [0, 82, 168, 266][i], 141, 5, e[0], NV, 1) + T(25 + [0, 82, 168, 266][i], 146, e[1], { a: 'start', fs: 12.5 })).join('');
    return { f: [360, 150, g], n: `De 400 pessoas, morrem umas <b>${m}</b>: ${Math.round(mi)} pela inoculação, ${Math.round(mn)} pela doença comum. ` + (s.p == 0 ? 'Agora inocule.' : s.p == 100 ? 'Menos mortes. Mas algumas foram de gente sadia, que escolheu o risco.' : 'Você assinaria embaixo?') + ' <span class="muted">Taxas arredondadas de Boston, 1721: 2% e 15%.</span>' };
  });
};
HW.despota33 = function (el) {
  cena(el, [{ id: 'e', r: 'Escolas e academias', a: 0, b: 10, v: 4 }, { id: 's', r: 'Libertar os servos', a: 0, b: 10, v: 0 }, { id: 'c', r: 'Censura', a: 0, b: 10, v: 5 }], s => {
    const no = Math.max(0, Math.min(100, 85 - s.s * 9 - s.e + s.c)), fi = Math.max(0, Math.min(100, 30 + s.e * 5 + s.s * 4 - s.c * 5)), po = Math.max(0, Math.min(100, 15 + s.s * 7 + s.e - s.c)); let g = R(0, 0, 360, 130, '#DCE7F2'); [['nobres', no, '#7A4BB5'], ['filósofos', fi, AZ], ['camponeses', po, VD]].forEach((e, i) => { g += T(112, 32 + i * 36, e[0], { a: 'end', fs: 14 }) + R(122, 15 + i * 36, 200, 24, '#fff', { r: 5, s: '#CBD3DE' }) + R(122, 15 + i * 36, 2 * e[1], 24, e[2], { r: 5 }) + T(342, 33 + i * 36, e[1], { fs: 13 }); });
    return { f: [360, 130, g], n: (no < 25 ? '<b>Golpe no palácio.</b> Os nobres põem outro no seu lugar. Catarina sabia disso: subiu assim.' : s.s == 0 && fi > 45 ? 'Elogios de Paris. Nos campos, tudo igual.' : fi < 25 ? 'Os filósofos somem dos seus jantares.' : 'Você se equilibra. Até quando?') + ' <span class="muted">Apoio de cada grupo, de 0 a 100. Modelo inventado.</span>' };
  });
};
HW.livre33 = function (el) {
  const G = ['homens ricos', 'homens pobres', 'mulheres', 'escravizados'], D = [['Inglaterra, 1689', [1, 0, 0, 0], 'Direitos do Parlamento. Vota quem tem terra.'], ['Londres, 1772', [1, 0, 0, .5], 'Ninguém pode ser embarcado à força para ser vendido. O tráfico continua.'], ['Brasil, 1824', [1, .5, 0, 0], 'Igualdade no papel, voto por renda e escravidão intacta.'], ['Brasil, 1888', [1, .5, 0, .5], 'Fim da escravidão, sem terra nem escola. Analfabetos já não votavam.'], ['Brasil, 1988', [1, 1, 1, 1], 'Igualdade na lei para todos. Na vida, ainda em obra.']];
  cena(el, [{ id: 'k', r: 'Onde e quando', op: D.map(x => x[0]), v: 0 }], s => {
    const d = D[s.k]; let g = R(0, 0, 360, 130, '#F4F1E8'); G.forEach((q, i) => { const v = d[1][i], x = 48 + i * 88; g += R(x - 24, 14, 48, 76, '#fff', { s: NV, w: 1.6 }) + R(x - 24, 14, 48, 76, v == 1 ? '#BFE3D0' : v ? '#F8E3B0' : '#5B3A1E', { s: NV, w: 1.6 }) + T(x, 60, v == 1 ? 'sim' : v ? 'em parte' : 'não', { fs: v == .5 ? 11 : 15, c: v ? NV : '#fff' }); q.split(' ').forEach((w, j) => g += T(x, 107 + j * 14, w, { fs: 12 })); });
    return { f: [360, 130, g], n: `<b>${d[0]}.</b> ${d[2]} <span class="muted">Porta aberta: a lei reconhece direitos políticos ou liberdade. É um resumo.</span>` };
  });
};
HW.wiki33 = function (el) {
  cena(el, [{ id: 'e', r: 'Revisores atentos', a: 0, b: 10, v: 3 }, { id: 'v', r: 'Gente que estraga', a: 0, b: 10, v: 3 }, { id: 'f', r: 'Exigir fonte', op: ['não', 'sim'], v: 0 }], s => {
    const N = 60, er = Math.min(N, Math.round((s.v * 5 + 6) / (1 + s.e * (s.f ? .55 : .25)))); let g = R(0, 0, 360, 128, '#fff', { s: '#CBD3DE' }) + R(0, 0, 360, 20, '#DCE5F2') + T(180, 15, 'verbete com 60 frases', { fs: 12.5 }); for (let i = 0; i < N; i++) { const o = (i * 37) % N, x = 12 + (i % 6) * 57, y = 30 + Math.floor(i / 6) * 9.4; g += R(x, y, 50, 5, o < er ? VM : '#A9B5C6', { r: 2 }); }
    return { f: [360, 128, g], n: `<b>${er} frases erradas</b> no ar. ` + (s.e == 0 ? 'Sem quem revise, a mentira mora ali.' : s.f ? 'Com fonte exigida, o erro cai mais rápido: dá para conferir.' : 'Os revisores corrigem no olho. Experimente exigir fonte.') + ' <span class="muted">Modelo inventado.</span>' };
  });
};
HW.dilema33 = function (el, p) {
  cena(el, [{ id: 'q', r: 'Caso', op: p.casos.map(x => x[0]), v: 0 }, { id: 'v', r: 'Seu peso', a: 0, b: 10, v: 5, fmt: v => v < 5 ? 'lado A' : v > 5 ? 'lado B' : 'em dúvida' }], s => {
    const c = p.casos[s.q], a = (s.v - 5) * 3.2 * Math.PI / 180, L = 120, dx = L * Math.cos(a), dy = L * Math.sin(a), pr = (x, y, t, k) => Ln(x, y, x - 24, y + 42, NV, 1.4) + Ln(x, y, x + 24, y + 42, NV, 1.4) + `<path d="M${x - 32} ${y + 42} Q${x} ${y + 66} ${x + 32} ${y + 42}Z" fill="${k}" stroke="${NV}" stroke-width="1.6"/>` + T(x, y + 56, t, { fs: 13, c: '#fff' });
    return { f: [360, 150, R(0, 0, 360, 150, '#F4F1E8') + Ln(180, 40, 180, 136, '#7A5230', 6) + Ln(148, 138, 212, 138, '#7A5230', 6) + Ln(180 - dx, 40 - dy, 180 + dx, 40 + dy, '#7A5230', 5) + C(180, 40, 6, '#D9A441', NV, 1.5) + pr(180 - dx, 40 - dy, 'A', AZ) + pr(180 + dx, 40 + dy, 'B', LR)], n: `<b>${c[1]}</b><br><b style="color:${AZ}">A.</b> ${c[2]}<br><b style="color:#B4570A">B.</b> ${c[3]}<br><span class="muted">Não há gabarito. Diga o seu lado e o argumento do outro que mais incomoda você.</span>` };
  });
};
