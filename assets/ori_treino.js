// Origami e Algoritmos: geradores de exercícios sorteados (origami/treino.html?l=<livro>&m=<módulo>).
const ORI_LIV = (() => {
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const E = a => a.slice().sort(() => Math.random() - .5);
  const fat = n => n <= 1 ? 1 : n * fat(n - 1);
  const ALG = [
    ['fazer um sanduíche', ['Pegue o pão', 'Abra o pão', 'Coloque o queijo', 'Feche o pão']],
    ['escovar os dentes', ['Molhe a escova', 'Ponha a pasta', 'Escove os dentes', 'Enxágue a boca']],
    ['plantar uma semente', ['Encha o vaso de terra', 'Faça um buraco', 'Coloque a semente', 'Regue']],
    ['fazer o copo de papel', ['Dobre o triângulo', 'Leve a ponta esquerda à borda', 'Leve a ponta direita à borda', 'Dobre a aba da frente']],
    ['fazer o cachorro', ['Dobre o triângulo', 'Dobre uma orelha', 'Dobre a outra orelha', 'Dobre o focinho']],
    ['mandar uma mensagem', ['Desbloqueie o celular', 'Abra o aplicativo', 'Escreva a mensagem', 'Toque em enviar']],
  ];
  const DEP = [
    ['calçar a meia', 'calçar o sapato', 'dependentes'], ['calçar o pé direito', 'calçar o pé esquerdo', 'independentes'],
    ['dobrar o triângulo', 'dobrar as orelhas do cachorro', 'dependentes'], ['dobrar a orelha esquerda', 'dobrar a orelha direita', 'independentes'],
    ['lavar o prato', 'secar o prato', 'dependentes'], ['regar a planta da sala', 'regar a planta da varanda', 'independentes'],
    ['dobrar o canto esquerdo do avião', 'dobrar o canto direito do avião', 'independentes'], ['vincar o centro do avião', 'levar o canto até o vinco', 'dependentes'],
    ['abrir a porta', 'entrar na sala', 'dependentes'], ['apontar o lápis azul', 'apontar o lápis vermelho', 'independentes'],
  ];
  const MOD = [['copo', 5, 4, 1, 0], ['cachorro', 4, 4, 0, 0], ['avião', 8, 5, 2, 1]];
  return {
    ori_a1: {
      T: ['O que é um algoritmo', 'Os símbolos dos diagramas', 'Copo, cachorro e avião', 'O primeiro fluxograma', 'A ordem importa', 'Ache o passo errado'],
      G: {
        1: () => {
          const t = R(0, 2);
          if (t == 0) {
            const [nome, ps] = P(ALG), certo = ps.join(' → '), e1 = E(ps).join(' → '), e2 = ps.slice().reverse().join(' → '), e3 = [ps[1], ps[0], ps[2], ps[3]].join(' → ');
            return { q: `Qual é a ordem certa do algoritmo para <b>${nome}</b>?`, opts: E([...new Set([certo, e1, e2, e3])]), a: certo, exp: `A ordem certa é ${certo}: cada passo usa o resultado do anterior.` };
          }
          if (t == 1) {
            const a = R(14, 30), b = a + R(4, 15) + R(0, 9) / 10, tira = Math.round((b - a) * 10) / 10;
            return { q: `Uma folha mede <b>${fmt(a)} cm</b> por <b>${fmt(b)} cm</b>. Com o algoritmo do papel quadrado, qual a largura da tira que sobra, em cm?`, a: tira, tol: .05, exp: `O quadrado tem o lado menor (${fmt(a)} cm). A tira: ${fmt(b)} − ${fmt(a)} = ${fmt(tira)} cm.` };
          }
          const it = P([['Os dentes limpos', 'saída'], ['A escova e a pasta', 'entrada'], ['O quadrado de papel', 'entrada'], ['O copo pronto', 'saída'], ['O bolo assado', 'saída'], ['A farinha e os ovos', 'entrada']]);
          return { q: `Num algoritmo, <b>${it[0].toLowerCase()}</b> são/é a entrada ou a saída?`, opts: ['entrada', 'saída'], a: it[1], exp: 'Entrada é o que o algoritmo recebe; saída é o que ele produz.' };
        },
        2: () => {
          const t = R(0, 2);
          if (t == 0) {
            const it = P([['linha tracejada', 'vale'], ['linha de traço e ponto', 'montanha'], ['o papel vem para a frente', 'vale'], ['o papel vai para trás', 'montanha'], ['a dobra fica como a letra V', 'vale'], ['a dobra fica como o topo de um telhado', 'montanha']]);
            return { q: `Que tipo de dobra é: <b>${it[0]}</b>?`, opts: ['vale', 'montanha'], a: it[1], exp: 'Vale: tracejada, o papel vem para a frente. Montanha: traço e ponto, o papel vai para trás.' };
          }
          if (t == 1) {
            const cores = P([['vermelho', 'branco'], ['azul', 'amarelo'], ['verde', 'branco'], ['roxo', 'laranja']]), cima = R(0, 1), tipo = P(['vale', 'vale', 'montanha']);
            const vis = tipo == 'vale' ? cores[1 - cima] : cores[cima];
            return { q: `O papel tem um lado <b>${cores[0]}</b> e o outro <b>${cores[1]}</b>, com o ${cores[cima]} para cima. Você faz uma dobra de <b>${tipo}</b> numa ponta. Olhando de frente, que cor tem a ponta dobrada?`, opts: [cores[0], cores[1]], a: vis,
              exp: tipo == 'vale' ? `Na dobra de vale, a ponta vira e cai pela frente, mostrando o lado de baixo (${cores[1 - cima]}).` : `Na dobra de montanha, a ponta vai para trás e some; de frente continua se vendo o ${cores[cima]}.` };
          }
          const d = R(2, 9);
          return { q: `Uma ponta está a <b>${d} cm</b> da linha de dobra. Depois da dobra, a quantos centímetros ela fica do lugar onde estava?`, a: 2 * d, exp: `A dobra é uma reflexão: a ponta fica a ${d} cm do outro lado. Total: ${d} + ${d} = ${2 * d} cm.` };
        },
        3: () => {
          const t = R(0, 2);
          if (t == 0) { const m = P(MOD); return { q: `Quantos passos tem o algoritmo do <b>${m[0]}</b>?`, a: m[1], exp: `O ${m[0]} tem ${m[1]} passos.` }; }
          if (t == 1) {
            const n = R(10, 35), a = P(MOD), b = P(MOD.filter(x => x != a));
            return { q: `Cada um dos <b>${n}</b> alunos faz um <b>${a[0]}</b> e um <b>${b[0]}</b>. Quantas dobras a turma faz?`, a: n * (a[1] + b[1]), exp: `${a[1]} + ${b[1]} = ${a[1] + b[1]} por aluno; ${n} × ${a[1] + b[1]} = ${n * (a[1] + b[1])}.` };
          }
          const m = P(MOD), seg = R(5, 20);
          return { q: `Cada passo do <b>${m[0]}</b> leva <b>${seg} s</b>. Quanto tempo leva o modelo inteiro, em segundos?`, a: m[1] * seg, exp: `${m[1]} passos × ${seg} s = ${m[1] * seg} s.` };
        },
        4: () => {
          const t = R(0, 2);
          if (t == 0) { const n = R(3, 14); return { q: `Um fluxograma tem <b>${n}</b> formas em fila, de INÍCIO a FIM. Quantas setas ele tem?`, a: n - 1, exp: `Entre duas formas vizinhas há uma seta: ${n} − 1 = ${n - 1}.` }; }
          if (t == 1) {
            const p = R(3, 12);
            return { q: `Um algoritmo de <b>${p}</b> passos vira fluxograma com INÍCIO, entrada, um retângulo por passo, saída e FIM. Quantas formas ele tem?`, a: p + 4, exp: `1 + 1 + ${p} + 1 + 1 = ${p + 4}.` };
          }
          const it = P([['INÍCIO', 'terminal'], ['FIM', 'terminal'], ['Dobre ao meio', 'retângulo'], ['Vire o papel', 'retângulo'], ['Pegue um quadrado (entrada)', 'paralelogramo'], ['Copo pronto (saída)', 'paralelogramo']]);
          return { q: `Em que forma vai <b>${it[0]}</b>?`, opts: ['terminal', 'retângulo', 'paralelogramo'], a: it[1], exp: 'Terminal: início e fim. Retângulo: uma ação. Paralelogramo: entrada e saída.' };
        },
        5: () => {
          const t = R(0, 2);
          if (t == 0) { const d = P(DEP); return { q: `"<b>${d[0]}</b>" e "<b>${d[1]}</b>" são passos dependentes ou independentes?`, opts: ['dependentes', 'independentes'], a: d[2], exp: d[2] == 'dependentes' ? 'Um precisa do resultado do outro: a ordem é obrigatória.' : 'Um não mexe no que o outro usa: a ordem tanto faz.' }; }
          if (t == 1) { const n = R(2, 6); return { q: `De quantas ordens diferentes dá para fazer <b>${n}</b> passos independentes?`, a: fat(n), exp: `${[...Array(n).keys()].map(i => n - i).join(' × ')} = ${fmt(fat(n))}.` }; }
          const s = R(5, 15), n = R(10, 40);
          return { q: `Dobrar cada orelha leva <b>${s} s</b>. Duas pessoas dobram as orelhas ao mesmo tempo. Quantos segundos se economizam em <b>${n}</b> cachorros?`, a: s * n, exp: `Sozinho: ${2 * s} s; em dupla: ${s} s. Economia: ${s} × ${n} = ${s * n} s.` };
        },
        6: () => {
          const t = R(0, 2);
          if (t == 0) { const k = R(3, 7), N = 2 ** k; return { q: `Um algoritmo tem <b>${N}</b> passos e um deles está errado. Conferindo sempre na metade, quantas conferências bastam para achar o erro?`, a: k, exp: `${[...Array(k + 1).keys()].map(i => N / 2 ** i).join(' → ')}: ${k} divisões.` }; }
          if (t == 1) { const n = R(6, 15), c = R(2, n - 2); return { q: `Num algoritmo de ${n} passos, o modelo estava certo até o passo <b>${c}</b> e errado logo depois. Em qual passo está o erro?`, a: c + 1, exp: `É o primeiro passo depois do último certo: ${c + 1}.` }; }
          const it = P([['trocou vale por montanha', 'a dobra vai para o lado errado'], ['trocou dois passos dependentes de lugar', 'a ordem ficou errada'], ['apagou um passo', 'falta uma instrução'], ['escreveu "dobre o canto" sem dizer qual', 'a instrução não está clara']]);
          return { q: `Um colega <b>${it[0]}</b>. Que tipo de erro é esse?`, opts: E(['a dobra vai para o lado errado', 'a ordem ficou errada', 'falta uma instrução', 'a instrução não está clara']), a: it[1], exp: `Quando alguém ${it[0]}, ${it[1]}.` };
        },
      },
    },
    ori_a2: {
      T: ['O losango do sim ou não', 'Bases como blocos prontos', 'Gato, cachorro e raposa', 'Um fluxograma, dois modelos', 'Dobrar sem ver'],
      G: {
        1: () => {
          const t = R(0, 2);
          if (t == 0) {
            const d = P([2, 2, 3, 5]), n = R(11, 99), q = Math.floor(n / d), r = n % d;
            const nome = d == 2 ? 'par' : 'múltiplo de ' + d;
            return { q: `O algoritmo divide <b>${n}</b> por <b>${d}</b> e pergunta: "o resto é 0?". Qual é a resposta?`, opts: ['sim', 'não'], a: r == 0 ? 'sim' : 'não',
              exp: `${d} × ${q} = ${d * q}; ${n} − ${d * q} = ${r}. O resto é ${r}: ${r == 0 ? 'sim, é ' + nome : 'não, não é ' + nome}.` };
          }
          if (t == 1) {
            const it = P([['O papel é quadrado?', 'serve'], ['A ponta chegou ao centro?', 'serve'], ['Quantas dobras faltam?', 'não serve'], ['Que cor é o papel?', 'não serve'],
              ['O número é par?', 'serve'], ['Qual é o maior lado?', 'não serve'], ['Está chovendo?', 'serve'], ['Quanto mede a borda?', 'não serve']]);
            return { q: `A pergunta "<b>${it[0]}</b>" serve para um losango de decisão?`, opts: ['serve', 'não serve'], a: it[1],
              exp: it[1] == 'serve' ? 'Tem resposta sim ou não.' : 'A resposta não é sim ou não: troque por uma pergunta de sim ou não.' };
          }
          const a = R(10, 30), b = P([a, a, a + R(1, 9)]);
          return { q: `Uma folha mede <b>${a} cm</b> por <b>${b} cm</b>. No fluxograma "É quadrada?", ela passa pelo bloco "Faça o quadrado"?`, opts: ['sim', 'não'], a: a == b ? 'não' : 'sim',
            exp: a == b ? 'Os lados são iguais: a folha já é quadrada e segue direto.' : 'Os lados são diferentes: a resposta a "É quadrada?" é não, e ela faz o quadrado.' };
        },
        2: () => {
          const t = R(0, 2);
          if (t == 0) {
            const l = R(6, 24), ar = l * l, b = P(['do livro', 'do armário', 'do bolo']);
            return { q: `Um quadrado tem <b>${l} cm</b> de lado. Depois da base <b>${b}</b>, qual é a área que se vê, em cm²?`, a: ar / 2, tol: .05,
              exp: `Área do quadrado: ${l} × ${l} = ${ar} cm². A base ${b} deixa à vista a metade: ${ar} ÷ 2 = ${fmt(ar / 2)} cm².` };
          }
          if (t == 1) {
            const BS = [['do livro', 1], ['do triângulo', 1], ['do armário', 3], ['do bolo', 6]], b = P(BS), n = R(2, 6);
            return { q: `Um fluxograma usa o bloco pronto "Base <b>${b[0]}</b>" <b>${n}</b> vezes. Quantos passos de verdade esses blocos mandam fazer?`, a: b[1] * n,
              exp: `A base ${b[0]} tem ${b[1]} passo(s). ${n} × ${b[1]} = ${b[1] * n}.` };
          }
          const k = R(1, 3), den = 2 ** k;
          return { q: `Você faz a base do bolo <b>${k}</b> vez(es) seguidas, sempre com o resultado anterior. Que fração da área original fica à vista? (Responda o denominador: 1/?)`, a: den,
            exp: `Cada base do bolo deixa a metade: ${Array(k).fill('1/2').join(' × ')} = 1/${den}.` };
        },
        3: () => {
          const B = [['gato', 4, 'para cima', 'tem'], ['cachorro', 4, 'para baixo', 'tem'], ['raposa', 3, 'largas, para cima', 'não tem']];
          const t = R(0, 2);
          if (t == 0) { const b = P(B); return { q: `Quantos passos tem o algoritmo da <b>${b[0]}</b>?`.replace('da <b>gato', 'do <b>gato').replace('da <b>cachorro', 'do <b>cachorro'), a: b[1], exp: `${b[0]}: ${b[1]} passos.` }; }
          if (t == 1) {
            const ns = B.map(b => R(0, 5)), tot = ns.reduce((s, n, i) => s + n * B[i][1], 0);
            return { q: `Você vai dobrar <b>${ns[0]}</b> gato(s), <b>${ns[1]}</b> cachorro(s) e <b>${ns[2]}</b> raposa(s). Quantos passos ao todo?`, a: tot,
              exp: `${ns[0]} × 4 + ${ns[1]} × 4 + ${ns[2]} × 3 = ${ns[0] * 4} + ${ns[1] * 4} + ${ns[2] * 3} = ${tot}.` };
          }
          const d = R(2, 9);
          return { q: `A ponta de uma orelha ficou a <b>${d} cm</b> da linha do meio. Pela simetria, qual é a distância entre as pontas das duas orelhas, em cm?`, a: 2 * d,
            exp: `A outra ponta fica a ${d} cm do outro lado: ${d} + ${d} = ${2 * d} cm.` };
        },
        4: () => {
          const t = R(0, 2);
          if (t == 0) {
            const it = P([['não, não', 'gato'], ['sim', 'raposa'], ['não, sim', 'cachorro']]);
            return { q: `No fluxograma "Gato, cachorro ou raposa?", as respostas são <b>${it[0]}</b>. Que bicho sai?`, opts: ['gato', 'cachorro', 'raposa'], a: it[1],
              exp: 'Primeiro "É raposa?"; se não, "É cachorro?"; se não de novo, é o gato.' };
          }
          if (t == 1) {
            const k = R(2, 7);
            return { q: `Um fluxograma tem <b>${k}</b> perguntas em cadeia, e em cada uma o "sim" termina o caminho. Quantos caminhos ele tem?`, a: k + 1,
              exp: `Um caminho para cada "sim" (${k}) e mais um para o "não" da última: ${k} + 1 = ${k + 1}.` };
          }
          const b = P([['gato', 4, 2], ['cachorro', 4, 2], ['raposa', 3, 1]]);
          return { q: `No fluxograma dos três bichos, quantas perguntas o computador faz no caminho do <b>${b[0]}</b>?`.replace('do <b>raposa', 'da <b>raposa'), a: b[2],
            exp: b[0] == 'raposa' ? 'Só "É raposa?": 1 pergunta.' : '"É raposa?" e "É cachorro?": 2 perguntas.' };
        },
        5: () => {
          const t = R(0, 2);
          if (t == 0) {
            const n = R(1, 5);
            return { q: `No fluxograma "Dobrar e conferir", a resposta foi "não" <b>${n}</b> vez(es) e depois "sim". Quantas vezes a dobra foi feita?`, a: n + 1,
              exp: `Cada resposta vem depois de uma dobra: ${n} "não" + 1 "sim" = ${n + 1}.` };
          }
          if (t == 1) {
            const it = P([['Dobre a ponta.', 'falta dizer qual ponta'], ['Leve o canto de cima, à direita, até o centro.', 'está clara'],
              ['Dobre para trás.', 'falta dizer o que dobrar'], ['Leve a ponta de baixo até a ponta de cima.', 'está clara'], ['Dobre a aba.', 'falta dizer qual aba']]);
            return { q: `A instrução "<b>${it[0]}</b>" está clara?`, opts: E(['está clara', 'falta dizer qual ponta', 'falta dizer o que dobrar', 'falta dizer qual aba']), a: it[1],
              exp: it[1] == 'está clara' ? 'Diz qual parte, até onde e para que lado.' : 'Uma boa instrução diz qual parte, até onde e para que lado.' };
          }
          const n = R(3, 8), c = R(1, n - 1);
          return { q: `Um algoritmo de <b>${n}</b> instruções precisou de <b>${c}</b> conserto(s). Que fração das instruções foi consertada? (Responda em decimal.)`, a: c / n, tol: .01,
            exp: `${c}/${n} = ${fmt(Math.round(c / n * 100) / 100)}.` };
        },
      },
    },
    ori_a3: {
      T: ['Repita nos 4 cantos', 'Contando as voltas', 'Quando parar?', 'O come-come em fluxograma', 'Projeto: o seu modelo'],
      G: {
        1: () => {
          const t = R(0, 2);
          if (t == 0) { const v = R(2, 9), k = R(1, 4); return { q: `"Repita <b>${v}</b> vezes" tem <b>${k}</b> instrução(ões) no corpo. Quantas instruções são executadas?`, a: v * k, exp: `${v} voltas × ${k} = ${v * k}.` }; }
          if (t == 1) { const d = P([2, 3, 4, 5, 6, 8, 10, 12]); return { q: `A cada repetição o papel gira <b>1/${d}</b> de volta. Quantas repetições até ele voltar à posição do começo?`, a: d, exp: `${d} × 1/${d} = 1 volta inteira.` }; }
          const v = R(2, 8), k = R(1, 4);
          return { q: `Um algoritmo tem "Repita ${v} vezes:" com ${k} instrução(ões) no corpo. Quantas linhas ele ocupa escrito, contando a linha do "Repita"?`, a: k + 1, exp: `1 linha do "Repita" + ${k} do corpo = ${k + 1}. (O número de voltas não muda o tamanho do texto.)` };
        },
        2: () => {
          const t = R(0, 2);
          if (t == 0) { const c = R(0, 30), s = R(1, 5); return { q: `c vale <b>${c}</b>. Depois de "c ← c + ${s}", quanto vale c?`, a: c + s, exp: `${c} + ${s} = ${c + s}.` }; }
          if (t == 1) { const L = R(2, 12); return { q: `Um laço começa com c ← 0, faz c ← c + 1 em cada volta e repete enquanto "c < ${L}?" responder sim. Quantas voltas?`, a: L, exp: `c vale 1, 2, ..., ${L}; quando c = ${L}, "${L} < ${L}" é falso. ${L} voltas.` }; }
          const s = R(2, 5), L = s * R(2, 6);
          return { q: `Um laço começa com c ← 0, faz c ← c + ${s} e para quando "c < ${L}?" responde não. Quantas voltas?`, a: L / s,
            exp: `c vale ${[...Array(L / s).keys()].map(i => (i + 1) * s).join(', ')}. Em ${L} o laço para: ${L / s} voltas.` };
        },
        3: () => {
          const t = R(0, 2);
          if (t == 0) { const k = R(2, 7), Lc = 2 ** k; return { q: `Uma tira de <b>${Lc} cm</b> é dobrada ao meio enquanto tiver mais de 1 cm. Quantas dobras?`, a: k, exp: `${[...Array(k + 1).keys()].map(i => Lc / 2 ** i).join(' → ')}: ${k} dobras.` }; }
          if (t == 1) { const n = R(2, 10); return { q: `Quantas camadas há depois de <b>${n}</b> dobras ao meio?`, a: 2 ** n, exp: `2 multiplicado por ele mesmo ${n} vezes: ${2 ** n}.` }; }
          const n = R(3, 10);
          return { q: `Uma folha tem 0,1 mm de espessura. Depois de <b>${n}</b> dobras ao meio, qual a espessura da pilha, em mm?`, a: 2 ** n / 10, tol: .05,
            exp: `${2 ** n} camadas × 0,1 mm = ${fmt(2 ** n / 10)} mm.` };
        },
        4: () => {
          const t = R(0, 2);
          if (t == 0) {
            const cor = P(['AZUL', 'ROXO', 'VERDE', 'ROSA', 'AMARELO', 'LARANJA', 'BRANCO', 'PRETO', 'CINZA']);
            return { q: `No jogo do come-come, o colega escolhe <b>${cor}</b>. Quantos movimentos de abrir e fechar você faz?`, a: cor.length, exp: `${cor.split('').join(', ')}: ${cor.length} letras.` };
          }
          if (t == 1) { const a = R(2, 6), b = R(2, 6); return { q: `Um laço de fora repete <b>${a}</b> vezes e, dentro dele, outro laço repete <b>${b}</b> vezes. Quantas vezes o corpo de dentro é executado?`, a: a * b, exp: `${a} × ${b} = ${a * b}.` }; }
          const n = R(3, 9);
          return { q: `Você faz <b>${n}</b> movimentos de abrir e fechar, começando fechado. O come-come termina aberto ou fechado?`, opts: ['aberto', 'fechado'], a: n % 2 ? 'aberto' : 'fechado',
            exp: `Os movimentos se alternam: com um número ${n % 2 ? 'ímpar' : 'par'} (${n}), termina ${n % 2 ? 'aberto' : 'fechado'}.` };
        },
        5: () => {
          const t = R(0, 2);
          if (t == 0) { const a = R(1, 5), v = R(2, 6), k = R(1, 4); return { q: `Um algoritmo tem <b>${a}</b> dobra(s) antes de um laço de <b>${v}</b> voltas com <b>${k}</b> dobra(s) em cada volta. Quantas dobras ao todo?`, a: a + v * k, exp: `${a} + ${v} × ${k} = ${a} + ${v * k} = ${a + v * k}.` }; }
          if (t == 1) {
            const it = P([['retângulos em fila, ligados por setas', 'sequência'], ['losango com duas saídas que seguem em frente', 'decisão'], ['losango com uma seta que volta para cima', 'repetição']]);
            return { q: `Que estrutura é: <b>${it[0]}</b>?`, opts: ['sequência', 'decisão', 'repetição'], a: it[1], exp: 'Sequência, decisão e repetição formam qualquer algoritmo.' };
          }
          const v1 = R(2, 5), k1 = R(1, 3), v2 = R(2, 5), k2 = R(1, 3), s = v1 * k1, n = v2 * k2;
          return { q: `No caminho "sim" o laço dá ${v1} voltas com ${k1} dobra(s); no "não", ${v2} voltas com ${k2} dobra(s). Quantas dobras o caminho "sim" tem a mais que o "não"? (Pode ser negativo.)`, a: s - n,
            exp: `Sim: ${v1} × ${k1} = ${s}. Não: ${v2} × ${k2} = ${n}. Diferença: ${s} − ${n} = ${s - n}.` };
        },
      },
    },
    ori_a4: {
      N: 'Seção',
      T: ['Ligue o passo ao desenho', 'Complete o fluxograma', 'Corrija o algoritmo', 'Do diagrama ao fluxograma', 'Do fluxograma ao modelo', 'Desafios da turma'],
      G: {
        1: () => {
          const t = R(0, 2);
          if (t == 0) {
            const [nome, ps] = P(ALG), L = 'ABCD', emb = E(ps), k = R(0, 3);
            const lista = emb.map((p, i) => `${L[i]}: ${p}`).join('; ');
            return { q: `Os desenhos do algoritmo para <b>${nome}</b> foram embaralhados. ${lista}. Que letra é o passo <b>${k + 1}</b>?`, opts: [...L], a: L[emb.indexOf(ps[k])],
              exp: `A ordem certa é ${ps.join(' → ')}. O passo ${k + 1} é "${ps[k]}", que está na letra ${L[emb.indexOf(ps[k])]}.` };
          }
          if (t == 1) { const n = R(3, 6); return { q: `Uma cartela tem <b>${n}</b> desenhos embaralhados. De quantas ordens diferentes eles podem estar?`, a: fat(n), exp: `${[...Array(n).keys()].map(i => n - i).join(' × ')} = ${fmt(fat(n))}. Só uma delas é a certa.` }; }
          const n = R(4, 9), k = R(2, n);
          return { q: `Um diagrama tem <b>${n}</b> desenhos: o primeiro é o papel inteiro e cada um dos outros mostra o resultado de uma dobra. O desenho <b>${k}</b> mostra o papel depois de quantas dobras?`, a: k - 1,
            exp: `O desenho 1 tem 0 dobras; cada desenho seguinte soma uma. Desenho ${k}: ${k} − 1 = ${k - 1} dobras.` };
        },
        2: () => {
          const t = R(0, 2);
          if (t == 0) {
            const it = P([['"Está chovendo?"', 'losango'], ['"Dobre ao meio"', 'retângulo'], ['"Escreva: par"', 'paralelogramo'], ['"FIM"', 'terminal'], ['"c ← c + 1"', 'retângulo'], ['"c < 4?"', 'losango'], ['"Leia o número n"', 'paralelogramo'], ['"INÍCIO"', 'terminal']]);
            return { q: `Um quadro vazio do fluxograma deve receber <b>${it[0]}</b>. Que forma ele tem?`, opts: ['terminal', 'retângulo', 'paralelogramo', 'losango'], a: it[1], exp: 'Terminal: início e fim. Retângulo: ação. Paralelogramo: entrada ou saída. Losango: pergunta.' };
          }
          if (t == 1) {
            const L = R(2, 9);
            return { q: `Num laço, c começa em 0, o corpo faz c ← c + 1, e o losango vazio deve fazer o laço dar <b>${L}</b> voltas. Que número vai em "c < __?"`, a: L,
              exp: `c vale 1, 2, ..., ${L}. Quando c = ${L}, "${L} < ${L}?" responde não e o laço para: ${L} voltas.` };
          }
          const n = R(2, 9), r = n % 2;
          return { q: `No fluxograma do par ou ímpar, o quadro vazio do caminho "não" ficou em branco. Se n = <b>${n}</b>, o algoritmo passa por ele?`, opts: ['sim', 'não'], a: r ? 'sim' : 'não',
            exp: `${n} ÷ 2 deixa resto ${r}. ${r ? 'O resto não é 0, então segue pelo "não" e passa pelo quadro (que deveria dizer "Escreva: ímpar").' : 'O resto é 0, então segue pelo "sim" e não passa pelo quadro.'}` };
        },
        3: () => {
          const t = R(0, 2);
          if (t == 0) {
            const L = R(2, 6), d = P([-1, 1]);
            return { q: `Para dar <b>${L}</b> voltas (c começa em 0 e c ← c + 1 a cada volta), alguém escreveu o losango "c < ${L + d}?". Quantas voltas o laço dá de verdade?`, a: L + d,
              exp: `Com "c < ${L + d}?", o laço para quando c = ${L + d}: ${L + d} voltas. ${d > 0 ? 'Uma a mais' : 'Uma a menos'} do que o pedido. O certo é "c < ${L}?".` };
          }
          if (t == 1) {
            const it = P([['o laço não tem "c ← c + 1"', 'o laço nunca para'], ['o losango tem só uma saída', 'a decisão não tem os dois caminhos'], ['o algoritmo não tem FIM', 'não se sabe quando termina'], ['a seta do "sim" volta para antes de "c ← 0"', 'o contador é zerado a cada volta']]);
            return { q: `Num fluxograma, <b>${it[0]}</b>. Que problema isso causa?`, opts: E(['o laço nunca para', 'a decisão não tem os dois caminhos', 'não se sabe quando termina', 'o contador é zerado a cada volta']), a: it[1], exp: `Quando ${it[0]}, ${it[1]}.` };
          }
          const n = R(6, 14), c = R(2, n - 2);
          return { q: `Testando um algoritmo de <b>${n}</b> passos, o modelo estava certo depois do passo ${c} e errado depois do passo ${c + 1}. Qual passo precisa ser consertado?`, a: c + 1, exp: `O erro aparece logo no passo seguinte ao último certo: passo ${c + 1}.` };
        },
        4: () => {
          const t = R(0, 2);
          if (t == 0) { const m = P(MOD); return { q: `O diagrama do <b>${m[0]}</b> tem ${m[1]} passos. No fluxograma, com INÍCIO, entrada, um retângulo por passo, saída e FIM, quantas formas há?`, a: m[1] + 4, exp: `1 + 1 + ${m[1]} + 1 + 1 = ${m[1] + 4}.` }; }
          if (t == 1) {
            const v = R(2, 6), k = R(1, 3);
            return { q: `Um diagrama mostra a mesma dobra em <b>${v}</b> cantos, com ${k} desenho(s) por canto. Escrito como laço, quantos retângulos o corpo do laço tem?`, a: k,
              exp: `O laço escreve o corpo uma vez só (${k} ação(ões)) e repete ${v} vezes. O diagrama precisava de ${v} × ${k} = ${v * k} desenhos.` };
          }
          const it = P([['linha tracejada com seta', 'retângulo'], ['"repita nos 4 cantos"', 'losango'], ['"se o lado de cor estiver para cima"', 'losango'], ['o modelo pronto', 'paralelogramo'], ['o quadrado de papel do começo', 'paralelogramo']]);
          return { q: `Passando o diagrama para fluxograma, <b>${it[0]}</b> vira que forma?`, opts: ['retângulo', 'paralelogramo', 'losango'], a: it[1], exp: 'Cada dobra vira um retângulo; entrada e saída, paralelogramo; pergunta e repetição pedem um losango.' };
        },
        5: () => {
          const t = R(0, 2);
          if (t == 0) {
            const b = P(['gato', 'cachorro', 'raposa']);
            const r = { gato: ['não', 'não'], cachorro: ['não', 'sim'], raposa: ['sim', '—'] }[b];
            const per = R(0, 1);
            if (b == 'raposa' && per == 1) return { q: `No fluxograma "Gato, cachorro ou raposa?", quem escolheu <b>raposa</b> chega a responder "É cachorro?"?`, opts: ['sim', 'não'], a: 'não', exp: 'A primeira pergunta é "É raposa?". Com sim, o caminho vai direto para as orelhas de raposa e pula a segunda pergunta.' };
            const pq = per == 0 ? 'É raposa?' : 'É cachorro?';
            return { q: `No fluxograma "Gato, cachorro ou raposa?", quem quer um <b>${b}</b> responde o quê em "${pq}"?`, opts: ['sim', 'não'], a: r[per],
              exp: 'Raposa: sim na primeira. Cachorro: não, depois sim. Gato: não e não.' };
          }
          if (t == 1) {
            const p = R(2, 4);
            return { q: `Um fluxograma tem <b>${p}</b> perguntas de sim ou não em cadeia, e cada "sim" leva a um modelo diferente. Quantos modelos ele pode dar?`, a: p + 1,
              exp: `Cada pergunta tem um modelo no "sim"; o último "não" dá mais um. ${p} + 1 = ${p + 1}.` };
          }
          const n = R(3, 9);
          return { q: `No jogo do come-come, n começa em <b>${n}</b> e a cada movimento n ← n − 1. Quantas vezes o losango "n > 0?" responde sim?`, a: n,
            exp: `n vale ${[...Array(n).keys()].map(i => n - 1 - i).join(', ')} depois de cada movimento. Responde sim enquanto n > 0: ${n} vezes (a última resposta, com n = 0, é não).` };
        },
        6: () => {
          const t = R(0, 2);
          if (t == 0) { const a = R(15, 35), m = P(MOD); return { q: `Cada um dos <b>${a}</b> alunos faz um <b>${m[0]}</b> seguindo o fluxograma. Quantas dobras a turma faz?`, a: a * m[1], exp: `${m[1]} passos × ${a} alunos = ${a * m[1]}.` }; }
          if (t == 1) {
            const g = R(3, 8), v = R(2, 4);
            return { q: `Um laço de fora passa por <b>${g}</b> grupos e, em cada grupo, um laço de dentro faz <b>${v}</b> modelos. Quantos modelos ao todo?`, a: g * v, exp: `${g} × ${v} = ${g * v}.` };
          }
          const n = R(12, 36), k = P([2, 3, 4, 6].filter(x => n % x == 0).concat([2]));
          return { q: `A turma tem <b>${n}</b> alunos. Um fluxograma divide a turma em grupos de <b>${k}</b>, repetindo até não sobrar ninguém. Quantas voltas o laço dá?`, a: Math.ceil(n / k),
            exp: n % k == 0 ? `${n} ÷ ${k} = ${n / k} grupos: ${n / k} voltas.` : `${n} ÷ ${k} = ${Math.floor(n / k)}, com resto ${n % k}: o último grupo fica menor. ${Math.ceil(n / k)} voltas.` };
        },
      },
    },
    ori_b1: {
      T: ['Entrada, processo e saída', 'A notação completa', 'Fluxograma e pseudocódigo', 'Depuração', 'Menos passos, mesmo modelo'],
      G: {
        1: () => {
          const t = R(0, 2);
          if (t == 0) {
            let a = R(10, 40), b = R(10, 40); if (R(0, 3) == 0) b = a;
            const lado = Math.min(a, b), tira = Math.abs(a - b);
            return { q: `No algoritmo "papel quadrado", a entrada é a = <b>${a}</b> e b = <b>${b}</b> (em cm). Qual a largura da tira que sobra, em cm?`, a: tira,
              exp: `a &lt; b é ${a < b ? 'verdadeiro' : 'falso'}: lado ← ${lado} e tira ← ${Math.max(a, b)} − ${lado} = ${tira}.${tira == 0 ? ' A folha já era quadrada.' : ''}` };
          }
          if (t == 1) {
            const it = P([['quantidade de folhas', 'inteiro'], ['lado do papel, 15,5 cm', 'real'], ['cor do papel', 'texto'], ['"o papel é quadrado?"', 'lógico'], ['número de dobras', 'inteiro'], ['nome do modelo', 'texto'], ['área de 112,5 cm²', 'real'], ['"a dobra é de vale?"', 'lógico']]);
            return { q: `Qual é o tipo de dado de: <b>${it[0]}</b>?`, opts: ['inteiro', 'real', 'texto', 'lógico'], a: it[1], exp: 'Inteiro: sem vírgula. Real: com vírgula. Texto: palavras. Lógico: verdadeiro ou falso.' };
          }
          const L = 2 * R(4, 15), k = R(1, 3), A0 = L * L;
          return { q: `Um quadrado de <b>${L} cm</b> de lado é dobrado ao meio <b>${k}</b> vez(es). Qual a área visível no fim, em cm²?`, a: A0 / 2 ** k, tol: .01,
            exp: `${L} × ${L} = ${A0} cm². ${[...Array(k).keys()].map(i => fmt(A0 / 2 ** i) + ' ÷ 2 = ' + fmt(A0 / 2 ** (i + 1))).join('; ')}.` };
        },
        2: () => {
          const t = R(0, 2);
          if (t == 0) { const x = R(0, 4), y = R(0, 4); return { q: `No quadrado de cantos (0, 0) e (4, 4), o ponto (<b>${x}</b>, <b>${y}</b>) é refletido na reta x = 2. Qual é o novo x?`, a: 4 - x, exp: `(x, y) → (4 − x, y): 4 − ${x} = ${4 - x}. O y continua ${y}.` }; }
          if (t == 1) { const x = R(0, 4), y = R(0, 4); return { q: `O ponto (<b>${x}</b>, <b>${y}</b>) é refletido na diagonal y = x. Qual é o novo x?`, a: y, exp: `As coordenadas trocam: (${x}, ${y}) → (${y}, ${x}).` }; }
          const k = R(1, 6);
          return { q: `Uma seta de repetir tem <b>${k}</b> tracinho(s) na cauda. Quantas vezes, ao todo, a dobra é feita?`, a: k + 1, exp: `A dobra mostrada (1) mais ${k} repetição(ões): ${k + 1}.` };
        },
        3: () => {
          const t = R(0, 2);
          if (t == 0) { const A = 25 * 2 ** R(2, 5), n = R(1, 5); return { q: `Algoritmo "área visível": entrada A = <b>${A}</b> e n = <b>${n}</b>. Qual a saída?`, a: A / 2 ** n, tol: .01,
            exp: `${[...Array(n + 1).keys()].map(i => fmt(A / 2 ** i)).join(' → ')}.` }; }
          if (t == 1) {
            const c0 = R(1, 3), m = R(2, 3), L = R(20, 120); let c = c0, v = 0; const vs = [c];
            while (c < L) { c *= m; v++; vs.push(c); }
            return { q: `c ← ${c0}; faça: c ← c × ${m}; enquanto c &lt; ${L}. Quantas voltas o laço dá?`, a: v, exp: `c: ${vs.join(' → ')}. ${vs[vs.length - 1]} &lt; ${L} é falso: ${v} voltas.` };
          }
          const it = P([['início ... fim', 'terminal'], ['entrada: ...', 'paralelogramo'], ['c ← c + 1', 'retângulo'], ['se ... então ... senão ... fim-se', 'losango'], ['saída: ...', 'paralelogramo'], ['faça ... enquanto ...', 'losango']]);
          return { q: `No fluxograma, que forma corresponde a "<b>${it[0]}</b>"?`, opts: ['terminal', 'paralelogramo', 'retângulo', 'losango'], a: it[1], exp: 'Terminal: início e fim. Paralelogramo: entrada e saída. Retângulo: ação. Losango: decisão ou condição do laço.' };
        },
        4: () => {
          const t = R(0, 2);
          if (t == 0) { const k = R(3, 8); return { q: `Com a busca pela metade, quantas conferências bastam num algoritmo de <b>${2 ** k}</b> passos?`, a: k, exp: `${[...Array(k + 1).keys()].map(i => 2 ** (k - i)).join(' → ')}: ${k} divisões por 2.` }; }
          if (t == 1) {
            const L = R(3, 8), op = P(['<', '<=']), v = op == '<' ? L : L + 1;
            return { q: `c ← 0; faça: dobre um canto; c ← c + 1; enquanto c ${op == '<' ? '&lt;' : '≤'} ${L}. Quantas voltas?`, a: v,
              exp: `Depois da volta k, c = k. O laço para quando "c ${op == '<' ? '&lt;' : '≤'} ${L}" fica falso: c = ${v}. ${v} voltas.${op == '<=' ? ' Com ≤ há uma volta a mais do que com &lt;.' : ''}` };
          }
          const it = P([['uma linha de montanha onde devia ser vale', 'notação'], ['dobrar as orelhas antes do triângulo', 'ordem'], ['"dobre a ponta" sem dizer qual', 'ambiguidade'], ['"c ≤ 4" no lugar de "c &lt; 4"', 'limite'], ['esquecer "c ← c + 1" no laço', 'atualização']]);
          return { q: `Que tipo de erro é: <b>${it[0]}</b>?`, opts: ['notação', 'ordem', 'ambiguidade', 'limite', 'atualização'], a: it[1], exp: `É um erro de ${it[1]}.` };
        },
        5: () => {
          const t = R(0, 2);
          if (t == 0) { const g = [...Array(R(2, 5))].map(() => P([90, 180, 270])), s = g.reduce((a, b) => a + b, 0);
            return { q: `Gire ${g.map(x => x + '°').join(', ')}. A que giro único (entre 0° e 359°) isso equivale?`, a: s % 360, exp: `${g.join(' + ')} = ${s}°; tirando voltas inteiras de 360°: ${s % 360}°.` }; }
          if (t == 1) { const n = R(2, 15); return { q: `O papel é virado <b>${n}</b> vezes seguidas. Que lado fica para cima?`, opts: ['o mesmo do começo', 'o verso'], a: n % 2 ? 'o verso' : 'o mesmo do começo',
            exp: `${n} é ${n % 2 ? 'ímpar: sobra uma virada' : 'par: as viradas se anulam em pares'}.` }; }
          const a = R(10, 16), b = R(5, a - 2), s = R(4, 8), n = R(20, 35);
          return { q: `Cada ação leva <b>${s} s</b>. Uma turma de <b>${n}</b> alunos troca um algoritmo de ${a} ações por um de ${b}. Quantos segundos a turma economiza?`, a: (a - b) * s * n,
            exp: `Por aluno: (${a} − ${b}) × ${s} = ${(a - b) * s} s. Turma: ${(a - b) * s} × ${n} = ${(a - b) * s * n} s.` };
        },
      },
    },
    ori_b2: {
      T: ['Condicionais encadeadas', 'Bases como sub-rotinas', 'Laços com contador', 'Avião e planador', 'Modular: o cubo de 6 peças'],
      G: {
        1: () => {
          const t = R(0, 2);
          if (t == 0) { const k = R(2, 7); return { q: `Uma cadeia tem <b>${k}</b> perguntas de sim ou não, e cada "sim" termina o caminho. Quantas saídas?`, a: k + 1, exp: `Uma saída para cada "sim" (${k}) e uma para o último "não": ${k} + 1 = ${k + 1}.` }; }
          if (t == 1) { const k = R(2, 7); return { q: `<b>${k}</b> perguntas em sequência: as duas respostas de cada uma levam à próxima. Quantos caminhos?`, a: 2 ** k, exp: `${Array(k).fill(2).join(' × ')} = ${2 ** k}.` }; }
          const A = R(0, 1) == 1, B = R(0, 1) == 1, op = P(['e', 'ou']), v = op == 'e' ? A && B : A || B, s = x => x ? 'verdadeiro' : 'falso';
          return { q: `A = <b>${s(A)}</b> e B = <b>${s(B)}</b>. Quanto vale "A <b>${op}</b> B"?`, opts: ['verdadeiro', 'falso'], a: s(v),
            exp: op == 'e' ? '"A e B" só é verdadeiro quando as duas são verdadeiras.' : '"A ou B" é verdadeiro quando pelo menos uma é verdadeira.' };
        },
        2: () => {
          const t = R(0, 2);
          if (t == 0) { const L = 2 * R(5, 20), n = R(1, 3), A = L * L; return { q: `Um quadrado de <b>${L} cm</b> passa por <b>${n}</b> base(s) do bolo seguidas. Qual a área visível, em cm²?`, a: A / 2 ** n, tol: .01,
            exp: `${L} × ${L} = ${A}. Cada base divide por 2: ${[...Array(n + 1).keys()].map(i => fmt(A / 2 ** i)).join(' → ')}.` }; }
          if (t == 1) { const n = R(2, 5), d = 25 * 2 ** R(3, 6); return { q: `A função metade(x) devolve x ÷ 2. Quanto vale metade aplicada <b>${n}</b> vezes a <b>${d}</b>?`, a: d / 2 ** n, tol: .01,
            exp: `${[...Array(n + 1).keys()].map(i => fmt(d / 2 ** i)).join(' → ')}.` }; }
          const ps = R(3, 8), ch = R(2, 5), ex = R(0, 4);
          return { q: `Uma sub-rotina tem <b>${ps}</b> passos e é chamada <b>${ch}</b> vezes. O algoritmo tem mais <b>${ex}</b> passos fora dela. Quantos passos são executados?`, a: ps * ch + ex,
            exp: `${ps} × ${ch} + ${ex} = ${ps * ch} + ${ex} = ${ps * ch + ex}.` };
        },
        3: () => {
          const t = R(0, 2);
          if (t == 0) { const n = R(3, 30); return { q: `Quanto é 1 + 2 + 3 + ... + <b>${n}</b>?`, a: n * (n + 1) / 2, exp: `${n} × ${n + 1} = ${n * (n + 1)}; ${n * (n + 1)} ÷ 2 = ${n * (n + 1) / 2}.` }; }
          if (t == 1) { const n = R(2, 10); return { q: `Quantas camadas há depois de <b>${n}</b> dobras ao meio?`, a: 2 ** n, exp: `2${'⁰¹²³⁴⁵⁶⁷⁸⁹'[n] || '^' + n} = ${Array(n).fill(2).join(' × ')} = ${2 ** n}.` }; }
          const a = R(2, 6), b = R(2, 6), c = R(1, 3);
          return { q: `Um laço de fora roda <b>${a}</b> vezes; o de dentro, <b>${b}</b> vezes, com <b>${c}</b> dobra(s) no corpo. Quantas dobras ao todo?`, a: a * b * c, exp: `${a} × ${b} × ${c} = ${a * b * c}.` };
        },
        4: () => {
          const t = R(0, 1);
          if (t == 0) { const v = [...Array(5)].map(() => R(40, 95) / 10), s = Math.round(v.reduce((x, y) => x + y, 0) * 10) / 10;
            return { q: `Distâncias de 5 lançamentos (m): <b>${v.map(fmt).join('; ')}</b>. Qual a média, em m?`, a: s / 5, tol: .01, exp: `Soma: ${fmt(s)}. Média: ${fmt(s)} ÷ 5 = ${fmt(Math.round(s / 5 * 100) / 100)}.` }; }
          const n = R(4, 6), s = R(250, 400) / 10, d = R(40, 99) / 10, m = Math.round((s + d) / (n + 1) * 100) / 100;
          return { q: `A soma de ${n} lançamentos é <b>${fmt(s)} m</b>. O próximo vai <b>${fmt(d)} m</b>. Qual a nova média, em m (2 casas)?`, a: m, tol: .011,
            exp: `Nova soma: ${fmt(s)} + ${fmt(d)} = ${fmt(Math.round((s + d) * 10) / 10)}. Dividida por ${n + 1}: ${fmt(m)}.` };
        },
        5: () => {
          const t = R(0, 2);
          if (t == 0) { const n = 6 * R(2, 8) + R(0, 5); return { q: `Uma turma faz <b>${n}</b> peças. Quantos cubos completos (6 peças cada) saem?`, a: Math.floor(n / 6), exp: `${n} ÷ 6 = ${Math.floor(n / 6)}, resto ${n % 6}.` }; }
          if (t == 1) { const p = R(2, 6), m = R(3, 8), pes = P([1, 2, 3, 6]); const t2 = (6 / pes) * p + m;
            return { q: `Cada peça leva <b>${p} min</b> e a montagem, <b>${m} min</b>. Quantos minutos levam <b>${pes}</b> pessoa(s) dividindo as 6 peças igualmente?`, a: t2,
              exp: `Cada pessoa faz ${6 / pes} peça(s): ${6 / pes} × ${p} = ${(6 / pes) * p} min, todas ao mesmo tempo. Mais ${m} de montagem: ${t2} min.` }; }
          const it = P([['faces', 6], ['arestas', 12], ['vértices', 8], ['pontas das 6 peças', 12]]);
          return { q: `Quantas(os) <b>${it[0]}</b> tem o cubo modular?`, a: it[1], exp: 'Cubo: 6 faces, 12 arestas, 8 vértices; 6 peças × 2 pontas = 12 pontas, uma por aresta.' };
        },
      },
    },
    ori_b3: {
      T: ['Dobrar em partes iguais', 'Dobrar ao meio n vezes', 'A curva do dragão', 'Recursão e fractais', 'Projeto: o seu algoritmo'],
      G: {
        1: () => {
          const t = R(0, 2), sp = k => String(k).split('').map(c => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('');
          if (t == 0) { const L = 2 * R(8, 20), x = R(3, L - 3), lado = P(['direita', 'esquerda']), v = lado == 'direita' ? (x + L) / 2 : x / 2;
            return { q: `Uma tira de <b>${L} cm</b> tem um vinco em x = <b>${x} cm</b>. Levando a borda da <b>${lado}</b> até o vinco, onde fica o novo vinco (em cm)?`, a: v, tol: .01,
              exp: lado == 'direita' ? `(x + L) ÷ 2 = (${x} + ${L}) ÷ 2 = ${x + L} ÷ 2 = ${fmt(v)} cm.` : `x ÷ 2 = ${x} ÷ 2 = ${fmt(v)} cm.` }; }
          if (t == 1) { const e = P([1, 2, 3, 4]), n = R(2, 6), r = e / 2 ** n;
            return { q: `O chute errou o vinco certo por <b>${e} cm</b>. Cada dobra do algoritmo corta o erro pela metade. Qual o erro depois de <b>${n}</b> dobras, em cm?`, a: r, tol: .0001,
              exp: `${e} ÷ 2${sp(n)} = ${e} ÷ ${2 ** n} = ${fmt(r)} cm.` }; }
          const L = 3 * R(6, 14), x = L / 3 - R(1, 3), a = (x + L) / 2, b = a / 2;
          return { q: `Terços: tira de <b>${L} cm</b>, chute x = <b>${fmt(x)}</b>. Faça "direita" e depois "esquerda". Onde fica o vinco (em cm)? O alvo é ${L / 3}.`, a: b, tol: .01,
            exp: `Direita: (${fmt(x)} + ${L}) ÷ 2 = ${fmt(a)}. Esquerda: ${fmt(a)} ÷ 2 = ${fmt(b)}. Erro: ${fmt(Math.abs(L / 3 - b))} (era ${fmt(L / 3 - x)}; caiu a 1/4).` };
        },
        2: () => {
          const t = R(0, 3), sp = k => String(k).split('').map(c => c == '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('');
          if (t == 0) { const a = R(2, 6), b = R(2, 6); return { q: `Calcule 2${sp(a)} × 2${sp(b)}.`, a: 2 ** (a + b), exp: `Some os expoentes: 2${sp(a + b)} = ${2 ** (a + b)}. Conferindo: ${2 ** a} × ${2 ** b} = ${2 ** (a + b)}.` }; }
          if (t == 1) { const n = R(5, 12), e = P([0.05, 0.1, 0.2]), h = Math.round(2 ** n * e * 100) / 100;
            return { q: `Uma folha de <b>${fmt(e)} mm</b> é dobrada ao meio <b>${n}</b> vezes. Qual a espessura da pilha, em mm?`, a: h, tol: .01,
              exp: `2${sp(n)} = ${2 ** n} camadas; ${2 ** n} × ${fmt(e)} = ${fmt(h)} mm.` }; }
          if (t == 2) { const A = 25 * R(8, 40), n = R(1, 4), r = A / 2 ** n;
            return { q: `Uma folha de <b>${A} cm²</b> é dobrada ao meio <b>${n}</b> vezes. Qual a área de cada camada, em cm²?`, a: r, tol: .01,
              exp: `${A} ÷ 2${sp(n)} = ${A} ÷ ${2 ** n} = ${fmt(r)} cm².` }; }
          const lim = P([100, 500, 1000, 5000, 10000, 50000]); let n = 0; while (2 ** n <= lim) n++;
          return { q: `Depois de quantas dobras ao meio o número de camadas passa de <b>${fmt(lim)}</b>?`, a: n, exp: `2${sp(n - 1)} = ${fmt(2 ** (n - 1))} (ainda não); 2${sp(n)} = ${fmt(2 ** n)} (passou): ${n} dobras.` };
        },
        3: () => {
          const t = R(0, 2);
          if (t == 0) { const n = R(2, 10), q = P(['segmentos', 'vincos']); return { q: `Uma tira é dobrada ao meio <b>${n}</b> vezes e aberta. Quantos <b>${q}</b> ela tem?`, a: q == 'segmentos' ? 2 ** n : 2 ** n - 1,
            exp: `Segmentos: 2${String(n).split('').map(c => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('')} = ${2 ** n}. Vincos: um a menos, ${2 ** n - 1}.` }; }
          if (t == 1) { const L = P([32, 64, 100, 128, 200]), n = R(2, 5), r = L / 2 ** n;
            return { q: `Uma tira de <b>${L} cm</b> é dobrada ao meio <b>${n}</b> vezes e aberta. Quanto mede cada segmento, em cm?`, a: r, tol: .001, exp: `${2 ** n} segmentos: ${L} ÷ ${2 ** n} = ${fmt(r)} cm.` }; }
          const v = s => s.slice().reverse().map(c => c == 'V' ? 'M' : 'V'); let s = []; const n = R(2, 3); for (let k = 0; k < n; k++) s = [...s, 'V', ...v(s)];
          const certo = [...s, 'V', ...v(s)].join(' '), e1 = [...s, 'V', ...s].join(' '), e2 = [...s, 'M', ...v(s)].join(' '), e3 = [...s, 'V', ...s.slice().reverse()].join(' ');
          return { q: `A sequência depois de ${n} dobras é <b>${s.join(' ')}</b>. Qual é a sequência depois de ${n + 1} dobras?`, opts: E([...new Set([certo, e1, e2, e3])]), a: certo,
            exp: `A anterior, depois V, depois a anterior de trás para a frente com V e M trocados (${v(s).join(' ')}).` };
        },
        4: () => {
          const t = R(0, 2), sp = k => String(k).split('').map(c => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('');
          if (t == 0) { const n = R(1, 6); return { q: `Quantos triângulos pintados tem o triângulo de Sierpinski de nível <b>${n}</b>?`, a: 3 ** n, exp: `3${sp(n)} = ${Array(n).fill(3).join(' × ')} = ${3 ** n}.` }; }
          if (t == 1) { const n = R(1, 8), b = P([2, 3]); return { q: `A função f(n) devolve 1 se n = 0, senão devolve ${b} × f(n − 1). Quanto vale f(${n})?`, a: b ** n,
            exp: `f(0) = 1; cada chamada multiplica por ${b}: ${[...Array(n + 1).keys()].map(k => b ** k).join(' → ')}.` }; }
          const n = R(1, 4); let s = 0; for (let k = 0; k <= n; k++) s += 3 ** k;
          return { q: `Para desenhar o Sierpinski de nível <b>${n}</b>, quantas chamadas de triangulo() acontecem ao todo?`, a: s, exp: `Uma por triângulo de cada nível: ${[...Array(n + 1).keys()].map(k => 3 ** k).join(' + ')} = ${s}.` };
        },
        5: () => {
          const t = R(0, 2);
          if (t == 0) { const L = 2 * R(4, 15), n = R(1, 4), A = L * L, r = A / 2 ** n;
            return { q: `Espiral de bases: L = <b>${L}</b> e n = <b>${n}</b>. Qual é a saída A, em cm²?`, a: r, tol: .01, exp: `${L} × ${L} = ${A}; ${[...Array(n + 1).keys()].map(k => fmt(A / 2 ** k)).join(' → ')}.` }; }
          if (t == 1) { const A = 25 * 2 ** R(2, 6), n = R(1, 4), r = A / 2 ** n;
            return { q: `Calcule espiral(${n}, ${A}), sabendo que espiral(n, A) devolve A se n = 0 e, senão, espiral(n − 1, A ÷ 2).`, a: r, tol: .01,
              exp: `${[...Array(n + 1).keys()].map(k => `espiral(${n - k}, ${fmt(A / 2 ** k)})`).join(' = ')} = ${fmt(r)}.` }; }
          const it = P([['Um colega segue o algoritmo sem ajuda para achar erros.', 'depurar'], ['Escrever o que o algoritmo recebe e o que produz.', 'entrada e saída'],
            ['Usar menos passos ou uma sub-rotina.', 'melhorar'], ['Anotar o valor de cada variável a cada linha.', 'testar']]);
          return { q: `Em que etapa do projeto se faz isto: <b>${it[0]}</b>`, opts: E(['depurar', 'entrada e saída', 'melhorar', 'testar']), a: it[1], exp: `Essa é a etapa "${it[1]}".` };
        },
      },
    },
    ori_b4: {
      T: ['Os ângulos de um vinco', 'Os axiomas de Huzita-Hatori', 'O teorema de Maekawa', 'O teorema de Kawasaki', 'Dividir em 3 sem régua', 'Origami na engenharia'],
      G: {
        1: () => {
          const t = R(0, 2);
          if (t == 0) { const a = 2 * R(10, 85); return { q: `Um ângulo de <b>${a}°</b> é dobrado ao meio (bissetriz). Quanto mede cada parte, em graus?`, a: a / 2, exp: `${a} ÷ 2 = ${a / 2}°.` }; }
          if (t == 1) { const k = R(1, 4); let v = 90; const l = [90]; for (let i = 0; i < k; i++) { v /= 2; l.push(v); }
            return { q: `Partindo de um canto de 90°, faça <b>${k}</b> bissetriz(es) seguidas. Quanto mede o ângulo final?`, a: v, tol: .001, exp: l.map(fmt).join(' → ') + '.' }; }
          const a = R(20, 90), b = R(20, 150 - a); return { q: `Um triângulo de papel tem ângulos de <b>${a}°</b> e <b>${b}°</b>. Quanto mede o terceiro?`, a: 180 - a - b, exp: `180 − ${a} − ${b} = ${180 - a - b}°.` };
        },
        2: () => {
          const t = R(0, 2);
          if (t == 0) { const it = P([['leve um ponto sobre outro', '2'], ['leve uma reta sobre outra', '3'], ['passe por dois pontos', '1'], ['passe por um ponto, perpendicular a uma reta', '4'], ['leve p1 sobre a reta 1 e p2 sobre a reta 2', '6']]);
            return { q: `Qual axioma diz que existe uma dobra que <b>${it[0]}</b>?`, opts: ['1', '2', '3', '4', '6'], a: it[1], exp: `É o axioma ${it[1]}.` }; }
          if (t == 1) { const a = R(1, 10), b = a + 2 * R(1, 8); return { q: `Numa tira, p1 está em <b>${a} cm</b> e p2 em <b>${b} cm</b>. Onde fica a dobra que leva p1 sobre p2 (em cm)?`, a: (a + b) / 2, exp: `No meio: (${a} + ${b}) ÷ 2 = ${(a + b) / 2} cm.` }; }
          const tr = P([[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17], [9, 12, 15]]);
          return { q: `Axioma 5: p1 está a <b>${tr[2]} cm</b> de p2, e p2 está a <b>${tr[0]} cm</b> da reta. A que distância do pé da perpendicular p1 vai parar (em cm)?`, a: tr[1],
            exp: `${tr[0]}² + x² = ${tr[2]}²: ${tr[0] ** 2} + x² = ${tr[2] ** 2}; x² = ${tr[1] ** 2}; x = ${tr[1]}.` };
        },
        3: () => {
          const t = R(0, 2);
          if (t == 0) { const V = R(1, 6), d = P([2, -2, 0, 4]), M = Math.max(0, V + d), ok = Math.abs(M - V) == 2;
            return { q: `Um vértice tem <b>${M}</b> montanha(s) e <b>${V}</b> vale(s). Ele obedece ao teorema de Maekawa?`, opts: ['sim', 'não'], a: ok ? 'sim' : 'não', exp: `M − V = ${M} − ${V} = ${M - V}. ${ok ? 'A diferença é 2.' : 'Precisava ser 2 ou −2.'}` }; }
          if (t == 1) { const n = 2 * R(2, 6); return { q: `Um vértice plano tem <b>${n}</b> vincos e mais montanhas que vales. Quantas montanhas?`, a: n / 2 + 1, exp: `M + V = ${n} e M − V = 2: 2M = ${n + 2}, M = ${n / 2 + 1}.` }; }
          const n = R(3, 11); return { q: `Um vértice de um modelo plano pode ter <b>${n}</b> vincos?`, opts: ['sim', 'não'], a: n % 2 ? 'não' : 'sim', exp: n % 2 ? 'Não: M + V é sempre par.' : 'Sim: o número é par.' };
        },
        4: () => {
          const t = R(0, 1);
          if (t == 0) { const a1 = R(30, 150), a2 = R(30, 150), a3 = 180 - a1; return { q: `Um vértice de 4 vincos tem, em ordem, <b>${a1}°, ${a2}° e ${a3}°</b>. Quanto deve medir o 4º ângulo?`, a: 180 - a2,
            exp: `Ímpares: ${a1} + ${a3} = 180 ✓. Pares: ${a2} + α4 = 180, α4 = ${180 - a2}°.` }; }
          const a = R(40, 140), b = R(40, 140), c = P([180 - a, 180 - a + 10, 180 - a - 10]), d = 360 - a - b - c, ok = a + c == 180;
          return { q: `O vértice <b>${a}°, ${b}°, ${c}°, ${d}°</b> obedece ao teorema de Kawasaki?`, opts: ['sim', 'não'], a: ok ? 'sim' : 'não', exp: `Ímpares: ${a} + ${c} = ${a + c}. ${ok ? 'Dá 180°.' : 'Precisava dar 180°.'}` };
        },
        5: () => {
          const t = R(0, 1);
          if (t == 0) { const L = 3 * R(4, 12); return { q: `Dobra de Haga num quadrado de <b>${L} cm</b>, com P no meio da borda de cima. Quanto mede DQ (em cm)?`, a: L * 2 / 3, exp: `DQ = 2/3 do lado: ${L} × 2 ÷ 3 = ${L * 2 / 3} cm.` }; }
          const s = P([[1, 5], [1, 4], [1, 3], [1, 2], [2, 3], [3, 4]]), num = 2 * s[0], den = s[0] + s[1], g = (a, b) => b ? g(b, a % b) : a, k = g(num, den);
          return { q: `Dobra de Haga com PC = <b>${s[0]}/${s[1]}</b> do lado. Que fração do lado é DQ?`, a: `${num / k}/${den / k}`, opts: E([...new Set([`${num / k}/${den / k}`, `${s[0]}/${s[1] + 1}`, `${s[1] - s[0]}/${s[1]}`, '2/3', '1/2'])]),
            exp: `DQ = 2s ÷ (1 + s) = (${2 * s[0]}/${s[1]}) ÷ (${den}/${s[1]}) = ${num}/${den} = ${num / k}/${den / k}.` };
        },
        6: () => {
          const t = R(0, 1);
          if (t == 0) { const f = P([10, 20, 25, 50]), a = f * R(2, 8), b = f * R(2, 8); return { q: `Um painel de <b>${a} cm × ${b} cm</b> é dobrado no padrão Miura em faixas de <b>${f} cm</b>. Quantos paralelogramos ele tem?`, a: (a / f) * (b / f),
            exp: `${a} ÷ ${f} = ${a / f} e ${b} ÷ ${f} = ${b / f}: ${a / f} × ${b / f} = ${(a / f) * (b / f)}.` }; }
          const a1 = R(55, 85); return { q: `Num vértice do Miura, α1 = <b>${a1}°</b> e α2 = α3. Quanto mede α2?`, a: 180 - a1, exp: `Kawasaki: α3 = 180 − ${a1} = ${180 - a1}°; α2 = α3.` };
        },
      },
    },
  };
})();
