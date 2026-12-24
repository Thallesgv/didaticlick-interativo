// FL14 · Kant: experiências e bancos dos desafios (o item 0 é a questão da apostila)
const nv = '#0E2354', lr = '#F7821F', az = '#2457D6', vd = '#15803D', vm = '#D7263D', ma = '#8A6414';
const JUIZ = [
  ['Este café está frio.', 1, 'Acrescenta “frio”, e foi preciso provar.'],
  ['Todo triângulo tem três ângulos.', 0, 'Está no próprio nome.'],
  ['Tudo o que acontece tem uma causa.', 2, 'Acrescenta “causa”, sem esperar para ver todos os casos.'],
  ['7 + 5 = 12.', 2, 'Kant: o 12 não está dentro de “somar 7 e 5”; é preciso contar, e o resultado vale sempre.'],
  ['Um solteiro não é casado.', 0, 'Só abre a palavra.'],
  ['O ônibus 12 passa na praça.', 1, 'Só olhando.'],
  ['No plano, a reta é o caminho mais curto entre dois pontos.', 2, 'Kant: “curto” não está em “reta”, e não precisamos medir todas.'],
  ['Todo corpo ocupa lugar.', 0, 'Kant: “ocupar lugar” já está na ideia de corpo.'],
  ['Este cachorro morde.', 1, 'Aprende-se pela experiência. Às vezes, com dor.'],
  ['Um avô tem neto ou neta.', 0, 'É o que “avô” quer dizer.']];
const FORM = [
  ['O trovão veio depois do relâmpago.', 1, 'Antes e depois.'],
  ['O gato está em cima do muro.', 0, 'Lugar.'],
  ['O sol aqueceu a pedra.', 2, 'Não diz só que uma coisa veio depois: diz que uma fez a outra.'],
  ['A escola fica à direita da padaria.', 0, 'Direita e esquerda.'],
  ['As duas velas se apagaram juntas.', 1, 'Ao mesmo tempo.'],
  ['O vidro quebrou por causa da bola.', 2, 'Ligação de causa.'],
  ['A Lua está mais longe que o avião.', 0, 'Distância.'],
  ['Esperei uma hora.', 1, 'Duração.'],
  ['A chuva fez o rio subir.', 2, '“Fez” liga as duas cenas.'],
  ['Primeiro senti medo; em seguida, riso.', 1, 'Até os sentimentos vêm em fila.']];
const FALA = [
  ['O conhecimento começa com os sentidos, mas não vem todo deles.', 2, 'As duas fontes.'],
  ['Feche os olhos e deduza: os sentidos só atrapalham.', 0, 'Só razão.'],
  ['Se não veio de uma impressão, é palavra vazia.', 1, 'Só experiência.'],
  ['Conheço as coisas como aparecem, e não como são em si.', 2, 'O limite.'],
  ['Provo que Deus existe só com a ideia de perfeição.', 0, 'Do conceito à existência.'],
  ['Causa? É só costume.', 1, 'Hume.'],
  ['Sem ar, a pomba não voa.', 2, 'A experiência sustenta a razão.'],
  ['Nascemos com as ideias mais importantes.', 0, 'Ideias inatas.'],
  ['A mente é papel em branco.', 1, 'Locke.'],
  ['Conceitos sem os sentidos são vazios; sentidos sem conceitos são cegos.', 2, 'Um precisa do outro.']];
const DEVE = [
  ['Devolveu a carteira porque havia uma câmera.', 1, 'Ação certa, motivo de medo.'],
  ['Devolveu a carteira sem ninguém saber: “não é minha”.', 2, 'O motivo é o próprio dever.'],
  ['Ficou com a carteira: “achado não é roubado”.', 0, 'A ação já é errada.'],
  ['Pagou o imposto por medo da multa.', 1, 'Sem a multa, pagaria?'],
  ['Contou a verdade, embora fosse perder a vaga.', 2, 'Contra o interesse dele.'],
  ['Prometeu voltar, sabendo que não voltaria.', 0, 'Promessa falsa.'],
  ['Foi gentil com o cliente rico para ganhar gorjeta.', 1, 'Interesse.'],
  ['Cuidou do vizinho doente, cansado e sem vontade, porque era o certo.', 2, 'O humor sumiu, e a ajuda continuou.'],
  ['Culpou o colega para se livrar da bronca.', 0, 'Mentira que prejudica.'],
  ['Não colou porque a professora estava ao lado.', 1, 'E se ela saísse?']];
