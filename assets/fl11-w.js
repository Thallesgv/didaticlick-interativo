// FL11 · Renascimento e revolução científica: experiências e bancos dos desafios (o item 0 é a questão da apostila)
const nv = '#0E2354', lr = '#F7821F', az = '#2457D6', vd = '#15803D', vm = '#D7263D', ma = '#8A6414';
const HUMA = [
  ['Vá ao texto original, e não ao resumo do resumo.', 1, 'Voltar às fontes.'],
  ['Você viajou o mundo e nunca visitou a si mesmo.', 0, 'É o susto no alto do monte.'],
  ['Ninguém nasce covarde pronto: a cada dia você decide.', 2, 'O camaleão se faz.'],
  ['Essa palavra só apareceu cem anos depois. O bilhete é falso.', 1, 'Um anacronismo.'],
  ['Você pode viver como planta ou como quem pensa.', 2, 'Descer ou subir depende da escolha.'],
  ['Admirou a cachoeira, tirou trinta fotos. E o que sentiu?', 0, 'Olhe para dentro.'],
  ['Compare as duas cópias: em qual delas a frase foi mudada?', 1, 'Trabalho de quem ama os textos.'],
  ['Cansei de olhar a vista: quero saber por que subi.', 0, 'A subida virou exame de si.'],
  ['Não pergunte o que você é; pergunte o que vai fazer de si.', 2, 'Sem lugar fixo, há escolha.'],
  ['A tradução diz “nunca”; o latim diz “raramente”.', 1, 'Conferir muda o sentido.']];
const UTOP = [
  ['Imaginou um país onde ninguém passa fome.', 0, 'Não existe, e dá vontade de ir.'],
  ['No ano 2200, câmeras leem os pensamentos e punem os maus.', 1, 'O pior, como aviso.'],
  ['Enforcamos quem rouba pão e não perguntamos por que falta pão.', 2, 'Fala do que já existe, como o livro I de More.'],
  ['Uma cidade em que todos trabalham quatro horas e estudam o resto.', 0, 'Outra ilha de Lugar Nenhum.'],
  ['Um mundo em que só os aprovados pelo aplicativo podem ter filhos.', 1, 'Dá vontade de fugir.'],
  ['Neste bairro há três farmácias e nenhuma biblioteca.', 2, 'Aponta um fato de hoje.'],
  ['Uma escola sem notas, em que cada um ensina o que sabe.', 0, 'Imagina o melhor. Quem sairia perdendo?'],
  ['Livros são queimados para que ninguém fique triste.', 1, 'É a ideia de um romance famoso, Fahrenheit 451.'],
  ['Quem limpa o hospital não consegue consulta nele.', 2, 'Denuncia o presente.'],
  ['Uma ilha onde o ouro serve para fazer penicos.', 0, 'É a própria Utopia.']];
const INST = [
  ['Não me importa se há elétrons; a conta funciona.', 0, 'Basta funcionar.'],
  ['Quero saber por onde o planeta realmente passa.', 1, 'É Kepler falando.'],
  ['Estas hipóteses não precisam ser verdadeiras.', 0, 'É o prefácio de Osiander.'],
  ['Se a teoria acerta tanto, deve haver algo de verdade nela.', 1, 'É o argumento realista mais usado.'],
  ['O modelo é um mapa: sirva-se dele e não pergunte mais.', 0, 'Ferramenta.'],
  ['Os átomos já existiam antes de alguém pensar neles.', 1, 'O mundo não espera a teoria.'],
  ['Entre duas teorias que preveem o mesmo, uso a mais fácil.', 0, 'O critério é a utilidade.'],
  ['Prever não basta: quero a causa.', 1, 'Não se contenta com acertar.'],
  ['“Buraco negro” é só um nome cômodo para arrumar os dados.', 0, 'O nome não aponta para nada, segundo ele.'],
  ['A Terra gira, ainda que ninguém perceba.', 1, 'Copérnico, a sério.']];
