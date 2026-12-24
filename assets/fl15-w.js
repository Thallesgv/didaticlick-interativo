// FL15 · Maquiavel e o poder: experiências e bancos dos desafios (o item 0 é a questão da apostila)
const nv = '#0E2354', lr = '#F7821F', az = '#2457D6', vd = '#15803D', vm = '#D7263D', ma = '#8A6414';
const MAQU = [
  ['Ele é tão maquiavélico que puxa o tapete até dos amigos.', 0, 'Fala da maldade de alguém, e não do autor.'],
  ['Antes de aconselhar, veja o que acontece com quem segue o conselho.', 1, 'Verdade efetiva.'],
  ['O governante deve buscar ser odiado.', 2, 'Ele diz para evitar o ódio acima de tudo.'],
  ['Que plano maquiavélico, roubar o doce do irmão!', 0, 'Exagero brincalhão.'],
  ['Faça diques enquanto o rio está calmo.', 1, 'O príncipe, XXV.'],
  ['O bom príncipe confia só na sorte.', 2, 'A sorte fica com metade, e olhe lá.'],
  ['Se não der para ser as duas coisas, é mais seguro ser temido que amado.', 1, 'Desde que sem ódio.'],
  ['Brigas entre povo e poderosos sempre destroem a cidade.', 2, 'Em Roma, fizeram leis.'],
  ['Aquela vilã da novela é maquiavélica!', 0, 'Uso popular da palavra.'],
  ['A história antiga serve para entender o presente.', 1, 'Por isso ele conversava com os antigos.']];
const TEMP = [
  ['O rio está calmo, mas inundou a cidade no verão passado.', 0, 'Risco conhecido e tempo livre.'],
  ['A vaga fecha hoje à noite, e você está quase pronto.', 1, 'Esperar é perder.'],
  ['A loja vendia bem na rua; agora todos compram pela internet.', 2, 'Os tempos mudaram.'],
  ['O salário sobrou este mês, e a geladeira é velha.', 0, 'Ela vai quebrar um dia.'],
  ['O adversário escorregou, e o gol está aberto.', 1, 'Chute!'],
  ['Gritar funcionava com as crianças; com adolescentes, piora tudo.', 2, 'Outro tempo, outro jeito.'],
  ['As provas são daqui a dois meses.', 0, 'Tempo calmo.'],
  ['A escola inteira está ouvindo, e só você sabe a verdade.', 1, 'A ocasião não volta.'],
  ['O método de estudo que servia no ano passado parou de dar certo.', 2, 'Júlio II que se cuide.'],
  ['As fotos da família só estão num celular.', 0, 'Faça uma cópia antes da cheia.']];
const APAR = [
  ['Doa em segredo, e todos o chamam de sovina.', 2, 'O fato existe; a fama, não.', 'generoso'],
  ['Posa com cestas de comida e as leva de volta depois da foto.', 1, 'Só a foto é generosa.', 'generoso'],
  ['Devolve o troco errado na frente de todos, e também sozinho.', 0, 'Imagem e fato combinam.', 'honesto'],
  ['Fala de coragem todo dia e some na hora do perigo.', 1, 'Leão de discurso.', 'corajoso'],
  ['Treme ao falar, e denuncia o chefe mesmo assim.', 2, 'Tremer não é covardia.', 'corajoso'],
  ['Cita livros que nunca abriu.', 1, 'A estante engana.', 'culto'],
  ['A enfermeira que todos elogiam é mesmo cuidadosa com cada paciente.', 0, 'Fama merecida.', 'cuidadoso'],
  ['Carrancudo, passa a noite cuidando do vizinho doente.', 2, 'A cara fechada esconde.', 'bondoso'],
  ['Pede desculpas chorando e repete a ofensa no dia seguinte.', 1, 'O depois desmente.', 'arrependido'],
  ['Cumpre os prazos, e o chefe acha que ele enrola.', 2, 'Falta mostrar o que faz.', 'responsável']];
const AMOR = [
  ['Toma as terras das famílias.', 2, 'Bens e famílias: a receita do ódio.'],
  ['Reabre a escola e agradece aos professores.', 0, 'Um bem recebido.'],
  ['Multa quem suja a rua, inclusive o próprio primo.', 1, 'Regra conhecida e igual para todos.'],
  ['Humilha um idoso em praça pública.', 2, 'Humilhação não se esquece.'],
  ['Manda prender quem ele não gosta, sem dizer por quê.', 2, 'Capricho, e não castigo.'],
  ['Divide a comida da reserva na seca.', 0, 'Gratidão, enquanto durar.'],
  ['Avisa a pena, julga em público e a aplica sem raiva.', 1, 'Castigo previsível.'],
  ['Visita os feridos da enchente e ajuda a limpar.', 0, 'Exemplo e presença.'],
  ['Dobra os impostos para comprar um palácio.', 2, 'Mexeu no bolso por vaidade.'],
  ['Demite quem falta sem motivo, como estava combinado.', 1, 'Duro, e esperado.']];
