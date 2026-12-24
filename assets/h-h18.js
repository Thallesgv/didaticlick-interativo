// DidatiClick · História H18: simulações próprias (fio18, direitos18, pistas18, acrostico, horas18)
HW.fio18 = function (el) {
  const P = [['túnica', 6], ['pano de Kanesh', 36], ['vela de navio', 200]];
  cena(el, [{ id: 'p', r: 'Peça', op: P.map(x => x[0]), v: 1 }, { id: 'h', r: 'Horas por dia', a: 1, b: 12, v: 8 }, { id: 'n', r: 'Fiandeiras', a: 1, b: 10, v: 1 }], s => {
    const km = P[s.p][1], d = Math.ceil(km * 1000 / 50 / s.h / s.n); let g = R(0, 0, 360, 170, '#F1E0C2') + R(0, 146, 360, 24, '#C99B5A');
    for (let i = 0; i < s.n; i++) { const x = 24 + i * 22; g += Pg([[x - 9, 148], [x - 5, 118], [x + 5, 118], [x + 9, 148]], ['#7A3B5E', '#2457D6', '#1F7A5C'][i % 3], NV, 1.2) + C(x, 111, 6.5, '#E9C9A6', NV, 1.2) + Ln(x + 8, 122, x + 8, 140, '#8E5A2A', 1.6) + C(x + 8, 141, 3, '#5B3A1E'); }
    g += s.p == 0 ? Pg([[270, 50], [330, 50], [345, 76], [328, 80], [328, 140], [272, 140], [272, 80], [255, 76]], '#FBF3D6', NV, 2) : s.p == 1 ? R(262, 50, 80, 90, '#2457D6', { s: NV, w: 2 }) + [62, 78, 94, 110, 126].map(y => Ln(262, y, 342, y, '#F7D98A', 3)).join('') : Ln(300, 24, 300, 146, '#5B3A1E', 5) + Pg([[256, 36], [344, 36], [350, 120], [250, 120]], '#FBF3D6', NV, 2) + [270, 290, 310, 330].map(x => Ln(x, 36, x, 120, VM, 5)).join('');
    return { f: [360, 170, g], n: `<b>${km} km</b> de fio. Com ${s.n} ${s.n > 1 ? 'pessoas' : 'pessoa'} e ${s.h} h por dia, são <b>${fmt(d)}</b> ${d > 1 ? 'dias' : 'dia'} só fiando. ` + (s.p == 2 ? 'Sem esse trabalho, nenhum viking sairia do porto.' : 'Depois ainda falta tecer, lavar e costurar.') + ' <span class="muted">Estimativa: 50 metros por hora; tamanhos aproximados.</span>' };
  });
};
HW.direitos18 = function (el) {
  const Q = ['Ter bens em seu nome?', 'Pedir divórcio?', 'Falar no tribunal?', 'Ter cargo religioso?', 'Votar ou governar?'], L = [['Assur', [2, 2, 2, 1, 0], 'Por volta de 1900 a.C. Mercadoras emprestam prata e assinam contratos.'], ['Egito', [2, 2, 2, 2, 1], 'Faraós mulheres são raríssimas; bens próprios, comuns.'], ['Atenas', [1, 1, 0, 2, 0], 'Século IV a.C. Pai, marido ou filho responde por ela.'], ['Esparta', [2, 1, 0, 2, 0], 'Muitas terras nas mãos delas. Sabemos pouco do resto.'], ['Roma', [2, 2, 1, 2, 0], 'No império. Tutor no papel, negócios na prática.'], ['Reino franco', [1, 0, 1, 1, 1], 'Século IX. Senhoras nobres governam terras na falta do marido.']], N = ['não', 'com limites', 'sim'], K = [VM, LR, VD];
  cena(el, [{ id: 'l', r: 'Lugar', op: L.map(x => x[0]), v: 2 }], s => {
    const d = L[s.l]; let g = R(0, 0, 360, 190, '#F4F1E8'); Q.forEach((q, i) => { const y = 14 + i * 34; g += R(10, y, 340, 28, '#fff', { r: 6 }) + T(22, y + 19, q, { a: 'start', fs: 13 }) + R(250, y + 4, 92, 20, K[d[1][i]], { r: 10 }) + T(296, y + 18, N[d[1][i]], { fs: 12, c: '#fff' }); });
    return { f: [360, 190, g], n: `<b>${d[0]}</b>. ${d[2]} <span class="muted">Vale para mulheres livres. Para as escravizadas, quase tudo era “não”. Resumo simplificado.</span>` };
  });
};
HW.pistas18 = function (el) {
  const P = [['Espada e lanças', 3, 'Podem ser dela, herança ou homenagem.'], ['Dois cavalos', 2, 'Mostram posição alta.'], ['Jogo de estratégia', 1, 'Sugere comando. É pista leve.'], ['Sem feridas claras', -2, 'Muitos guerreiros também não têm marcas nos ossos.'], ['Sepultura perto do forte', 2, 'Vizinhança de soldados.'], ['DNA: mulher', 0, 'Diz quem ela era. Não diz o que fazia!']], on = new Set([0]);
  el.innerHTML = '<div class="chips" id="pp"></div><div class="fig" id="fg"></div><div class="nota" id="nt"></div>'; let u = 0;
  const go = () => {
    const t = [...on].reduce((a, i) => a + P[i][1], 0), x = 40 + (t + 2) / 10 * 280; $('pp').innerHTML = P.map((p, i) => `<button type="button" data-i="${i}" class="${on.has(i) ? 'on' : ''}">${p[0]}</button>`).join('');
    document.querySelectorAll('#pp button').forEach(b => b.onclick = () => { u = +b.dataset.i; on.has(u) ? on.delete(u) : on.add(u); go(); });
    $('fg').innerHTML = SVG(360, 110, R(0, 0, 360, 110, '#F4F1E8') + R(40, 50, 84, 18, '#D5DAE5') + R(124, 50, 98, 18, '#F6E6B4') + R(222, 50, 98, 18, '#A9D5B5') + T(82, 90, 'pouca base', { fs: 12 }) + T(173, 90, 'possível', { fs: 12 }) + T(271, 90, 'provável', { fs: 12 }) + Pg([[x, 48], [x - 9, 30], [x + 9, 30]], LR, NV, 1.6) + T(180, 20, 'Era guerreira?', { fs: 14 }));
    $('nt').innerHTML = `<b>${P[u][0]}</b>${on.has(u) ? '' : ' (desligada)'}. ${P[u][2]} <span class="muted">Os pesos são uma opinião. Você daria outros? Só cuide para usar os mesmos num esqueleto de homem.</span>`;
  }; go();
};
HW.acrostico = function (el) {
  const V = [['CORAGEM', ['Cuida de ti quando eu não puder.', 'Ouve primeiro, responde depois.', 'Respeita quem trabalha contigo.', 'Anota o que te ensinam.', 'Guarda silêncio diante do boato.', 'Escolhe amigos que te digam não.', 'Manda notícia, nem que seja curta.']], ['IRMÃO', ['Inda não sei que nome lhe deram.', 'Reparte com ele o que aprenderes.', 'Mostra-lhe este livro um dia.', 'À noite, conta-lhe de mim.', 'O que vos separa é só a estrada.']], ['VOLTA', ['Vejo da torre o caminho vazio.', 'O vinho este ano foi pouco.', 'Leio de novo a tua carta.', 'Tenho dívidas e tenho esperança.', 'A porta não está trancada.']], ['LEIA', ['Livro também é companhia.', 'Em cada página, procura uma pergunta.', 'Imita as abelhas: colhe de muitas flores.', 'A noite passa mais depressa assim.']]];
  let k = 0, ac = 0, tot = 0; const lim = t => t.normalize('NFD').replace(/[^A-Za-z]/g, '').toUpperCase();
  el.innerHTML = '<div id="vs" style="font-size:16px;line-height:1.9"></div><div class="row" style="margin-top:10px"><input id="rp" type="text" aria-label="Sua resposta" placeholder="palavra escondida" style="flex:1;min-width:150px;font-size:16px;padding:9px;border:1.5px solid #C9D0DA;border-radius:9px"><button type="button" class="or" id="ok2">OK</button><button type="button" class="alt" id="px">Outro</button></div><div id="am"></div><p class="muted">Versos escritos para esta apostila, com temas do livro de Dhuoda. O acróstico dela é em latim.</p>';
  const go = () => { $('vs').innerHTML = V[k][1].map(l => `<div>${l}</div>`).join(''); $('rp').value = ''; };
  $('ok2').onclick = () => { const r = lim($('rp').value); if (!r) return msg('am', 'Escreva a palavra antes do OK.', 'info'); tot++; const c = r == lim(V[k][0]); if (c) ac++; msg('am', c ? `Certo: ${V[k][0]}! Acertos: ${ac} de ${tot}.` : 'Ainda não. Leia só a primeira letra de cada linha, de cima para baixo.', c ? 'ok' : 'bad'); if (c) $('vs').innerHTML = V[k][1].map(l => `<div><b style="color:${LR};font-size:20px">${l[0]}</b>${l.slice(1)}</div>`).join(''); };
  $('px').onclick = () => { k = (k + 1) % V.length; msg('am', ''); go(); }; go();
};
HW.horas18 = function (el) {
  cena(el, [{ id: 'm', r: 'Mulher, h/semana', a: 0, b: 40, v: 21 }, { id: 'h', r: 'Homem, h/semana', a: 0, b: 40, v: 12 }, { id: 'a', r: 'Anos', a: 1, b: 50, v: 10 }], s => {
    const d = v => Math.round(v * 52 * s.a / 24), b = (y, v, t, c) => T(20, y - 6, t, { a: 'start', fs: 13 }) + R(20, y, 250, 26, '#fff', { r: 5 }) + R(20, y, v / 40 * 250, 26, c, { r: 5 }) + T(280, y + 18, fmt(d(v)) + ' dias', { a: 'start', fs: 13 }), df = Math.abs(d(s.m) - d(s.h));
    return { f: [360, 140, R(0, 0, 360, 140, '#F4F1E8') + b(28, s.m, 'mulher', '#7A4BB5') + b(88, s.h, 'homem', AZ)], n: `Em <b>${s.a}</b> ${s.a > 1 ? 'anos' : 'ano'}, a diferença é de <b>${fmt(df)}</b> ${df == 1 ? 'dia' : 'dias'} inteiros, sem dormir. ` + (df == 0 ? 'Casa dividida por igual.' : df > 365 ? `São ${fmt(Math.round(df / 36.5) / 10)} anos da vida de alguém.` : 'O que daria para fazer com eles?') + ' <span class="muted">No Brasil de 2022: 21,3 e 11,7 horas (IBGE).</span>' };
  });
};
