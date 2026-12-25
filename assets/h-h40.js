// DidatiClick · História H40: simulações próprias (frota40, aposenta40, porao40, tutela40, dias40, quadro40, cerco40, adesao40, festa40, dilema40)
HW.frota40 = function (el) {
  cena(el, [{ id: 'p', r: 'Passageiros', a: 2000, b: 16000, v: 10000, st: 1000 }, { id: 'b', r: 'Baús por pessoa', a: 0, b: 4, v: 2 }, { id: 'd', r: 'Dias de mar', a: 30, b: 90, v: 54, st: 2 }], s => {
    const n = 17, pe = Math.round(s.p / n), carga = pe * (1 + s.b * .45), agua = pe * s.d * 2 / 1000, f = Math.min(1, (carga / 1300 + agua / 110) / 2), y = 60 + f * 26, r = f > .86; let g = R(0, 0, 360, 150, '#CFE0EA') + `<path d="M70 ${y - 16} L92 ${y - 18} H268 L292 ${y - 18} L270 ${y + 32} H92Z" fill="#7A5230" stroke="${NV}" stroke-width="2"/>`; [130, 196].forEach(x => g += Ln(x, y - 18, x, y - 62, '#5B3A1E', 4) + `<path d="M${x - 24} ${y - 26} Q${x + 34} ${y - 40} ${x + 22} ${y - 58} H${x - 20}Z" fill="#fff" stroke="${NV}" stroke-width="1.4"/>`); g += R(0, 96, 360, 54, '#6F93AD') + R(0, 96, 360, 3, '#fff') + R(100, y - 10, 160 * f, 10, r ? VM : LR, { s: NV, w: 1 }) + T(180, 130, 'carga de um navio', { c: '#fff', fs: 13 });
    return { f: [360, 150, g], n: `São <b>${fmt(pe)}</b> pessoas por navio, em 17 navios, e <b>${fmt(Math.round(agua))} mil litros</b> de água. ` + (r ? '<b>Fundo demais.</b> Alguém fica no cais. Quem?' : f > .6 ? 'Vai apertado: rede sobre rede.' : 'Sobra lugar. Aposto que alguém lembra de mais um baú.') + ' <span class="muted">Modelo inventado; o número real de passageiros é discutido.</span>' };
  });
};
HW.aposenta40 = function (el) {
  cena(el, [{ id: 'c', r: 'Chegam', a: 1, b: 15, v: 8, u: ' mil' }, { id: 'n', r: 'Casas novas', a: 0, b: 2000, v: 400, st: 100 }, { id: 'p', r: 'Portas com giz', a: 0, b: 30, v: 10, u: '%' }], s => {
    const casas = 60, giz = Math.round(casas * s.p / 100), lug = giz * 100 * 8 + s.n * 6, falta = Math.max(0, s.c * 1000 - lug); let g = R(0, 0, 360, 150, '#F4F1E8'); for (let i = 0; i < casas; i++) { const x = 14 + (i % 15) * 22.4, y = 14 + Math.floor(i / 15) * 25, k = i * 7 % casas < giz; g += R(x, y + 7, 17, 13, k ? '#1F5A44' : '#fff', { s: NV, w: 1 }) + `<path d="M${x - 2} ${y + 8} L${x + 8.5} ${y} L${x + 19} ${y + 8}Z" fill="${VM}" stroke="${NV}" stroke-width=".8"/>` + (k ? T(x + 8.5, y + 17, 'PR', { fs: 8.5, c: '#fff' }) : ''); } g += R(14, 118, 332, 13, '#fff', { s: NV, w: 1.2 }) + R(14, 118, 332 * (1 - falta / (s.c * 1000)), 13, VD) + T(180, 145, 'recém-chegados com teto', { fs: 11 });
    return { f: [360, 150, g], n: (falta ? `<b>${fmt(falta)}</b> ainda sem quarto. ` : '<b>Todos alojados.</b> ') + (giz ? `E <b>${fmt(giz * 100 * 7)}</b> moradores antigos na rua.` : 'Ninguém foi despejado.') + ' <span class="muted">Modelo inventado; cada casinha vale cem.</span>' };
  });
};
HW.porao40 = function (el) {
  cena(el, [{ id: 'v', r: 'Viagens', a: 1, b: 5, v: 3 }, { id: 'c', r: 'Caixa', op: ['simples', 'forrada de chumbo'], v: 0 }, { id: 'l', r: 'Lugar', op: ['fundo do porão', 'no alto, seco'], v: 0 }, { id: 'g', r: 'Gatos a bordo', a: 0, b: 3, v: 1 }], s => {
    const mofo = (s.l ? 6 : 16) * (s.c ? .3 : 1), rato = Math.max(0, 9 - s.g * 3), naufr = 8, ok = Math.round(100 - mofo - rato), pior = Math.round(100 / s.v); let g = R(0, 0, 360, 146, '#8E6239'); for (let i = 0; i < 100; i++) { const x = 14 + (i % 25) * 13.4, y = 12 + Math.floor(i / 25) * 28, k = i * 37 % 100, m = k < mofo, t = !m && k < mofo + rato; g += R(x, y, 10, 22, m ? '#6E7F5A' : t ? '#fff' : ['#B4232A', '#2457D6', '#D9A441', '#1F7A5C'][i % 4], { s: NV, w: 1 }); } g += T(180, 138, 'verde: mofo · branco: roído', { c: '#fff', fs: 12.5 });
    return { f: [360, 146, g], n: `Chegam bem <b>${ok}</b> de cada 100. ` + `Se um navio afundar, perde-se <b>${pior}%</b> de tudo. ` + (s.v == 1 ? 'Tudo num navio só: barato e assustador.' : s.v >= 4 ? 'Dividir protege. E custa mais fretes.' : 'Veio em etapas, como de fato foi feito.') + ' <span class="muted">Modelo inventado.</span>' };
  });
};
HW.tutela40 = function (el) {
  const D = [['trabalho', 'Onde trabalhar'], ['filhos', 'Quem cria os filhos'], ['lingua', 'Que língua falar'], ['terra', 'Onde morar']];
  cena(el, D.map(d => ({ id: d[0], r: d[1], op: ['a pessoa', 'o tutor'], v: d[0] == 'trabalho' ? 1 : 0 })), s => {
    const k = D.filter(d => s[d[0]]).length; let g = R(0, 0, 360, 142, '#E3EEDC') + C(180, 44, 17, '#B9764A', NV, 2) + `<path d="M163 42 a17 17 0 0 1 34 0z" fill="#1C120B"/><path d="M154 122 L164 64 H196 L206 122Z" fill="#B4232A" stroke="${NV}" stroke-width="2"/>`; D.forEach((d, i) => { const x = i % 2 ? 300 : 60, y = i < 2 ? 40 : 104, t = s[d[0]]; g += Ln(x < 180 ? x + 40 : x - 40, y, x < 180 ? 160 : 200, 88, t ? VM : VD, t ? 4 : 2.4) + R(x - 46, y - 16, 92, 32, t ? VM : VD, { s: NV, w: 1.4, rx: 6 }) + T(x, y + 5, d[0] == 'lingua' ? 'língua' : d[0], { c: '#fff', fs: 14 }); });
    return { f: [360, 142, g], n: `<b>${4 - k} de 4</b> decisões são dela. ` + ['Vida própria, com acertos e erros próprios.', '“É só nesta parte, para o seu bem.” Assim começa.', 'Metade da vida nas mãos de outro.', 'Sobrou uma decisão. O tutor acha que ela decide mal.', '<b>Tutela completa.</b> Chamavam isso de proteção.'][k] + (s.filhos ? ' Filhos levados: a língua dura uma geração.' : '') };
  });
};
HW.dias40 = function (el) {
  cena(el, [{ id: 'a', r: 'Províncias aliadas', a: 0, b: 5, v: 2 }, { id: 'f', r: 'Semanas de farinha', a: 1, b: 10, v: 4 }, { id: 'm', r: 'Armas', a: 0, b: 10, v: 3 }, { id: 'l', r: 'Libertar quem lutar', op: ['não', 'sim'], v: 0 }], s => {
    const forca = s.m * 6 + s.a * 9 + (s.l ? 22 : 0) - (s.l ? 6 : 0), dias = Math.round(Math.min(s.f * 7 + s.a * 12, 200) * .5 + forca * .9), w = Math.min(320, dias * 1.6), X74 = 20 + 74 * 1.6; let g = R(0, 0, 360, 120, '#F6DDB0') + R(20, 46, 320, 26, '#fff', { s: NV, w: 1.6 }) + R(20, 46, w, 26, dias >= 74 ? VD : LR) + Ln(X74, 34, X74, 84, VM, 3) + T(X74, 28, '74 dias', { fs: 13, c: VM }) + T(20, 104, '6 de março', { a: 'start', fs: 12.5 }) + T(340, 104, '200 dias', { a: 'end', fs: 12.5 });
    return { f: [360, 120, g], n: `Sua república dura <b>${dias} dias</b>. ` + (dias > 150 ? 'O rei propõe conversar.' : dias >= 74 ? 'Mais que a de 1817.' : 'Menos que a de 1817.') + (s.l ? ' Chegam soldados novos; alguns senhores de engenho vão embora.' : ' Os escravizados olham da porta. Esperam.') + ' <span class="muted">Modelo inventado.</span>' };
  });
};
HW.quadro40 = function (el) {
  cena(el, [{ id: 'a', r: 'Animais', op: ['mulas', 'cavalos'], v: 1 }, { id: 'r', r: 'Roupa', op: ['de viagem', 'de gala'], v: 1 }, { id: 'n', r: 'Pessoas', a: 3, b: 40, v: 30 }, { id: 'e', r: 'Espada no alto', op: ['não', 'sim'], v: 1 }], s => {
    const cor = s.a ? '#5B3A1E' : '#A08A6A', rp = s.r ? '#2457D6' : '#8C6A3A', bicho = (x, y, h) => R(x - 15 * h, y - 22 * h, 30 * h, 13 * h, cor, { s: NV, w: 1 }) + Ln(x - 11 * h, y - 10 * h, x - 11 * h, y, cor, 4 * h) + Ln(x + 11 * h, y - 10 * h, x + 11 * h, y, cor, 4 * h) + Ln(x + 13 * h, y - 20 * h, x + 21 * h, y - 32 * h, cor, 6 * h) + (s.a ? '' : Ln(x + 20 * h, y - 32 * h, x + 18 * h, y - 42 * h, cor, 2.6 * h)) + R(x - 5 * h, y - 38 * h, 10 * h, 17 * h, rp, { s: NV, w: 1 }) + C(x, y - 43 * h, 5 * h, '#E8B98A', NV, 1);
    let g = R(0, 0, 360, 166, '#C9A15A') + R(9, 9, 342, 148, '#CFE0EA', { s: NV, w: 1.4 }) + R(10, 84, 340, 72, '#C9A66B'); for (let i = 0; i < s.n - 1; i++) { const l = i % 2 ? 1 : -1, j = Math.floor(i / 2); g += bicho(180 + l * (54 + (j % 5) * 26), 100 + Math.floor(j / 5) * 14, .62); } g += bicho(180, 116, 1.25) + (s.e ? Ln(186, 72, 196, 58, '#E8B98A', 5) + Ln(196, 58, 200, 26, '#8E9AA8', 3) : '');
    const v = (s.a ? 0 : 1) + (s.r ? 0 : 1) + (s.n <= 12 ? 1 : 0) + (s.e ? 0 : 1), M = ['<b>Monumento.</b> Bonito, grande, falso nos detalhes. O governo paga.', '<b>Quase monumento.</b> Um detalhe verdadeiro escapou.', '<b>Meio a meio.</b> Ninguém fica contente.', '<b>Perto do relato.</b> O governo pergunta: cadê a glória?', '<b>Estrada, poeira, poucos.</b> Talvez assim. Quem penduraria no salão?'];
    return { f: [360, 166, g], n: M[v] };
  });
};
HW.cerco40 = function (el) {
  cena(el, [{ id: 'f', r: 'Semanas de farinha', a: 1, b: 12, v: 6 }, { id: 'b', r: 'Bocas', op: ['só soldados', 'soldados e moradores'], v: 1 }, { id: 't', r: 'Cerco por terra', a: 0, b: 100, v: 80, st: 10, u: '%' }, { id: 'm', r: 'Bloqueio por mar', a: 0, b: 100, v: 30, st: 10, u: '%' }], s => {
    const gasto = s.b ? 1.6 : .8, entra = (1 - s.t / 100) * .9 + (1 - s.m / 100) * .9, dia = gasto - entra, sem = dia > .02 ? s.f * (s.b ? 1 : 1.2) / dia : 99, P = []; for (let i = 0; i <= 52; i += 2) P.push([34 + i * 5.9, 112 - Math.min(90, Math.max(0, s.f - dia * i) * 7.4)]); let g = R(0, 0, 360, 140, '#F4F1E8') + `<path d="M34 112 ${P.map(p => `L${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ')} L340 112Z" fill="#E9D3A0" stroke="${LR}" stroke-width="2"/>` + Ln(34, 112, 344, 112, NV, 1.8) + Ln(34, 16, 34, 112, NV, 1.8) + T(340, 18, 'comida guardada', { a: 'end', fs: 12.5 }) + T(340, 131, 'um ano', { a: 'end', fs: 12.5 }) + (sem < 52 ? Ln(34 + sem * 5.9, 40, 34 + sem * 5.9, 112, VM, 2.4) + T(Math.min(300, Math.max(70, 34 + sem * 5.9)), 34, 'acabou', { c: VM, fs: 13 }) : '');
    return { f: [360, 140, g], n: (sem < 52 ? `A cidade aguenta <b>${fmt(Math.round(sem))} semanas</b>. ` : '<b>Resiste mais de um ano.</b> ') + (s.m < 50 && s.t > 60 ? 'Cercada por terra, ainda come pelo mar. Faltam navios.' : s.m >= 80 && s.t >= 80 ? 'Fechada dos dois lados, só resta embarcar.' : 'Há caminhos abertos.') + (s.b ? ' Os moradores passam fome antes dos soldados.' : ' Mandaram os moradores embora. Para onde?') + ' <span class="muted">Modelo inventado.</span>' };
  });
};
HW.adesao40 = function (el) {
  const N = ['set. 1822', 'out. 1822', 'nov. 1822', 'dez. 1822', 'jan. 1823', 'fev. 1823', 'mar. 1823', 'abr. 1823', 'mai. 1823', 'jun. 1823', 'jul. 1823', 'ago. 1823', 'set. 1823'], P = [['Rio, São Paulo e Minas', 0, 'dom Pedro governa daqui'], ['Pernambuco', 0, 'sem tropa portuguesa desde 1821'], ['Bahia', 10, 'tropa portuguesa sai em 2 de julho'], ['Maranhão', 10, 'aderiu em 28 de julho'], ['Pará', 11, 'aderiu em 15 de agosto']];
  cena(el, [{ id: 'm', r: 'Mês', a: 0, b: 12, v: 0, fmt: v => N[v] }], s => {
    let g = R(0, 0, 360, 162, '#F4F1E8'), k = 0; P.forEach((p, i) => { const ok = s.m >= p[1], y = 10 + i * 30; if (ok) k++; g += R(12, y, 336, 25, ok ? VD : '#fff', { s: NV, w: 1.4, rx: 5 }) + T(22, y + 17, p[0], { a: 'start', fs: 13, c: ok ? '#fff' : NV }) + T(338, y + 17, ok ? 'com o Rio' : 'em disputa', { a: 'end', fs: 12, c: ok ? '#fff' : VM }); });
    const at = P.filter(p => p[1] == s.m).map(p => p[0] + ': ' + p[2]).join('; ');
    return { f: [360, 162, g], n: `<b>${N[s.m]}:</b> ${k} de 5 linhas com o Rio. ` + (at ? at + '.' : s.m == 6 ? 'No Piauí, batalha do Jenipapo.' : s.m == 2 ? 'Na Bahia, batalha de Pirajá.' : s.m == 4 ? 'Na Bahia, combate em Itaparica.' : 'Nada muda no papel. Muda no campo.') + (k == 5 ? ' Falta ainda Portugal reconhecer: só em 1825.' : '') };
  });
};
HW.festa40 = function (el) {
  cena(el, [{ id: 'e', r: 'A escola ensina', op: ['não', 'sim'], v: 0 }, { id: 'f', r: 'Festa na rua', op: ['nunca', 'todo ano'], v: 0 }, { id: 'd', r: 'Documentos guardados', op: ['não', 'sim'], v: 0 }, { id: 'g', r: 'Gerações', a: 0, b: 8, v: 4 }], s => {
    const p = .45 + (s.e ? .22 : 0) + (s.f ? .28 : 0), v = Math.round(100 * Math.min(1, Math.pow(p, s.g))); let g = R(0, 0, 360, 142, '#1B2547'); for (let i = 0; i < 100; i++) { const x = 18 + (i % 20) * 17, y = 20 + Math.floor(i / 20) * 21; g += C(x, y, 6.4, i < v ? '#F6C445' : '#3A4570', '#fff', .7); } g += T(180, 132, 'amarelo: ainda conhece a história', { c: '#fff', fs: 12.5 });
    return { f: [360, 142, g], n: `Depois de ${s.g * 25} anos, <b>${v}</b> de 100 ainda sabem. ` + (v < 5 ? (s.d ? '<b>Quase todos esqueceram, mas há papel guardado.</b> Um pesquisador pode acender de novo.' : '<b>Apagou.</b> Sem papel, não há como reacender.') : v > 60 ? 'Festa e escola juntas fazem milagre.' : s.f ? 'A rua lembra mesmo sem livro.' : 'Contada em casa, a história vai perdendo gente.') + ' <span class="muted">Modelo inventado.</span>' };
  });
};

HW.dilema40 = function (el, p) {
  cena(el, [{ id: 'q', r: 'Caso', op: p.casos.map(x => x[0]), v: 0 }, { id: 'v', r: 'Seu peso', a: 0, b: 10, v: 5, fmt: v => v < 5 ? 'lado A' : v > 5 ? 'lado B' : 'em dúvida' }], s => {
    const c = p.casos[s.q], a = (s.v - 5) * 3.2 * Math.PI / 180, L = 120, dx = L * Math.cos(a), dy = L * Math.sin(a), pr = (x, y, t, k) => Ln(x, y, x - 24, y + 42, NV, 1.4) + Ln(x, y, x + 24, y + 42, NV, 1.4) + `<path d="M${x - 32} ${y + 42} Q${x} ${y + 66} ${x + 32} ${y + 42}Z" fill="${k}" stroke="${NV}" stroke-width="1.6"/>` + T(x, y + 56, t, { fs: 13, c: '#fff' });
    return { f: [360, 150, R(0, 0, 360, 150, '#F4F1E8') + Ln(180, 40, 180, 136, '#7A5230', 6) + Ln(148, 138, 212, 138, '#7A5230', 6) + Ln(180 - dx, 40 - dy, 180 + dx, 40 + dy, '#7A5230', 5) + C(180, 40, 6, '#D9A441', NV, 1.5) + pr(180 - dx, 40 - dy, 'A', AZ) + pr(180 + dx, 40 + dy, 'B', LR)], n: `<b>${c[1]}</b><br><b style="color:${AZ}">A.</b> ${c[2]}<br><b style="color:#B4570A">B.</b> ${c[3]}<br><span class="muted">Não há gabarito. Diga o seu lado e o argumento do outro que mais incomoda você.</span>` };
  });
};
