// FL21 · Bioética e Meio Ambiente: experiências e bancos dos desafios (o item 0 é a questão da apostila)
const nv = '#0E2354', lr = '#F7821F', az = '#2457D6', vd = '#15803D', vm = '#D7263D', ma = '#8A6414', rx = '#7A5AA8';
const CONS = [
  ['Assine aqui. O que é? Coisa de rotina, não se preocupe.', 0, 'Não disseram o que é.'],
  ['Participe ou perde a bolsa.', 1, 'O não tem castigo.'],
  ['Li, perguntei, dormi pensando e resolvi participar.', 2, 'Sabia e podia recusar.'],
  ['O risco? Está no anexo que esqueci de lhe dar.', 0, 'O risco ficou escondido.'],
  ['Todos os soldados do quartel são voluntários. É uma ordem.', 1, 'Ordem não é convite.'],
  ['Expliquei com desenhos, ela repetiu com as palavras dela e aceitou.', 2, 'Compreendeu de verdade.'],
  ['Dissemos que era vitamina.', 0, 'Mentira anula o sim.'],
  ['Pode desistir, claro. Só não garanto o seu emprego.', 1, 'A saída está trancada.'],
  ['Comecei, não gostei e saí. Ninguém reclamou.', 2, 'A porta estava aberta.'],
  ['Gravamos a sua voz, mas o aviso estava em chinês.', 0, 'Aviso que não se entende não avisa.']];
const PRIN = [
  ['Ela entendeu os riscos e disse não. Vamos respeitar.', 0, 'A decisão é dela.'],
  ['Este remédio tira a dor. Vamos começar hoje.', 1, 'Fazer o bem.'],
  ['A cirurgia pode deixá-lo pior. Melhor não.', 2, 'Primeiro, não ferir.'],
  ['Há dez vacinas e trinta pessoas: começamos pelos mais vulneráveis.', 3, 'Repartir com equidade.'],
  ['O corpo é seu. Quer uma segunda opinião?', 0, 'Quem decide é o paciente.'],
  ['Suspenda: a alergia é mais perigosa que a gripe.', 2, 'Evitar o dano.'],
  ['Por que o hospital bom fica só no bairro rico?', 3, 'Distribuição.'],
  ['Vou ficar mais uma hora: ele melhora quando conversa.', 1, 'Cuidar para o bem.'],
  ['Antes de contar à família, pergunto se ele deixa.', 0, 'A informação é dele.'],
  ['Quem corre os riscos do teste também terá o remédio?', 3, 'Riscos e ganhos bem divididos.']];
const CORP = [
  ['Tirar 2 centímetros do nariz para vender mais fotos.', 1, 'Não havia doença. E quem criou o padrão?'],
  ['Transplante de córnea para quem não enxerga.', 0, 'Devolve a visão.'],
  ['Pagar a um pobre por um rim.', 2, 'O corpo virou mercadoria.'],
  ['Hormônio para um atleta saudável ganhar músculos.', 1, 'Vai além da saúde, e com risco.'],
  ['Vacina que corrige a falta de defesa contra um vírus.', 0, 'Previne doença.'],
  ['Usar presos em testes sem lhes dizer.', 2, 'Foram usados só como meio.'],
  ['Prótese para quem perdeu a perna.', 0, 'Repõe o que faltou.'],
  ['Remédio de concentração para quem não tem problema nenhum.', 1, 'Turbina quem está bem.'],
  ['Escolher a cor dos olhos do bebê.', 1, 'Nenhuma cor é doença.'],
  ['Publicar a foto da paciente para ganhar seguidores.', 2, 'Ela virou vitrine.']];
const ANIM = [
  ['Quem maltrata bicho acaba maltratando gente.', 0, 'O motivo somos nós.'],
  ['Some a dor dos porcos e o prazer do almoço. O que pesa mais?', 1, 'Conta de sofrimento.'],
  ['Não importa quanto se ganhe: ele não é um recurso.', 2, 'Direito não entra na conta.'],
  ['Não pergunte se ele fala. Pergunte se dói.', 1, 'O critério é sofrer.'],
  ['Cuide do velho cão que o serviu: isso o torna melhor.', 0, 'Dever que passa por nós.'],
  ['O macaco se lembra, espera, deseja. A vida é dele.', 2, 'Sujeito de uma vida.'],
  ['Se o teste salvar milhares e o rato quase não sofrer, talvez.', 1, 'Pesa ganhos e danos.'],
  ['Jaulas maiores? Não: jaulas vazias.', 2, 'Não quer uso melhor; quer o fim do uso.'],
  ['A criança que arranca asas de mosca precisa aprender por causa dela mesma.', 0, 'A crueldade estraga o caráter.'],
  ['Dor de galinha e dor de gente, se forem iguais, contam igual.', 1, 'Igual consideração.']];
