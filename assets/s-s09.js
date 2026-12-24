// S09 · Indústria Cultural e Mídia: simulações e dados dos desafios
const NV = '#0E2354', LJ = '#F7821F', AZ = '#2457D6', VD = '#15803D', VM = '#D7263D', CZ = '#6B7280', RX = '#7A4BB5', TQ = '#0E9AA7';
const quebra = (t, m) => { const L = ['']; t.split(' ').forEach(w => { if ((L[L.length - 1] + ' ' + w).length > m) L.push(w); else L[L.length - 1] += ' ' + w; }); return L.map(l => l.trim()); };
const linhas = (t, m, x, y, o, p) => quebra(t, m).map((l, i) => T(x, y + i * (p || 16), l, o)).join('');
// M1: fórmula do sucesso
SW.sucesso = function (el) {
  const I = [['introdução', ['5 segundos', '1 minuto']], ['refrão', ['antes de 1 minuto', 'só no fim']], ['batida', ['a da moda', 'inventada']], ['letra', ['amor e festa', 'um eclipse em 1919']], ['voz', ['famosa', 'desconhecida']]];
  cena(el, I.map((x, i) => ({ id: 'i' + i, r: x[0], op: x[1] })), s => {
    const n = I.filter((_, i) => s['i' + i] == 0).length, seg = 10 + n * 17, sur = 95 - n * 18; let g = '';
    [['segurança de venda', seg, VD], ['surpresa', sur, RX], ['parecida com as outras', 8 + n * 18, LJ]].forEach((q, i) => { const y = 8 + i * 30; g += T(162, y + 15, q[0], { fs: 12, a: 'end' }) + R(170, y, 180, 20, '#EEF1F7', { r: 5 }) + R(170, y, q[1] * 1.8, 20, q[2], { r: 5 }); });
    return { f: [360, 98, g], n: n == 5 ? 'Tudo na fórmula. O estúdio aprova na hora. Em seis meses, ninguém distingue essa das outras cem.' : n >= 3 ? `<b>${n} de 5</b> itens na fórmula. Um toque de diferença, para parecer nova: é o que a indústria mais faz.` : n ? `Só <b>${n} de 5</b> na fórmula. O estúdio hesita. Pode encalhar ou inaugurar uma moda.` : 'Nada da fórmula. Quase certo que encalhe. Mas é assim que nascem os estilos que, depois, todos copiam.' }; });
};
// M2: número de cópias
SW.copias = function (el) {
  const A = ['pintura', 'gravura', 'fotografia', 'filme'], O = [1, .5, .1, 0], N = ['1', '100', '10 mil', '1 mi'];
  cena(el, [{ id: 'k', r: 'Arte', op: A }, { id: 'c', r: 'cópias', a: 0, b: 3, v: 0, fmt: v => N[v] }], s => {
    const n = [1, 8, 32, 112][s.c]; let g = ''; for (let i = 0; i < n; i++) { const w = n == 1 ? 60 : 11, x = n == 1 ? 60 : 8 + (i % 14) * 13, y = n == 1 ? 14 : 6 + Math.floor(i / 14) * 13; g += R(x, y, w, n == 1 ? 74 : 11, i == 0 && O[s.k] > .3 ? LJ : '#AEC3F5', { r: 2, s: n == 1 ? NV : null }); }
    const cu = O[s.k] * 100, ex = [3, 20, 60, 100][s.c]; [['culto (única)', cu + (O[s.k] == 1 ? 0 : 0), LJ], ['exposição (vista)', ex, AZ]].forEach((q, i) => { const y = 24 + i * 44; g += T(204, y, q[0], { fs: 11.5, a: 'start' }) + R(204, y + 5, 150, 14, '#EEF1F7', { r: 4 }) + R(204, y + 5, Math.max(2, q[1] * 1.5), 14, q[2], { r: 4 }); });
    return { f: [360, 112, g], n: [['Uma só, na parede de alguém. Poucos a viram.', 'Reproduzida, ganha fama. A pessoa vê a cópia e passa a querer ver <b>a</b> original.', 'Está em livros e canecas. O original fica no centro, cada vez mais procurado.', 'Todos a conhecem sem nunca tê-la visto. A fila do museu dobra a esquina.'], ['Uma prova de teste, saída da placa.', 'O artista numera: 12 de 100. É cópia, mas rara.', 'A placa se gasta. As primeiras valem mais.', 'Virou cartaz. Já não importa o número.'], ['Uma revelação só. Mas qual seria a “verdadeira”, se o negativo faz outra igual?', 'Todas iguais. Algumas valem mais só porque o fotógrafo assinou.', 'Está nos jornais. Pode mudar a opinião de um país.', 'Corre o mundo num dia. Ninguém pergunta pelo original.'], ['Feito para uma só pessoa ver? Não faria sentido.', 'Cem salas. Toda sessão é a obra inteira.', 'Dez mil exibições. Nenhuma é menos filme que a outra.', 'Um milhão assiste ao mesmo tempo. A cópia <b>é</b> a obra.']][s.k][s.c] }; });
};
// M3: editar a capa
SW.capa = function (el) {
  const N = [['Assalto no centro', 'a violência', VM], ['Fila no posto de saúde', 'a saúde', VD], ['Preço do arroz sobe', 'os preços', LJ], ['Rio transborda', 'as enchentes', AZ], ['Escola sem professor', 'a educação', RX], ['Craque troca de clube', 'nenhum: só se fala de futebol', TQ]];
  let L = [0, 1, 5];
  cena(el, N.map((x, i) => ({ id: 'n' + i, bt: x[0], c: 'alt', on: () => { if (L.includes(i)) L = L.filter(k => k != i); else { L.push(i); if (L.length > 3) L.shift(); } } })), () => {
    let g = R(6, 4, 170, 142, '#fff', { r: 4, s: NV }) + T(91, 24, 'JORNAL DA CIDADE', { fs: 12.5 }) + Ln(14, 31, 168, 31, NV, 1.6); L.forEach((k, i) => { const y = i ? 88 + (i - 1) * 28 : 38; g += R(14, y, 154, i ? 24 : 44, N[k][2], { r: 4 }) + T(91, y + (i ? 16 : 27), N[k][0], { fs: i ? 11 : 13, c: '#fff' }); });
    g += T(270, 22, 'Maior problema do país?', { fs: 11.5 }); const P = [52, 30, 18]; L.forEach((k, i) => { const y = 32 + i * 36; g += T(192, y + 10, N[k][1].split(':')[0] == 'nenhum' ? 'não sei' : N[k][1], { fs: 11, a: 'start' }) + R(192, y + 14, P[i] * 2.6, 14, N[k][2], { r: 3 }) + T(198 + P[i] * 2.6, y + 26, P[i] + '%', { fs: 11, a: 'start' }); });
    const f = N.filter((_, i) => !L.includes(i)).map(x => x[0].toLowerCase());
    return { f: [360, 150, g], n: (L.length < 3 ? 'Escolha três. ' : '') + `Aconteceu, mas seu leitor não soube: <b>${f.join('; ')}</b>. A primeira que você toca vira manchete. <i>Percentuais inventados.</i>` }; });
};
// M4: criar anúncio
SW.anuncio = function (el) {
  const P = ['garrafa de água', 'tênis', 'carro', 'macarrão'], D = ['pertencer', 'distinguir-se', 'medo', 'liberdade'], X = [['A água da nossa turma.', 'Fonte única. Só 900 garrafas.', 'Você sabe o que há na sua torneira?', 'Beba. Respire. Desapareça do mapa.'], ['Corra com a gente.', 'Não é para todos.', 'Seu joelho não perdoa tênis barato.', 'O chão é seu.'], ['Cabe a família inteira. E o cachorro.', 'Eles vão reparar na garagem.', 'E se o outro carro não frear?', 'Domingo não tem endereço.'], ['Domingo tem cheiro de casa cheia.', 'Trigo italiano, corte de bronze.', 'Seu filho comeu bem hoje?', 'Três minutos. O resto do dia é seu.']];
  const C4 = [AZ, RX, VM, VD];
  cena(el, [{ id: 'p', r: 'Produto', op: P }, { id: 'd', r: 'Desejo', op: D }], s => {
    const c = C4[s.d], ic = [`<path d="M52 30h16v14q10 6 10 18v44h-36v-44q0 -12 10 -18z" fill="#fff"/>`, `<path d="M24 92v-30l14 -4q6 16 22 18l30 6q8 4 6 14h-70z" fill="#fff"/>`, `<path d="M20 90v-16l14 -4 12 -18h32l14 20 10 4v14z" fill="#fff"/><circle cx="42" cy="92" r="8" fill="${NV}"/><circle cx="82" cy="92" r="8" fill="${NV}"/>`, `<path d="M26 66h68q-2 36 -34 36t-34 -36z" fill="#fff"/><path d="M40 58q6 -14 0 -24M58 58q6 -14 0 -24M76 58q6 -14 0 -24" stroke="#fff" stroke-width="4" fill="none"/>`][s.p];
    const g = R(4, 4, 352, 122, c, { r: 10 }) + ic + linhas(X[s.p][s.d], 20, 230, 66 - (quebra(X[s.p][s.d], 20).length - 1) * 11, { fs: 17, c: '#fff' }, 23);
    return { f: [360, 130, g], n: `O mesmo produto, agora vendido como <b>${['companhia', 'prestígio', 'proteção', 'liberdade'][s.d]}</b>. ` + ['Falta de turma não se resolve no caixa.', 'Se todos comprarem, deixa de distinguir. Aí lançam outro.', 'Primeiro mostra o perigo, depois o remédio.', 'A liberdade vem em doze parcelas.'][s.d] }; });
};
// M5: audiência e participação
SW.ibope = function (el) {
  cena(el, [{ id: 'l', r: 'TVs ligadas', a: 10, b: 100, v: 60, st: 5 }, { id: 'n', r: 'na novela, entre as ligadas', a: 0, b: 100, v: 50, st: 5, fmt: v => v + '%' }], s => {
    const k = Math.round(s.l * s.n / 100); let g = ''; for (let i = 0; i < 100; i++) g += R(8 + (i % 20) * 17.2, 6 + Math.floor(i / 20) * 17.2, 14, 14, i < k ? LJ : i < s.l ? '#9DB7F0' : '#E3E8F2', { r: 3 });
    [[LJ, 'na novela'], ['#9DB7F0', 'outro canal'], ['#CBD3E1', 'desligada']].forEach((q, i) => g += R(8 + i * 116, 98, 11, 11, q[0], { r: 2 }) + T(24 + i * 116, 108, q[1], { fs: 11.5, a: 'start' }));
    return { f: [360, 114, g], n: `Audiência: ${k} em 100 casas = <b>${k}%</b>. Participação: ${k} em ${s.l} ligadas = <b>${Math.round(k / s.l * 100)}%</b>. Tente baixar uma e subir a outra.` }; });
};
// M6: o buraco na página
SW.censor = function (el) {
  const N = ['epidemia de meningite', 'protesto de estudantes', 'desvio de verba'], O = ['a notícia', 'nada: página refeita', 'receita de bolo', 'versos de Camões'];
  cena(el, [{ id: 'k', r: 'Notícia cortada', op: N }, { id: 'o', r: 'O que sai no lugar', op: O }], s => {
    const Lc = (x, y, n, w) => { let r = ''; for (let i = 0; i < n; i++) r += Ln(x, y + i * 8, x + w, y + i * 8, '#A9B4CC', 2.4); return r; };
    let g = R(60, 4, 240, 146, '#fff', { r: 4, s: NV }) + T(180, 24, 'O JORNAL', { fs: 14 }) + Ln(70, 31, 290, 31, NV, 1.6) + Lc(70, 44, 13, 64) + Lc(226, 44, 13, 64);
    g += s.o == 0 ? R(142, 38, 76, 104, '#DCFCE7', { r: 3, s: VD }) + linhas(N[s.k], 11, 180, 70, { fs: 12, c: VD }, 16) : s.o == 1 ? Lc(146, 44, 13, 68) : s.o == 2 ? R(142, 38, 76, 104, '#FFF1E4', { r: 3, s: LJ }) + linhas('Bolo de fubá: três ovos, duas xícaras de…', 12, 180, 60, { fs: 11, c: LJ }, 15) : R(142, 38, 76, 104, '#F3EDFB', { r: 3, s: RX }) + linhas('As armas e os barões assinalados…', 11, 180, 66, { fs: 11.5, c: RX }, 16);
    return { f: [360, 154, g], n: [['As famílias correm ao posto. Vidas são salvas.', 'O leitor sabe, e pode apoiar ou criticar.', 'A Justiça investiga. O culpado responde.'][s.k], 'O leitor não desconfia de nada. É a censura <b>perfeita</b>: ninguém sabe que houve corte.', 'Bolo na página de política? O leitor estranha e entende: <b>aqui havia uma notícia</b>. Só não sabe qual.', 'Quem conhece o código percebe o corte. Quem não conhece acha o jornal mais culto.'][s.o] }; });
};
// M8: recomendador
SW.recomenda = function (el) {
  const K = [AZ, LJ, VD, RX, TQ, VM], N = ['pop', 'samba', 'sertanejo', 'rap', 'clássica', 'rock'], B = [0, 1, 2, 3, 4, 5, 0, 3, 1, 5, 2, 4];
  cena(el, [{ id: 'g', r: 'Você deu play em', op: N }, { id: 'p', r: 'repetir o que já ouviu', a: 0, b: 100, v: 80, st: 10, fmt: v => v + '%' }], s => {
    let g = '', f = 1 / 6; const F = []; for (let w = 0; w < 6; w++) { F.push(f); const n = Math.round(12 * f); g += T(52, 20 + w * 22, w ? `sem. ${w}` : 'início', { fs: 11, a: 'end' }); const o = B.filter(x => x != s.g); for (let i = 0; i < 12; i++) g += R(60 + i * 24.5, 6 + w * 22, 21, 18, i < n ? K[s.g] : K[o[(i * 3 + w) % o.length]], { r: 4 }); f = f + (1 - f) * s.p / 100 * .6; }
    N.forEach((n, i) => g += C([14, 62, 124, 198, 242, 308][i], 148, 5, K[i]) + T([22, 70, 132, 206, 250, 316][i], 152, n, { fs: 10, a: 'start' }));
    const e = Math.round(F[5] * 100); return { f: [362, 158, g], n: `Na quinta semana, <b>${N[s.g]}</b> ocupa cerca de ${e}% da lista. ` + (e > 90 ? 'Você quase não encontra outra coisa. Foi você que escolheu?' : e > 45 ? 'Ainda há janelas para o resto do mundo.' : 'A lista continua variada, e o sistema perde um pouco de audiência.') + ' <i>Modelo simplificado.</i>' }; });
};
// dados dos desafios
const INC = ['padronização', 'pseudoindividualização'];
const INQ = [['“Todo episódio dura 22 minutos e acaba bem.”', 0, 'é a estrutura que se repete'], ['“O mesmo celular em seis cores novas.”', 1, 'a cor dá ar de escolha pessoal'], ['“Todo vídeo do canal começa com a mesma frase.”', 0, 'é a fórmula do canal'], ['“Sua retrospectiva, exclusiva, igual à de milhões.”', 1, 'parece única e é feita em série'], ['“Comédias românticas: brigam, separam-se, correm no aeroporto.”', 0, 'o roteiro é sempre o mesmo'], ['“Lata de refrigerante com o seu nome.”', 1, 'só o rótulo muda'], ['“Dez músicas com a mesma batida.”', 0, 'a base se repete'], ['“Capa alternativa para colecionadores.”', 1, 'o conteúdo é igual']];
const CUC = ['culto', 'exposição'];
const CUQ = [['“Uma relíquia mostrada só no dia da festa.”', 0, 'vale por ser única e rara'], ['“Um vídeo feito para viralizar.”', 1, 'vale por circular'], ['“A carta escrita à mão pelo bisavô.”', 0, 'é única, com história'], ['“Um cartaz colado em toda a cidade.”', 1, 'vale por ser visto'], ['“O violão que foi do cantor.”', 0, 'ele o tocou, e nenhum outro serve'], ['“Um filme em três mil salas.”', 1, 'nasceu para ser copiado'], ['“A única foto que restou da casa antiga.”', 0, 'até a foto vira relíquia quando é a última'], ['“Uma figurinha de aplicativo usada por milhões.”', 1, 'só existe porque circula']];
const AGC = ['agendamento', 'enquadramento'];
const AGQ = [['“O telejornal abriu dez dias seguidos com a dengue.”', 0, 'pôs o tema na conversa'], ['“Chamou o acordo de derrota.”', 1, 'a palavra dá o sentido'], ['“Nenhum jornal citou a falta de água no bairro.”', 0, 'o tema ficou de fora'], ['“A foto mostra só os vidros quebrados.”', 1, 'o recorte sugere a leitura'], ['“Criou-se uma página diária sobre racismo.”', 0, 'garantiu lugar ao assunto'], ['“Entrevistou apenas os patrões sobre a greve.”', 1, 'a fonte escolhe o ângulo'], ['“A eleição saiu da capa, entrou o futebol.”', 0, 'trocou o assunto do dia'], ['“Escreveu morreu, em vez de foi morto.”', 1, 'o verbo esconde quem agiu']];
const APC = ['pertencer', 'distinguir-se', 'medo', 'liberdade'];
const APQ = [['“A escolha de quem é da galera.”', 0, 'promete fazer parte'], ['“Exclusivo para clientes especiais.”', 1, 'promete estar acima dos demais'], ['“Você vai mesmo sair de casa sem proteção?”', 2, 'aponta um perigo e vende o remédio'], ['“Largue tudo e vá.”', 3, 'promete não ter amarras'], ['“Só falta você!”', 0, 'usa o temor de ficar de fora do grupo'], ['“O relógio de quem chegou lá.”', 1, 'vende prestígio'], ['“E se for tarde demais?”', 2, 'aperta o temor da perda'], ['“Sem contrato, sem chefe, sem hora.”', 3, 'vende autonomia']];
const CEC = ['governo', 'dinheiro', 'medo do próprio autor', 'critério jornalístico'];
const CEQ = [['“O ministério proibiu a exibição do filme.”', 0, 'foi uma autoridade do Estado'], ['“O patrocinador pediu, e a matéria sumiu.”', 1, 'a verba falou mais alto'], ['“Ela apagou o texto antes de mostrar a alguém.”', 2, 'é autocensura'], ['“A fonte mentiu, e a história foi descartada.”', 3, 'o que é falso não se publica'], ['“Um fiscal lê o jornal antes de ele ser impresso.”', 0, 'é censura prévia'], ['“O dono da TV é sócio da empresa denunciada.”', 1, 'o interesse do patrão calou'], ['“Pensou no processo e trocou de assunto.”', 2, 'desistiu por temor'], ['“Não se publicou o nome do menor de idade.”', 3, 'a lei e a ética protegem o jovem']];
const LEC = ['dominante', 'negociada', 'de oposição'];
const LEQ = [['“Entendi o anúncio. E não caio nessa.”', 2, 'entende o código e o recusa'], ['“Lindo! Quero um igual.”', 0, 'aceita como foi proposto'], ['“Concordo, mas aqui em casa não daria certo.”', 1, 'aceita e adapta'], ['“Por que o herói nunca é negro?”', 2, 'questiona o que a obra esconde'], ['“Se saiu no jornal, é verdade.”', 0, 'aceita sem reservas'], ['“Gostei do conselho, menos da parte do dinheiro.”', 1, 'fica com uma parte'], ['“Essa história de superação serve para não pagarem direito.”', 2, 'lê contra a mensagem'], ['“O filme é bom, só exagera no fim.”', 1, 'aprova com ressalvas']];
