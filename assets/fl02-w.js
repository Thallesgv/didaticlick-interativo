// FL02 · Lógica: experiências e bancos dos desafios (o item 0 é a questão da apostila)
const PASSOS = [
  ['Todo triângulo tem três lados. Esta placa é um triângulo. Logo, tem três lados.', 0, 'Da regra ao caso: conclusão certa.'],
  ['As últimas vinte mangas desta caixa estavam boas. A próxima também deve estar.', 1, 'Dos casos vistos para o que ainda não se viu.'],
  ['O alarme tocou e a porta está arrombada. Talvez tenham entrado ladrões.', 2, 'Procura a melhor explicação para os fatos.'],
  ['Nenhum número par termina em 7. O número 4 007 termina em 7. Logo, não é par.', 0, 'Aplica uma regra geral.'],
  ['O cachorro está molhado e o balde, vazio. Alguém deve ter dado banho nele.', 2, 'É uma hipótese: ele também pode ter derrubado o balde.'],
  ['Em todos os verões registrados, choveu mais em janeiro. No próximo, deve ser igual.', 1, 'Do que se repetiu para o que virá.'],
  ['Quem tem passe livre não paga. Duda tem passe livre. Logo, Duda não paga.', 0, 'Da regra ao caso.'],
  ['Testamos 300 lâmpadas da fábrica, e 3 falharam. Cerca de 1% delas deve falhar.', 1, 'Da amostra para todas.'],
  ['Há pegadas de barro só até a janela. Quem entrou deve ter saído por ela.', 2, 'Imagina o que explicaria as pegadas.'],
  ['Se hoje é sábado, amanhã é domingo. Hoje é sábado. Logo, amanhã é domingo.', 0, 'Não há como escapar da conclusão.'],
  ['O bebê chora e acabou de acordar. Deve estar com fome.', 2, 'Uma explicação provável, a conferir.']];
const LIG = [
  ['P e Q', (p, q) => p && q, '“E” exige as duas verdadeiras.'],
  ['P ou Q', (p, q) => p || q, '“Ou” se contenta com uma verdadeira.'],
  ['se P, então Q', (p, q) => !p || q, 'Só é falsa quando P é verdadeira e Q é falsa.'],
  ['não P', (p, q) => !p, '“Não” troca o valor de P.'],
  ['P e não Q', (p, q) => p && !q, 'Exige P verdadeira e Q falsa.'],
  ['não P ou Q', (p, q) => !p || q, 'Basta P ser falsa ou Q ser verdadeira. É o mesmo que “se P, então Q”.']];
const SEENT = [
  ['é gato', 'mia', 'Mimi é gato.', 'Mimi não é gato.', 'Mimi mia.', 'Mimi não mia.'],
  ['chove', 'a quadra fecha', 'Chove.', 'Não chove.', 'A quadra fecha.', 'A quadra não fecha.'],
  ['a bateria acaba', 'o celular desliga', 'A bateria acabou.', 'A bateria não acabou.', 'O celular desligou.', 'O celular não desligou.'],
  ['o número termina em 0', 'ele é par', 'O número termina em 0.', 'O número não termina em 0.', 'O número é par.', 'O número não é par.'],
  ['Miguel viaja', 'ele leva a mochila', 'Miguel viajou.', 'Miguel não viajou.', 'Miguel levou a mochila.', 'Miguel não levou a mochila.'],
  ['falta luz', 'a aula termina cedo', 'Faltou luz.', 'Não faltou luz.', 'A aula terminou cedo.', 'A aula não terminou cedo.'],
  ['a planta é cacto', 'ela resiste à seca', 'A planta é cacto.', 'A planta não é cacto.', 'A planta resiste à seca.', 'A planta não resiste à seca.'],
  ['Gaby vence o jogo', 'o time comemora', 'Gaby venceu o jogo.', 'Gaby não venceu o jogo.', 'O time comemorou.', 'O time não comemorou.']];
const NEGA = [['cão', 'late'], ['músico', 'ensaia'], ['ônibus', 'atrasa'], ['peixe', 'dorme'], ['jogador', 'reclama'], ['filme', 'emociona'], ['vizinho', 'canta'], ['robô', 'erra'], ['aluno', 'desenha']];
const FRA = [(a, b) => `Todo ${a} ${b}`, (a, b) => `Nenhum ${a} ${b}`, (a, b) => `Algum ${a} ${b}`, (a, b) => `Algum ${a} não ${b}`];
const AMO = [
  ['Todos os livros antigos que li são ótimos. Antigamente só se escreviam livros ótimos.', 2, 'Os livros ruins de antigamente foram esquecidos.'],
  ['Conheci um paulista apressado. Paulista é apressado.', 0, 'Uma só pessoa não representa milhões.'],
  ['Perguntei a 500 torcedores na porta do estádio: a cidade inteira ama futebol.', 1, 'São muitos, mas só de quem já foi ao jogo.'],
  ['Sorteamos 1 000 moradores de todos os bairros: 7 em cada 10 querem a ciclovia.', 3, 'Muitos, variados e sorteados.'],
  ['Os cantores famosos que largaram tudo pela música venceram. Largue tudo e vença.', 2, 'Faltam os que largaram tudo e não ficaram famosos.'],
  ['Fiz a pesquisa num grupo de ciclistas com 3 000 pessoas: quase todos preferem a bicicleta.', 1, 'O grupo já foi formado por quem gosta de bicicleta.'],
  ['Joguei a moeda duas vezes e deu cara nas duas. A moeda é viciada.', 0, 'Duas caras seguidas saem 1 vez em cada 4.'],
  ['De cada lote de parafusos, a fábrica testa 200 tirados ao acaso. Se passam, o lote é aprovado.', 3, 'Muitos e escolhidos ao acaso.'],
  ['Os clientes que ainda compram aqui estão satisfeitos. Logo, a loja agrada a todos.', 2, 'Os insatisfeitos já foram embora.'],
  ['Comi num restaurante japonês e não gostei. Não gosto de comida japonesa.', 0, 'Um restaurante e um prato são muito pouco.'],
  ['A enquete no site de jogos mostrou: 95% dos jovens jogam todo dia.', 1, 'Quem entra no site de jogos já joga.']];