const REGI = [
  ['Manda sozinho e herdou o cargo do pai.', 0, 'O poder é de uma família.'],
  ['O presidente perde a causa no tribunal e obedece.', 1, 'A lei vale para quem governa.'],
  ['O chefe decide tudo hoje mesmo, sem consultar ninguém.', 0, 'Rápido, e preso a uma cabeça.'],
  ['O mandato acabou: ele entrega as chaves.', 1, 'Governo por turnos.'],
  ['A lei é a vontade do dono da cidade.', 0, 'A coisa pública tem dono.'],
  ['O povo elege quem pode vetar uma decisão dos poderosos.', 1, 'Como os tribunos.'],
  ['Quando ele morreu, ninguém sabia o que fazer.', 0, 'Dependia de uma pessoa.'],
  ['Trocaram o líder cauteloso por um ousado, porque a época pedia.', 1, 'Muda conforme os tempos.'],
  ['Os cidadãos discutem as contas na praça.', 1, 'Coisa pública.'],
  ['Critique o senhor, e perderá a casa.', 0, 'Tudo depende do humor dele.']];
const SERV = [
  ['Sempre foi assim; meu avô já obedecia.', 0, 'Quem não conheceu outra coisa não sente falta.'],
  ['Se ele cair, perco o meu cargo.', 1, 'Um elo da corrente.'],
  ['Quem fala some.', 2, 'Castigo.'],
  ['Nem me ocorreu que dava para dizer não.', 0, 'O costume apaga a pergunta.'],
  ['Ele me deixa cobrar uma parte do imposto.', 1, 'Os seiscentos dos seis.'],
  ['Tenho filhos pequenos e vi o que fizeram ao vizinho.', 2, 'Um medo que ninguém deve desprezar.'],
  ['Aqui todo mundo se curva quando ele passa. Eu também.', 0, 'Gesto aprendido.'],
  ['Meu primo é guarda dele e me arranja coisas.', 1, 'Vantagem pequena, corrente comprida.'],
  ['Há escutas em toda parte.', 2, 'Vigilância.'],
  ['Ele não é bom, mas paga bem.', 1, 'A conta foi feita.']];
const AUTO = [
  ['Obedeço porque está na lei, e ele foi eleito.', 2, 'A regra dá o cargo.'],
  ['Quando ela fala, sinto que tudo é possível!', 1, 'O brilho da pessoa.'],
  ['O mais velho decide; é o costume da família.', 0, 'Vem de sempre.'],
  ['A guarda mostrou a norma: mudei o carro de lugar.', 2, 'Obedeceu à norma, e não à pessoa.'],
  ['Largou tudo e o seguiu pelo deserto.', 1, 'Carisma.'],
  ['O rei é filho do rei.', 0, 'Tradição.'],
  ['Trocou a diretora, e as regras continuam valendo.', 2, 'O cargo fica; a pessoa passa.'],
  ['Depois que o líder morreu, o grupo se desfez.', 1, 'O carisma não se herda facilmente.'],
  ['Nesta aldeia, sempre foi a parteira quem deu o nome.', 0, 'Costume antigo.'],
  ['O edital diz os critérios, e o juiz os seguiu.', 2, 'Regra escrita.']];
const PODE = [
  ['Parem de sustentá-lo, e ele cai.', 1, 'O gigante sem base.'],
  ['Conte-me o que acontece, e não o que deveria acontecer.', 0, 'Verdade efetiva.'],
  ['Quem faz política responde pelas consequências.', 2, 'Ética da responsabilidade.'],
  ['Um rei existe para a felicidade dos súditos.', 3, 'Está no Anti-Maquiavel. E a Silésia?'],
  ['Metade é sorte; cuide da outra.', 0, 'Fortuna e virtù.'],
  ['São os olhos de vocês que ele usa para vigiá-los.', 1, 'A força dele é emprestada.'],
  ['Só o Estado pode usar a força com direito.', 2, 'Monopólio da força legítima.'],
  ['Que haja briga, contanto que dela saiam leis.', 0, 'Os dois humores.'],
  ['O costume é a primeira razão de servir.', 1, 'Quem nasceu preso não estranha.'],
  ['Uns são seguidos pelo cargo, outros pelo brilho.', 2, 'Autoridade legal e carismática.']];

