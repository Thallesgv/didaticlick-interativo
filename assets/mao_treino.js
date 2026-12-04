// Arduino na Mão (6º e 7º ano): geradores de exercícios sorteados (mao/treino.html?l=<livro>&m=<módulo>).
const MAO_LIV = (() => {
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const P = a => a[Math.floor(Math.random() * a.length)];
  const F = (v, d = 2) => (Math.round(v * 10 ** d) / 10 ** d).toString().replace('.', ',');
  const M = n => n.toLocaleString('pt-BR');
  return {
    mao1: {
      T: ['A placa e a protoboard', 'O LED que pisca', 'O semáforo', 'A luz que acende no escuro', 'O dado eletrônico', 'Projeto: a luz da turma'],
      G: {
        1: () => {
          const t = R(0, 2);
          if (t == 0) { const s = P([0.2, 0.25, 0.5, 0.75, 1.5, 2, 2.5, 3, 4, 7.5]); return { q: `Quantos milissegundos há em <b>${F(s)} s</b>?`, a: s * 1000, exp: `Para passar de segundos para milissegundos, multiplique por 1000: ${F(s)} × 1000 = ${M(s * 1000)} ms.` }; }
          if (t == 1) { const ms = P([100, 250, 400, 750, 1500, 2500, 3200, 12500, 60000]); return { q: `Quantos segundos são <b>${M(ms)} ms</b>?`, a: ms / 1000, exp: `Para voltar a segundos, divida por 1000: ${M(ms)} ÷ 1000 = ${F(ms / 1000, 3)} s.` }; }
          const a = R(1, 9) * 100, b = R(1, 4) * 500, c = R(1, 9) * 50; return { q: `Um programa espera <b>${a} ms</b>, depois <b>${F(b / 1000)} s</b> e depois <b>${c} ms</b>. Quantos milissegundos esperou ao todo?`, a: a + b + c, exp: `${F(b / 1000)} s = ${b} ms. Soma: ${a} + ${b} + ${c} = ${a + b + c} ms.` };
        },
        2: () => {
          const t = R(0, 2), a = R(1, 20) * 100, p = R(1, 20) * 100, T = a + p;
          if (t == 0) { const T2 = P([500, 1000, 1500, 2000, 3000, 4000, 6000]), a2 = T2 / 2; return { q: `Um LED fica <b>${a2} ms</b> aceso e <b>${a2} ms</b> apagado. Quantas piscadas ele dá em 1 minuto?`, a: 60000 / T2, exp: `Uma piscada: ${a2} + ${a2} = ${T2} ms. Um minuto = 60 000 ms. 60 000 ÷ ${T2} = ${60000 / T2}.` }; }
          if (t == 1) return { q: `Um LED fica <b>${a} ms</b> aceso e <b>${p} ms</b> apagado. Quanto dura uma piscada completa, em ms?`, a: T, exp: `Aceso + apagado: ${a} + ${p} = ${T} ms.` };
          const pm = P([20, 24, 30, 40, 50, 60, 75, 100, 120]); return { q: `Quero que o LED pisque <b>${pm} vezes por minuto</b>, com o tempo aceso igual ao apagado. Quantos ms em cada espera?`, a: 60000 / pm / 2, exp: `Uma piscada: 60 000 ÷ ${pm} = ${60000 / pm} ms. Metade aceso, metade apagado: ${60000 / pm} ÷ 2 = ${60000 / pm / 2} ms.` };
        },
        3: () => {
          const g = R(2, 12) * 5, y = R(2, 5), r = R(2, 12) * 5, C = g + y + r, t = R(0, 2);
          if (t == 0) return { q: `Um semáforo fica ${g} s no verde, ${y} s no amarelo e ${r} s no vermelho. Quanto dura um ciclo, em segundos?`, a: C, exp: `${g} + ${y} + ${r} = ${C} s.` };
          if (t == 1) return { q: `Um semáforo tem ciclo de ${g} + ${y} + ${r} = ${C} s. Quantos ciclos <b>completos</b> acontecem em 1 hora (3600 s)?`, a: Math.floor(3600 / C), exp: `3600 ÷ ${C} = ${F(3600 / C)}. Só contam os ciclos completos: ${Math.floor(3600 / C)}.` };
          return { q: `Verde ${g} s, amarelo ${y} s, vermelho ${r} s. Que porcentagem do ciclo é <b>verde</b>? (uma casa decimal)`, a: Math.round(g / C * 1000) / 10, tol: 0.11, exp: `Ciclo: ${C} s. Verde: ${g} ÷ ${C} ≈ ${F(g / C, 4)} → ${F(g / C * 100, 1)}%.` };
        },
        4: () => {
          const t = R(0, 2);
          if (t == 0) { const n = R(80, 300), d = R(600, 950); return { q: `No escuro, o sensor leu até <b>${n}</b>; no claro, a partir de <b>${d}</b>. Qual limiar fica exatamente no meio?`, a: (n + d) / 2, exp: `Média: (${n} + ${d}) ÷ 2 = ${n + d} ÷ 2 = ${F((n + d) / 2, 1)}.` }; }
          if (t == 1) { const v = R(0, 1023), L = R(200, 800); return { q: `O programa diz: “se a luz &lt; ${L}, acender; senão, apagar”. O sensor leu <b>${v}</b>. O LED acende ou apaga?`, opts: ['acende', 'apaga'], a: v < L ? 'acende' : 'apaga', exp: `${v} ${v < L ? 'é' : 'não é'} menor que ${L}: ${v < L ? 'a condição é verdadeira, acende' : 'a condição é falsa, vai para o senão e apaga'}.` }; }
          const xs = [R(100, 200), R(100, 200), R(100, 200), R(100, 200), R(100, 200)], s = xs.reduce((a, b) => a + b, 0); return { q: `Cinco leituras no escuro: ${xs.join(', ')}. Qual é a média?`, a: s / 5, tol: 0.01, exp: `Soma: ${xs.join(' + ')} = ${s}. Média: ${s} ÷ 5 = ${F(s / 5, 1)}.` };
        },
        5: () => {
          const t = R(0, 2);
          if (t == 0) { const f = P([4, 6, 8, 10, 12, 20]), k = R(1, f - 1), n = f - k; return { q: `Num dado de ${f} faces, qual é a chance (em %) de sair um número <b>maior que ${k}</b>? (uma casa decimal)`, a: Math.round(n / f * 1000) / 10, tol: 0.11, exp: `Maiores que ${k}: de ${k + 1} a ${f}, são ${n} faces. ${n} ÷ ${f} ≈ ${F(n / f, 4)} → ${F(n / f * 100, 1)}%.` }; }
          if (t == 1) { const N = R(2, 20) * 6; return { q: `Em <b>${N}</b> sorteios de um dado de 6 faces, quantas vezes, aproximadamente, espera-se que saia o 5?`, a: N / 6, exp: `Cada face tem chance 1/6: ${N} ÷ 6 = ${N / 6}.` }; }
          const n = R(1, 6), a = R(2, 5) * 100, b = R(2, 5) * 100; return { q: `O dado sorteou <b>${n}</b>. O LED pisca ${n} vezes, cada piscada com ${a} ms aceso e ${b} ms apagado. Quantos ms levam as piscadas?`, a: n * (a + b), exp: `Uma piscada: ${a} + ${b} = ${a + b} ms. ${n} × ${a + b} = ${n * (a + b)} ms.` };
        },
        6: () => {
          const t = R(0, 2);
          if (t == 0) { const pc = P([10, 20, 25, 40, 50, 60, 75, 80, 90]); return { q: `Que número de brilho (0 a 255) dá <b>${pc}%</b>? Arredonde para o inteiro mais próximo.`, a: Math.round(pc / 100 * 255), tol: 0.6, exp: `${pc}% = ${F(pc / 100)}. ${F(pc / 100)} × 255 = ${F(pc / 100 * 255)} ≈ ${Math.round(pc / 100 * 255)}.` }; }
          if (t == 1) { const b = R(10, 250); return { q: `Brilho <b>${b}</b>: que porcentagem do tempo o pino fica ligado? (uma casa decimal)`, a: Math.round(b / 255 * 1000) / 10, tol: 0.11, exp: `${b} ÷ 255 ≈ ${F(b / 255, 4)} → ${F(b / 255 * 100, 1)}%.` }; }
          const pa = P([3, 5, 15, 17]), w = R(1, 4) * 50, n = 255 / pa; return { q: `O brilho sobe de ${pa} em ${pa}, de 0 até 255, esperando <b>${w} ms</b> a cada passo. Quantos ms leva para clarear todo?`, a: n * w, exp: `Passos: 255 ÷ ${pa} = ${n}. Tempo: ${n} × ${w} = ${n * w} ms.` };
        },
      },
    },
  };
})();