const CENT = [
  ['O bairro onde moro é o normal; os outros é que são longe.', 0, 'Longe de quem?'],
  ['Minha cidade é pequena; nada do que se faz aqui importa.', 1, 'Tamanho não é valor.'],
  ['Eu não tenho sotaque; quem tem são eles.', 0, 'Todos têm sotaque para quem ouve de fora.'],
  ['Somos poeira no cosmos; então tanto faz ser cruel.', 1, 'A dor de quem sofre não diminui com o tamanho do céu.'],
  ['Da Terra, as estrelas parecem pequenas porque estão longe.', 2, 'Diz de onde olha e por quê.'],
  ['O mundo inteiro fala do meu time.', 0, 'O seu mundo, talvez.'],
  ['Esse país é enorme; logo, tem razão.', 1, 'Tamanho não é argumento.'],
  ['Para mim, é cedo; para quem está no Japão, já é noite.', 2, 'Lembra que há outros pontos de vista.'],
  ['A comida deles é esquisita; a nossa é comida.', 0, 'Troque de lugar e ouça a mesma frase.'],
  ['Uma formiga é pequena, e o formigueiro pode ser complexo.', 2, 'Não mede importância por tamanho.']];
const QUAL = [
  ['Esta manga é doce.', 1, 'Sem quem prove, há açúcar, mas não doçura.'],
  ['Esta manga tem 12 centímetros.', 0, 'A régua não precisa ter gosto.'],
  ['A bola está girando.', 0, 'Movimento.'],
  ['O perfume é enjoativo.', 1, 'Enjoativo para alguém.'],
  ['A mesa é quadrada.', 0, 'Forma.'],
  ['A água está quentinha.', 1, 'Para a mão que veio do frio, está mais quente ainda.'],
  ['São cinco laranjas.', 0, 'Número.'],
  ['O som do despertador é horrível.', 1, 'O ar vibra; “horrível” é com você.'],
  ['A cócega que a pluma faz.', 1, 'É exemplo do próprio Galileu: a cócega não está na pluma.'],
  ['O grão de areia está à esquerda do outro.', 0, 'Posição.']];
const SINA = [
  ['Ela negou tudo: é porque esconde algo.', 1, 'Um inocente também negaria.'],
  ['O celular roubado estava na mochila dele, desligado e sem o chip.', 0, 'Raro num inocente. Mas pergunte se alguém o pôs ali.'],
  ['Ele chorou no enterro; deve ser culpa.', 1, 'E se não chorasse, diriam o quê?'],
  ['Todo mundo está comentando.', 1, 'Repetição não é testemunho.'],
  ['A câmera o mostra abrindo o cofre.', 0, 'Um inocente dificilmente apareceria assim.'],
  ['Confessou depois de três dias sem dormir.', 1, 'Quase todos confessariam.'],
  ['Ela sabia a senha que só o autor do golpe conhecia.', 0, 'Difícil de explicar de outro modo.'],
  ['Ficou nervoso na entrevista.', 1, 'Quem não ficaria?'],
  ['Tem cara de quem fez.', 1, 'A cara não fez nada.'],
  ['O recibo mostra que, naquela hora, ele estava em outra cidade.', 0, 'É prova a favor dele! Prova também inocenta.']];
const IDOL = [
  ['O horóscopo acertou de novo!', 0, 'E as vezes em que errou? Esquecemos todas.'],
  ['Médico vê doença em tudo, e advogado vê processo.', 1, 'Cada um olha da sua caverna.'],
  ['Os dois brigam por “respeito”, e cada um entende uma coisa.', 2, 'A palavra engana.'],
  ['Se o famoso cientista disse, não preciso conferir.', 3, 'Autoridade no palco.'],
  ['Vejo um rosto na nuvem.', 0, 'O cérebro humano procura rostos em tudo.'],
  ['Cresci com cachorro; quem não gosta deles não presta.', 1, 'A criação virou medida do mundo.'],
  ['“É natural, logo faz bem.” Veneno de cobra também é natural.', 2, 'A palavra bonita escondeu a coisa.'],
  ['Meu mestre explicou o mundo inteiro num livro; o que não cabe nele é erro.', 3, 'O sistema vira cenário de teatro.'],
  ['Deu cara cinco vezes: agora tem de dar coroa.', 0, 'A moeda não tem memória; nós é que queremos ordem.'],
  ['Na minha família ninguém usa cinto e nunca aconteceu nada.', 1, 'Uma família é um mundo pequeno.']];
const RENA = [
  ['O documento usa uma palavra que não existia na época.', 0, 'É o caçador de anacronismos.'],
  ['Punimos o ladrão e não a fome.', 1, 'Livro I da Utopia.'],
  ['Faltou bem pouco para a conta bater. Não vou fingir que bateu.', 2, 'Oito minutos de arco.'],
  ['No ônibus em velocidade constante, a moeda que solto cai no meu pé.', 3, 'O navio, com catraca.'],
  ['Só me lembro das vezes em que a simpatia deu certo.', 4, 'Ídolo da tribo.'],
  ['A foto “de 1950” tem um carro de 1970.', 0, 'Fora do tempo.'],
  ['Desenhe a cidade sem catracas e diga quem paga.', 1, 'Imaginar e perguntar pelo custo.'],
  ['Teste a câmera nova filmando algo que você conhece.', 3, 'Como a luneta e a torre.'],
  ['Procure um caso em que a dieta não funcionou.', 4, 'Tábua de ausência.'],
  ['O modelo prevê bem, mas quero saber como as coisas são.', 2, 'Realista até o fim.']];