const MAXI = [
  ['Vou prometer devolver, sabendo que não devolverei.', 0, 'Ninguém mais acreditaria em promessas.'],
  ['Nunca ajudarei ninguém.', 1, 'Um dia você precisará de ajuda.'],
  ['Vou escovar os dentes depois de comer.', 2, 'Todos podem, sem problema.'],
  ['Vou falsificar dinheiro quando precisar.', 0, 'Com todos falsificando, o dinheiro não valeria nada.'],
  ['Vou deixar todos os meus talentos enferrujarem.', 1, 'É possível; mas quem quer viver onde ninguém sabe fazer nada?'],
  ['Vou inventar avaliações falsas para o meu produto.', 0, 'Se todos inventam, ninguém lê avaliações.'],
  ['Vou ouvir música no caminho da escola.', 2, 'Permitido.'],
  ['Vou passar direto quando alguém cair na rua.', 1, 'Até o dia em que quem cai é você.'],
  ['Vou furar a fila sempre que tiver pressa.', 0, 'Com todos furando, não há mais fila para furar.'],
  ['Vou aprender a cozinhar nas férias.', 2, 'Que bom se todos fizessem!']];
const FIMM = [
  ['Vende um celular com defeito e não avisa.', 0, 'O comprador não aceitaria, se soubesse.'],
  ['Paga o combinado ao pintor e o trata bem.', 2, 'Os dois sabem e aceitam.'],
  ['Aceita ser humilhado num vídeo para ganhar seguidores.', 1, 'A humanidade está também em você.'],
  ['Finge amizade para copiar o trabalho.', 0, 'O outro não sabe do jogo.'],
  ['Conta ao paciente os riscos da cirurgia e espera a decisão dele.', 2, 'Saber e poder recusar.'],
  ['Desiste de estudar o que ama só porque zombam.', 1, 'Tratou o próprio talento como coisa sem valor.'],
  ['Ameaça demitir quem não trabalhar de graça.', 0, 'Tira o poder de dizer não.'],
  ['Discorda do adversário sem ofendê-lo.', 2, 'Trata-o como alguém que pensa.'],
  ['Repassa a foto íntima de um colega.', 0, 'Usa a pessoa como diversão. E é crime.'],
  ['Pede desculpas olhando nos olhos.', 2, 'Reconhece o outro como fim.']];
const MENO = [
  ['O aplicativo disse, então é verdade.', 0, 'Entregou o juízo.'],
  ['Li os dois lados e mudei de ideia.', 1, 'Pensou por si.'],
  ['Não sei; vou procurar entender.', 1, 'Reconhecer que não sabe é maioridade.'],
  ['Votei em quem o meu patrão mandou.', 0, 'Tutela.'],
  ['Perguntei ao médico por que preciso desse remédio.', 1, 'Consulta sem se desligar.'],
  ['Todo mundo está dizendo, para que conferir?', 0, 'Preguiça.'],
  ['Discordei do grupo, com medo e tudo.', 1, 'Ousar é isso.'],
  ['Prefiro não pensar nisso; alguém resolve.', 0, 'Cômodo, diria Kant.'],
  ['Repassei sem ler, porque veio de um amigo.', 0, 'O amigo pensou por você. Ou nem ele.'],
  ['Pedi um resumo à inteligência artificial e fui conferir na fonte.', 1, 'Usou a ferramenta e guardou o juízo.']];
const KANT = [
  ['Você só vê o mundo pelas lentes que já tem.', 0, 'E são as mesmas para todos.'],
  ['E se todos fizessem o que você está fazendo?', 1, 'O teste da máxima.'],
  ['Ele não é um degrau para você subir.', 2, 'Nunca só como meio.'],
  ['Feche o manual e use a cabeça!', 3, 'Sair da menoridade.'],
  ['Tire o espaço da foto: não sobra foto.', 0, 'O espaço é forma de ver.'],
  ['A regra vale para todos, e você não é exceção.', 1, 'Lei universal.'],
  ['Conte tudo a ela e deixe que diga não.', 2, 'Consentir de verdade.'],
  ['O medo de errar o mantém criança.', 3, 'Preguiça e medo.'],
  ['Quem liga as cenas com “porque” é você.', 0, 'A causa é uma categoria.'],
  ['Gente não tem etiqueta de preço.', 2, 'Tem dignidade.']];

