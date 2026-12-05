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
    mao2: {
      T: ['O botão', 'A campainha', 'O alarme de gaveta', 'O piano de botões', 'O teste de reflexo', 'Projeto: o alarme da turma'],
      G: {
        1: () => {
          const t = R(0, 2);
          if (t == 0) { const d = P([10, 20, 25, 40, 50, 100, 125, 200, 250, 500]); return { q: `O programa lê o botão a cada <b>${d} ms</b>. Quantas leituras faz em 1 segundo?`, a: 1000 / d, exp: `1 s = 1000 ms. 1000 ÷ ${d} = ${1000 / d} leituras.` }; }
          if (t == 1) { const ap = R(0, 1), b = P(['A', 'B', 'C', 'D', 'E']); return { q: `Com INPUT_PULLUP, o botão ${b} está <b>${ap ? 'apertado' : 'solto'}</b>. O que a placa lê no pino?`, opts: ['HIGH', 'LOW'], a: ap ? 'LOW' : 'HIGH', exp: ap ? 'Apertado, o botão liga o pino ao GND: LOW.' : 'Solto, o resistor de dentro puxa o pino para 5 V: HIGH.' }; }
          const d = P([50, 100, 200, 250, 500]), mi = R(1, 5); return { q: `Lendo o botão a cada <b>${d} ms</b>, quantas leituras a placa faz em <b>${mi} minuto${mi > 1 ? 's' : ''}</b>?`, a: mi * 60000 / d, exp: `${mi} min = ${mi} × 60 000 = ${M(mi * 60000)} ms. ${M(mi * 60000)} ÷ ${d} = ${M(mi * 60000 / d)}.` };
        },
        2: () => {
          const t = R(0, 2);
          if (t == 0) { const a = R(2, 8) * 50, b = R(2, 8) * 50, T = a + b; return { q: `Ding de <b>${a} ms</b> e dong de <b>${b} ms</b>. Que porcentagem do tempo é o ding? (uma casa decimal)`, a: Math.round(a / T * 1000) / 10, tol: 0.11, exp: `Total: ${a} + ${b} = ${T} ms. ${a} ÷ ${T} ≈ ${F(a / T, 4)} → ${F(a / T * 100, 1)}%.` }; }
          if (t == 1) { const f = P([262, 294, 330, 349, 392, 440, 494, 523]), ms = P([100, 200, 250, 400, 500, 1000]); return { q: `Uma nota de <b>${f} Hz</b> toca por <b>${ms} ms</b>. Quantas vibrações o buzzer faz?`, a: f * ms / 1000, tol: 0.01, exp: `${ms} ms = ${ms} ÷ 1000 = ${F(ms / 1000, 3)} s. ${f} × ${F(ms / 1000, 3)} = ${F(f * ms / 1000, 1)} vibrações.` }; }
          const n = R(2, 5), d = P([150, 200, 250, 300, 400]); return { q: `Uma campainha toca <b>${n} notas</b> de <b>${d} ms</b> cada. Quanto dura o toque, em ms?`, a: n * d, exp: `${n} × ${d} = ${n * d} ms.` };
        },
        3: () => {
          const t = R(0, 2);
          if (t == 0) { const a = R(10, 120), b = R(600, 980); return { q: `Gaveta fechada: leitura <b>${a}</b>. Aberta: <b>${b}</b>. Qual limiar fica exatamente no meio?`, a: (a + b) / 2, exp: `Média: (${a} + ${b}) ÷ 2 = ${a + b} ÷ 2 = ${F((a + b) / 2, 1)}.` }; }
          if (t == 1) { const ab = R(0, 1), lg = R(0, 1), op = P(['E', 'OU']), r = op == 'E' ? (ab && lg) : (ab || lg); return { q: `Regra: “gaveta aberta <b>${op}</b> alarme ligado”. A gaveta está <b>${ab ? 'aberta' : 'fechada'}</b> e o alarme está <b>${lg ? 'ligado' : 'desligado'}</b>. O alarme toca?`, opts: ['toca', 'fica quieto'], a: r ? 'toca' : 'fica quieto', exp: op == 'E' ? `Com E, as duas precisam ser verdadeiras: ${r ? 'são, então toca' : 'pelo menos uma é falsa, então fica quieto'}.` : `Com OU, basta uma ser verdadeira: ${r ? 'pelo menos uma é, então toca' : 'nenhuma é, então fica quieto'}.` }; }
          const n = R(2, 5); return { q: `Com <b>${n}</b> condições, cada uma verdadeira ou falsa, quantas combinações existem?`, a: 2 ** n, exp: `${Array(n).fill(2).join(' × ')} = ${2 ** n}.` };
        },
        4: () => {
          const t = R(0, 2), f = P([131, 147, 165, 175, 196, 220, 247, 262, 294, 330, 349, 392, 440]);
          if (t == 0) { const k = R(1, 3); return { q: `Uma nota tem <b>${f} Hz</b>. Qual é a frequência da mesma nota <b>${k} oitava${k > 1 ? 's' : ''} acima</b>?`, a: f * 2 ** k, exp: `Cada oitava dobra: ${f}${' × 2'.repeat(k)} = ${f * 2 ** k} Hz.` }; }
          if (t == 1) { const g = f * 4; return { q: `Uma nota tem <b>${g} Hz</b>. Qual é a frequência dela <b>duas oitavas abaixo</b>?`, a: f, exp: `Cada oitava abaixo divide por 2: ${g} ÷ 2 = ${g / 2}; ${g / 2} ÷ 2 = ${f} Hz.` }; }
          const ds = Array.from({ length: R(4, 7) }, () => P([200, 250, 400, 500, 800])), s = ds.reduce((a, b) => a + b, 0); return { q: `Uma música tem notas com estas durações: ${ds.join(', ')} ms. Quanto dura, em ms?`, a: s, exp: `${ds.join(' + ')} = ${s} ms (${F(s / 1000, 2)} s).` };
        },
        5: () => {
          const t = R(0, 2);
          if (t == 0) { const i = R(1500, 9000), r = R(150, 450); return { q: `O LED acendeu em <b>${M(i)} ms</b> e o botão foi apertado em <b>${M(i + r)} ms</b>. Qual foi o tempo de reação?`, a: r, exp: `${M(i + r)} − ${M(i)} = ${r} ms.` }; }
          if (t == 1) { const n = R(3, 6), xs = Array.from({ length: n }, () => R(180, 380)), s = xs.reduce((a, b) => a + b, 0); return { q: `Tempos de reação: ${xs.join(', ')} ms. Qual é a média? (uma casa decimal)`, a: Math.round(s / n * 10) / 10, tol: 0.06, exp: `Soma: ${xs.join(' + ')} = ${s}. Média: ${s} ÷ ${n} = ${F(s / n, 1)} ms.` }; }
          const n = R(3, 5), m = R(22, 32) * 10, xs = Array.from({ length: n - 1 }, () => R(20, 35) * 10), s = xs.reduce((a, b) => a + b, 0), u = n * m - s; return { q: `Em ${n} tentativas a média foi <b>${m} ms</b>. As ${n - 1} primeiras foram ${xs.join(', ')} ms. Qual foi a última?`, a: u, exp: `Soma das ${n}: ${n} × ${m} = ${n * m}. Conhecidas: ${xs.join(' + ')} = ${s}. Última: ${n * m} − ${s} = ${u} ms.` };
        },
        6: () => {
          const t = R(0, 2);
          if (t == 0) { const a = R(2, 8) * 100, pa = P([25, 50, 100]), k = R(4, 16), b = a + pa * k, d = P([10, 20, 25, 50]); return { q: `Uma sirene sobe de <b>${a} Hz</b> até <b>${b} Hz</b> em passos de <b>${pa} Hz</b>, cada passo com <b>${d} ms</b>. Quanto dura a subida?`, a: k * d, exp: `Passos: (${b} − ${a}) ÷ ${pa} = ${b - a} ÷ ${pa} = ${k}. Tempo: ${k} × ${d} = ${k * d} ms.` }; }
          if (t == 1) { const nb = R(2, 5), L = R(2, 4); return { q: `Uma senha usa <b>${L}</b> apertos escolhidos entre <b>${nb}</b> botões (pode repetir). Quantas senhas existem?`, a: nb ** L, exp: `${Array(L).fill(nb).join(' × ')} = ${nb ** L}.` }; }
          const i = R(1000, 9000), f = i + R(20, 200) * 100; return { q: `Um cronômetro marcou início = <b>${M(i)} ms</b> e fim = <b>${M(f)} ms</b>. Quantos segundos se passaram? (uma casa decimal)`, a: Math.round((f - i) / 100) / 10, tol: 0.06, exp: `${M(f)} − ${M(i)} = ${M(f - i)} ms = ${F((f - i) / 1000, 1)} s.` };
        },
      },
    },
    mao3: {
      T: ['O servo motor', 'A cancela de estacionamento', 'O ultrassom mede a distância', 'A lixeira que abre sozinha', 'O comedouro com horário', 'Projeto: o objeto que se mexe'],
      G: {
        1: () => {
          const t = R(0, 2);
          if (t == 0) { const a = R(0, 12) * 15, b = R(0, 12) * 15, d = Math.abs(a - b) || 60; const b2 = a == b ? (a + 60 > 180 ? a - 60 : a + 60) : b; return { q: `O SG90 gira 60° a cada 100 ms. Quanto tempo leva para ir de <b>${a}°</b> a <b>${b2}°</b>, em ms?`, a: Math.abs(a - b2) / 60 * 100, tol: 0.01, exp: `Giro: ${Math.max(a, b2)} − ${Math.min(a, b2)} = ${Math.abs(a - b2)}°. Tempo: ${Math.abs(a - b2)} ÷ 60 × 100 = ${F(Math.abs(a - b2) / 60 * 100, 1)} ms.` }; }
          if (t == 1) { const a = R(1, 36) * 5; return { q: `Que porcentagem da meia-volta (180°) é <b>${a}°</b>? (uma casa decimal)`, a: Math.round(a / 180 * 1000) / 10, tol: 0.11, exp: `${a} ÷ 180 ≈ ${F(a / 180, 4)} → ${F(a / 180 * 100, 1)}%.` }; }
          const k = P([2, 3, 4, 5, 6, 9]); return { q: `Divida a meia-volta (180°) em <b>${k}</b> partes iguais. Quantos graus tem cada parte?`, a: 180 / k, exp: `180 ÷ ${k} = ${180 / k}°.` };
        },
        2: () => {
          const t = R(0, 2);
          if (t == 0) { const v = P([2, 3, 4, 5, 6, 8, 10, 12]); return { q: `Passe <b>${v} km/h</b> para cm/s. (uma casa decimal)`, a: Math.round(v * 100000 / 3600 * 10) / 10, tol: 0.11, exp: `${v} km = ${M(v * 100000)} cm; 1 h = 3600 s. ${M(v * 100000)} ÷ 3600 ≈ ${F(v * 100000 / 3600, 1)} cm/s.` }; }
          if (t == 1) { const L = R(20, 60) * 10, v = P([100, 125, 150, 200, 250]); return { q: `Um veículo de <b>${L} cm</b> sai da cancela a <b>${v} cm/s</b>. Em quantos segundos passa inteiro? (duas casas)`, a: Math.round(L / v * 100) / 100, tol: 0.011, exp: `${L} ÷ ${v} = ${F(L / v, 2)} s.` }; }
          const s = R(2, 12) / 2; return { q: `A cancela deve ficar aberta <b>${F(s, 1)} s</b>. Que número vai no bloco “esperar … milissegundos”?`, a: s * 1000, exp: `${F(s, 1)} × 1000 = ${s * 1000} ms.` };
        },
        3: () => {
          const t = R(0, 2);
          if (t == 0) { const d = R(5, 200); return { q: `A parede está a <b>${d} cm</b>. Quanto tempo leva o eco, em ms? (o som anda 34,3 cm por ms; duas casas)`, a: Math.round(2 * d / 34.3 * 100) / 100, tol: 0.011, exp: `Ida e volta: 2 × ${d} = ${2 * d} cm. Tempo: ${2 * d} ÷ 34,3 ≈ ${F(2 * d / 34.3, 2)} ms.` }; }
          if (t == 1) { const e = R(1, 20) / 2; return { q: `O eco voltou em <b>${F(e, 1)} ms</b>. A que distância está o objeto, em cm? (som: 34,3 cm por ms; duas casas)`, a: Math.round(34.3 * e / 2 * 100) / 100, tol: 0.011, exp: `Caminho: 34,3 × ${F(e, 1)} = ${F(34.3 * e, 2)} cm. Metade: ${F(34.3 * e, 2)} ÷ 2 = ${F(34.3 * e / 2, 2)} cm.` }; }
          const d = R(5, 90), c = d < 20 ? 'vermelho' : d <= 50 ? 'amarelo' : 'verde'; return { q: `Sensor de ré: vermelho abaixo de 20 cm, amarelo de 20 a 50 cm, verde acima de 50 cm. Que cor para <b>${d} cm</b>?`, opts: ['vermelho', 'amarelo', 'verde'], a: c, exp: d < 20 ? `${d} < 20: vermelho.` : d <= 50 ? `${d} não é menor que 20 e é até 50: amarelo.` : `${d} > 50: verde.` };
        },
        4: () => {
          const t = R(0, 2);
          if (t == 0) { const L = R(2, 8) * 5, d = L + R(-3, 3); return { q: `A lixeira abre se a distância for <b>menor que ${L} cm</b>. A mão está a <b>${d} cm</b>. A tampa abre?`, opts: ['abre', 'fica fechada'], a: d < L ? 'abre' : 'fica fechada', exp: `${d} ${d < L ? 'é' : 'não é'} menor que ${L}${d == L ? ' (é igual)' : ''}: ${d < L ? 'abre' : 'fica fechada'}.` }; }
          if (t == 1) { const n = R(10, 60), s = R(2, 6); return { q: `A lixeira abre <b>${n}</b> vezes por dia e fica <b>${s} s</b> aberta em cada vez. Quantos minutos por dia ela fica aberta? (uma casa)`, a: Math.round(n * s / 60 * 10) / 10, tol: 0.06, exp: `${n} × ${s} = ${n * s} s; ${n * s} ÷ 60 = ${F(n * s / 60, 1)} min.` }; }
          const xs = Array.from({ length: 5 }, () => R(5, 80)), L = R(3, 8) * 5, k = xs.filter(x => x < L).length; return { q: `Leituras: ${xs.join(', ')} cm. Com limiar “menor que ${L}”, em quantas a tampa abre?`, a: k, exp: `Menores que ${L}: ${xs.filter(x => x < L).join(', ') || 'nenhuma'}. Total: ${k}.` };
        },
        5: () => {
          const t = R(0, 2);
          if (t == 0) { const h = P([1, 2, 3, 4, 6, 8, 12]); return { q: `Passe <b>${h} hora${h > 1 ? 's' : ''}</b> para milissegundos.`, a: h * 3600000, exp: `${h} × 60 = ${h * 60} min; ${h * 60} × 60 = ${M(h * 3600)} s; ${M(h * 3600)} × 1000 = ${M(h * 3600000)} ms.` }; }
          if (t == 1) { const n = P([2, 3, 4, 6, 8]), g = P([20, 25, 30, 40, 50]), kg = P([1, 2, 3, 5]); return { q: `Um bicho come <b>${n}</b> refeições de <b>${g} g</b> por dia. Quantos dias <b>completos</b> dura um pacote de <b>${kg} kg</b>?`, a: Math.floor(kg * 1000 / (n * g)), exp: `Por dia: ${n} × ${g} = ${n * g} g. ${kg} kg = ${kg * 1000} g. ${kg * 1000} ÷ ${n * g} = ${F(kg * 1000 / (n * g), 2)}: ${Math.floor(kg * 1000 / (n * g))} dias completos.` }; }
          const T = P([5000, 10000, 20000]), a = R(1, 4) * 500; return { q: `No Laboratório, 1 dia = ${M(T)} ms. A portinha abre <b>${a} ms</b>. Quanto tempo deve ficar fechada, em ms?`, a: T - a, exp: `${M(T)} − ${a} = ${M(T - a)} ms.` };
        },
        6: () => {
          const t = R(0, 2);
          if (t == 0) { const n = R(2, 8); return { q: `Quantos volts dão <b>${n} pilhas AA</b> (1,5 V cada) em fila?`, a: n * 1.5, tol: 0.01, exp: `${n} × 1,5 = ${F(n * 1.5, 1)} V.` }; }
          if (t == 1) { const a = R(1, 4) * 15, b = 180 - a, k = R(2, 4); return { q: `Um aceno vai de ${a}° a ${b}° e volta. O robô acena <b>${k}</b> vezes (60° a cada 100 ms). Quanto tempo, em ms?`, a: k * 2 * (b - a) / 60 * 100, tol: 0.01, exp: `Um giro: ${b} − ${a} = ${b - a}°, ${b - a} ÷ 60 × 100 = ${F((b - a) / 60 * 100, 1)} ms. Ida e volta, ${k} vezes: ${k} × 2 × ${F((b - a) / 60 * 100, 1)} = ${F(k * 2 * (b - a) / 60 * 100, 1)} ms.` }; }
          const p = R(10, 60), h = R(2, 6); return { q: `Uma catraca contou <b>${p * h}</b> pessoas em <b>${h} horas</b>. Quantas pessoas por hora, em média?`, a: p, exp: `${p * h} ÷ ${h} = ${p}.` };
        },
      },
    },
  };
})();