// M1
FW.falso = function (el) {
  const X = [['Vila de São Paulo, 3 de maio de 1650.', 0], ['Meu irmão,', 0], ['chegamos ao rio depois de', 0], ['dois meses', 0], ['de mata.', 0], ['Comemos', 0], ['peixe,', 0], ['farinha', 0], ['e um pouco de', 0], ['café.', 1, 'As mudas de café só chegaram ao Brasil no século XVIII.'], ['Perdemos', 0], ['as canoas', 0], ['e a única', 0], ['bússola.', 0], ['À noite, risquei um', 0], ['fósforo', 1, 'O fósforo de riscar é do século XIX. Antes, batia-se pedra e metal.'], ['para ver as onças.', 0], ['Dizem que há ouro no estado de', 0], ['Minas Gerais,', 1, 'O nome só aparece com as minas, já perto de 1700. E estado, só com a República.'], ['a uns', 0], ['300 quilômetros', 1, 'O metro nasceu na França, na década de 1790. Contava-se em léguas.'], ['daqui.', 0], ['Reze por mim.', 0]]; const on = new Set(); let ok = false;
  const go = () => { el.innerHTML = '<div class="fig" style="display:block;padding:14px 12px;text-align:left;background:#FBF3E0;line-height:2.1;font-family:Georgia,serif;font-size:17px">' + X.map((x, i) => `<span data-i="${i}" style="cursor:pointer;padding:3px 3px;border-radius:5px;${ok && x[1] ? 'background:#BFE8CC' : on.has(i) ? (ok ? 'background:#F7C6CC' : 'background:#FFD9B0') : ''}">${x[0]}</span>`).join(' ') + '</div><div class="row" style="margin-top:8px"><button type="button" class="or" id="b_ok">OK</button><button type="button" class="alt" id="b_li">Limpar</button></div>' + (ok ? X.filter(x => x[1]).map((x, k) => quadro((on.has(X.indexOf(x)) ? '✓ ' : 'Faltou: ') + x[0].replace(/[.,]$/, ''), x[2], on.has(X.indexOf(x)) ? vd : vm)).join('') + ([...on].some(i => !X[i][1]) ? quadro('Em vermelho', 'Essas palavras cabem em 1650. A bússola, por exemplo, já era antiga.', '#66708A') : '') : quadro(`Suspeitas: ${on.size}`, 'Há quatro coisas fora do tempo. Quando achar todas, toque em OK.', lr));
    el.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { if (ok) return; const i = +b.dataset.i; on.has(i) ? on.delete(i) : on.add(i); go(); }); $('b_ok').onclick = () => { ok = true; go(); }; $('b_li').onclick = () => { ok = false; on.clear(); go(); }; }; go();
};
// M2
FW.ilha = function (el) {
  cena(el, [{ id: 'q', r: 'Quem trabalha', op: ['só os pobres', 'todos'] }, { id: 'p', r: 'As coisas são', op: ['de poucos', 'de todos'] }, { id: 'h', r: 'horas por dia', a: 2, b: 16, v: 12, u: 'h' }], s => {
    const N = 10, tr = s.q ? 10 : 4, tot = tr * s.h, nec = 60, falta = tot < nec, sob = tot - nec; let g = R(0, 0, 360, 190, '#CFE6F7', { r: 8 }) + '<ellipse cx="180" cy="150" rx="172" ry="36" fill="#E9D9A8"/><ellipse cx="180" cy="142" rx="158" ry="30" fill="#A9CF9B"/>'; const come = s.p ? Math.min(10, Math.floor(tot / 6)) : Math.min(10, falta ? Math.floor(tot / 8) : 6);
    for (let i = 0; i < N; i++) { const x = 40 + i * 31, t = i < tr, c = N - 1 - i < come || (s.p && come == 10); g += gente(x, 158, c ? (t ? nv : ma) : vm, 1.15) + (t ? R(x - 8, 100 - s.h * 2.6, 16, s.h * 2.6, lr, { r: 2 }) : `<path d="M${x - 8} 112 l3 -9 l5 6 l5 -6 l3 9z" fill="#E9B44C" stroke="${ma}"/>`); } g += T(180, 20, `trabalho somado: ${tot} h (precisa de ${nec})`, { fs: 13 });
    const m = falta ? (s.p ? `<b>Falta comida.</b> São ${tot} horas. Aumente as horas ou o número de braços.` : '<b>Falta comida</b>, e falta primeiro para quem a produz.') : s.q == 0 ? (s.p ? `Há comida para todos, mas quatro trabalham ${s.h} h para dez. Quanto tempo isso dura sem briga?` : `Sobra no armazém dos donos e há gente com fome (em vermelho). Alguém vai roubar pão. More: “fabricamos ladrões”.`) : s.p ? (s.h == 6 ? '<b>É a conta de More:</b> dez pessoas, seis horas, sessenta horas. Sobra o dia para estudar, plantar flores e conversar.' : `Dá e sobra: ${sob} h além do necessário. Para fazer o quê? Penicos de ouro?`) : `Todos trabalham, e ainda há quem passe fome: o problema não é a falta, é a <b>divisão</b>.`; return { f: [360, 190, g], n: m }; });
};
// M3
FW.marte = function (el) {
  let play = false; cena(el, [{ id: 'd', r: 'dia', a: 0, b: 700, v: 0 }, { id: 'p', bt: 'Andar / parar', on: () => { play = !play; } }], s => { if (play) { s.d = (s.d + 1.4) % 700; s.poe('d', Math.round(s.d * 10) / 10); }
    const cx = 122, cy = 112, P = d => { const a = (d - 350) * 2 * Math.PI / 365.25, b = (d - 350) * 2 * Math.PI / 687; return [[cx + 46 * Math.cos(a), cy - 46 * Math.sin(a)], [cx + 70 * Math.cos(b), cy - 70 * Math.sin(b)]]; }, ang = d => { const [e, m] = P(d); return Math.atan2(-(m[1] - e[1]), m[0] - e[0]); };
    const [e, m] = P(s.d), A = ang(s.d); let g = R(0, 0, 360, 224, '#0E1B40', { r: 8 }); for (let i = 0; i < 26; i++) g += C((i * 83) % 356 + 2, (i * 47) % 220 + 2, .9, '#8FA3D6'); g += C(cx, cy, 46, 'none', '#4C64A8', 1) + C(cx, cy, 70, 'none', '#4C64A8', 1) + C(cx, cy, 9, '#FFD166'); const L = 104, x2 = e[0] + L * 1.5 * Math.cos(A), y2 = e[1] - L * 1.5 * Math.sin(A); g += Ln(e[0], e[1], x2, y2, '#F9B36B', 1.4, '4 4') + C(e[0], e[1], 5.5, '#6FB1FF') + C(m[0], m[1], 5, '#E8583E');
    // faixa do céu: ângulo relativo à oposição
    const rel = d => { let a = ang(d); while (a > Math.PI) a -= 2 * Math.PI; while (a < -Math.PI) a += 2 * Math.PI; return a; }; const Y = a => 112 - a * 95; g += R(262, 10, 84, 204, '#17285A', { r: 6 }) + T(304, 26, 'o céu visto daqui', { fs: 8.5, c: '#C9D4F5' }); const perto = Math.abs(rel(s.d)) < 1.0; for (let i = 0; i < 9; i++) g += C(272 + (i * 31) % 66, 40 + i * 20, 1.3, '#fff'); if (perto) { for (let d = s.d - 90; d < s.d; d += 5) if (d > 0 && Math.abs(rel(d)) < 1) g += C(304 + (d - s.d) * .3, Y(rel(d)), 1.8, '#C9685A'); g += C(304, Y(rel(s.d)), 6, '#E8583E'); } else g += T(304, 116, 'fora da faixa', { fs: 10, c: '#C9D4F5' });
    let v = ang(s.d + 1) - ang(s.d - 1); if (v > Math.PI) v -= 2 * Math.PI; if (v < -Math.PI) v += 2 * Math.PI; return { f: [360, 224, g], n: Math.abs(v) < .0012 ? '<b>Parece parar.</b>' : v > 0 ? 'Marte (vermelho) avança entre as estrelas. A Terra (azul) corre por dentro e vai chegando.' : '<b>Marte parece voltar!</b> Olhe o desenho da esquerda: ninguém voltou. A Terra o está ultrapassando.' }; }, true); const s0 = $('c_d'); s0.value = 330; s0.oninput({ target: s0 });
};
// M4
FW.borda = function (el) {
  let t0 = -1; cena(el, [{ id: 'k', r: 'No fim do mundo há', op: ['nada', 'um muro', 'um muro atrás do muro'], on: () => { t0 = -1; } }, { id: 'a', bt: 'Atirar a lança', on: s => { t0 = s.t; } }], s => { const q = t0 < 0 ? 0 : Math.min(1, (s.t - t0) / 70); let g = R(0, 0, 360, 170, '#0E1B40', { r: 8 }); for (let i = 0; i < 30; i++) g += C((i * 71) % 200 + 4, (i * 37) % 130 + 4, 1, '#C9D4F5'); g += R(214, 0, 146, 170, '#2B2F3D') + T(286, 24, 'fora do mundo?', { fs: 12, c: '#C9D4F5' }) + R(0, 146, 214, 24, '#5A6B9E') + gente(120, 146, lr, 1.5); const lim = s.k == 0 ? 300 : 206, back = s.k && q > .55; let x = 140 + 190 * q; if (s.k && x > lim - 24) x = lim - 24 - (back ? (q - .55) * 90 : 0); if (s.k) g += R(214, 40, 14, 130, '#B98A5A', { s: nv }); if (s.k == 2) g += R(262, 40, 14, 130, '#B98A5A', { s: nv }); g += Ln(x, 104, x + 30, 104, '#fff', 3) + `<polygon points="${x + 30},99 ${x + 42},104 ${x + 30},109" fill="#fff"/>`;
    return { f: [360, 170, g], n: q < 1 ? 'Você está na última beira do universo. Escolha o que há adiante e atire.' : ['Ela <b>passou</b>. Então havia espaço adiante, e aqui não era a borda. Ande até lá e atire de novo.', 'Ela <b>bateu</b>. Mas um muro tem espessura e está em algum lugar. O muro também é parte do mundo. O que há atrás dele?', 'Dois muros. E atrás do segundo? Você pode pôr mil: a pergunta <b>anda junto</b>.'][s.k] }; }, true);
};
FW.centro = function (el) {
  const E = []; for (let i = 0; i < 90; i++) E.push([(i * 61.8) % 100 * 6 - 300, (i * 37.7 + (i % 7) * 11) % 100 * 5 - 250]); const N = ['o Sol', 'estrela A', 'estrela B', 'estrela C'], Q = [[0, 0], [120, -70], [-140, 60], [60, 110]];
  cena(el, [{ id: 'e', r: 'Você está em', op: N }, { id: 'r', r: 'até onde a vista alcança', a: 30, b: 95, v: 60, st: 5, fmt: v => v }], s => { const [ox, oy] = Q[s.e]; let g = R(0, 0, 360, 210, '#0E1B40', { r: 8 }) + C(180, 105, s.r, '#1B2E6B', '#F9B36B', 1.5); let n = 0; E.concat(Q.map((q, i) => [q[0], q[1], i])).forEach(q => { const x = 180 + (q[0] - ox) * .8, y = 105 + (q[1] - oy) * .8, d = Math.hypot(x - 180, y - 105); if (x < 3 || x > 357 || y < 3 || y > 207) return; const v = d <= s.r; if (v && d > 1) n++; g += C(x, y, q[2] >= 0 ? 4.5 : 1.8, q[2] == null ? (v ? '#fff' : '#4C5C94') : ['#FFD166', '#7DE0A6', '#8FC7FF', '#FF9DB0'][q[2]]); if (q[2] >= 0) g += T(x, y - 8, ['Sol', 'A', 'B', 'C'][q[2]], { fs: 11, c: '#fff' }); });
    return { f: [360, 210, g], n: `Daqui você vê <b>${n}</b> estrelas, e está exatamente <b>no meio</b> delas. ${s.e ? `Quem mora ${N[s.e].replace('estrela', 'na estrela')} diria: “o centro é aqui, e o Sol é só um pontinho amarelo”.` : 'Prova de que o Sol é o centro? Mude de estrela.'}` }; });
};
// M5
FW.luas = function (el) {
  const L = [[26, 1.77, 0], [41, 3.55, 1.2], [65, 7.15, 2.4], [112, 16.7, 4]]; const pos = n => L.map(([r, p, f]) => r * Math.sin(2 * Math.PI * n / p + f));
  cena(el, [{ id: 'h', r: 'Eu acho que são', op: ['estrelas fixas', 'defeito da lente', 'luas'] }, { id: 'n', r: 'noite', a: 1, b: 14, v: 1 }], s => { let g = R(0, 0, 360, 200, '#0E1B40', { r: 8 }); for (let k = 0; k < 4; k++) { const n = s.n - k; if (n < 1) continue; const y = 34 + k * 46, o = k ? .55 : 1; g += `<g opacity="${o}">` + T(16, y + 4, 'noite ' + n, { fs: 11, c: '#C9D4F5', a: 'start' }) + C(210, y, 12, '#F0C38A') + pos(n).map((x, i) => Math.abs(x) < 11 ? '' : C(210 + x, y, 3, ['#fff', '#BFE0FF', '#FFE3A8', '#D9C8FF'][i])).join('') + '</g>'; } const P = pos(s.n), a = P.filter(x => x < -11).length, b = P.filter(x => x > 11).length;
    return { f: [360, 200, g], n: `Noite ${s.n}: ${a} de um lado, ${b} do outro${4 - a - b ? `, ${4 - a - b} escondida${4 - a - b > 1 ? 's' : ''}` : ''}. ` + ['Estrelas fixas ficariam paradas umas em relação às outras. Passe as noites: elas <b>trocam de lado</b>.', 'Um defeito da lente apareceria do mesmo jeito em qualquer alvo. Estas acompanham Júpiter e <b>mudam</b> de lugar.', 'Vão, voltam, somem atrás dele e nunca o abandonam. <b>Giram em torno dele.</b> E a Terra não está no centro disso.'][s.h] }; });
};
FW.navio = function (el) {
  let t0 = -1; cena(el, [{ id: 'o', r: 'Você olha', op: ['da praia', 'de dentro do navio'], on: () => { t0 = -1; } }, { id: 'v', r: 'velocidade do navio', a: 0, b: 6, v: 4, on: () => { t0 = -1; } }, { id: 's', bt: 'Soltar a pedra', on: s => { t0 = s.t; } }], s => { const T1 = 55, q = t0 < 0 ? 0 : Math.min(1, (s.t - t0) / T1), dx = s.o ? 0 : s.v * 22 * q, x = 90 + dx + (s.o ? 90 : 0), yy = 42 + 88 * q * q; let g = R(0, 0, 360, 200, '#DCEBFA', { r: 8 }); const w = s.o ? -(s.v * 22 * q) : 0; g += R(0, 162, 360, 38, '#6FA8D6') + [0, 1, 2, 3, 4, 5].map(i => Ln(((i * 70 + w) % 420 + 420) % 420 - 30, 176, ((i * 70 + w) % 420 + 420) % 420 - 4, 176, '#fff', 2)).join('') + `<path d="M${x - 62} 138 h132 l-18 30 h-96z" fill="${ma}"/>` + Ln(x, 36, x, 138, nv, 5) + `<path d="M${x + 5} 44 q48 30 0 66z" fill="#fff" stroke="${nv}" stroke-width="1.5"/>`; if (t0 >= 0) for (let k = 0; k <= 10; k++) { const u = q * k / 10; g += C((s.o ? 180 : 90 + s.v * 22 * u) - 9, 42 + 88 * u * u, 1.6, vm); } g += C(x - 9, yy, 6, '#4A5164');
    return { f: [360, 200, g], n: q < 1 ? 'A pedra está no alto do mastro. Aposte: ela cai atrás ou no pé dele?' : `<b>No pé do mastro.</b> ${s.v == 0 ? 'Navio parado, claro. Aumente a velocidade.' : s.o ? 'De dentro, ela desceu <b>reto</b>. Nada denuncia que o navio anda.' : 'Da praia, ela fez uma <b>curva</b>: descia e também ia para a frente, com a velocidade do navio.'}${s.v ? ' As duas pessoas têm razão. Assim também não sentimos a Terra correr.' : ''}` }; }, true);
};
// M6
FW.prova = function (el) {
  const X = [['a acusada de bruxaria', [['chorou no interrogatório', 70, 70], ['a vizinha adoeceu no mesmo mês', 50, 50], ['confessou sob tortura', 90, 85], ['ninguém consegue dizer a data', 60, 60]]], ['o aluno que teria colado', [['ficou vermelho', 60, 55], ['tem os mesmos três erros esquisitos do vizinho', 80, 3], ['tirou nota alta', 60, 40], ['um print sem autor o acusa', 30, 30]]], ['o vizinho que teria furtado', [['a digital dele está no cofre', 70, 2], ['nega tudo', 85, 97], ['comprou um tênis novo', 30, 20], ['é de outro bairro', 50, 50]]]];
  let k = 0, i = 0; const go = () => { const [a, S] = X[k], [n, c, d] = S[i], r = c / d; let g = R(0, 0, 360, 120, '#F5F7FC', { r: 8 }); [[c, 'se for culpado', vm, 26], [d, 'se for inocente', az, 76]].forEach(([v, t, co, y]) => { g += T(14, y - 6, t, { a: 'start', fs: 13 }) + R(14, y, 270, 18, '#DDE2EE', { r: 4 }) + R(14, y, 270 * v / 100, 18, co, { r: 4 }) + T(292, y + 14, v + ' em 100', { a: 'start', fs: 12 }); });
    el.innerHTML = '<p style="margin:6px 0 4px"><b>Quem é acusado</b></p>' + chipsQ('c_k', X.map(x => x[0]), k) + '<p style="margin:6px 0 4px"><b>O sinal</b></p>' + chipsQ('c_i', S.map(x => x[0]), i) + `<div class="fig">${SVG(360, 120, g)}</div>` + quadro(r > 5 ? 'Este sinal pesa' : r > 1.25 ? 'Pesa pouco' : r < .95 ? 'Aponta para o outro lado, bem de leve' : 'Não pesa nada', r > 5 ? 'É raro num inocente. Ainda assim, ouça a explicação dele.' : r > 1.25 ? 'Aparece um pouco mais nos culpados. Sozinho, não condena ninguém.' : 'Aparece quase igual nos dois casos. Por mais que impressione, <b>não separa</b> um do outro.', r > 5 ? vd : '#C2560C') + '<p style="font-size:13px;color:#66708A;margin:6px 0 0">Os números são inventados, só para comparar.</p>'; chipsOn('c_k', v => { k = v; i = 0; go(); }); chipsOn('c_i', v => { i = v; go(); }); }; go();
};
// M7
FW.tabuas = function (el) {
  const I = ['fermento', 'chocolate', 'forma redonda', 'forno quente'], on = new Set([0, 1, 2, 3]), H = []; const go = () => { const F = I.map((x, i) => on.has(i)); const ch = JSON.stringify(H.map(h => h.f)); const S = [0, 1, 2, 3].filter(i => !H.some(h => (h.c && !h.f[i]))), Z = S.filter(i => !H.some(h => !h.c && h.f[i] && S.every(j => h.f[j])));
    const tab = H.length ? `<div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;font-size:13px;text-align:center;margin-top:8px"><tr style="background:${nv};color:#fff">${I.map(x => `<th style="padding:4px">${x}</th>`).join('')}<th>cresceu?</th></tr>${H.map(h => `<tr style="border-bottom:1px solid #DDE2EE">${h.f.map(v => `<td style="padding:4px">${v ? 'com' : 'sem'}</td>`).join('')}<td><b style="color:${h.c ? vd : vm}">${h.c ? 'sim' : 'não'}</b></td></tr>`).join('')}</table></div>` : '';
    const ex = [0, 1, 2, 3].filter(i => !S.includes(i)), f0 = H.some(h => !h.c && !h.f[0] && h.f[3]), f3 = H.some(h => !h.c && !h.f[3] && h.f[0]);
    el.innerHTML = '<p style="margin:6px 0 4px"><b>A receita de agora</b></p><div class="chips">' + I.map((x, i) => `<button type="button" data-i="${i}" class="${on.has(i) ? 'on' : ''}">${on.has(i) ? 'com' : 'sem'} ${x}</button>`).join('') + '</div><div class="row" style="margin-top:8px"><button type="button" class="or" id="b_as">Assar</button><button type="button" class="alt" id="b_re">Recomeçar</button></div>' + tab + quadro(!H.length ? 'Comece' : ex.length == 2 && f0 && f3 ? 'Achou!' : 'O que já se sabe', !H.length ? 'Asse a receita completa. Depois tire <b>uma</b> coisa por vez.' : ex.length == 2 && f0 && f3 ? 'Chocolate e forma não importam: cresceu sem eles. Sem fermento ou sem calor, não cresce. É preciso <b>os dois</b>. Quem só repetisse a receita completa nunca saberia.' : (ex.length ? `Não é ${ex.map(i => I[i]).join(' nem ')}: cresceu sem isso. ` : 'Nada eliminado ainda. ') + (H.length > 1 && H.every(h => h.c) ? 'Procure um caso em que <b>não</b> cresce.' : H.every(h => h.f.every(v => v)) ? 'Repetir a receita completa não ensina nada novo.' : 'Continue: mude uma coisa só.'), ex.length == 2 && f0 && f3 ? vd : '#C2560C');
    el.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { const i = +b.dataset.i; on.has(i) ? on.delete(i) : on.add(i); go(); }); $('b_as').onclick = () => { H.push({ f: I.map((x, i) => on.has(i)), c: on.has(0) && on.has(3) }); if (H.length > 7) H.shift(); go(); }; $('b_re').onclick = () => { H.length = 0; [0, 1, 2, 3].forEach(i => on.add(i)); go(); }; }; go();
};
// M8
FW.cabo = function (el) {
  const Z = [.4, -.9, 1.3, -.2, .8, -1.4, .1, -.6, 1.1, -.5, .3, -1.1, .9, -.3, .6, -.8, 1.5, -.1, -1.2, .2];
  cena(el, [{ id: 'a', r: 'O aparelho', op: ['cabo solto', 'cabo bem encaixado', 'outro laboratório'] }, { id: 'n', r: 'número de medidas', a: 1, b: 20, v: 3 }, { id: 'e', r: 'tremor de cada medida', a: 0, b: 10, v: 5 }], s => { const d = s.a == 0 ? 60 : 0, V = Z.slice(0, s.n).map((z, i) => d + (s.a == 2 ? -z : z) * s.e * 4), m = V.reduce((a, b) => a + b, 0) / s.n, X = v => 130 + v * 1.5; let g = R(0, 0, 360, 170, '#F5F7FC', { r: 8 }) + Ln(20, 130, 340, 130, nv, 2) + Ln(X(0), 24, X(0), 136, vd, 3) + T(X(0), 152, 'a luz', { fs: 12, c: vd }) + T(334, 152, 'mais cedo que a luz →', { fs: 10.5, a: 'end', c: '#66708A' }); V.forEach((v, i) => g += C(X(v), 122 - (i % 8) * 10, 4, lr)); g += Ln(X(m), 28, X(m), 130, vm, 2, '5 4') + T(X(m), 20, `média ${Math.round(m)}`, { fs: 12, c: vm });
    return { f: [360, 170, g], n: s.a == 0 ? `As medidas se juntam em volta de <b>60</b>, e não de zero. ${s.n > 12 ? 'Vinte medidas ou vinte mil: a média fica firme <b>no lugar errado</b>.' : 'Meça mais vezes. A média vai para zero?'}` : s.a == 1 ? `Com o cabo no lugar, a média fica perto de <b>zero</b>: chegam junto com a luz. ${s.n < 5 && s.e > 4 ? 'Com poucas medidas, ela ainda balança.' : 'Aqui, sim, repetir ajudou.'}` : 'Outro grupo, outros relógios: média perto de zero. Foi o que aconteceu de verdade em 2012. <b>Trocar de aparelho</b> revela o que repetir esconde.' }; });
};
FW.confia = function (el) {
  folha(el, [{ id: 'a', r: 'A afirmação', op: ['este elevador é seguro', 'este chá cura diabetes', 'o ministro disse tal frase'] }, { id: 'm', r: 'Quem afirma', op: ['mostra como sabe', 'diz “confie em mim”'] }, { id: 'c', r: 'Já foi conferida', op: ['por gente independente', 'só por quem ganha com isso', 'por ninguém'] }, { id: 'e', r: 'Quando errou, antes', op: ['corrigiu em público', 'apagou e fingiu', 'não sei'] }], s => { const p = [2, 0][s.m] + [3, 1, 0][s.c] + [2, -1, 0][s.e]; let g = R(0, 0, 360, 56, '#F5F7FC', { r: 8 }); for (let i = 0; i < 7; i++) g += R(18 + i * 47, 16, 42, 24, i < p ? (p > 4 ? vd : p > 2 ? lr : vm) : '#DDE2EE', { r: 4 }); return `<div class="fig">${SVG(360, 56, g)}</div>` + quadro(p > 4 ? 'Dá para confiar' : p > 2 ? 'Com um pé atrás' : 'Confira antes', p > 4 ? 'Você não refez as contas, e não precisa: outros refizeram.' : p > 2 ? 'Falta alguma coisa. Pergunte por ela.' : 'Só há a palavra de alguém. O lema de 1660 foi feito para isto.', p > 4 ? vd : p > 2 ? '#C2560C' : vm) + quadro('Como conferir', ['Procure o selo da manutenção e a data. Alguém assinou?', 'Há teste com grupo de comparação? Converse com um médico antes de largar o remédio.', 'Procure o vídeo inteiro ou o texto oficial, e não o recorte.'][s.a], az); });
};