const FALA = [
  ['Milhões de pessoas já compartilharam. Só pode ser verdade!', 3, 'O número de pessoas não prova o fato.'],
  ['Ela defende a praça, mas nem sabe se vestir.', 0, 'A roupa não tem ligação com a praça.'],
  ['O campeão de natação garante que este banco é o melhor.', 1, 'Nadar bem não ensina a escolher banco.'],
  ['Você quer menos lição? Então acha que ninguém deve estudar!', 2, 'Trocou “menos lição” por “nenhum estudo”.'],
  ['Aprove o meu projeto: passei três noites sem dormir por ele.', 4, 'O cansaço dá pena, mas não mostra que o projeto é bom.'],
  ['Ninguém provou que não existem duendes. Logo, existem.', 5, 'Falta de prova contra não é prova a favor.'],
  ['Essa ideia veio de um sujeito que já faliu. Não presta.', 0, 'A ideia pode ser boa mesmo assim.'],
  ['Todo mundo atravessa fora da faixa. Não pode ser perigoso.', 3, 'Ser comum não é ser seguro.'],
  ['A atriz da novela afirma que esse chá cura diabetes.', 1, 'Ela é especialista em outra coisa.'],
  ['Você pediu mais verduras na merenda? Agora quer proibir a carne!', 2, 'Ele não pediu isso.'],
  ['Nunca vi estudo dizendo que esse amuleto falha. Então ele funciona.', 5, 'Quem afirma que funciona é que precisa mostrar.'],
  ['Se você gostasse de mim de verdade, concordaria comigo.', 4, 'Usa o afeto no lugar de uma razão.']];
const FALB = [
  ['Ou você compra este curso, ou vai fracassar na vida.', 1, 'Há muitas outras saídas.'],
  ['Mudei a mesa de lugar e, no dia seguinte, recebi um aumento. A mesa dá sorte.', 0, 'Veio depois, e não por causa.'],
  ['Se deixarmos o cão subir no sofá, logo ele vai mandar na casa.', 2, 'Nenhum degrau foi justificado.'],
  ['Este jornal é confiável, porque só publica coisas em que se pode confiar.', 3, 'A premissa repete a conclusão.'],
  ['Um motoboy me fechou hoje. Motoboy não respeita ninguém.', 4, 'Um caso não faz a regra.'],
  ['Quem critica o time não é torcedor de verdade: ou apoia, ou é rival.', 1, 'Dá para torcer e criticar.'],
  ['Quando o prefeito viajou, faltou água. A viagem causou a falta.', 0, 'Uma coisa junto da outra não prova a causa.'],
  ['Se você tirar uma nota baixa, não terá diploma, nem emprego, nem casa.', 2, 'Uma nota baixa não leva a tudo isso.'],
  ['Mentir é errado porque não se deve mentir.', 3, '“Não se deve” e “é errado” dizem o mesmo.'],
  ['Meus dois primos canhotos são ótimos em desenho. Canhoto desenha bem.', 4, 'São dois casos, e da mesma família.'],
  ['Passei a tomar vitamina e parei de espirrar quando a primavera acabou. Foi a vitamina.', 0, 'O fim da primavera pode explicar melhor.'],
  ['Se não é totalmente seguro, então é totalmente perigoso.', 1, 'Entre os extremos há muitos graus.']];
const CIRC = [
  ['(A e B) ou C', (a, b, c) => a && b || c, (a, b) => a && b],
  ['(A ou B) e C', (a, b, c) => (a || b) && c, (a, b) => a || b],
  ['não (A e B)', (a, b) => !(a && b), (a, b) => a && b],
  ['não (A ou B)', (a, b) => !(a || b), (a, b) => a || b],
  ['(A ou B) e não C', (a, b, c) => (a || b) && !c, (a, b) => a || b],
  ['A e (B ou C)', (a, b, c) => a && (b || c), (a, b, c) => b || c],
  ['A ou (B e C)', (a, b, c) => a || b && c, (a, b, c) => b && c]];
const pc = x => (100 * x).toFixed(0) + '%';

