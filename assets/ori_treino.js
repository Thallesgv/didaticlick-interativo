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
  };
})();