const VALO = [
  ['Protejam as abelhas! Sem elas, o que vamos comer?', 0, 'O motivo é a nossa mesa.'],
  ['Esta formiga tem a vida dela, e não me deve nada.', 1, 'Cada ser vivo.'],
  ['Não olho o peixe: olho o recife inteiro.', 2, 'O conjunto.'],
  ['Na mata pode estar a cura do câncer.', 0, 'Vale pelo que nos dá.'],
  ['Retirem os pinheiros invasores: a restinga está morrendo.', 2, 'Sacrifica alguns pelo ambiente.'],
  ['Desviei a trilha para não pisar no ninho.', 1, 'Cuida daqueles filhotes.'],
  ['Praia limpa atrai turistas.', 0, 'Utilidade.'],
  ['O fogo de tempos em tempos faz parte do cerrado.', 2, 'Olha o funcionamento do todo.'],
  ['Até a erva da calçada procura o sol à maneira dela.', 1, 'Todo ser vivo tem o seu bem.'],
  ['Sem mangue, a ressaca leva a nossa rua.', 0, 'Proteção para nós.']];
const FUTU = [
  ['Enterra aí. Quando der problema, já estarei aposentado.', 2, 'Sabe do dano e o deixa a outro.'],
  ['Não sabemos se faz mal às crianças; então, ainda não vendemos.', 0, 'Dúvida pesa para a cautela.'],
  ['Nunca testamos nesta altura. Vamos torcer!', 1, 'Risco sem aviso.'],
  ['Meus netos que limpem o rio.', 2, 'A conta foi para os netos.'],
  ['Começamos por uma área pequena, com jeito de parar.', 0, 'Passo que tem volta.'],
  ['O alarme apita desde ontem. Deve ser defeito.', 1, 'Joga com a sorte dos outros.'],
  ['Gastamos a água do aquífero agora; ela levou séculos para juntar.', 2, 'Consome o que é de quem virá.'],
  ['Guardem cópias das sementes em outro lugar.', 0, 'Prepara-se antes.'],
  ['O estudo fica para depois da inauguração.', 1, 'Primeiro aposta, depois olha.'],
  ['Se errarmos, não há conserto. Por isso, primeiro o estudo.', 0, 'Dano sem volta pede precaução.']];
const BENS = [
  ['Se eu não pescar os pequenos, outro pesca.', 0, 'Cada um por si.'],
  ['Na assembleia, combinamos: cada família rega às terças ou às quintas.', 3, 'Regra de quem usa.'],
  ['O fiscal multou quem pescou na época proibida.', 1, 'Lei e fiscalização.'],
  ['A lagoa é minha: só entra quem paga.', 2, 'Cerca particular.'],
  ['Todos reclamam do lixo na praça, e todos passam reto.', 0, 'De todos, e sem cuidado.'],
  ['O parque nacional fecha às segundas para manutenção.', 1, 'Gestão pública.'],
  ['Quem tirou madeira a mais planta dez mudas, na frente de todos.', 3, 'Pena leve, entre vizinhos.'],
  ['Comprei a mata e não deixo cortar.', 2, 'O proprietário conserva.'],
  ['Cada um furou o seu poço, o mais fundo que pôde.', 0, 'Corrida até secar.'],
  ['Os pescadores marcam as fêmeas e devolvem.', 3, 'Costume do grupo.']];
const AUTO = [
  ['O rio corre mais do que a minha vida. Quero que corra depois dela.', 2, 'Gerações futuras.'],
  ['Não me diga quantas patas. Diga-me se dói.', 0, 'O critério é sofrer.'],
  ['Sou só um membro desta comunidade de solos, bichos e águas.', 1, 'A ética da terra.'],
  ['Perguntem a quem usa o rio: eles já têm regras.', 3, 'Regras da comunidade.'],
  ['Se o erro não tem volta, escutem primeiro a má notícia.', 2, 'A cautela de Jonas.'],
  ['Matei o lobo e perdi a encosta.', 1, 'Pensar como a montanha.'],
  ['Um bebê também não faz contas, e nem por isso o deixamos sofrer.', 0, 'Razão não é o critério.'],
  ['Conversar, vigiar uns aos outros e punir devagar.', 3, 'A terceira saída.'],
  ['A nossa força cresceu; o nosso dever também.', 2, 'A técnica alongou os atos.'],
  ['É certo o que mantém a terra inteira, estável e bela.', 1, 'O critério da ética da terra.']];