// M1
FW.oculos = function (el) {
  const L = [['nenhuma lente de vidro', ''], ['azul', '#2457D6'], ['laranja', '#F7821F'], ['tirar também a forma', '']];
  cena(el, [{ id: 'l', r: 'A lente', op: L.map(x => x[0]) }], s => { let g = R(0, 0, 360, 190, '#fff', { r: 8 }); if (s.l < 3) { g += R(0, 0, 360, 130, '#DDEBFA', { r: 8 }) + R(0, 126, 360, 64, '#CFE6BF') + C(300, 38, 18, '#FFD166') + R(60, 78, 74, 60, '#F4D9B0', { s: nv, w: 2 }) + `<polygon points="50,80 97,44 144,80" fill="#D7263D" stroke="${nv}" stroke-width="2"/>` + R(88, 104, 20, 34, ma) + R(214, 100, 10, 42, ma) + C(219, 84, 28, '#4C9A52', nv, 2) + gente(172, 160, nv, 1.5); if (s.l) g += R(0, 0, 360, 190, L[s.l][1], { r: 8, op: .5 }); } else for (let i = 0; i < 0; i++) g += ''; if (s.l == 3) g += T(180, 100, '...', { fs: 30, c: '#C9CFDD' });
    return { f: [360, 190, g], n: ['Uma casa, uma árvore, alguém. Troque de lente.', '<b>Tudo</b> azul, até o que você ainda não viu. Você pode prever: a próxima coisa será azulada. Mas o azul é da lente.', '<b>Tudo</b> laranja. A casa mudou? Não. Mudou o modo como ela aparece.', 'Sem lugar, sem antes e depois, sem “uma coisa”: não aparece um mundo mais puro. Não aparece <b>nada</b>. Esta lente não se tira.'][s.l] }; });
};
// M2
FW.vira = function (el) {
  let x, y, cx, cy, n = 0, vez = 1, hist = [], inv = true; const novo = () => { x = 3; y = 2; do { cx = rnd(0, 6); cy = rnd(0, 4); } while (Math.abs(cx - x) + Math.abs(cy - y) < 4); n = 0; };
  novo(); el.innerHTML = '<div class="fig" id="fg"></div><div style="display:grid;grid-template-columns:repeat(3,56px);gap:6px;justify-content:center;margin-top:8px"><span></span><button type="button" id="b_c">▲</button><span></span><button type="button" id="b_e">◀</button><button type="button" id="b_b">▼</button><button type="button" id="b_d">▶</button></div><div class="row" style="margin-top:8px"><button type="button" class="alt" id="b_i">Tirar os óculos</button></div><div class="nota" id="nt"></div>';
  const go = m => { let g = R(0, 0, 360, 220, '#FFF7E8', { r: 8 }) + R(0, 178, 360, 42, '#E2C79A') + R(40, 14, 60, 44, '#BFE0F5', { s: nv, w: 2 }) + T(320, 30, 'teto', { fs: 12, c: '#8A94AB' }) + T(320, 206, 'chão', { fs: 12, c: '#8A94AB' }); const X = i => 42 + i * 46, Y = j => 34 + j * 38; g += `<path d="M${X(cx) - 11} ${Y(cy) - 12} h22 l-4 24 h-14z" fill="#9CC8EE" stroke="${nv}" stroke-width="2"/><circle cx="${X(x)}" cy="${Y(y)}" r="13" fill="#E8B48A" stroke="${nv}" stroke-width="2"/>` + T(X(x), Y(y) + 4, 'mão', { fs: 9 }); if (inv) g = `<g transform="rotate(180 180 110)">${g}</g>`; $('fg').innerHTML = SVG(360, 220, g); $('nt').innerHTML = m; $('b_i').textContent = inv ? 'Tirar os óculos' : 'Pôr os óculos'; };
  const anda = (dx, dy) => { const q = inv ? 1 : 1; x = Math.max(0, Math.min(6, x + dx * q)); y = Math.max(0, Math.min(4, y + dy * q)); n++; if (x == cx && y == cy) { hist.push(n + (inv ? '' : ' (sem óculos)')); vez++; const t = n; novo(); go(`Pegou o copo em <b>${t}</b> toques! Tentativas: ${hist.join(', ')}. ${hist.length > 3 ? 'Percebeu? A mão começa a acertar sem pensar. Agora tire os óculos.' : 'Vá de novo: o costume chega depressa.'}`); } else go(`Toques: ${n}. ${inv ? 'As setas movem a mão <b>de verdade</b>; você vê tudo virado.' : 'Sem óculos. Estranhou?'}`); };
  $('b_c').onclick = () => anda(0, -1); $('b_b').onclick = () => anda(0, 1); $('b_e').onclick = () => anda(-1, 0); $('b_d').onclick = () => anda(1, 0); $('b_i').onclick = () => { inv = !inv; go(inv ? 'De volta ao mundo virado.' : 'Mundo em pé. Os participantes também estranharam, por alguns minutos.'); }; go('O mundo está de cabeça para baixo. Leve a mão até o copo.');
};
FW.luva = function (el) {
  const mao = (f, op = 1) => `<path d="M-20 44 v-40 q-20 -8 -24 -26 q4 -8 12 0 l12 14 v-44 q6 -8 11 0 v30 v-38 q6 -8 11 0 v38 v-34 q6 -8 11 0 v36 v-26 q5 -6 10 0 v50 q0 18 -10 28 v12z" fill="${f}" stroke="${nv}" stroke-width="2.5" stroke-linejoin="round" opacity="${op}"/>`;
  let esp = 0; cena(el, [{ id: 'g', r: 'girar', a: -180, b: 180, v: 120, st: 5, u: '°' }, { id: 'd', r: 'deslizar', a: 0, b: 160, v: 0 }, { id: 'e', bt: 'Virar pelo avesso (sair do papel)', on: () => { esp = 1 - esp; } }], s => { const ok = Math.abs(s.g) < 8 && s.d > 150; const g = R(0, 0, 360, 190, '#F5F7FC', { r: 8 }) + `<g transform="translate(260 96)">${mao('#F2C9A0')}</g>` + `<g transform="translate(${100 + s.d} 96) rotate(${s.g}) scale(${esp ? 1 : -1} 1)">${mao(lr, .72)}</g>` + T(260, 172, 'mão', { fs: 12 }) + (s.d < 110 ? T(100, 172, 'luva', { fs: 12 }) : '');
    return { f: [360, 190, g], n: ok && esp ? '<b>Serviu!</b> Foi preciso virar a luva <b>através do espaço</b>, para fora do papel. Nenhuma lista de medidas das partes avisaria disso.' : ok ? 'Mesmos dedos, mesmos tamanhos, e o polegar fica do lado errado. Girar não resolve.' : 'Leve a luva até a mão, com o giro em 0°. As medidas das duas são iguais.' }; });
};
// M3
FW.pomba = function (el) {
  let y = 60, v = 0, on = 0; cena(el, [{ id: 'a', r: 'ar', a: 0, b: 100, v: 100, st: 5, fmt: x => x + '%' }, { id: 'k', bt: 'Soltar a pomba', on: () => { y = 50; v = 0; on = 1; } }], s => { if (on) { const sus = s.a / 100, alvo = 60; if (sus > .55) { v += (alvo - y) * .004; v *= .93; } else { v += .09 * (1 - sus / .6); v *= .995 - .03 * sus; } y += v; if (y > 168) { y = 168; v = 0; } } const caiu = y >= 167, bate = caiu ? 0 : Math.sin(s.t * .35) * 22; let g = R(0, 0, 360, 200, `rgb(${Math.round(20 + 201 * s.a / 100)},${Math.round(26 + 209 * s.a / 100)},${Math.round(60 + 190 * s.a / 100)})`, { r: 8 }) + R(0, 180, 360, 20, '#8FBF7F'); for (let i = 0; i < s.a / 7; i++) g += Ln((i * 83 + 700 - s.t * 2) % 360, 14 + (i * 47) % 150, (i * 83 + 700 - s.t * 2) % 360 + 16, 14 + (i * 47) % 150, '#fff', 1.6); g += `<g transform="translate(180 ${y})"><path d="M-34 4 l-16 -7 l3 15z" fill="#DDE2EE" stroke="${nv}" stroke-width="2"/><ellipse rx="32" ry="12" fill="#fff" stroke="${nv}" stroke-width="2"/><path d="M-8 -4 q4 ${-20 - bate} -20 ${-32 - bate} q28 2 34 ${34 + bate * .8}z" fill="#EDF1FA" stroke="${nv}" stroke-width="2"/>` + C(32, -8, 9, '#fff', nv, 2) + C(35, -10, 1.8, nv) + `<polygon points="40,-9 49,-6 40,-4" fill="${lr}"/></g>`;
    return { f: [360, 200, g], n: !on ? 'Tire o ar aos poucos e solte a pomba. Ela acha que assim voará mais livre.' : caiu ? 'Caiu. Sem o ar que a <b>atrapalhava</b>, nada a <b>sustentava</b>. A razão sem experiência bate as asas assim: muito esforço, e nenhum apoio.' : s.a > 55 ? 'Voa. O ar resiste e, por resistir, sustenta.' : 'As asas batem no quase nada...' }; }, true);
};
// M4
FW.troco = function (el) {
  const M = ['medo de perder fregueses', 'adora crianças', 'há uma câmera', 'porque é o certo'], S = ['freguês de sempre', 'turista que não volta', 'criança birrenta', 'ninguém nunca saberá'], D = [[1, 0, 1, 0], [1, 1, 0, 1], [1, 1, 1, 0], [1, 1, 1, 1]];
  folha(el, [{ id: 'm', r: 'Por que ele dá o troco certo?', op: M }, { id: 's', r: 'Mude a situação', op: S }], s => { const ok = D[s.m][s.s]; const g = R(0, 0, 360, 170, '#FFF7E8', { r: 8 }) + gente(90, 132, vd, 2.3) + R(20, 100, 320, 62, ma, { r: 4 }) + R(20, 100, 320, 10, '#B98A5A') + gente(286, 100, s.s == 2 ? vm : az, s.s == 1 ? 1.7 : 1.2) + (s.s == 2 ? T(286, 34, 'BUÁÁÁ!', { fs: 14, c: vm }) : '') + (s.s == 1 ? R(302, 60, 20, 26, '#F7C948', { r: 4, s: nv }) : '') + (s.m == 2 && s.s != 3 ? R(166, 10, 34, 18, nv, { r: 3 }) + C(204, 19, 7, '#9CC8EE', nv, 2) : '') + [0, 1, 2, 3, 4].slice(0, ok ? 5 : 3).map(i => C(150 + i * 18, 93, 8, '#F7C948', ma, 1.5)).join('') + T(180, 140, ok ? 'troco certo: 5 moedas' : 'faltam 2 moedas...', { fs: 14, c: '#fff' });
    const t = D[s.m].filter(x => x).length; return `<div class="fig">${SVG(360, 170, g)}</div>` + quadro(ok ? 'Troco certo' : 'O motivo sumiu, e o troco também', ok ? (s.m == 3 ? 'O motivo não depende de freguês, humor nem câmera. É agir <b>por dever</b>.' : 'De fora, a ação é boa: <b>conforme</b> ao dever. Mude a situação e veja se resiste.') : ['Turista não volta: não há freguesia a perder.', 'O carinho dele acabou na primeira birra.', 'Sem câmera, sem medo.'][s.m], ok ? (s.m == 3 ? vd : az) : vm) + quadro('Contagem', `Com esse motivo, ele acerta em <b>${t} de 4</b> situações.`, '#66708A'); });
};
// M5
FW.maxima = function (el) {
  const M = [['prometer em falso', 'acreditam em promessas', p => 100 - p, 'Ninguém empresta mais. A sua promessa falsa também não funciona: a regra <b>se destruiu</b>.'], ['copiar na prova', 'confiança nas notas', p => 100 - p, 'A nota não diz mais nada. Copiar para quê? A regra <b>se destruiu</b>.'], ['nunca ajudar', 'chance de alguém ajudar você', p => 100 - p, 'O mundo continua de pé, e você está caído na calçada. Dá para <b>pensar</b>, mas não dá para <b>querer</b>.'], ['acordar às seis', 'vida normal', () => 100, 'Nada se quebrou. Pode até haver mais fila no banho. <b>Permitido</b>.']];
  cena(el, [{ id: 'm', r: 'A máxima: “sempre que me convém, vou...”', op: M.map(x => x[0]) }, { id: 'p', r: 'quantos seguem', a: 0, b: 100, v: 0, st: 5, fmt: v => v + '%' }], s => { const m = M[s.m], h = m[2](s.p); let g = R(0, 0, 360, 190, '#F5F7FC', { r: 8 }); for (let i = 0; i < 20; i++) g += gente(27 + (i % 10) * 34, 62 + Math.floor(i / 10) * 62, (i * 7) % 20 < s.p / 5 ? vm : '#9CA8C4', 1.15); g += T(180, 150, `${m[1]}: ${h}%`, { fs: 13 }) + R(30, 160, 300, 16, '#DDE2EE', { r: 5 }) + R(30, 160, 3 * h, 16, h > 50 ? vd : h > 20 ? lr : vm, { r: 5 }); return { f: [360, 190, g], n: s.p == 0 ? 'Só você pensa em seguir essa regra. Agora aumente até <b>todos</b> a seguirem.' : s.p < 100 ? (s.m == 3 ? 'Cada vez mais gente, e nada se quebra.' : `Com poucos, o truque funciona <b>porque os outros não o fazem</b>. Repare na barra.`) : m[3] }; });
};
FW.porta = function (el) {
  const R_ = ['“Não está aqui.” (mentira)', '“Está, no quarto.”', 'calar e trancar a porta', 'gritar por socorro'], K = [['Você mentiu. Por bondade, sim; mas ajudou a gastar a confiança de todos. E quem mente responde pelo que vier depois.', vm], ['Você não mentiu. Mas ninguém o obrigava a <b>dizer</b>! Não mentir não é contar tudo.', lr], ['Calar não é mentir. Você protegeu o amigo e a palavra.', vd], ['Chamou os vizinhos para impedir o crime. Nada contra o dever.', vd]], B = [['Fez bem. A verdade é um dever só com quem tem direito a ela, e um assassino não tem.', vd], ['Monstruoso! Entregou o amigo em nome de um princípio.', vm], ['Bom, se der certo. E se o silêncio o denunciar?', lr], ['Bom, se alguém ouvir a tempo.', lr]], U = [['Uma frase falsa, uma vida salva. A conta é fácil.', vd], ['Uma vida perdida. O pior resultado.', vm], ['Talvez salve. Qual era a chance?', lr], ['Talvez salve. Qual era a chance?', lr]];
  folha(el, [{ id: 'r', r: '“O seu amigo está aí dentro?”', op: R_ }], s => { const g = R(0, 0, 360, 170, '#2B3350', { r: 8 }) + R(0, 150, 360, 20, '#1A2038') + R(180, 20, 170, 130, '#E9D9B8') + `<polygon points="170,24 265,-14 360,24" fill="#8A3B2A"/>` + R(s.r == 2 ? 180 : 172, 62, s.r == 2 ? 46 : 14, 88, ma, { s: nv, w: 2 }) + gente(100, 150, '#0B1020', 2) + `<polygon points="120,108 142,98 124,114" fill="#C9CFDD"/>` + (s.r == 2 ? '' : gente(214, 150, az, 1.8)) + gente(318, 150, lr, 1.4) + (s.r == 3 ? T(250, 60, 'SOCORRO!', { fs: 17, c: vm }) : s.r == 0 ? T(262, 60, 'Não está.', { fs: 14 }) : s.r == 1 ? T(262, 60, 'Está ali.', { fs: 14 }) : T(203, 110, '🔒', { fs: 20 })); return `<div class="fig">${SVG(360, 170, g)}</div>` + quadro('Kant', K[s.r][0], K[s.r][1]) + quadro('Constant', B[s.r][0], B[s.r][1]) + quadro('Quem olha só o resultado', U[s.r][0], U[s.r][1]); });
};
// M6
FW.consente = function (el) {
  const L = [['pesquisa com remédio', 'Toma um comprimido em teste.', ['Nem sabe que é teste.', 'Sabe dos riscos.']], ['vídeo de pegadinha', 'Leva um susto filmado.', ['Não sabe da câmera.', 'Viu o vídeo inteiro.']], ['trabalho pesado', 'Carrega caixas o dia todo.', ['Não sabe do salário menor.', 'Sabe o valor e as horas.']]];
  folha(el, [{ id: 'l', r: 'A situação', op: L.map(x => x[0]) }, { id: 'v', r: 'A verdade', op: ['escondida', 'contada'] }, { id: 'n', r: 'Dizer não', op: ['tem castigo', 'é possível'] }], s => { const ok = s.v && s.n, x = L[s.l]; const g = R(0, 0, 360, 170, ok ? '#E9F6EC' : '#FBE9E7', { r: 8 }) + (ok ? gente(120, 152, az, 2.4) + gente(240, 152, lr, 2.4) + Ln(148, 100, 212, 100, '#E8B48A', 6) : gente(110, 152, nv, 2.6) + `<path d="M210 152 v-60 h70 v60z" fill="#C99A5B" stroke="${nv}" stroke-width="2.5"/>` + C(245, 72, 17, lr, nv, 2) + T(245, 128, 'COISA', { fs: 15, c: '#fff' })); return `<div class="fig">${SVG(360, 170, g)}</div>` + quadro('A pessoa', `${x[1]} ${x[2][s.v]} ${s.n ? 'Pode recusar sem perder nada.' : 'Se recusar, é castigada.'}`, '#66708A') + quadro(ok ? 'Um sim de verdade' : 'Só como meio', ok ? 'Ela ainda é um meio para alguém, e também um <b>fim</b>: decidiu.' : !s.v && !s.n ? 'Sem saber e sem poder recusar: virou ferramenta.' : !s.v ? 'Ela disse sim a <b>outra coisa</b>. A mentira tirou a decisão das mãos dela.' : 'Ela sabe de tudo e não tem saída. A <b>ameaça</b> decidiu no lugar dela.', ok ? vd : vm); });
};
// M7
FW.paz = function (el) {
  const A = ['tratado sem truques', 'menos exércitos', 'o povo decide', 'federação', 'hospitalidade'], on = new Set(); let anos = null;
  const sim = () => { const p = [.3, .16, .24, .2, .08].reduce((a, q, i) => a - (on.has(i) ? q : 0), 1), k = Math.max(0.02, p) * .1; let G = []; for (let a = 0; a < 100; a++) if (Math.random() < k) { G.push(a); a += 4; } anos = G; };
  const go = () => { let g = R(0, 0, 360, 130, '#F5F7FC', { r: 8 }) + T(180, 24, anos ? `guerras em 100 anos: ${anos.length}` : 'dois países, cem anos', { fs: 15 }) + R(20, 60, 320, 14, '#A9CF9B', { r: 4 }); if (anos) anos.forEach(a => g += R(20 + a * 3.2, 50, 13, 34, vm, { r: 2 })); [0, 25, 50, 75, 100].forEach(a => g += T(20 + a * 3.2, 104, a, { fs: 11, c: '#66708A' })); el.innerHTML = `<p style="margin:4px 0"><b>Cláusulas do tratado</b></p><div class="chips">${A.map((a, i) => `<button type="button" data-i="${i}" class="${on.has(i) ? 'on' : ''}">${a}</button>`).join('')}</div><div class="fig" style="margin-top:10px">${SVG(360, 130, g)}</div><div class="row" style="margin-top:8px"><button type="button" class="or" id="b_p">Passar cem anos</button></div>` + quadro(!anos ? 'Assine' : on.size == 5 ? 'Quase sempre em paz' : on.size ? 'Trégua ou paz?' : 'Sem tratado', !anos ? 'Escolha as cláusulas e passe os anos.' : on.size == 5 ? 'Mesmo com tudo, às vezes há briga. Kant fala de uma aproximação sem fim.' : !on.has(0) ? 'Sem o primeiro artigo, cada lado guardou um motivo para depois: é só uma <b>trégua</b>.' : 'Melhorou. O que ainda falta?', on.size == 5 ? vd : lr) + '<p class="leg" style="font-size:12px;color:#66708A">Os números são inventados: a sorte muda a cada vez. Serve para pensar, e não para prever.</p>'; el.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { const i = +b.dataset.i; on.has(i) ? on.delete(i) : on.add(i); anos = null; go(); }); $('b_p').onclick = () => { sim(); go(); }; }; go();
};
// M8
FW.vestido = function (el) {
  const p1 = '#8E9CC4', p2 = '#7A6A4C', ve = (x, a, b) => `<path d="M${x - 22} 40 h44 l6 34 l-8 14 l26 76 h-92 l26 -76 l-8 -14z" fill="${a}" stroke="${nv}" stroke-width="1.5"/>` + [58, 84, 112, 140].map((y, i) => `<path d="M${x - [25, 22, 29, 38][i]} ${y} h${[50, 44, 58, 76][i]} v8 h${-[50, 44, 58, 76][i]}z" fill="${b}"/>`).join('');
  cena(el, [{ id: 'l', r: 'O cérebro supõe...', op: ['só mostre a foto', 'sombra azulada de dia', 'lâmpada amarela'] }], s => { const f = ['#C9CFDD', '#6F8FD6', '#F9D98A'][s.l]; const g = R(0, 0, 360, 190, '#fff', { r: 8 }) + R(6, 6, 170, 178, f, { r: 6 }) + ve(91, p1, p2) + (s.l ? R(186, 6, 168, 178, '#F5F7FC', { r: 6 }) + (s.l == 1 ? ve(270, '#FBFBFF', '#C9A227') : ve(270, '#2B4BB0', '#15151C')) + T(270, 26, 'conclusão', { fs: 12 }) : T(270, 100, '?', { fs: 50, c: '#C9CFDD' })) + T(91, 26, 'na foto', { fs: 12, c: s.l == 1 ? '#fff' : nv });
    return { f: [360, 190, g], n: ['O vestido da esquerda tem sempre as <b>mesmas</b> duas tintas: um azul acinzentado e um marrom. Escolha uma luz.', '“Há azul demais nessa luz; vou <b>descontar</b>.” Sobra branco e dourado.', '“Essa luz é amarela; vou <b>descontar</b>.” Sobra azul e preto, como o vestido real.'][s.l] }; });
};
FW.todos = function (el) {
  const E = [['jogar um papel no chão', p => 100 - p, 'limpeza da praça'], ['não pagar a passagem', p => Math.max(0, 100 - 1.6 * p), 'ônibus em circulação'], ['não se vacinar', p => p < 10 ? 100 : Math.max(0, 100 - 1.4 * (p - 10)), 'proteção de quem não pode se vacinar']];
  cena(el, [{ id: 'e', r: 'A exceção', op: E.map(x => x[0]) }, { id: 'p', r: 'em cada 100, abrem', a: 0, b: 100, v: 1 }], s => { const h = Math.round(E[s.e][1](s.p)); let g = R(0, 0, 360, 200, '#EAF3E6', { r: 8 }); for (let i = 0; i < 100; i++) g += C(26 + (i % 20) * 16.2, 26 + Math.floor(i / 20) * 20, 6, (i * 37) % 100 < s.p ? vm : '#8FA3D9'); g += T(180, 144, `${E[s.e][2]}: ${h}%`, { fs: 13 }) + R(30, 154, 300, 18, '#DDE2EE', { r: 5 }) + R(30, 154, 3 * h, 18, h > 60 ? vd : h > 25 ? lr : vm, { r: 5 }) + T(180, 190, 'números inventados, só para pensar', { fs: 10, c: '#66708A' });
    return { f: [360, 200, g], n: s.p <= 1 ? 'Uma pessoa só: a conta quase não muda. “Viu? <b>Não faz diferença!</b>” Agora some as outras que pensam igual.' : s.p < 40 ? 'Cada uma tem a mesma desculpa, e ela é tão boa quanto a sua.' : 'Nenhuma delas “fez diferença”. Todas juntas fizeram. Kant não pergunta quanto <b>você</b> pesou, e sim se a sua regra serve para todos.' }; });
};