// M1
FW.evatlo = function (el) {
  folha(el, [{ id: 'v', r: 'Os juízes dão razão a', op: ['Protágoras', 'Evatlo'] }, { id: 'r', r: 'Regra que vale', op: ['só a sentença', 'só o contrato', 'cada um escolhe'] }], s => {
    const pag = q => quadro(q ? 'Evatlo paga' : 'Evatlo não paga', '', q ? '#C2560C' : '#2457D6');
    if (s.r == 0) return pag(s.v == 0) + quadro('Por quê?', s.v == 0 ? 'A sentença manda pagar, e ela é a única regra. O contrato não conta.' : 'A sentença livra o aluno, e ela é a única regra.', '#15803D');
    if (s.r == 1) return pag(s.v == 1) + quadro('Por quê?', s.v == 1 ? 'O aluno acaba de ganhar a primeira causa: o contrato manda pagar.' : 'O aluno perdeu, e ainda não ganhou causa nenhuma: pelo contrato, não deve.', '#15803D');
    return quadro('Protágoras usa', s.v == 0 ? 'a <b>sentença</b>: “ganhei, pague!”' : 'o <b>contrato</b>: “você ganhou a primeira causa, pague!”', '#C2560C') + quadro('Evatlo usa', s.v == 0 ? 'o <b>contrato</b>: “ainda não ganhei causa nenhuma!”' : 'a <b>sentença</b>: “os juízes me livraram!”', '#2457D6') + quadro('Eis o truque', 'Cada um escolhe a regra <b>depois</b> de ver o resultado. Fixe uma só e o paradoxo desaparece.', '#D7263D');
  });
};
// M2
FW.conect = function (el) {
  const L = ['P e Q', 'P ou Q', 'se P, então Q', 'não P'], F = [(p, q) => p && q, (p, q) => p || q, (p, q) => !p || q, p => !p], X = [['chove e venta', 'Só acende com <b>as duas</b> verdadeiras.'], ['chove ou venta', 'Só apaga quando <b>as duas</b> são falsas. Com as duas verdadeiras, continua acesa.'], ['se chove, então venta', 'Só apaga num caso: P verdadeira e Q falsa. É a promessa quebrada.'], ['não chove', 'Troca o valor de P. Q não faz diferença.']];
  cena(el, [{ id: 'c', r: 'Ligação', op: L }, { id: 'p', r: 'P: “chove”', op: ['falsa', 'verdadeira'], v: 1 }, { id: 'q', r: 'Q: “venta”', op: ['falsa', 'verdadeira'] }], s => {
    const on = F[s.c](s.p, s.q), V = v => v ? 'V' : 'F'; let g = (on ? C(76, 66, 50, '#FFE9A8') : '') + C(76, 62, 30, on ? '#F5B700' : '#E5E7EB', '#0E2354', 2) + R(64, 90, 24, 16, '#9AA8C7', { s: '#0E2354' }) + T(76, 140, on ? 'verdadeira' : 'falsa', { fs: 15, c: on ? '#15803D' : '#D7263D' });
    ['P', 'Q', L[s.c]].forEach((h, i) => g += T([180, 220, 294][i], 22, h, { fs: i == 2 ? 12 : 13 })); g += Ln(162, 30, 346, 30, '#0E2354', 1.5);
    [[1, 1], [1, 0], [0, 1], [0, 0]].forEach(([p, q], i) => { const y = 54 + i * 28, a = p == s.p && q == s.q, r = F[s.c](p, q); if (a) g += R(162, y - 18, 186, 26, '#FFF1E4', { r: 6, s: '#F7821F' }); g += T(180, y, V(p)) + T(220, y, V(q)) + T(294, y, V(r), { c: r ? '#15803D' : '#D7263D', w: 700 }); });
    return { f: [356, 154, g], n: `<b>“${X[s.c][0]}”</b> é ${on ? 'verdadeira' : 'falsa'}. ${X[s.c][1]}` };
  });
};
FW.cao = function (el) {
  let alvo = rnd(0, 2), ch = [], ido = -1, vit = 0; const novo = () => { alvo = rnd(0, 2); ch = []; ido = -1; };
  const N = ['da esquerda', 'do meio', 'da direita'];
  cena(el, [{ id: 'k', r: 'Caminho', op: ['esquerda', 'meio', 'direita'] }, { id: 'f', bt: 'Farejar', on: s => { if (ido < 0 && !ch.includes(s.k)) ch.push(s.k); } }, { id: 'v', bt: 'Correr por aqui', on: s => { if (ido < 0) ido = s.k; } }, { id: 'n', bt: 'Novo rastro', c: 'alt', on: novo }], s => {
    const E = [[60, 26], [180, 16], [300, 26]]; let g = R(0, 0, 360, 176, '#EAF5E4', { r: 10 }); E.forEach(([x, y], i) => { g += Ln(180, 140, x, y + 16, i == s.k ? '#E0A030' : '#D9C48A', 16); const c = ch.includes(i); g += C(x, y + 8, 15, c ? (i == alvo ? '#15803D' : '#D7263D') : '#fff', '#0E2354', 2) + T(x, y + 13, c ? (i == alvo ? '✓' : '×') : '?', { fs: 15, c: c ? '#fff' : '#0E2354' }); });
    const [x, y] = ido < 0 ? [180, 142] : [E[ido][0] * .8 + 36, E[ido][1] * .8 + 40]; g += `<ellipse cx="${x}" cy="${y}" rx="19" ry="10" fill="#A9743A" stroke="#0E2354"/>` + C(x + 19, y - 9, 8, '#A9743A', '#0E2354') + C(x + 22, y - 10, 1.6, '#0E2354') + Ln(x - 18, y - 4, x - 28, y - 14, '#A9743A', 4) + [-11, -4, 6, 12].map(d => Ln(x + d, y + 8, x + d, y + 18, '#0E2354', 3)).join('');
    const nao = ch.filter(i => i != alvo).length, achou = ch.includes(alvo);
    const n = ido >= 0 ? (ido == alvo ? (achou ? 'Achou! O faro bastou: o cheiro estava lá.' : nao == 2 ? '<b>Raciocínio perfeito!</b> Não era por um nem pelo outro; logo, era por este. O último não precisava de faro.' : `Achou, mas foi <b>sorte</b>: ainda havia ${3 - nao} caminhos possíveis.`) : 'Caminho errado. As premissas ainda não garantiam essa conclusão.') : achou ? 'O rastro está neste caminho. Pode correr!' : nao == 0 ? 'O animal foi por <b>um</b> dos três caminhos. Escolha um e fareje.' : nao == 1 ? `Não foi pelo caminho ${N[ch[0]]}. Restam dois: ainda não dá para concluir.` : 'Dois caminhos sem cheiro. <b>É preciso farejar o terceiro?</b>';
    return { f: [360, 176, g], n };
  });
};
// M3
FW.wason = function (el) {
  const V_ = [{ r: 'Se há uma vogal de um lado, há um número par do outro.', c: ['A', 'D', '4', '7'], e: ['É vogal: atrás precisa haver um par. <b>Vire.</b>', 'Consoante: a regra não fala dela.', 'Com vogal ou consoante atrás, a regra segue de pé.', 'É ímpar: se houver vogal atrás, a regra cai. <b>Vire.</b>'] }, { r: 'Se bebe cerveja, então tem 18 anos ou mais.', c: ['cerveja', 'suco', '25 anos', '15 anos'], e: ['Bebe cerveja: confira a idade. <b>Vire.</b>', 'Quem bebe suco pode ter qualquer idade.', 'Maior de idade pode beber o que quiser.', 'É menor: confira o que bebe. <b>Vire.</b>'] }];
  let v = 0, m = new Set(), ok = false;
  el.innerHTML = chipsQ('vs', ['letras e números', 'no bar'], 0) + '<div id="rg"></div><div id="ct" style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:12px 0"></div><div class="row"><button class="or" id="ok" type="button">OK</button><button class="alt" id="nv" type="button">Limpar</button></div><div id="dm"></div><div id="ex"></div>';
  const go = () => { const q = V_[v]; $('rg').innerHTML = quadro('A regra', q.r + '<br>Quais cartas é preciso virar para saber se ela é cumprida?', '#C2560C'); $('ct').innerHTML = q.c.map((x, i) => `<button type="button" data-i="${i}" style="height:96px;padding:2px;font-size:${v ? 14 : 34}px;font-weight:700;color:#0E2354;border:3px solid ${ok ? (i % 3 ? '#D7DEEA' : '#15803D') : m.has(i) ? '#F7821F' : '#0E2354'};background:${m.has(i) ? '#FFF1E4' : '#fff'}">${x}</button>`).join('');
    document.querySelectorAll('#ct button').forEach(b => b.onclick = () => { if (ok) return; const i = +b.dataset.i; m.has(i) ? m.delete(i) : m.add(i); go(); }); };
  const zera = () => { m = new Set(); ok = false; msg('dm', ''); $('ex').innerHTML = ''; go(); };
  chipsOn('vs', k => { v = k; zera(); }); $('nv').onclick = zera;
  $('ok').onclick = () => { if (ok) return; if (!m.size) return msg('dm', 'Toque nas cartas que você viraria.', 'info'); ok = true; const c = m.size == 2 && m.has(0) && m.has(3); msg('dm', c ? 'Certo! A primeira e a última.' : 'Ainda não. São a primeira e a última: só elas podem derrubar a regra.', c ? 'ok' : 'bad'); $('ex').innerHTML = V_[v].e.map((x, i) => quadro(V_[v].c[i], x, i % 3 ? '#6B7280' : '#15803D')).join('') + (v ? quadro('Compare', 'A forma é a mesma da versão com letras. No bar, procuramos quem <b>quebra</b> a regra, e por isso acertamos mais.') : quadro('Agora tente no bar', 'Troque a versão lá em cima.')); go(); }; go();
};
FW.quatro = function (el) {
  cena(el, [{ id: 'k', r: 'Se chove, a rua molha. O que você sabe?', op: ['chove', 'a rua não está molhada', 'a rua está molhada', 'não chove'] }, { id: 'p', r: 'Cena possível', op: ['chuva', 'caminhão-pipa', 'dia seco'] }], s => {
    const ch = s.p == 0, mo = s.p < 2, bate = [ch, !mo, mo, !ch][s.k]; let g = R(0, 0, 360, 170, ch ? '#C9D3E6' : '#DDF0FF', { r: 10 }) + R(0, 122, 360, 48, mo ? '#5B7DB8' : '#B7B2A6') + [30, 110, 190, 270].map(x => R(x, 143, 44, 5, '#fff')).join('');
    if (ch) g += [70, 170, 270].map(x => C(x, 34, 20, '#6B7280') + C(x + 22, 30, 24, '#6B7280') + C(x + 44, 36, 18, '#6B7280')).join('') + Array.from({ length: 22 }, (_, i) => { const x = 14 + i * 16, y = 58 + (i * 37) % 50; return Ln(x, y, x - 4, y + 13, '#2457D6', 2); }).join(''); else g += C(316, 34, 18, '#F5B700');
    if (s.p == 1) g += R(90, 82, 92, 36, '#2457D6', { r: 14, s: '#0E2354' }) + R(184, 90, 34, 28, '#F7821F', { r: 4, s: '#0E2354' }) + C(112, 121, 10, '#0E2354') + C(200, 121, 10, '#0E2354') + [0, 1, 2].map(i => `<path d="M90 ${104 + i * 4} q-26 ${-8 + i * 5} -44 ${22 - i * 3}" fill="none" stroke="#2457D6" stroke-width="2"/>`).join('');
    const c = ['a rua molha', 'não chove', 'chove', 'a rua não está molhada'][s.k], firme = s.k < 2;
    return { f: [360, 170, g], n: !bate ? `Esta cena não combina com o que você sabe (“${['chove', 'a rua não está molhada', 'a rua está molhada', 'não chove'][s.k]}”). Troque a cena.` : firme ? `Em toda cena que combina, <b>${c}</b>. O passo é <b style="color:#15803D">firme</b>: ${s.k ? '<i>modus tollens</i>' : '<i>modus ponens</i>'}.` : (s.k == 2 ? ch : !mo) ? `Aqui, “${c}” é verdade. Mas será sempre assim? <b>Procure outra cena que combine.</b>` : `<b style="color:#D7263D">Achou o tombo!</b> O que você sabe é verdade, e “${c}” é falso. Não dá para concluir.` };
  });
};
// M4: regiões S=1, M=2, P=4; procura modelos com todos os grupos habitados
FW.euler = function (el) {
  const f = (t, a, b, m) => { const tem = q => m.some((v, i) => v && q(i)); return t == 0 ? !tem(i => i & a && !(i & b)) : t == 1 ? !tem(i => i & a && i & b) : t == 2 ? tem(i => i & a && i & b) : tem(i => i & a && !(i & b)); };
  const S_ = 1, M_ = 2, P_ = 4, P1 = [['Todo leitor é curioso', 0, M_, P_], ['Nenhum leitor é curioso', 1, M_, P_], ['Algum leitor é curioso', 2, M_, P_], ['Todo curioso é leitor', 0, P_, M_]], P2 = [['Todo músico é leitor', 0, S_, M_], ['Algum músico é leitor', 2, S_, M_], ['Nenhum músico é leitor', 1, S_, M_], ['Todo leitor é músico', 0, M_, S_]], K = [['Todo músico é curioso', 0], ['Nenhum músico é curioso', 1], ['Algum músico é curioso', 2], ['Algum músico não é curioso', 3]];
  const pos = { 1: [92, 62], 2: [180, 176], 4: [268, 62], 3: [128, 118], 6: [232, 118], 5: [180, 48], 7: [180, 92] }; let n = 0;
  cena(el, [{ id: 'a', r: 'Primeira premissa', op: P1.map(x => x[0]), on: () => n = 0 }, { id: 'b', r: 'Segunda premissa', op: P2.map(x => x[0]), on: () => n = 0 }, { id: 'c', r: 'Conclusão', op: K.map(x => x[0]), on: () => n = 0 }, { id: 'o', bt: 'Outro desenho', on: () => n++ }], s => {
    const A = [], a = P1[s.a], b = P2[s.b]; for (let z = 1; z < 128; z++) { const m = [0]; for (let i = 0; i < 7; i++) m.push(z >> i & 1); if ([1, 2, 4].every(g => m.some((v, i) => v && i & g)) && f(a[1], a[2], a[3], m) && f(b[1], b[2], b[3], m)) A.push(m); }
    const ruim = A.filter(m => !f(K[s.c][1], S_, P_, m)), bom = A.filter(m => f(K[s.c][1], S_, P_, m)), ord = []; for (let i = 0; i < Math.max(ruim.length, bom.length); i++) { if (bom[i]) ord.push(bom[i]); if (ruim[i]) ord.push(ruim[i]); }
    const m = ord[n % ord.length], q = f(K[s.c][1], S_, P_, m); let g = `<g fill-opacity=".22">${C(130, 78, 68, '#2457D6', '#2457D6', 2.5)}${C(230, 78, 68, '#F7821F', '#F7821F', 2.5)}${C(180, 146, 62, '#15803D', '#15803D', 2.5)}</g>` + T(52, 22, 'músicos', { fs: 13, c: '#2457D6' }) + T(314, 22, 'curiosos', { fs: 13, c: '#C2560C' }) + T(270, 196, 'leitores', { fs: 13, c: '#15803D' });
    for (let i = 1; i < 8; i++) if (m[i]) g += gente(pos[i][0], pos[i][1] + 16, '#0E2354', .8);
    return { f: [360, 214, g], n: `Desenho ${n % ord.length + 1} de ${ord.length}. As premissas valem; a conclusão é <b style="color:${q ? '#15803D' : '#D7263D'}">${q ? 'verdadeira' : 'falsa'}</b> aqui.<br>` + (ruim.length ? (q ? 'Continue procurando: há um desenho que a derruba.' : '<b>Eis o contraexemplo: não é válido.</b>') : '<b>Válido:</b> nenhum desenho derruba a conclusão.') + '<br><small>Cada boneco mostra que há gente ali. Supomos que nenhum grupo é vazio.</small>' };
  });
};
// M5
FW.avioes = function (el) {
  let D = [], v = 0; const Z = ['asas', 'cauda', 'corpo', 'motores'], P = [.08, .12, .15, .7], W = [.4, .15, .25, .2], pt = z => z == 0 ? [pick([rnd(38, 98), rnd(202, 262)]), rnd(73, 84)] : z == 1 ? [rnd(122, 178), rnd(139, 147)] : z == 2 ? [rnd(144, 156), rnd(24, 126)] : [pick([108, 192]) + rnd(-5, 5), rnd(50, 70)];
  const solta = () => { for (let i = 0; i < 100; i++) { let u = Math.random(), z = 0; while (u > W[z]) u -= W[z++]; const [x, y] = pt(z); D.push([z, Math.random() > P[z], x, y]); } v++; }; solta();
  cena(el, [{ id: 'm', r: 'O que você consegue ver', op: ['só os que voltaram', 'todos'] }, { id: 's', bt: 'Mais 100 aviões', on: () => { if (D.length < 600) solta(); } }, { id: 'z', bt: 'Recomeçar', c: 'alt', on: () => { D = []; solta(); } }], s => {
    let g = '<path d="M150 8 q10 8 10 30 l0 12 l110 16 q8 3 0 18 l-110 4 l-3 42 l30 8 q4 4 0 10 l-37 4 l-37 -4 q-4 -6 0 -10 l30 -8 l-3 -42 l-110 -4 q-8 -15 0 -18 l110 -16 l0 -12 q0 -22 10 -30z" fill="#EEF3FF" stroke="#0E2354" stroke-width="2"/>' + R(100, 46, 16, 28, '#fff', { s: '#0E2354', r: 4 }) + R(184, 46, 16, 28, '#fff', { s: '#0E2354', r: 4 });
    const L = D.filter(d => s.m || d[1]); L.forEach(d => g += C(d[2], d[3], 2.3, d[1] ? '#2457D6' : '#D7263D')); const q = Z.map((_, i) => [D.filter(d => d[0] == i).length, D.filter(d => d[0] == i && d[1]).length]);
    return { f: [300, 164, g], n: `Saíram <b>${D.length}</b> aviões atingidos; voltaram <b>${D.filter(d => d[1]).length}</b>.<br>` + (s.m ? 'Em vermelho, os que caíram.<br>' + Z.map((z, i) => `${z}: ${q[i][0]} atingidos, <b>${q[i][0] - q[i][1]} caíram</b>`).join('<br>') + '<br>Os furos no motor eram muitos. Eles só não voltavam para ser contados.' : Z.map((z, i) => `${z}: ${q[i][1]} furos`).join('; ') + '.<br>Quase nada nos motores. Reforçar as asas? <b>Veja todos antes de decidir.</b>') + '<br><small>Números inventados para a simulação.</small>' };
  });
};
FW.amostra = function (el) {
  const O = [['na fila da cantina', .8], ['na porta da biblioteca', .35], ['por sorteio', .55]]; let H = [];
  cena(el, [{ id: 'o', r: 'Onde perguntar “você compra lanche na cantina?”', op: O.map(o => o[0]), on: () => H = [] }, { id: 'n', r: 'pessoas', a: 5, b: 200, st: 5, v: 20, on: () => H = [] }, { id: 'p', bt: 'Fazer a pesquisa', on: s => { let k = 0; for (let i = 0; i < s.n; i++) if (Math.random() < O[s.o][1]) k++; H.push(k / s.n); if (H.length > 12) H.shift(); } }], s => {
    const X = v => 24 + v * 312; let g = Ln(24, 146, 336, 146, '#0E2354', 2) + [0, .25, .5, .75, 1].map(v => Ln(X(v), 143, X(v), 149) + T(X(v), 164, pc(v), { fs: 11 })).join('') + Ln(X(.55), 26, X(.55), 146, '#15803D', 3, '6 4') + T(X(.55), 18, 'a verdade: 55%', { fs: 12, c: '#15803D' });
    H.forEach((h, i) => g += C(X(h), 136 - i * 9, i == H.length - 1 ? 6 : 4.5, i == H.length - 1 ? '#F7821F' : '#2457D6'));
    const n = !H.length ? 'Toque várias vezes em “Fazer a pesquisa”. Cada ponto é uma pesquisa.' : `Última: <b>${pc(H[H.length - 1])}</b> disseram sim.` + (H.length < 5 ? ' Repita mais vezes.' : s.o < 2 ? ` Os pontos se juntam <b>longe da verdade</b>. ${s.n > 100 ? 'Perguntar a mais gente só deixou o erro mais firme!' : 'Aumente o número de pessoas: melhora?'}` : s.n < 40 ? ' Os pontos ficam em volta da verdade, mas <b>muito espalhados</b>. Aumente a amostra.' : ' Sorteio e muita gente: os pontos ficam <b>em volta da verdade</b>, bem juntos.');
    return { f: [360, 172, g], n };
  });
};
// M6
FW.espantalho = function (el) {
  const D = [['Teodoro: “A escola deveria trocar o refrigerante por suco nas festas.”', [['“Você quer acabar com as festas!”', 0, 'Ele não falou em acabar com nada. Você bateu no boneco.'], ['“O suco estraga mais rápido. Como guardaríamos?”', 1, 'Você enfrentou a proposta. Agora ele precisa responder.'], ['“Logo você, que vive tomando refrigerante?”', 2, 'Falou da pessoa, e não da proposta.']]], ['Manu: “Os carros deveriam andar mais devagar perto da escola.”', [['“Quem é você? Nem dirige!”', 2, 'Quem anda a pé é justamente quem corre o risco. Mas isso nem importa: o assunto era a velocidade.'], ['“Então ninguém mais chega ao trabalho, a cidade vai parar!”', 0, 'Ela falou de um trecho, e você respondeu sobre a cidade inteira.'], ['“Uma lombada não resolveria melhor do que uma placa?”', 1, 'Você aceitou o melhor da ideia e discutiu o meio.']]], ['Gustavo: “Deveríamos ler também autores vivos, além dos clássicos.”', [['“Que tempo tiraríamos dos clássicos para isso?”', 1, 'É a dificuldade real: o tempo é limitado.'], ['“Você quer jogar Machado de Assis no lixo!”', 0, 'Ele disse “além de”, e não “no lugar de”.'], ['“Todo mundo sempre leu os clássicos.”', 3, 'Ser costume não mostra que é o melhor.']]]], N = ['Espantalho', 'Resposta honesta', 'Ataque à pessoa', 'Apelo à maioria'];
  let i = 0, h = 0, fim = false;
  el.innerHTML = '<div class="placar" id="pl"></div><div id="tx"></div><div class="fig" id="fg"></div><div id="ops"></div><div id="rs2"></div><div class="row" style="margin-top:8px"><button type="button" class="alt" id="nv">Próxima rodada</button></div>';
  const des = k => { const a = k == 0, b = k == 1; return SVG(350, 120, Ln(10, 108, 340, 108, '#8B5A2B', 3) + gente(60, 108, '#2457D6', 1.5) + (a ? `<g transform="rotate(50 190 108)">` : '<g>') + Ln(190, 108, 190, 40, '#8B5A2B', 4) + Ln(160, 62, 220, 62, '#8B5A2B', 4) + R(174, 54, 32, 34, '#F2D06B', { s: '#8A6414', r: 5 }) + C(190, 40, 13, '#F2D06B', '#8A6414') + `<path d="M170 32 h40 l-10 -14 h-20z" fill="#C2560C"/></g>` + gente(300, 108, b ? '#F7821F' : '#15803D', 1.5) + T(300, 48, 'a ideia', { fs: 12, c: '#15803D' }) + T(190, 14, 'o boneco', { fs: 11, c: '#8A6414' }) + (b ? Ln(84, 80, 270, 80, '#F7821F', 3, '7 5') : a ? Ln(82, 80, 160, 80, '#D7263D', 3, '7 5') : '')); };
  const go = () => { fim = false; $('pl').textContent = `Rodada ${i % 3 + 1} de 3 · respostas honestas: ${h}`; $('tx').innerHTML = quadro('A ideia', D[i % 3][0], '#15803D'); $('fg').innerHTML = des(-1); $('rs2').innerHTML = ''; $('ops').innerHTML = D[i % 3][1].map((o, k) => `<button type="button" class="alt" data-k="${k}" style="display:block;width:100%;text-align:left;margin:6px 0">${o[0]}</button>`).join('');
    document.querySelectorAll('#ops button').forEach(b => b.onclick = () => { const o = D[i % 3][1][+b.dataset.k]; if (!fim && o[1] == 1) h++; fim = true; $('pl').textContent = `Rodada ${i % 3 + 1} de 3 · respostas honestas: ${h}`; $('fg').innerHTML = des(o[1]); $('rs2').innerHTML = quadro(N[o[1]], o[2] + (o[1] == 1 ? '' : ' <b>A ideia continua de pé.</b>'), o[1] == 1 ? '#15803D' : '#D7263D'); }); };
  $('nv').onclick = () => { i++; if (i % 3 == 0) h = 0; go(); }; go();
};
// M7
FW.causa = function (el) {
  const G = Array.from({ length: 110 }, () => { const t = 16 + Math.random() * 22; return [t, (t - 14) * 3.2 + (Math.random() - .5) * 26, (t - 14) * 3 + (Math.random() - .5) * 28]; });
  cena(el, [{ id: 'm', r: 'Que dias comparar', op: ['todos os dias', 'só dias de mesma temperatura'] }, { id: 'c', r: 'temperatura', a: 18, b: 36, st: 2, v: 26, fmt: v => v + ' °C' }], s => {
    const X = v => 44 + Math.max(0, Math.min(90, v)) * 3.3, Y = v => 150 - Math.max(0, Math.min(90, v)) * 1.45; let g = Ln(44, 150, 346, 150) + Ln(44, 150, 44, 14) + T(195, 170, 'sorvetes vendidos →', { fs: 12 }) + `<g transform="translate(26,84) rotate(-90)">${T(0, 0, 'afogamentos →', { fs: 12 })}</g>`;
    G.forEach(([t, a, b]) => { const on = !s.m || Math.abs(t - s.c) < 1.6, f = (t - 16) / 22; g += `<g opacity="${on ? 1 : .1}">` + C(X(a), Y(b), 4.2, `rgb(${Math.round(36 + 211 * f)},${Math.round(87 + 20 * f)},${Math.round(214 - 190 * f)})`) + '</g>'; });
    return { f: [360, 178, g], n: s.m ? `Só dias perto de ${s.c} °C: os pontos viram uma <b>nuvem sem direção</b>. Com o calor fixo, vender mais sorvete não vem junto com mais afogamentos. Arraste: a nuvem inteira sobe quando esquenta. <b>A causa comum é o calor.</b>` : 'Cada ponto é um dia. Azul: frio; laranja: quente. Mais sorvete, mais afogamentos! Será que o sorvete afoga? <b>Repare nas cores</b> e compare dias iguais.<br><small>Dados inventados para a simulação.</small>' };
  });
};
// M8
FW.porta = function (el) {
  const O = ['e', 'ou'], F = [(a, b) => a && b, (a, b) => a || b];
  cena(el, [{ id: 'g', r: 'Porta 1 (A com B)', op: O }, { id: 'h', r: 'Porta 2 (com C)', op: O, v: 1 }, { id: 'n', r: 'Inverter no fim', op: ['não inverter', 'pôr um “não”'] }, { id: 'a', r: 'A', op: ['0', '1'], v: 1 }, { id: 'q', r: 'B', op: ['0', '1'] }, { id: 'c', r: 'C', op: ['0', '1'] }], s => {
    const u = +!!F[s.g](s.a, s.q), w = +!!F[s.h](u, s.c), z = s.n ? 1 - w : w, k = v => v ? '#F7821F' : '#9AA8C7', fio = (p, v) => Pt(p, k(v), 4), cx = (x, y, t) => R(x, y, 50, 42, '#EEF3FF', { s: '#0E2354', r: 10, w: 2 }) + T(x + 25, y + 27, t, { fs: 16 });
    let g = fio([[30, 34], [80, 34], [80, 46], [92, 46]], s.a) + fio([[30, 80], [80, 80], [80, 66], [92, 66]], s.q) + fio([[142, 56], [168, 56], [168, 74], [180, 74]], u) + fio([[30, 128], [168, 128], [168, 96], [180, 96]], s.c) + fio([[230, 85], [310, 85]], w) + cx(92, 35, O[s.g]) + cx(180, 64, O[s.h]) + [['A', 34, s.a], ['B', 80, s.q], ['C', 128, s.c]].map(([n, y, v]) => C(22, y, 14, k(v), '#0E2354', 2) + T(22, y + 5, n, { fs: 14, c: '#fff' })).join('');
    if (s.n) g += fio([[276, 85], [310, 85]], z) + C(268, 85, 16, '#fff', '#D7263D', 2.5) + T(268, 89, 'não', { fs: 11, c: '#D7263D' });
    g += (z ? C(326, 78, 28, '#FFE9A8') : '') + C(326, 78, 17, z ? '#F5B700' : '#E5E7EB', '#0E2354', 2) + R(319, 94, 14, 9, '#9AA8C7', { s: '#0E2354' });
    const tx = `(A ${O[s.g]} B) ${O[s.h]} C`; let on = 0; for (let i = 0; i < 8; i++) { const r = +!!F[s.h](F[s.g](i & 1, i >> 1 & 1), i >> 2 & 1); on += s.n ? 1 - r : r; }
    return { f: [360, 150, g], n: `<b>${s.n ? 'não [' + tx + ']' : tx}</b> = <b>${z}</b>. ${z ? 'A lâmpada acende.' : 'A lâmpada fica apagada.'}<br>Das 8 combinações de A, B e C, <b>${on}</b> acendem.` };
  });
};
FW.boato = function (el) {
  const M = [['Prima Sônia, 6h02', '🚨 URGENTE! Banco vai cobrar taxa por cada mensagem enviada! Um funcionário me contou. Repasse para 15 contatos e fique isento!!!', [1, 1, 1, 1], 'Fonte sem nome, pressa, nenhuma data e uma regra absurda: repassar não isenta ninguém.'], ['Grupo do bairro, 18h40', 'Secretaria de Saúde do município: a vacinação contra a gripe vai de 3 a 28 deste mês, nos postos, das 8h às 16h. Detalhes na página oficial da prefeitura.', [0, 0, 0, 0], 'Tem fonte, data e lugar para conferir. Mesmo assim, abra a página oficial antes de repassar: leva um minuto.'], ['Tio Zé, 23h15', 'Minha vizinha tomou suco de limão em jejum e o exame dela melhorou. Limão cura diabetes, os médicos é que não querem contar.', [1, 0, 1, 1], 'Um só caso, “depois” virou “por causa”, e a falta de confirmação virou prova de segredo. Parar o remédio por isso é perigoso.'], ['Colega da turma, 12h30', 'Olha essa foto do tubarão na avenida alagada! Foi ontem aqui na cidade!', [1, 0, 1, 1], 'Ninguém diz quem tirou a foto. Imagens antigas, de outro lugar ou fabricadas voltam a cada enchente. Uma busca pela imagem mostra de onde veio.']], Q = ['não diz a fonte', 'apela à pressa ou ao medo', 'dá um caso só ou nenhuma prova', 'não dá para conferir data e lugar'];
  let i = 0, m = new Set();
  el.innerHTML = '<div id="tx"></div><p style="margin:10px 0 4px"><b>O que há de suspeito? (marque o que achar)</b></p><div class="chips" id="pi"></div><div class="row" style="margin-top:10px"><button type="button" class="or" id="ok">OK</button><button type="button" class="alt" id="nv">Próxima mensagem</button></div><div id="rs2"></div>';
  const go = () => { m = new Set(); const q = M[i % 4]; $('rs2').innerHTML = ''; $('tx').innerHTML = `<div style="background:#E7F6E1;border-radius:4px 16px 16px 16px;padding:12px 14px;max-width:92%;line-height:1.5"><b style="color:#15803D;font-size:13px">${q[0]}</b><br>${q[1]}</div>`; $('pi').innerHTML = Q.map((x, k) => `<button type="button" data-k="${k}">${x}</button>`).join(''); document.querySelectorAll('#pi button').forEach(b => b.onclick = () => { const k = +b.dataset.k; m.has(k) ? m.delete(k) : m.add(k); b.classList.toggle('on', m.has(k)); }); };
  $('nv').onclick = () => { i++; go(); };
  $('ok').onclick = () => { const q = M[i % 4], c = q[2].reduce((a, b) => a + b, 0), ac = q[2].filter((v, k) => v && m.has(k)).length, ex = [...m].filter(k => !q[2][k]).length; $('rs2').innerHTML = quadro(ac == c && !ex ? 'Você viu tudo!' : `Você achou ${ac} de ${c} pistas${ex ? `, e marcou ${ex} a mais` : ''}.`, c ? 'As pistas: ' + Q.filter((_, k) => q[2][k]).join('; ') + '.' : 'Não há pista suspeita aqui.', ac == c && !ex ? '#15803D' : '#C2560C') + quadro(c ? 'Não repasse' : 'Confira e, então, pode repassar', q[3], c ? '#D7263D' : '#15803D'); }; go();
};