// M1
FW.dia = function (el) {
  const E = [[5, 'Antes do sol', 'Prepara armadilhas para passarinhos.'], [8, 'No bosque', 'Confere a lenha cortada e ouve as brigas dos lenhadores.'], [10, 'Na fonte', 'Lê poesia de amor e se lembra dos próprios amores.'], [12, 'Na estrada', 'Pergunta notícias a quem passa e observa os gostos de cada um.'], [14, 'Na estalagem', 'Joga cartas com o açougueiro e o moleiro. Brigam por um tostão, e os gritos se ouvem longe.'], [19, 'Na porta de casa', 'Tira a roupa enlameada. Veste os trajes de corte.'], [20, 'No escritório', 'Conversa com os antigos. “Por que fizeste isso?” E eles respondem.'], [24, 'Tarde da noite', 'Anota o que aprendeu. O livrinho cresce: <b>O príncipe</b>.']];
  cena(el, [{ id: 'h', r: 'hora', a: 5, b: 24, v: 5, fmt: v => v + ' h' }], s => { const k = E.filter(e => e[0] <= s.h).length - 1, noite = s.h >= 19 || s.h < 6, dentro = s.h >= 20 || (s.h >= 14 && s.h < 19); let g = R(0, 0, 360, 190, noite ? '#1B2447' : '#DDEBFA', { r: 8 }) + (noite ? C(310, 34, 13, '#F5EFC8') : C(60 + (s.h - 6) * 20, 90 - Math.sin((s.h - 6) / 13 * 3.14) * 64, 14, '#FFD166')); if (dentro) g = R(0, 0, 360, 190, s.h >= 20 ? '#4A3524' : '#C99A5B', { r: 8 }) + R(270, 20, 56, 50, noite ? '#1B2447' : '#DDEBFA', { s: nv, w: 2 }); else g += R(0, 160, 360, 30, noite ? '#26402F' : '#9CC98B') + [40, 90, 330].map(x => R(x - 4, 110, 8, 52, ma) + C(x, 96, 24, noite ? '#2F5A3B' : '#4C9A52')).join(''); g += gente(180, 172, s.h >= 19 ? '#B0263C' : '#6B5A3A', 2.4); if (k == 4) g += R(214, 128, 90, 8, ma) + R(226, 118, 16, 10, '#fff', { s: nv }) + R(250, 118, 16, 10, '#fff', { s: nv }) + gente(318, 172, vd, 2) + T(300, 100, '“Roubou!”', { fs: 13, c: '#fff' }); if (k >= 6) { for (let i = 0; i < 7; i++) g += R(30 + i * 15, 40 + (i % 3) * 4, 12, 50 - (i % 3) * 4, [vm, az, vd, lr][i % 4], { s: nv }); g += R(24, 90, 120, 6, ma) + R(222, 130, 84, 7, ma) + R(240, 122, 40, 8, '#fff', { s: nv }) + C(296, 118, 5, '#FFD166') + R(293, 122, 6, 8, '#fff'); } if (k == 0) g += T(230, 80, '🐦', { fs: 22 }); if (k == 2) g += R(196, 118, 20, 14, '#fff', { s: nv }); if (k == 5) g += R(214, 150, 26, 14, '#6B5A3A', { r: 4 });
    return { f: [360, 190, g], n: `<b>${E[k][1]}.</b> ${E[k][2]}` }; });
};
// M2
FW.dique = function (el) {
  let ano = 0, d = 0, fest = 0, est = 0, msg_ = 'Dez anos. A cada ano calmo, escolha o que fazer.', ch = 0; const go = () => { const fim = ano >= 10; let g = R(0, 0, 360, 180, ch ? '#8794AD' : '#DDEBFA', { r: 8 }) + R(190, 120, 170, 60, '#A9CF9B') + R(0, 150, 200, 30, ma) + R(0, 150 - (ch ? 30 + ch * 11 : 14), 190, (ch ? 30 + ch * 11 : 14) + 8, '#3F78C9'); g += R(184, 120 - d * 13, 16, 40 + d * 13, '#8A94AB', { s: nv, w: 2 }); [230, 276, 322].forEach((x, i) => { const q = est > i; g += R(x - 15, 96, 30, 26, q ? '#B8AFA0' : '#F4D9B0', { s: nv, w: 2 }) + (q ? Ln(x - 15, 96, x + 15, 120, nv, 2) : `<polygon points="${x - 19},97 ${x},78 ${x + 19},97" fill="#D7263D" stroke="${nv}" stroke-width="2"/>`); }); if (ch) for (let i = 0; i < 22; i++) g += Ln((i * 53) % 360, (i * 31) % 90, (i * 53) % 360 - 5, (i * 31) % 90 + 12, '#fff', 1.4); if (ch && ch * 1 > d) g += R(190, 112, 170, 12, '#3F78C9', { op: .8 }); g += T(12, 22, `ano ${ano} de 10`, { a: 'start', fs: 13 });
    el.innerHTML = `<div class="fig">${SVG(360, 180, g)}</div><div class="row" style="margin-top:8px">${fim ? '<button type="button" class="alt" id="b_z">De novo</button>' : '<button type="button" class="or" id="b_d">Erguer o dique</button><button type="button" id="b_f">Fazer uma festa</button>'}</div>` + quadro(fim ? `${est} casas perdidas, ${fest} festas` : 'O ano', fim ? (est == 0 ? 'A cidade atravessou os dez anos. Sorte? Em parte. <b>Dique</b>? Também.' : 'O rio fez o que rios fazem. O que dependia de você eram os anos calmos.') : msg_, est ? vm : vd); if (fim) $('b_z').onclick = () => { ano = d = fest = est = ch = 0; msg_ = 'Outros dez anos.'; go(); }; else { $('b_d').onclick = () => passa(1); $('b_f').onclick = () => passa(0); } };
  const passa = q => { ano++; if (q) d = Math.min(6, d + 1); else fest++; ch = Math.random() < .38 ? rnd(1, 5) : 0; if (ch) { if (ch > d) { est = Math.min(3, est + 1); msg_ = `Cheia de força ${ch}, dique de altura ${d}. <b>A água passou</b>.`; } else msg_ = `Cheia de força ${ch}, dique de altura ${d}. <b>Segurou!</b>`; } else msg_ = q ? 'Ano calmo. O povo reclama da obra: “para quê, se nem chove?”' : 'Ano calmo, festa ótima. O rio dorme.'; go(); }; go();
};
// M3
FW.mascara = function (el) {
  folha(el, [{ id: 'f', r: 'O que ele faz', op: ['ajuda os pobres', 'rouba o cofre'] }, { id: 'm', r: 'O que ele mostra', op: ['nada', 'máscara de bondade'], v: 1 }, { id: 'o', r: 'De onde você olha', op: ['da praça', 'de dentro do palácio'] }], s => { const bom = s.o ? !s.f : !!s.m; let g = R(0, 0, 360, 180, s.o ? '#4A3B5C' : '#DDEBFA', { r: 8 }); if (!s.o) g += R(100, 40, 160, 90, '#E9D9B8', { s: nv, w: 2 }) + R(140, 60, 80, 70, '#8C7B62') + gente(180, 126, '#B0263C', 2) + [30, 66, 100, 140, 180, 220, 262, 300, 334].map((x, i) => gente(x, 176, [az, vd, lr][i % 3], 1.3)).join(''); else g += gente(120, 164, '#B0263C', 3.2) + (s.f ? R(200, 90, 100, 74, ma, { s: nv, w: 3 }) + C(250, 128, 9, '#F7C948', nv) + [0, 1, 2, 3].map(i => C(160 + i * 12, 110 + (i % 2) * 10, 6, '#F7C948', ma)).join('') : gente(240, 164, lr, 1.8) + R(166, 104, 34, 20, '#E9B44C', { r: 4, s: nv }) + T(183, 118, 'pão', { fs: 10 })) + (s.m ? Ln(150, 90, 166, 56, nv, 3) : ''); const mx = s.o ? 172 : 180, my = s.o ? 44 : 66, r = s.o ? 15 : 13; if (s.m) g += C(mx, my, r, '#FFF7E8', nv, 2) + C(mx - 5, my - 3, 1.8, nv) + C(mx + 5, my - 3, 1.8, nv) + `<path d="M${mx - 6} ${my + 4} q6 6 12 0" fill="none" stroke="${nv}" stroke-width="2"/>`;
    return `<div class="fig">${SVG(360, 180, g)}</div>` + quadro(s.o ? 'O que os poucos sabem' : 'O que a praça diz', s.o ? (s.f ? `Ele rouba${s.m ? ', e a máscara fica pendurada na mão. Contar ou calar? “Os poucos não se atrevem...”' : '.'}` : `Ele ajuda de verdade${s.m ? ', e a máscara nem faz falta.' : ', e lá fora ninguém sabe.'}`) : s.m ? '“Que homem bom!” A praça aplaude.' : '“Não sabemos quem ele é. Desconfie.”', s.o ? '#66708A' : az) + quadro('Compare', (!s.f == !!s.m) ? 'Praça e palácio <b>veem a mesma coisa</b>.' : 'Praça e palácio veem coisas <b>diferentes</b>. O que poderia aproximar as duas?', (!s.f == !!s.m) ? vd : vm); });
};
// M4
FW.profeta = function (el) {
  cena(el, [{ id: 'a', r: 'O governo se apoia em...', op: ['só a palavra', 'palavra e leis', 'palavra, leis e guarda'] }, { id: 'm', r: 'meses', a: 0, b: 24, v: 0 }], s => { const f = m => Math.max(4, Math.round(m < 6 ? 60 + 7 * m : 102 - (m - 6) * [7.5, 4, 3.6][s.a])), q = m => [0, 40, 62][s.a], h = f(s.m), ap = Math.max(h, q()), caiu = ap < 30; let g = R(0, 0, 360, 190, '#F5F7FC', { r: 8 }) + Ln(30, 160, 340, 160, '#8A94AB', 1.5) + R(30, 160 - 30 * 1.2, 310, 1, vm) + T(336, 118, 'abaixo disto, cai', { a: 'end', fs: 10, c: vm }); const P = [], Q = []; for (let m = 0; m <= s.m; m++) { P.push([30 + m * 12.9, 160 - f(m) * 1.2]); Q.push([30 + m * 12.9, 160 - Math.max(f(m), q()) * 1.2]); } if (P.length > 1) g += Pt(Q, az, 5) + Pt(P, lr, 3); g += T(40, 22, 'fervor do povo', { a: 'start', fs: 12, c: lr }) + T(150, 22, 'apoio total', { a: 'start', fs: 12, c: az }) + T(185, 180, 'meses', { fs: 11, c: '#66708A' }) + (caiu ? T(180, 70, 'CAIU', { fs: 28, c: vm }) : '');
    return { f: [360, 190, g], n: s.m == 0 ? 'A cidade está encantada com o novo líder. Avance os meses.' : s.m <= 6 ? 'O fervor sobe: fogueiras, cantos, multidões.' : caiu ? 'O povo se cansou, e não havia mais nada segurando. Foi o destino de <b>Savonarola</b>.' : s.a == 0 ? 'O fervor esfria. E agora?' : s.a == 1 ? 'O fervor caiu, mas as <b>leis</b> seguram: quem não o ama ainda respeita a regra.' : 'Leis e guarda seguram. Pergunta de La Boétie, no módulo 6: e se a guarda também parar?' }; });
};
FW.principe = function (el) {
  const E = [['Seca: falta trigo.', [['abrir a reserva', 2, 0, 0, 'O povo come e agradece.'], ['guardar para o exército', -2, 1, 1, 'Soldados gordos, povo magro.'], ['vender caro', -2, 0, 3, 'Lucrou com a fome: ninguém esquece.']]], ['Seu primo foi pego roubando.', [['abafar o caso', -1, -2, 1, '“A lei é só para nós”, dizem na rua.'], ['julgá-lo como qualquer um', 1, 2, 0, 'Se vale para o primo, vale para todos.'], ['prender quem o denunciou', -2, 1, 3, 'Capricho e injustiça.']]], ['Uma rua protesta contra o imposto.', [['mandar a guarda bater', -2, 2, 3, 'Calaram-se. E combinam algo à noite.'], ['ouvir e rever as contas', 2, 0, -1, 'Saiu uma regra melhor.'], ['prometer e não cumprir', -1, -1, 1, 'Funciona uma vez.']]], ['Um nobre conspira.', [['fingir que não sabe', 0, -2, 0, 'Os outros conspiradores se animam.'], ['tomar a casa e as terras da família', -1, 1, 3, 'Os filhos dele crescerão com raiva.'], ['castigá-lo, e só a ele, pela lei', 0, 2, 0, 'Castigo certo, sem herança de ódio.']]], ['Vitória numa batalha!', [['festa para todos', 2, 0, 0, 'Um bom dia. Dura pouco.'], ['pagar os soldados e as viúvas', 2, 1, -1, 'Quem lutou não se esquece.'], ['uma estátua sua de ouro', -1, 0, 2, 'Com o dinheiro de quem?']]]]; let i = 0, a = 4, t = 3, o = 1, ult = '';
  const go = () => { const lim = v => Math.max(0, Math.min(10, v)); a = lim(a); t = lim(t); o = lim(o); const rev = o >= 7, fim = i >= E.length || rev; const bar = (y, r, v, c) => T(14, y + 12, r, { a: 'start', fs: 13 }) + R(84, y, 260, 16, '#DDE2EE', { r: 5 }) + R(84, y, 26 * v, 16, c, { r: 5 }); const g = R(0, 0, 360, 96, '#F5F7FC', { r: 8 }) + bar(12, 'amor', a, vd) + bar(40, 'temor', t, az) + bar(68, 'ódio', o, vm); el.innerHTML = `<div class="fig">${SVG(360, 96, g)}</div>` + (ult ? quadro('O efeito', ult, lr) : '') + (fim ? quadro(rev ? 'O povo se levantou' : o > 3 ? 'Você terminou, com guardas na porta' : a >= 6 && t >= 5 ? 'Amado e temido' : t > a ? 'Temido e não odiado' : 'Amado', rev ? 'O ódio passou do limite. Nem temor nem amor de antes seguraram.' : o > 3 ? 'Há quem espere a primeira chance.' : a >= 6 && t >= 5 ? 'Raríssimo! Maquiavel tiraria o chapéu.' : t > a ? 'O mais seguro, segundo O príncipe.' : 'Bonito. E quando vier o ano ruim?', rev ? vm : vd) + '<div class="row"><button type="button" class="alt" id="b_z">Governar de novo</button></div>' : `<p style="margin:10px 0 4px"><b>Crise ${i + 1} de 5. ${E[i][0]}</b></p><div class="chips">${E[i][1].map((x, k) => `<button type="button" data-k="${k}">${x[0]}</button>`).join('')}</div>`); el.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { const x = E[i][1][+b.dataset.k]; a += x[1]; t += x[2]; o += x[3]; ult = x[4]; i++; go(); }); if (fim) $('b_z').onclick = () => { i = 0; a = 4; t = 3; o = 1; ult = ''; go(); }; }; go();
};
// M5
FW.corpo = function (el) {
  cena(el, [{ id: 'q', r: 'Quem para?', op: ['ninguém', 'as mãos e a boca', 'a barriga'] }, { id: 'd', r: 'dias', a: 0, b: 10, v: 0 }], s => { const e = s.q ? Math.max(0, 100 - s.d * 10) : 100, k = e / 100, cor = `rgb(${Math.round(150 + 92 * k)},${Math.round(160 + 41 * k)},${Math.round(175 - 15 * k)})`, inc = (1 - k) * 26; let g = R(0, 0, 360, 190, '#FFF7E8', { r: 8 }) + `<g transform="rotate(${inc} 150 176)">` + C(150, 44, 20, cor, nv, 2.5) + `<path d="M130 66 h40 l6 60 h-52z" fill="${cor}" stroke="${nv}" stroke-width="2.5"/>` + `<ellipse cx="150" cy="106" rx="${10 + 8 * k}" ry="${8 + 7 * k}" fill="${s.q == 2 ? '#9AA3B5' : lr}" stroke="${nv}" stroke-width="1.5"/>` + Ln(132, 72, 104, 100, s.q == 1 ? '#9AA3B5' : nv, 7) + Ln(168, 72, 196, 100, s.q == 1 ? '#9AA3B5' : nv, 7) + Ln(140, 126, 136, 176, nv, 7) + Ln(160, 126, 164, 176, nv, 7) + C(143, 42, 2, nv) + C(157, 42, 2, nv) + `<path d="M142 ${54 - 0} q8 ${6 * (k * 2 - 1)} 16 0" fill="none" stroke="${nv}" stroke-width="2"/></g>` + T(284, 40, 'força', { fs: 13 }) + R(270, 50, 28, 120, '#DDE2EE', { r: 5 }) + R(270, 50 + 120 * (1 - k), 28, 120 * k, k > .5 ? vd : k > .2 ? lr : vm, { r: 5 }) + T(284, 184, e + '%', { fs: 13 });
    return { f: [360, 190, g], n: !s.q ? 'Todos trabalham. As mãos resmungam: “só ela come!” Escolha quem para.' : s.d < 4 ? 'Nos primeiros dias, quase não se nota.' : s.q == 1 ? '<b>Agripa:</b> “Viram? Sem a barriga alimentada, ninguém fica de pé. Voltem!” <b>As mãos:</b> “Viram? Sem nós, ela não come. Então dividam melhor!”' : 'A barriga também não pode parar: guardar tudo e não repartir adoece o corpo. <b>Vale para os dois lados.</b>' }; });
};
FW.roma = function (el) {
  cena(el, [{ id: 'm', r: 'Há mesa de negociação?', op: ['sim', 'não'] }, { id: 'p', r: 'pressão do povo', a: 0, b: 10, v: 2 }, { id: 'g', r: 'pressão dos grandes', a: 0, b: 10, v: 8 }], s => { const d = s.p - s.g, forte = Math.min(s.p, s.g), k = s.p + s.g < 5 ? 0 : d < -3 ? 1 : d > 3 ? 2 : s.m ? 3 : forte >= 3 ? 4 : 0, x = 180 + d * 9; let g = R(0, 0, 360, 180, ['#EDEFF5', '#FBE9E7', '#FBE9E7', '#FBD5C9', '#E3F4E6'][k], { r: 8 }); for (let i = 0; i < Math.max(1, s.p); i++) g += gente(24 + (i % 5) * 20, 90 + Math.floor(i / 5) * 48, az, 1.2); for (let i = 0; i < Math.max(1, Math.ceil(s.g / 2)); i++) g += gente(268 + (i % 3) * 32, 90 + Math.floor(i / 3) * 56, '#B0263C', 1.6); g += Ln(130, 150, 230, 150, nv, 4) + C(x, 140, 9, lr, nv, 2) + (s.m ? '' : R(150, 100, 60, 8, ma, { s: nv }) + Ln(158, 108, 158, 128, ma, 4) + Ln(202, 108, 202, 128, ma, 4)) + T(180, 26, ['CIDADE PARADA', 'OPRESSÃO', 'VINGANÇA', 'GUERRA CIVIL', 'NASCE UMA LEI'][k], { fs: 16, c: k == 4 ? vd : k ? vm : '#66708A' }) + (k == 4 ? R(158, 44, 44, 46, '#FFF7E8', { s: nv, w: 2 }) + Ln(166, 56, 194, 56) + Ln(166, 66, 194, 66) + Ln(166, 76, 184, 76) : '');
    return { f: [360, 180, g], n: ['Ninguém pressiona, nada muda. Parece paz; pode ser cansaço ou medo.', 'Só os grandes puxam: o povo é esmagado, e a dívida cresce.', 'Só o povo puxa, sem limite: hoje os grandes, amanhã qualquer um.', 'Os dois são fortes, e não há onde conversar: a briga vai para a rua.', 'Dois lados fortes e uma mesa: tribunos, votos, direitos. <b>A liberdade nasce da desunião.</b>'][k] }; });
};
// M6
FW.tirano = function (el) {
  const n = [6, 5, 4], off = new Set(), N = 15; const go = () => { const c = off.size, caiu = c >= 8; let g = R(0, 0, 360, 210, '#EDEFF5', { r: 8 }), id = 0; for (let l = 0; l < 3; l++) for (let i = 0; i < n[l]; i++) { const x = 180 + (i - (n[l] - 1) / 2) * 44, y = 200 - l * 40, o = off.has(id); g += `<g data-i="${id}" style="cursor:pointer">` + R(x - 20, y - 40, 40, 42, 'transparent') + (o ? gente(x, y, '#C3CADB', 1) : gente(x, y, [az, '#4C6FB5', '#7A5AA8'][l], 1.12) + Ln(x - 8, y - 22, x - 11, y - 36, az, 2.4) + Ln(x + 8, y - 22, x + 11, y - 36, az, 2.4)) + '</g>'; id++; } g += caiu ? `<g transform="translate(300 172) rotate(80)">${gente(0, 0, vm, 2)}</g>` + T(120, 40, 'CAIU', { fs: 26, c: vd }) : gente(180, 80, vm, 2.1) + `<polygon points="168,10 173,2 180,8 187,2 192,10" fill="#F7C948" stroke="${nv}"/>`;
    el.innerHTML = `<div class="fig">${SVG(360, 210, g)}</div><div class="row" style="margin-top:8px"><button type="button" class="alt" id="b_z">Começar de novo</button></div>` + quadro(`${c} de ${N} soltaram`, c == 0 ? 'Ele parece enorme. Toque nas pessoas que o carregam.' : caiu ? 'Ninguém o empurrou. E repare: nem foi preciso que <b>todos</b> soltassem.' : c < 3 ? 'Sozinho, quem solta corre perigo. Por isso ninguém quer ser o primeiro.' : 'Ele balança, e já promete aumento a quem ficar...', caiu ? vd : lr); el.querySelectorAll('[data-i]').forEach(q => q.onclick = () => { const i = +q.dataset.i; off.has(i) ? off.delete(i) : off.add(i); go(); }); $('b_z').onclick = () => { off.clear(); go(); }; }; go();
};
FW.praca = function (el) {
  const D = [Array.from({ length: 60 }, (_, i) => i), Array.from({ length: 60 }, (_, i) => i < 4 ? i : i + 2), Array.from({ length: 60 }, (_, i) => i < 2 ? 0 : 8 + Math.floor(i / 2))]; let t0 = 0;
  cena(el, [{ id: 'g', r: 'O grupo', op: ['cada um espera só um a mais', 'faltou uma pessoa na fila', 'quase todos têm medo'], on: s => { t0 = s.t; } }, { id: 'c', r: 'corajosos', a: 0, b: 12, v: 0, on: s => { t0 = s.t; } }], s => { const L = D[s.g].map((x, i) => i >= 60 - s.c ? 0 : x); let n = 0; const passo = Math.floor((s.t - t0) / 12); for (let k = 0; k < passo && k < 80; k++) { const m = L.filter(x => x <= n).length; if (m == n) break; n = Math.min(m, n + 4); } let g = R(0, 0, 360, 180, '#E9E3D3', { r: 8 }); L.map((x, i) => [x, i]).sort((a, b) => a[0] - b[0]).forEach(([x, i], k) => { const px = 20 + (k % 15) * 23, py = 48 + Math.floor(k / 15) * 38; g += k < n ? gente(px, py, x == 0 ? lr : az, 1) : C(px, py - 14, 3, '#BDB59F'); }); g += T(350, 174, `na praça: ${n}`, { a: 'end', fs: 13 });
    const fim = L.filter(x => x <= n).length == n; return { f: [360, 180, g], n: !fim ? 'Cada um olha em volta: “já há bastante gente?”' : n >= 60 ? 'Praça cheia! Os corajosos (em laranja) puxaram os outros.' : `Parou em <b>${n}</b>. Os outros queriam ir e esperam mais alguém. ${s.c < 12 ? 'Acrescente corajosos e veja quantos bastam.' : ''}` }; }, true);
};
// M7
FW.traduz = function (el) {
  const O = [['“olha-se o resultado”', 'Descreve como o povo julga.', 'O leitor pensa: “cuidado, somos fáceis de enganar”.', vd, 'Fica perto do italiano.'], ['“os fins justificam os meios”', 'Afirma que é <b>certo</b> julgar assim.', 'O leitor pensa: “então vale tudo”.', vm, 'Não está no texto. Foi parar até em algumas traduções!'], ['“considera-se a finalidade”', 'Fala da intenção, e não do que aconteceu.', 'O leitor pensa: “basta querer o bem”.', lr, 'Possível palavra por palavra; pelo resto do parágrafo, “fim” ali é o que <b>resultou</b>.']];
  folha(el, [{ id: 't', r: '“...si guarda al fine.” Traduza:', op: O.map(x => x[0]) }], s => { const o = O[s.t], g = R(0, 0, 360, 130, '#F7EBD0', { r: 8 }) + `<path d="M40 14 h280 v100 h-280z" fill="#FFFDF5" stroke="${ma}" stroke-width="2"/>` + T(180, 44, 'nelle azioni de’ principi...', { fs: 13, c: ma }) + T(180, 68, 'si guarda al fine.', { fs: 17 }) + T(180, 98, 'O príncipe, XVIII', { fs: 11, c: '#8A94AB' }); return `<div class="fig">${SVG(360, 130, g)}</div>` + quadro('O que a frase vira', o[1], az) + quadro('O efeito', o[2], '#C2560C') + quadro('Exame', o[4], o[3]); });
};
// M8
FW.fonte = function (el) {
  const E = [['A fonte', 'Um pesquisador cita um manuscrito <b>não publicado</b>. Em 2003, uma repetição acha diferença pequena; um gráfico não combina com o texto.', 20], ['Uma entrevista', '“Eram cinco biscoitos. Ou quatro.” Já sem falar do manuscrito.', 34], ['Um livro de sucesso', '“O chefe comeu o biscoito extra, <b>de boca aberta</b>.” Detalhes deliciosos.', 52], ['Uma palestra', '“<b>Sempre</b> o chefe pega o último!” Risos na plateia.', 72], ['Uma rede social', '“A CIÊNCIA PROVOU: PODER TRANSFORMA PESSOAS EM MONSTROS.”', 96]];
  cena(el, [{ id: 'k', r: 'boca em boca', a: 0, b: 4, v: 4, fmt: v => v + 1 + 'ª' }], s => { const r = 10 + E[s.k][2] * .48; let g = R(0, 0, 360, 170, '#F5F7FC', { r: 8 }) + C(110, 80, r, '#D9A05B', nv, 2.5); for (let i = 0; i < 9; i++) g += C(110 + Math.cos(i * 2.4) * r * .3 * Math.sqrt(i * .9), 80 + Math.sin(i * 2.4) * r * .3 * Math.sqrt(i * .9), 2 + r * .05, '#5A3A1C'); g += T(110, 162, 'tamanho da história', { fs: 12 }) + C(270, 90, 12, '#D9A05B', nv, 2.5) + C(267, 88, 1.8, '#5A3A1C') + C(274, 92, 1.8, '#5A3A1C') + T(270, 162, 'tamanho da prova', { fs: 12 }); return { f: [360, 170, g], n: `<b>${E[s.k][0]}.</b> ${E[s.k][1]} ${s.k == 0 ? 'Pergunta honesta: o que dá para afirmar com <b>isto</b>?' : 'Volte um passo.'}` }; });
};
FW.freio = function (el) {
  const F = ['eleição com prazo', 'juízes independentes', 'imprensa livre', 'contas abertas'], on = new Set([0, 1, 2, 3]); let a = 0;
  const go = () => { const n = on.size, P = Array.from({ length: a + 1 }, (_, i) => Math.min(100, 10 + i * [9, 6, 3.6, 1.6, .4][n])), v = P[a]; let g = R(0, 0, 360, 170, '#F5F7FC', { r: 8 }) + R(36, 16, 304, 34, '#FBE0DC') + T(334, 38, 'abuso', { a: 'end', fs: 12, c: vm }) + Ln(36, 146, 340, 146, '#8A94AB', 1.5) + T(188, 164, 'anos no poder', { fs: 11, c: '#66708A' }); if (a) g += Pt(P.map((p, i) => [36 + i * 25, 146 - p * 1.3]), v > 74 ? vm : az, 4); g += C(36 + a * 25, 146 - v * 1.3, 6, v > 74 ? vm : az, nv, 1.5);
    el.innerHTML = `<p style="margin:4px 0"><b>Freios ligados</b></p><div class="chips">${F.map((f, i) => `<button type="button" data-i="${i}" class="${on.has(i) ? 'on' : ''}">${f}</button>`).join('')}</div><div class="fig" style="margin-top:10px">${SVG(360, 170, g)}</div>` + slQ('c_a', 'anos', 0, 12, a) + quadro(v > 74 ? 'Já não há quem diga não' : 'Mesmo governante', a == 0 ? 'Ele começou bem-intencionado. Desligue freios e avance os anos.' : v > 74 ? 'Ele não ficou mau num dia. Cada passo pareceu pequeno.' : n == 4 ? 'Cada tentativa esbarra em alguém. Ele reclama muito, e o abuso não cresce.' : 'Sem um dos freios, os outros trabalham dobrado. Até quando?', v > 74 ? vm : vd) + '<p style="font-size:12px;color:#66708A">Desenho para pensar; não é medida real.</p>'; $('c_av').textContent = a; el.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { const i = +b.dataset.i; on.has(i) ? on.delete(i) : on.add(i); go(); }); $('c_a').onchange = $('c_a').oninput = e => { a = +e.target.value; go(); }; }; go();
};