// M1
FW.termo = function (el) {
  const O = ['não', 'sim'];
  cena(el, [{ id: 'i', r: 'Sabe os riscos', op: O }, { id: 'c', r: 'Entendeu a explicação', op: O }, { id: 'l', r: 'Pode dizer não', op: O }, { id: 's', r: 'Pode desistir', op: O }], s => { const v = [s.i, s.c, s.l, s.s], n = v.reduce((a, b) => a + b, 0), L = ['riscos', 'explicação', 'dizer não', 'desistir']; let g = R(0, 0, 360, 200, '#EAF0F8', { r: 8 }) + R(120, 12, 150, 176, '#fff', { s: nv, w: 2, r: 4 }) + T(195, 34, 'TERMO', { fs: 15, c: lr }); L.forEach((l, i) => { g += R(134, 48 + i * 25, 15, 15, v[i] ? vd : '#fff', { s: nv, w: 1.5, r: 3 }) + (v[i] ? T(141.5, 60 + i * 25, '✓', { c: '#fff', fs: 13 }) : '') + T(158, 60 + i * 25, l, { a: 'start', fs: 12.5 }); }); g += Ln(136, 172, 254, 172, nv, 1.5) + `<path d="M142 168 q10 -18 16 -2 t16 -4 t18 2 t20 -4" fill="none" stroke="${az}" stroke-width="2.5"/>` + gente(60, 184, az, 2.6) + gente(316, 184, '#5B6B8C', 2.6) + (n < 4 ? `<g transform="rotate(-14 195 116)">${R(128, 100, 134, 32, 'none', { s: vm, w: 4, r: 4 })}${T(195, 123, 'NÃO VALE', { c: vm, fs: 20 })}</g>` : C(250, 32, 13, vd) + T(250, 37, '✓', { c: '#fff', fs: 15 })); return { f: [360, 200, g], n: n == 0 ? 'Há uma assinatura no papel, e mais nada. Foi parecido com isto no Alabama.' : n == 4 ? 'Agora, sim. E ela ainda pode mudar de ideia amanhã.' : !s.i ? 'Ninguém contou os riscos. Ela disse sim a outra coisa.' : !s.c ? 'Os riscos estão lá, em letra miúda e palavras difíceis. Informar não é despejar papel.' : !s.l ? 'Sabe de tudo, e não pode recusar. É ordem com cara de convite.' : 'Entrou por vontade própria. E se doer? O Código de Nuremberg exige a porta de <b>saída</b>.' }; });
};
// M2
FW.comite = function (el) {
  const P = [['Ana', 'mãe, 34', 2, 3, 4, 5], ['Davi', 'juiz, 58', 4, 1, 5, 2], ['Rosa', 'faxineira, 41', 1, 2, 3, 1], ['Igor', 'músico, 22', 5, 5, 2, 4], ['Neto', 'gerente, 45', 3, 4, 1, 3]], K = ['gravidade', 'ordem de chegada', 'renda', 'sorteio'];
  const N = ['Pergunta só quem corre mais perigo. Um médico pode conferir. Repare: ninguém quis saber a profissão.', 'Todos entendem a regra. Quem mora longe ou soube tarde fica para trás.', 'Entram o gerente e a faxineira? Não: entram os que <b>ganham mais</b>. O dinheiro virou medida de vida.', 'Cada um com a mesma chance. É igual para todos, e cego para a urgência.'];
  let z = [3, 1, 5, 2, 4];
  cena(el, [{ id: 'k', r: 'Critério', op: K }, { id: 'j', bt: 'Sortear de novo', on: s => { z = shuffle([1, 2, 3, 4, 5]); s.poe('k', 3); } }], s => { const val = P.map((p, i) => s.k == 3 ? z[i] : s.k == 2 ? [4, 1, 5, 3, 2][i] : p[2 + s.k]); let g = R(0, 0, 360, 190, '#EEF2F8', { r: 8 }) + T(180, 22, 'duas máquinas, cinco pessoas', { fs: 13 }); P.forEach((p, i) => { const x = 38 + i * 71, o = val[i] <= 2; g += R(x - 33, 34, 66, 146, o ? '#D8F0DF' : '#fff', { s: o ? vd : '#B8C0D2', w: o ? 3 : 1.5, r: 6 }) + gente(x, 124, o ? vd : '#8A94AB', 2) + T(x, 142, p[0], { fs: 13 }) + T(x, 157, p[1], { fs: 9.5, w: 400 }) + T(x, 173, o ? 'entra' : 'espera', { fs: 11.5, c: o ? vd : vm }); }); return { f: [360, 190, g], n: (s.k == 2 ? 'Entram os dois que <b>ganham mais</b>. O dinheiro virou medida de vida.' : N[s.k]) + '<br><small>Pessoas inventadas.</small>' }; });
};
FW.princ = function (el) {
  const Q = ['um adulto recusa sangue por motivo religioso', 'falta vaga na UTI', 'remédio novo, sem estudo pronto'], P = [['autonomia', az, ['Ele é lúcido e sabe o que arrisca. A decisão é dele, mesmo que doa em nós.', 'Alguém perguntou aos doentes o que eles querem?', 'Se ele souber que não há estudo e quiser tentar, conta muito.']], ['beneficência', vd, ['A transfusão pode salvá-lo. Há outro tratamento que ele aceite?', 'Dar a vaga a quem ela mais ajuda.', 'Pode ajudar. “Pode” ainda não é “ajuda”.']], ['não maleficência', vm, ['Forçá-lo também fere: a consciência e a confiança.', 'Tirar alguém da vaga para pôr outro é causar dano a quem estava lá.', 'Sem estudo, não se sabe o que ele estraga. Cautela.']], ['justiça', rx, ['A regra vale igual para outras crenças, e para quem não tem nenhuma.', 'O critério tem de ser público e o mesmo para o rico e para o pobre.', 'Quem testa hoje terá direito ao remédio amanhã?']]];
  folha(el, [{ id: 'q', r: 'O caso', op: Q }, { id: 'p', r: 'A lente', op: P.map(x => x[0]) }], s => { const p = P[s.p]; let g = R(0, 0, 360, 130, '#F3F1EA', { r: 8 }) + R(180, 78, 160, 26, '#fff', { s: nv, w: 2, r: 5 }) + R(186, 66, 34, 14, '#CFE3F5', { s: nv, r: 5 }) + C(206, 62, 10, '#F2C9A0', nv, 1.5) + `<path d="M218 78 q50 -22 112 0z" fill="${p[1]}" opacity=".55" stroke="${nv}"/>` + Ln(190, 104, 190, 118, nv, 4) + Ln(332, 104, 332, 118, nv, 4) + C(82, 58, 38, '#fff', p[1], 7) + Ln(110, 86, 138, 114, p[1], 10) + T(82, 65, ['✋', '♥', '⚠', '='][s.p], { fs: 26, c: p[1] }); return `<div class="fig">${SVG(360, 130, g)}</div>` + quadro(p[0][0].toUpperCase() + p[0].slice(1), p[2][s.q], p[1]) + quadro('Ainda falta', 'Troque a lente. Se duas discordarem, diga em voz alta qual pesou mais, e por quê.', '#66708A'); });
};
// M3
FW.celulas = function (el) {
  cena(el, [{ id: 'd', r: 'dias', a: 0, b: 30, v: 3 }], s => { const n = Math.pow(2, s.d), m = Math.min(n, 170); let g = R(0, 0, 360, 190, '#F6EAF0', { r: 8 }) + `<ellipse cx="130" cy="98" rx="116" ry="82" fill="#fff" stroke="${nv}" stroke-width="3"/>`; for (let i = 0; i < m; i++) { const r = Math.sqrt(i + .3) * 7.6, a = i * 2.39996; const rr = Math.min(r, 98); g += `<circle cx="${(130 + rr * Math.cos(a)).toFixed(1)}" cy="${(98 + rr * .72 * Math.sin(a)).toFixed(1)}" r="5.2" fill="#E58FB1" stroke="#A83266"/><circle cx="${(130 + rr * Math.cos(a)).toFixed(1)}" cy="${(98 + rr * .72 * Math.sin(a)).toFixed(1)}" r="1.7" fill="#A83266"/>`; } g += T(304, 74, s.d < 20 ? n.toLocaleString('pt-BR') : s.d < 30 ? Math.round(n / 1e6) + ' milhões' : '1 bilhão', { fs: s.d < 20 ? 19 : 15, c: '#A83266' }) + T(304, 94, n == 1 ? 'célula' : 'células', { fs: 13 }) + (n > 170 ? T(304, 122, '(não cabem', { fs: 11, w: 400 }) + T(304, 136, 'no desenho)', { fs: 11, w: 400 }) : ''); return { f: [360, 190, g], n: (s.d < 6 ? 'Dobram mais ou menos a cada dia. As outras células do laboratório morriam logo.' : s.d < 20 ? 'Podem ser congeladas, enviadas, vendidas. Quem deu a <b>primeira</b> não foi avisado.' : 'Tudo saiu de um pedacinho de Henrietta. De quem é o que cresceu: dela, do hospital, da ciência, de todos?') + '<br><small>Conta simplificada: dobro exato por dia.</small>' }; });
};
FW.edicao = function (el) {
  cena(el, [{ id: 'q', r: 'Editar', op: ['o sangue de um doente', 'um embrião'] }, { id: 'g', r: 'gerações', a: 0, b: 3, v: 0 }], s => { let g = R(0, 0, 360, 200, '#EEF4EC', { r: 8 }); const Y = [52, 98, 144, 190]; for (let k = 0; k <= s.g; k++) { const n = Math.pow(2, k); for (let i = 0; i < n; i++) { const x = 180 + (i - (n - 1) / 2) * (k == 3 ? 42 : k == 2 ? 84 : 168), ed = k == 0 || (s.q == 1 && i % 2 == 0); if (k) g += Ln(x, Y[k] - 38, 180 + (Math.floor(i / 2) - (n / 2 - 1) / 2) * (k == 3 ? 84 : 168), Y[k - 1] + 2, '#9AA5BD', 1.5); g += gente(x, Y[k], ed ? rx : '#8FB59A', 1); } } g += R(8, 8, 12, 12, rx) + T(26, 18, 'com a edição', { a: 'start', fs: 11 }); return { f: [360, 200, g], n: s.q == 0 ? (s.g == 0 ? 'Ele decidiu, assinou, e pode acompanhar o resultado.' : 'Os filhos nascem sem a edição. O que deu certo, ou errado, fica com ele.') : (s.g == 0 ? 'Os pais e o médico decidiram. Quem vai viver com isso ainda não fala.' : 'A mudança segue por cerca de <b>metade</b> dos filhos, e dos filhos deles. Se houver erro, quem avisa cada um?') }; });
};
// M4
FW.circulo = function (el) {
  const G = [['eu', '🙂', 'Só eu conto. Dá para viver assim? Um bebê vive, por uns meses.'], ['família', '👪', 'O sangue e a casa. Quase todos chegam aqui sem esforço.'], ['meu grupo', '👥', 'Quem fala, reza e torce como eu. Guerras inteiras pararam neste círculo.'], ['toda gente', '🌍', 'Kant para aqui: toda pessoa, por ter <b>razão</b>. E o bebê, que ainda não raciocina?'], ['quem sofre', '🐕', '<b>Bentham</b> e Singer: a cerca passa pela <b>dor</b>. Entram o cão, o porco, a galinha.'], ['todo ser vivo', '🌳', 'Jahr e os biocentristas: também a árvore tem um bem. “Se possível”, diz Jahr: precisamos comer.'], ['a terra', '⛰', '<b>Leopold</b>: solos, rios, espécies. Cabe tudo. Sobrou espaço para cada um?']];
  cena(el, [{ id: 'r', r: 'tamanho', a: 0, b: 6, v: 2, fmt: v => G[v][0] }], s => { let g = R(0, 0, 360, 220, '#F4F1E8', { r: 8 }); const cs = ['#FCE0C2', '#FBD3A6', '#F9E3A0', '#D9EBC0', '#BFE3CF', '#BFDDF0', '#D3CDEB']; for (let i = 6; i >= 0; i--) { const on = i <= s.r; g += `<ellipse cx="180" cy="${198 - (12 + i * 14.5)}" rx="${22 + i * 25}" ry="${12 + i * 14.5}" fill="${on ? cs[i] : '#fff'}" stroke="${on ? nv : '#C9CEDB'}" stroke-width="${i == s.r ? 3 : 1.2}"/>`; } for (let i = 0; i <= 6; i++) g += T(180, i == 0 ? 190 : 198 - 2 * (12 + i * 14.5) + 19, G[i][0], { fs: 11.5, c: i <= s.r ? nv : '#A9B1C4' }); return { f: [360, 220, g], n: G[s.r][2] }; });
};
// M5
FW.montanha = function (el) {
  cena(el, [{ id: 'l', r: 'lobos', a: 0, b: 6, v: 4 }, { id: 'a', r: 'anos', a: 0, b: 30, v: 0 }], s => { let ve = 8, pl = 10; for (let i = 0; i < s.a; i++) { ve += ve * (.16 * (pl / 10) - .03 * s.l - (pl < 3 ? .3 : 0) + (.0)); pl += .55 * (1 - pl / 10) * 3 - Math.max(0, ve - 9) * .13; ve = Math.max(1, Math.min(26, ve)); pl = Math.max(.4, Math.min(10, pl)); } const nve = Math.round(ve), np = Math.round(pl); let g = R(0, 0, 360, 200, '#DCEBFA', { r: 8 }) + `<path d="M0 200 L0 150 L90 96 L150 40 L214 84 L276 62 L360 140 V200z" fill="${np > 6 ? '#7FAE7A' : np > 3 ? '#B4AE74' : '#B79A78'}" stroke="${nv}" stroke-width="2"/>`; for (let i = 0; i < np; i++) { const x = 24 + (i * 73) % 318, y = 140 + (i * 31) % 26; g += R(x - 2, y, 4, 10, '#6B4423') + `<polygon points="${x},${y - 20} ${x - 9},${y + 2} ${x + 9},${y + 2}" fill="${vd}"/>`; } for (let i = 0; i < nve; i++) { const x = 16 + (i * 47) % 324, y = 172 + (i * 13) % 20; g += `<ellipse cx="${x}" cy="${y}" rx="7" ry="4" fill="#A8683A"/>` + C(x + 8, y - 5, 2.8, '#A8683A') + Ln(x - 4, y + 3, x - 4, y + 8, '#7A4522', 1.5) + Ln(x + 4, y + 3, x + 4, y + 8, '#7A4522', 1.5); } for (let i = 0; i < s.l; i++) { const x = 126 + i * 21, y = 116 + (i % 2) * 10; g += `<ellipse cx="${x}" cy="${y}" rx="8" ry="4" fill="#4A5568"/>` + `<polygon points="${x + 6},${y - 1} ${x + 9},${y - 10} ${x + 15},${y - 3}" fill="#4A5568"/>` + Ln(x - 5, y + 2, x - 6, y + 10, '#4A5568', 2) + Ln(x + 5, y + 2, x + 6, y + 10, '#4A5568', 2) + Ln(x - 7, y - 1, x - 14, y + 4, '#4A5568', 2.5); } return { f: [360, 200, g], n: (s.a < 3 ? 'Lobos, veados e árvores. Avance os anos e observe.' : s.l == 0 ? (np > 6 ? 'Sem lobos, mais veados! O paraíso dos caçadores, por enquanto.' : 'Comeram cada broto. A encosta está nua, e os veados começam a passar fome.') : np > 6 ? 'Há menos veados para caçar, e a encosta continua verde. A montanha sabe por que o lobo uiva.' : 'Poucos lobos: a encosta sofre um pouco. Onde fica o equilíbrio?') + '<br><small>Modelo inventado, para mostrar a ideia.</small>' }; });
};
FW.ultimo = function (el) {
  const O = ['bichos e florestas', 'só plantas', 'só pedras'], P = [['antropocentrista', az, ['Nenhuma pessoa será prejudicada. É feio, talvez, mas não vejo a quem se faz mal.', 'O mesmo: sem gente, sem prejuízo.', 'Aperte ou não aperte: tanto faz.']], ['quem conta a dor', vm, ['Não aperte! Os bichos vão sofrer.', 'Plantas não sentem, até onde sabemos. Fico sem argumento.', 'Pedra não sente. Tanto faz.']], ['biocentrista', vd, ['Não! Cada um deles tem a vida em curso.', 'Não! Também a planta busca o bem dela.', 'Não há vida aqui. Não tenho objeção.']], ['ecocentrista', ma, ['Não! Uma comunidade inteira se perderia.', 'Não! A teia pode recomeçar dali.', 'Hesito. A beleza de um cânion vale sem ninguém que a veja?']]];
  folha(el, [{ id: 'o', r: 'O que ainda resta', op: O }, { id: 'p', r: 'Quem responde', op: P.map(x => x[0]) }], s => { const p = P[s.p]; let g = R(0, 0, 360, 160, '#F9D9B8', { r: 8 }) + C(300, 38, 18, '#F7C948') + `<path d="M0 160 V126 L70 88 L120 116 L200 70 L280 112 L360 92 V160z" fill="${s.o == 2 ? '#B9A58C' : '#8DB586'}" stroke="${nv}" stroke-width="1.5"/>`; if (s.o < 2) [30, 60, 226, 256, 330].forEach(x => { g += R(x - 2, 116, 5, 16, '#6B4423') + C(x, 108, 13, vd); }); if (s.o == 0) [[210, 146], [282, 146], [318, 150]].forEach(([x, y]) => { g += `<ellipse cx="${x}" cy="${y}" rx="11" ry="6" fill="#A8683A"/>` + C(x + 12, y - 7, 4.5, '#A8683A') + Ln(x - 6, y + 4, x - 6, y + 11, '#7A4522', 2) + Ln(x + 6, y + 4, x + 6, y + 11, '#7A4522', 2); }); g += gente(120, 152, nv, 2) + R(140, 126, 26, 26, '#fff', { s: nv, w: 2, r: 3 }) + C(153, 135, 7, vm, nv, 1.5); return `<div class="fig">${SVG(360, 160, g)}</div>` + quadro('Fala o ' + p[0].replace('quem conta', 'que conta'), p[2][s.o], p[1]) + quadro('E você?', 'Se sentiu que é errado, tente dizer <b>contra quem</b>. É aí que o caso aperta.', '#66708A'); });
};
// M6
FW.aposta = function (el) {
  cena(el, [{ id: 'v', r: 'Se der errado', op: ['dá para consertar', 'não tem volta'] }, { id: 'c', r: 'chance de dar errado', a: 1, b: 50, v: 5, fmt: v => v + '%' }, { id: 'g', r: 'pessoas atingidas', a: 0, b: 3, v: 1, fmt: v => ['só eu', 'a rua', 'a cidade', 'quem virá'][v] }], s => { const p = Math.min(10, (s.c / 10) + s.g * 1.6 + (s.v ? 3 : 0)); let g = R(0, 0, 360, 180, '#F1F3F8', { r: 8 }); for (let i = 0; i < 100; i++) g += R(16 + (i % 10) * 13, 26 + Math.floor(i / 10) * 13, 11, 11, i < s.c ? vm : '#BFE3CF', { r: 2 }); g += T(80, 18, 'em 100 tentativas', { fs: 12 }) + [0, 1, 2, 3].map(i => gente(176 + i * 22, 78, i <= s.g ? vm : '#C9CEDB', 1.3)).join('') + R(166, 104, 180, 20, '#fff', { s: nv, r: 5 }) + R(166, 104, 18 * p, 20, p < 3.5 ? vd : p < 6 ? '#F7C948' : vm, { r: 5 }) + T(256, 144, 'cautela que a aposta pede', { fs: 12 }) + T(296, 60, s.v ? 'sem volta' : 'tem conserto', { fs: 12.5, c: s.v ? vm : vd }); return { f: [360, 180, g], n: s.v && s.g == 3 ? (s.c <= 10 ? 'A chance é pequena, e mesmo assim <b>Jonas</b> diria: não se aposta o que é dos outros, ainda mais se não tem volta.' : 'Nem com prêmio alto. Quem vai pagar não está aqui para dizer sim.') : !s.v && s.g == 0 ? 'O risco é seu, e tem conserto. Boa sorte! É assim que se aprende a andar de bicicleta.' : s.v ? 'Sem volta: uma única falha basta. Peça o estudo antes.' : 'Dá para corrigir. Então, comece pequeno, avise quem está perto e deixe o dinheiro do conserto separado.' }; });
};
FW.ozonio = function (el) {
  cena(el, [{ id: 'a', r: 'O mundo', op: ['com o acordo de 1987', 'sem acordo'] }, { id: 'y', r: 'ano', a: 1970, b: 2070, v: 1975, fmt: v => '' + v }], s => { const y = s.y; let h = y < 1978 ? 0 : y < 2000 ? (y - 1978) / 22 * .62 : s.a == 0 ? Math.max(0, .62 * (1 - (y - 2000) / 66)) : Math.min(1.5, .62 + (y - 2000) * .014); if (s.a == 1 && y > 1987 && y < 2000) h = Math.min(.8, h * 1.12); if (s.a == 1 && y >= 2000) h = Math.min(1.5, .694 + (y - 2000) * .0125); let g = R(0, 0, 360, 200, '#16264F', { r: 8 }) + C(130, 100, 84, '#3B7DC4', '#A9D3F5', 5) + `<path d="M92 92 q12 -26 40 -20 q32 -2 40 18 q6 26 -16 34 q-26 12 -46 -2 q-20 -8 -18 -30z" fill="#fff"/>`; if (h > .02) g += `<ellipse cx="130" cy="98" rx="${(60 * h).toFixed(1)}" ry="${(52 * h).toFixed(1)}" fill="${rx}" opacity=".72" stroke="#fff" stroke-dasharray="4 4"/>`; g += T(288, 58, '' + y, { c: '#fff', fs: 28 }) + T(288, 84, h < .03 ? 'sem buraco' : h < .4 ? 'buraco menor' : h < .75 ? 'buraco grande' : 'fora de controle', { c: h < .4 ? '#A8E0B8' : '#FFB3B3', fs: 13 }) + T(130, 194, 'a Antártida, vista de baixo', { c: '#fff', fs: 11, w: 400 }); return { f: [360, 200, g], n: (y < 1974 ? 'Spray, geladeira, isopor. Ninguém desconfia do gás.' : y < 1985 ? '1974: Rowland e Molina avisam. A indústria ri. Eles ainda não têm a prova no céu.' : y < 1988 ? '1985: o buraco é visto. 1987: o mundo assina.' : s.a ? 'Ninguém assinou. Mais raios, mais câncer de pele, menos colheitas. Este mundo <b>não aconteceu</b>.' : y < 2027 ? 'O gás demora a sair do ar. Paciência: já não piora.' : 'Quase fechado. Quem assinou talvez não veja, e assinou assim mesmo.') + '<br><small>Tamanhos aproximados, para mostrar a ideia.</small>' }; });
};
// M7
FW.pasto = function (el) {
  const Q = ['cada um por si', 'fiscal e multa', 'cercar em dez partes', 'assembleia'];
  cena(el, [{ id: 'q', r: 'A regra', op: Q }, { id: 'v', r: 'vacas por família', a: 1, b: 4, v: 2 }, { id: 'a', r: 'anos', a: 0, b: 10, v: 0 }], s => { const lim = s.q == 0 ? s.v : s.q == 1 ? Math.min(s.v, 2) : s.q == 2 ? Math.min(s.v, 2) : Math.min(s.v, 1); let cap = 10; for (let i = 0; i < s.a; i++) cap = Math.max(0, Math.min(10, cap + (1.25 - lim) * (s.q == 1 ? .8 : 1))); const nv0 = lim * 10, viv = Math.round(nv0 * (cap < 2 ? cap / 2 : 1)); const mix = cap > 7 ? '#7CBF6B' : cap > 4 ? '#B5C468' : cap > 1.5 ? '#D3BE7A' : '#C7A57A'; let g = R(0, 0, 360, 190, mix, { r: 8 }); if (s.q == 2) { for (let i = 1; i < 5; i++) g += Ln(i * 72, 4, i * 72, 186, '#6B4423', 3); g += Ln(4, 95, 356, 95, '#6B4423', 3); } for (let i = 0; i < cap * 5; i++) { const x = 10 + (i * 67) % 340, y = 16 + (i * 41) % 166; g += `<path d="M${x} ${y} l-3 -8 M${x} ${y} l0 -10 M${x} ${y} l3 -8" stroke="${vd}" stroke-width="1.6"/>`; } for (let i = 0; i < viv; i++) { const c = i % 10, k = Math.floor(i / 10), x = 22 + (c % 5) * 72 + (k % 2) * 30, y = 34 + Math.floor(c / 5) * 94 + Math.floor(k / 2) * 34; g += `<ellipse cx="${x}" cy="${y}" rx="11" ry="7" fill="#fff" stroke="${nv}" stroke-width="1.3"/>` + C(x - 3, y - 1, 3.2, nv) + C(x + 12, y - 4, 4.5, '#fff', nv, 1.3) + Ln(x - 6, y + 6, x - 6, y + 12, nv, 1.6) + Ln(x + 6, y + 6, x + 6, y + 12, nv, 1.6); } return { f: [360, 190, g], n: (s.a == 0 ? 'Capim para todos. Avance os anos.' : s.q == 0 ? (s.v == 1 ? 'Com uma vaca cada, dura. Mas nada impede o vizinho de comprar a segunda.' : cap < 2 ? '“A liberdade num bem comum traz a ruína a todos.” Ninguém foi mau.' : 'Cada um ganha mais um litro. O capim vai pagando.') : s.q == 1 ? (s.v == 1 ? 'Ninguém quis passar do limite. O fiscal boceja.' : 'O fiscal vem duas vezes por ano. Nos outros dias, há mais vacas do que no papel.') : s.q == 2 ? (s.v == 1 ? 'Cada um cuida do seu pedaço. E quem perder o pedaço?' : 'Agora o prejuízo é só de quem exagera. Quem tem duas vacas gasta o próprio pedaço, e quem perder a terra fica sem nada.') : 'Reuniram-se, contaram o capim e combinaram uma vaca cada. Todos vigiam, porque todos têm o que perder. É a saída de <b>Ostrom</b>.') + '<br><small>Modelo inventado.</small>' }; });
};
FW.lagosta = function (el) {
  cena(el, [{ id: 'd', r: 'pescadores que devolvem', a: 0, b: 10, v: 5, fmt: v => v + ' em 10' }, { id: 'a', r: 'anos', a: 0, b: 20, v: 0 }], s => { const n = Math.max(1, Math.min(24, 10 * Math.pow(1 + (s.d - 5) * .014, s.a))), q = Math.round(n); let g = R(0, 0, 360, 190, '#BFDFF2', { r: 8 }) + R(0, 50, 360, 140, '#3B7DA8', { r: 8 }) + R(0, 172, 360, 18, '#C9B48F') + `<path d="M150 34 h64 l-10 20 h-44z" fill="#B5793C" stroke="${nv}" stroke-width="2"/>` + gente(182, 36, lr, .95); for (let i = 0; i < q; i++) { const x = 30 + (i % 8) * 42, y = 86 + Math.floor(i / 8) * 34, m = i % 3 == 0 && i / q < s.d / 10 + .05 && s.d > 0; g += `<ellipse cx="${x}" cy="${y}" rx="11" ry="5.5" fill="${vm}" stroke="#7A1420"/>` + `<path d="M${x + 10} ${y - 3} l8 -6 M${x + 10} ${y + 3} l8 6" stroke="${vm}" stroke-width="3"/>` + `<polygon points="${x - 10},${y} ${x - 19},${y - 6} ${m ? `${x - 14},${y} ` : ''}${x - 19},${y + 6}" fill="${vm}" stroke="#7A1420"/>`; } return { f: [360, 190, g], n: (s.a == 0 ? 'Uma fêmea com ovos na armadilha. Vale dinheiro hoje. Quantos a devolvem?' : s.d <= 3 ? 'Quem devolve se sente bobo: outro vende. E o mar vai esvaziando.' : s.d < 7 ? 'Metade cuida, metade aproveita. Mal se mantém.' : 'As mães marcadas passam de rede em rede sem ninguém as vender. Não há guarda em cada barco: há <b>vergonha</b> de ser visto.') + '<br><small>Modelo inventado.</small>' }; });
};
// M8
FW.celular = function (el) {
  cena(el, [{ id: 'c', r: 'O velho vai para', op: ['a gaveta', 'outra pessoa', 'a coleta'] }, { id: 'n', r: 'troca a cada', a: 1, b: 6, v: 2, fmt: v => v + (v > 1 ? ' anos' : ' ano') }], s => { const n = Math.round(20 / s.n); let g = R(0, 0, 360, 180, '#F3F1EA', { r: 8 }) + T(12, 22, `Em 20 anos: ${n} celulares`, { a: 'start', fs: 14 }); for (let i = 0; i < n; i++) { const x = 14 + (i % 10) * 26, y = 36 + Math.floor(i / 10) * 44; g += R(x, y, 20, 36, '#2B3A5C', { s: nv, r: 4 }) + R(x + 2.5, y + 5, 15, 24, s.c == 1 ? '#A8E0B8' : s.c == 2 ? '#BFDDF0' : '#6B7690') + (s.c == 0 ? `<path d="M${x + 5} ${y + 8} l5 8 l-3 4 l6 8" fill="none" stroke="#fff"/>` : ''); } if (s.c == 0) g += R(284, 70, 66, 80, '#B5793C', { s: nv, w: 2, r: 4 }) + R(290, 78, 54, 28, '#D9A25B', { s: nv }) + C(317, 92, 3, nv) + R(290, 112, 54, 32, '#D9A25B', { s: nv }) + C(317, 128, 3, nv); if (s.c == 1) g += gente(302, 146, az, 2) + gente(334, 146, lr, 2); if (s.c == 2) g += R(290, 76, 54, 72, vd, { s: nv, w: 2, r: 5 }) + R(300, 88, 34, 6, nv, { r: 2 }) + T(317, 126, '♻', { fs: 26, c: '#fff' }); return { f: [360, 180, g], n: (s.n <= 2 ? 'Uma troca atrás da outra. Quantas foram porque o antigo <b>quebrou</b>?' : s.n <= 4 ? 'Menos minério, menos lixo. Uma bateria nova costuma resolver.' : 'Cada ano a mais de uso é um aparelho que não precisou nascer. Dependeu de você e de haver quem conserte.') + ' ' + ['Na gaveta, o ouro e o cobre dormem.', 'Mais uma vida para o aparelho. Apague os seus dados antes.', 'Os metais podem voltar à fábrica. Ligue para saber onde há coleta.'][s.c] }; });
};
