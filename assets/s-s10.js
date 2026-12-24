// S10 · Juventudes: simulações e dados dos desafios
const NV = '#0E2354', LJ = '#F7821F', AZ = '#2457D6', VD = '#15803D', VM = '#D7263D', CZ = '#6B7280', RX = '#7A4BB5', TQ = '#0E9AA7';
// M1: o que a lei permite em cada idade
SW.idade = function (el) {
  const F = [['trabalhar como aprendiz', 14, 25], ['ter direitos do Estatuto da Juventude', 15, 30], ['votar', 16, 200], ['ter emprego comum', 16, 200], ['dirigir', 18, 200], ['responder como adulto por um crime', 18, 200], ['ser vereador', 18, 200], ['ser deputado', 21, 200], ['ser presidente', 35, 200]];
  cena(el, [{ id: 'a', r: 'idade', a: 10, b: 40, v: 16, fmt: v => v + ' anos' }], s => {
    let g = gente(34, 128, LJ, .9 + Math.min(s.a, 20) / 18); F.forEach((f, i) => { const on = s.a >= f[1] && s.a < f[2], y = 4 + i * 19; g += R(76, y, 278, 16, on ? '#DCFCE7' : '#F1F3F8', { r: 4, s: on ? VD : null }) + T(84, y + 12, (on ? '✓ ' : '') + f[0], { fs: 11, a: 'start', c: on ? VD : '#9AA5BD' }) + T(346, y + 12, f[2] < 100 ? `${f[1]} a ${f[2] - 1}` : f[1], { fs: 11, a: 'end', c: on ? VD : '#9AA5BD' }); });
    const n = F.filter(f => s.a >= f[1] && s.a < f[2]).length;
    return { f: [360, 178, g], n: s.a < 14 ? 'Para a lei, ainda não é hora de trabalhar.' : `Aos ${s.a} anos, <b>${n}</b> de ${F.length} portas abertas. ` + (s.a < 18 ? 'Adulto para votar, mas não para dirigir: a lei não tem uma idade só.' : s.a < 30 ? 'Adulto por inteiro para a Justiça e ainda jovem para o Estatuto.' : s.a < 35 ? 'Já não é jovem para a lei, e ainda não pode ser presidente.' : 'Todas as idades mínimas ficaram para trás.') }; });
};
// M3: três dias de 24 horas
SW.dias = function (el) {
  const J = ['mora no centro', 'mora na periferia', 'mora no campo'], P = [[['dormir', 8, NV], ['escola', 6, AZ], ['estudo e curso', 3, TQ], ['transporte', 1, CZ], ['casa', .5, VM], ['trabalho', 0, LJ], ['lazer', 5.5, VD]], [['dormir', 6, NV], ['escola', 5, AZ], ['estudo e curso', .5, TQ], ['transporte', 3, CZ], ['casa', 2, VM], ['trabalho', 6, LJ], ['lazer', 1.5, VD]], [['dormir', 7.5, NV], ['escola', 5, AZ], ['estudo e curso', 1, TQ], ['transporte', 3, CZ], ['casa', 1.5, VM], ['trabalho', 3, LJ], ['lazer', 3, VD]]];
  cena(el, [{ id: 'j', r: 'Quem', op: J }, { id: 'g', r: 'É', op: ['rapaz', 'moça'] }], s => {
    const L = P[s.j].map(x => [...x]); if (s.g) { L[4][1] += 1.5; L[6][1] -= 1; L[2][1] = Math.max(0, L[2][1] - .5); } let g = ''; L.forEach((l, i) => { const y = 4 + i * 21; g += T(112, y + 13, l[0], { fs: 11.5, a: 'end' }) + R(118, y, Math.max(1, l[1] * 25), 17, l[2], { r: 3 }) + T(124 + l[1] * 25, y + 13, fmt(l[1]) + ' h', { fs: 11, a: 'start' }); });
    return { f: [360, 152, g], n: `Lazer e estudo livre: <b>${fmt(L[6][1] + L[2][1])} h</b>. ` + ['O dia rende: a casa é perto, e ninguém depende dele.', 'O ônibus e o trabalho comem o dia. Pedir “mais dedicação” é pedir horas que não há.', 'A escola fica longe, e há serviço no sítio.'][s.j] + (s.g ? ' Sendo moça, sobe o trabalho da casa.' : ' Troque para moça e veja o que muda.') }; });
};
// M4: bola de neve do pânico
SW.panico = function (el) {
  cena(el, [{ id: 'c', r: 'Casos reais', a: 1, b: 20, v: 5 }, { id: 'e', r: 'Exagero da manchete', a: 1, b: 5, v: 3, fmt: v => v + ' vezes' }, { id: 'i', r: 'Jovens imitam o rótulo', op: ['não', 'sim'] }], s => {
    let g = Ln(26, 126, 350, 126), r = s.c; const Rr = [], M = []; for (let w = 0; w < 5; w++) { Rr.push(r); M.push(r * s.e * (1 + w * .15 * (s.e - 1))); r = s.i ? r + M[w] * .12 : r; } const mx = Math.max(...M, 20);
    Rr.forEach((q, w) => { const x = 34 + w * 64; g += R(x, 126 - q / mx * 108, 24, q / mx * 108, AZ, { r: 2 }) + R(x + 26, 126 - M[w] / mx * 108, 24, M[w] / mx * 108, LJ, { r: 2 }) + T(x + 25, 140, `sem. ${w + 1}`, { fs: 10.5, c: CZ }) + T(x + 12, 121 - q / mx * 108, Math.round(q), { fs: 10 }) + T(x + 38, 121 - M[w] / mx * 108, Math.round(M[w]), { fs: 10 }); });
    g += R(60, 148, 10, 10, AZ, { r: 2 }) + T(75, 157, 'aconteceu', { fs: 11, a: 'start' }) + R(180, 148, 10, 10, LJ, { r: 2 }) + T(195, 157, 'o público imagina', { fs: 11, a: 'start' });
    return { f: [360, 162, g], n: s.e == 1 ? 'Manchete do tamanho do fato. O público imagina o que de fato há.' : `Na quinta semana, o público imagina <b>${Math.round(M[4] / Rr[4])} vezes</b> mais casos do que existem. ` + (s.i ? 'E os casos reais também cresceram: o rótulo ensinou o papel.' : 'O fato não cresceu; o medo, sim.') }; });
};
// M5: cem jovens
SW.cem = function (el) {
  const G = ['todos', 'homens', 'mulheres', '10% mais pobres', '10% mais ricos'], V = [19.2, 13.5, 25, 47.5, 6.2], P = [23.9, 31.2, 19.9, 0, 0];
  cena(el, [{ id: 'k', r: 'Grupo', op: G }], s => {
    const n = Math.round(V[s.k]), p = Math.round(V[s.k] * P[s.k] / 100); let g = ''; for (let i = 0; i < 100; i++) g += gente(14 + (i % 20) * 17.3, 26 + Math.floor(i / 20) * 27, i < p ? LJ : i < n ? VM : '#C9D2E6', .5);
    (P[s.k] ? [[LJ, 'procuram'], [VM, 'não procuram'], ['#C9D2E6', 'estudam ou trabalham']] : [[VM, 'sem estudo e ocupação'], ['#C9D2E6', 'estudam ou trabalham']]).forEach((q, i) => { const x = P[s.k] ? [8, 90, 196][i] : [8, 190][i]; g += R(x, 146, 10, 10, q[0], { r: 2 }) + T(x + 14, 155, q[1], { fs: 11, a: 'start' }); });
    return { f: [360, 160, g], n: `<b>${fmt(V[s.k])}%</b> não estudam nem estão ocupados. ` + ['Desses, 3 em cada 4 nem procuram: é preciso perguntar por quê.', 'Quase um terço deles procura emprego.', 'Quatro em cada cinco não procuram. Muitas já trabalham: em casa, cuidando de alguém.', 'Quase metade. Faltam creche, transporte, escola e contatos.', 'A mesma idade, outro mundo.'][s.k] }; });
};
// M6: assembleia
SW.assembleia = function (el) {
  cena(el, [{ id: 'p', r: 'presentes', a: 5, b: 100, v: 30, st: 5 }, { id: 'f', r: 'a favor, entre eles', a: 0, b: 100, v: 60, st: 5, fmt: v => v + '%' }, { id: 'q', r: 'Presença mínima exigida', op: ['nenhuma', '25', '51'] }], s => {
    const y = Math.round(s.p * s.f / 100); let g = ''; for (let i = 0; i < 100; i++) g += gente(14 + (i % 20) * 17.3, 26 + Math.floor(i / 20) * 27, i < y ? VD : i < s.p ? VM : '#D5DCEA', .5);
    [[VD, 'a favor'], [VM, 'contra'], ['#D5DCEA', 'não vieram']].forEach((q, i) => g += R(20 + i * 112, 146, 10, 10, q[0], { r: 2 }) + T(35 + i * 112, 155, q[1], { fs: 11.5, a: 'start' }));
    const m = [0, 25, 51][s.q], ok = s.p >= m;
    return { f: [360, 160, g], n: !ok ? `Vieram ${s.p}, e a regra pede ${m}. <b>Não vale</b>: remarca-se, com novo aviso.` : `${y} de ${s.p} a favor: ${y * 2 > s.p ? '<b>aprovado</b>' : '<b>rejeitado</b>'}. ` + (y * 2 > s.p ? `Decidiram ${y} em nome de 100. ` : '') + (y * 2 > s.p && y < 30 ? 'É pouca gente. Quem ficou de fora vai aceitar?' : 'Quem perdeu continua com direito de discordar.') }; });
};
// M7: horas de sono
SW.sono = function (el) {
  const H = v => { const h = Math.floor(v) % 24, m = Math.round((v % 1) * 60); return h + 'h' + (m ? String(m).padStart(2, '0') : ''); };
  cena(el, [{ id: 's', r: 'O sinal toca às', a: 7, b: 9, v: 7, st: .25, fmt: H }, { id: 'o', r: 'transporte', a: 0, b: 120, v: 45, st: 15, fmt: v => v + ' min' }, { id: 'c', r: 'celular na cama', a: 0, b: 120, v: 45, st: 15, fmt: v => v + ' min' }], s => {
    const d = 23 + s.c / 60, a = 24 + s.s - s.o / 60 - .75, h = a - d, X = v => 16 + (v - 22) * 29.5; let g = R(X(22), 34, X(33) - X(22), 34, '#EEF1F7', { r: 6 }) + R(X(23), 34, X(d) - X(23), 34, LJ, { r: 0 }) + R(X(d), 34, X(a) - X(d), 34, h >= 8 ? VD : h >= 6.5 ? AZ : VM, { r: 0 }) + T((X(d) + X(a)) / 2, 56, `dorme ${H(h)}`, { fs: 13, c: '#fff' }) + Ln(X(24 + s.s), 26, X(24 + s.s), 76, NV, 3) + T(X(24 + s.s), 20, 'sinal', { fs: 11 });
    [22, 24, 26, 28, 30, 32].forEach(t => g += T(X(t), 86, t % 24 + 'h', { fs: 11, c: CZ })); if (s.c >= 30) g += T((X(23) + X(d)) / 2, 28, 'tela', { fs: 11, c: LJ });
    const f = 8 - h; return { f: [360, 92, g], n: `Acorda às <b>${H(a)}</b>. ` + (h >= 8 ? 'Oito horas ou mais: dentro do recomendado.' : `Faltam ${H(f)} por noite. Em cinco noites, ${H(f * 5)}.`) + ' Mexa em cada causa: qual delas depende só de você?' }; });
};
// M8: enquete com contas falsas
SW.enquete = function (el) {
  cena(el, [{ id: 'a', r: 'preferem Ana, entre os honestos', a: 50, b: 80, v: 60, fmt: v => v + '%' }, { id: 'n', r: 'fraudadores a favor de Beto', a: 0, b: 50, v: 10 }, { id: 'k', r: 'contas de cada fraudador', a: 1, b: 50, v: 10 }], s => {
    const A = s.a * 10, H = 1000 - A, F = s.n * s.k, B = H + F, mx = Math.max(A, B, 600); let g = T(60, 34, 'Ana', { fs: 13, a: 'end' }) + R(68, 16, A / mx * 230, 28, AZ, { r: 4 }) + T(74 + A / mx * 230, 35, fmt(A), { fs: 12, a: 'start' }) + T(60, 80, 'Beto', { fs: 13, a: 'end' }) + R(68, 62, H / mx * 230, 28, TQ, { r: 4 }) + R(68 + H / mx * 230, 62, F / mx * 230, 28, VM, { r: 0 }) + T(74 + B / mx * 230, 81, fmt(B), { fs: 12, a: 'start' }) + R(68, 102, 10, 10, VM, { r: 2 }) + T(83, 111, 'contas falsas', { fs: 11, a: 'start' });
    return { f: [360, 118, g], n: (B > A ? `<b>Beto vence</b>, com ${s.n} fraudadores entre ${fmt(1000 + s.n)} pessoas.` : B == A ? 'Empate.' : '<b>Ana vence.</b>') + ` Para virar, bastam ${fmt(Math.max(0, A - H + 1))} contas falsas. ` + (B > A ? 'Na urna, cada um deles teria um voto só.' : 'Aumente as contas de cada um.') }; });
};
// dados dos desafios
const COC = ['corpo', 'sociedade'];
const COQ = [['“Ter de escolher a profissão aos 17.”', 1, 'o calendário escolar é que exige'], ['“Crescer muito depressa num ano.”', 0, 'é o estirão, em todos os povos'], ['“Ganhar festa de debutante.”', 1, 'é costume de alguns lugares'], ['“Aparecerem espinhas.”', 0, 'são os hormônios'], ['“Ser proibido de dirigir aos 16.”', 1, 'é regra, e muda de país para país'], ['“Sentir sono mais tarde.”', 0, 'o relógio do corpo atrasa'], ['“Ouvir que é a fase da rebeldia.”', 1, 'é a expectativa de uma época'], ['“Mudar o timbre da voz.”', 0, 'é a puberdade']];
const EFC = ['idade', 'geração', 'período'];
const EFQ = [['“Precisar de óculos para ler, depois dos 45.”', 0, 'vem com os anos, em qualquer época'], ['“Decorar números de telefone, coisa de quem cresceu sem celular.”', 1, 'ficou em quem foi jovem naquele tempo'], ['“O país inteiro trancado em casa em 2020.”', 2, 'atingiu todas as idades'], ['“Querer sair da casa dos pais aos 20 e poucos.”', 0, 'é própria de uma fase da vida'], ['“Desconfiar de banco, em quem era jovem no confisco de 1990.”', 1, 'a marca ficou na turma'], ['“Todos pagando com o celular.”', 2, 'mudou para todos ao mesmo tempo'], ['“Dormir menos na velhice.”', 0, 'o corpo muda com os anos'], ['“Saber de cor a abertura de um desenho dos anos 1990.”', 1, 'só quem foi criança ali']];
const MAC = ['renda', 'gênero', 'cor', 'território'];
const MAQ = [['“Faltou à prova porque não tinha dinheiro para o ônibus.”', 0, 'o dinheiro decidiu'], ['“Ela saiu do time porque os pais acharam o esporte masculino.”', 1, 'foi uma regra sobre meninas e meninos'], ['“O segurança seguiu só o amigo negro.”', 2, 'os dois faziam o mesmo; mudou o olhar'], ['“Não há sinal de internet na comunidade.”', 3, 'o lugar limita'], ['“Fez cursinho particular por dois anos.”', 0, 'só com renda se paga'], ['“O irmão pode voltar tarde; a irmã, não.”', 1, 'a regra muda com o sexo'], ['“Pediram que alisasse o cabelo para a vaga.”', 2, 'é racismo na seleção'], ['“Pôs o endereço da tia no currículo.”', 3, 'escondeu o bairro por causa do estigma']];
const PNC = ['exagero', 'previsão', 'símbolo'];
const PNQ = [['“Trinta jovens” viraram “uma multidão”.', 0, 'aumentou o tamanho'], ['“No próximo feriado, a cidade vai tremer.”', 1, 'anuncia o que ainda não houve'], ['“Capuz virou sinônimo de ladrão.”', 2, 'a roupa passou a significar perigo'], ['“Caos total”: um vidro quebrado.', 0, 'aumentou a gravidade'], ['“Autoridades já esperam nova onda.”', 1, 'dá o futuro por certo'], ['“Ouvia esse tipo de música, disse o vizinho.”', 2, 'o som virou sinal de crime'], ['“O bairro inteiro” eram cinco casas.', 0, 'de alguns a todos'], ['“Isso é só o começo.”', 1, 'promete que vai piorar']];
const POC = ['eleitoral', 'coletivo', 'comunitário', 'digital'];
const POQ = [['“Fazer campanha para uma vereadora.”', 0, 'age pela eleição'], ['“Parar a aula por meia hora, em protesto combinado.”', 1, 'muitos agem juntos para pressionar'], ['“Montar um cursinho gratuito na associação de moradores.”', 2, 'resolve no próprio bairro'], ['“Subir uma marcação contra o corte de verbas.”', 3, 'a pressão corre pela rede'], ['“Trabalhar como mesário.”', 0, 'ajuda o voto a acontecer'], ['“Marchar até a prefeitura.”', 1, 'é ação conjunta na rua'], ['“Limpar o córrego com os vizinhos.”', 2, 'cuida do que é comum'], ['“Assinar uma petição na internet.”', 3, 'participa pela rede']];
