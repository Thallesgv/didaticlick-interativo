// Robótica e Programação: geradores de exercícios sorteados (robotica/treino.html?l=<livro>&m=<módulo>).
const ROB_LIV = (() => {
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const P = a => a[Math.floor(Math.random() * a.length)];
  const E = a => a.slice().sort(() => Math.random() - .5);
  const DIR = ['N', 'L', 'S', 'O'], NOMED = { N: 'norte', L: 'leste', S: 'sul', O: 'oeste' }, COLS = 'ABCDEF';
  const MARCOS = [['as tartarugas de Grey Walter', 1948], ['o Unimate', 1961], ['a tartaruga do Logo', 1967], ['a peça R.U.R.', 1920], ['o pouso do Perseverance', 2021], ['o livro de al-Jazari', 1206]];
  const POLI = [[3, 'triângulo equilátero'], [4, 'quadrado'], [5, 'pentágono regular'], [6, 'hexágono regular'], [8, 'octógono regular'], [9, 'eneágono regular'], [10, 'decágono regular'], [12, 'dodecágono regular']];
  function anda(c, l, d, prog) {
    let i = COLS.indexOf(c), j = l, k = DIR.indexOf(d), passos = [];
    for (const x of prog) {
      if (x == 'F') { if (k == 0) j++; else if (k == 1) i++; else if (k == 2) j--; else i--; }
      else if (x == 'D') k = (k + 1) % 4; else k = (k + 3) % 4;
      passos.push(`${x}: ${COLS[i] || '?'}${j}, ${NOMED[DIR[k]]}`);
    }
    return { casa: (i >= 0 && i < 6 && j >= 1 && j <= 6) ? COLS[i] + j : null, dir: DIR[k], passos };
  }
  const L = {
    rob_a1: {
      T: ['A história dos robôs', 'Sensor, cérebro e motor', 'Comandos em sequência', 'Repetir e polígonos', 'O robô humano no papel', 'Projeto: o robô entregador'],
      G: {
        1: () => {
          const t = R(0, 2);
          if (t < 2) {
            let a = P(MARCOS), b = P(MARCOS); while (b[1] == a[1]) b = P(MARCOS);
            if (a[1] > b[1]) [a, b] = [b, a];
            return { q: `Quantos anos se passaram entre <b>${a[0]}</b> (${a[1]}) e <b>${b[0]}</b> (${b[1]})?`, a: b[1] - a[1], exp: `Subtraia o ano mais antigo do mais novo: ${b[1]} − ${a[1]} = ${b[1] - a[1]}. Confira: ${a[1]} + ${b[1] - a[1]} = ${b[1]}.` };
          }
          const it = P([['uma caixinha de música', 'autômato'], ['um boneco de corda', 'autômato'], ['um robô aspirador que desvia do sofá', 'robô'], ['uma porta que abre quando alguém chega perto', 'robô'], ['o teatro automático de Heron', 'autômato'], ['um jipe que escolhe o caminho sozinho em Marte', 'robô']]);
          return { q: `<b>${it[0][0].toUpperCase() + it[0].slice(1)}</b> é um autômato ou um robô?`, opts: ['autômato', 'robô'], a: it[1], exp: 'O autômato repete sempre a mesma sequência; o robô usa sensores e um programa para decidir.' };
        },
        2: () => {
          const t = R(0, 1);
          if (t == 0) {
            const it = P([['a roda', 'motor'], ['o para-choque', 'sensor'], ['o microcontrolador', 'cérebro'], ['o sensor de cor', 'sensor'], ['a garra do braço', 'motor'], ['o giroscópio', 'sensor'], ['o sensor de distância', 'sensor'], ['o motor da porta automática', 'motor'], ['o programa no microcontrolador', 'cérebro']]);
            return { q: `No robô, <b>${it[0]}</b> faz parte de qual grupo?`, opts: ['sensor', 'cérebro', 'motor'], a: it[1], exp: 'Sensores sentem (entrada), o cérebro segue o programa e decide (processamento), os motores agem (saída).' };
          }
          const c = P([[50, 50, 'anda reto'], [60, 30, 'curva à direita'], [30, 60, 'curva à esquerda'], [50, -50, 'gira no lugar'], [40, 40, 'anda reto'], [20, 70, 'curva à esquerda'], [80, 10, 'curva à direita'], [-40, 40, 'gira no lugar']]);
          return { q: `Roda esquerda a <b>${c[0]}</b> e roda direita a <b>${c[1]}</b>. O que o robô faz?`, opts: ['anda reto', 'curva à direita', 'curva à esquerda', 'gira no lugar'], a: c[2], exp: 'Rodas iguais: reto. Uma roda mais rápida: curva para o lado da roda mais lenta. Uma para a frente e outra para trás, iguais: gira no lugar.' };
        },
        3: () => {
          const t = R(0, 2);
          if (t == 0) {
            const q = R(2, 15), meio = R(0, 1);
            const cm = q * 10 + meio * 5;
            return { q: `A estrela está a <b>${q}${meio ? ' quadradinhos e meio' : ' quadradinhos'}</b> do robô. Cada quadradinho mede 10 cm. Quantos centímetros o robô deve andar?`, a: cm, exp: `${q} × 10 = ${q * 10}${meio ? ` e meio quadradinho = 5; ${q * 10} + 5 = ${cm}` : ''}. O robô anda ${cm} cm.` };
          }
          if (t == 1) {
            const s = R(2, 9), d = 18 * s;
            return { q: `O robô do Laboratório anda <b>18 cm por segundo</b>. Quantos segundos ele leva para andar <b>${d} cm</b>?`, a: s, exp: `${d} ÷ 18 = ${s}, porque ${s} × 18 = ${d}.` };
          }
          const ini = P(DIR), g = P([['direita', 90], ['esquerda', 90], ['direita', 180], ['esquerda', 270]]);
          const k = (DIR.indexOf(ini) + (g[0] == 'direita' ? 1 : -1) * g[1] / 90 + 8) % 4;
          return { q: `O robô está virado para o <b>${NOMED[ini]}</b> e gira <b>${g[1]}° para a ${g[0]}</b>. Para onde ele fica virado?`, opts: ['norte', 'leste', 'sul', 'oeste'], a: NOMED[DIR[k]], exp: `Cada 90° é um quarto de volta. ${g[1]}° = ${g[1] / 90} quarto(s) de volta para a ${g[0]}: fica virado para o ${NOMED[DIR[k]]}.` };
        },
        4: () => {
          const t = R(0, 2), [n, nome] = P(POLI), giro = 360 / n;
          if (t == 0) return { q: `Para desenhar um <b>${nome}</b> (${n} lados), quantos graus o robô gira em cada canto?`, a: giro, exp: `As ${n} viradas somam uma volta: 360 ÷ ${n} = ${giro}°. Confira: ${n} × ${giro} = 360.` };
          if (t == 1) return { q: `O robô gira <b>${giro}°</b> em cada canto e volta ao início. Quantos lados tem o polígono?`, a: n, exp: `360 ÷ ${giro} = ${n} lados.` };
          const l = R(2, 9) * 5;
          return { q: `Qual o perímetro de um <b>${nome}</b> de lado <b>${l} cm</b>? (o quanto o robô anda para desenhá-lo)`, a: n * l, exp: `${n} lados × ${l} cm = ${n * l} cm.` };
        },
        5: () => {
          for (; ;) {
            const c = COLS[R(0, 5)], l = R(1, 6), d = P(DIR), n = R(3, 6);
            const prog = Array.from({ length: n }, () => P(['F', 'F', 'F', 'D', 'E']));
            const r = anda(c, l, d, prog);
            if (!r.casa || !prog.includes('F')) continue;
            let ok = true; { const t = anda(c, l, d, []); }
            for (let k = 1; k <= prog.length; k++) if (!anda(c, l, d, prog.slice(0, k)).casa) ok = false;
            if (!ok) continue;
            const opts = new Set([r.casa]);
            while (opts.size < 4) opts.add(COLS[R(0, 5)] + R(1, 6));
            return { q: `Tabuleiro 6 × 6 (colunas A a F, linhas 1 a 6; norte é para cima). O robô está em <b>${c}${l}</b>, virado para o <b>${NOMED[d]}</b>. Programa: <b>${prog.join(' ')}</b>. Em que casa ele termina?`, opts: E([...opts]), a: r.casa, exp: 'Passo a passo: ' + r.passos.join(' → ') + '.' };
          }
        },
        6: () => {
          const t = R(0, 1);
          if (t == 0) {
            const a = R(5, 13) * 10, b = R(1, 3) * 10 + R(0, 1) * 5;
            return { q: `O centro do robô está a <b>${a} cm</b> do topo da arena e o centro da padaria a <b>${b} cm</b> do topo. Quanto o robô anda para cima?`, a: a - b, exp: `${a} − ${b} = ${a - b} cm.` };
          }
          const x = R(5, 15) * 10, y = R(5, 15) * 10;
          return { q: `O entregador anda <b>${x} cm</b>, gira e anda mais <b>${y} cm</b>. Quantos centímetros ele andou no total?`, a: x + y, exp: `${x} + ${y} = ${x + y} cm. O giro não muda a distância andada.` };
        },
      },
    },
    rob_a2: {
      T: ['O para-choque e a decisão', 'Medindo a distância com o eco', 'Enxergando cores', 'Seguindo a linha', 'O giroscópio e os números negativos', 'Projeto: o robô aspirador'],
      G: {
        1: () => {
          const t = R(0, 2), pc = R(1, 10) * 10, v = pc * 3 / 10;
          if (t == 0) return { q: `No Laboratório, 100% dos motores = 30 cm por segundo. Quantos cm por segundo o robô anda a <b>${pc}%</b>?`, a: v, exp: `10% = 30 ÷ 10 = 3 cm/s. ${pc}% = ${pc / 10} × 3 = ${v} cm/s.` };
          if (t == 1) { const s = R(2, 9); return { q: `Com os motores a <b>${pc}%</b> (100% = 30 cm/s), quantos centímetros o robô anda em <b>${s} segundos</b>?`, a: v * s, exp: `${pc}% = ${pc / 10} × 3 = ${v} cm/s. Em ${s} s: ${s} × ${v} = ${v * s} cm.` }; }
          const s = R(2, 9), d = 15 * s;
          return { q: `Uma caixa está <b>${d} cm</b> à frente do para-choque. Com os motores a 50% (15 cm/s), em quantos segundos o robô encosta?`, a: s, exp: `${d} ÷ 15 = ${s}, porque ${s} × 15 = ${d}.` };
        },
        2: () => {
          const t = R(0, 2);
          if (t == 0) { const ms = R(1, 12); return { q: `O som anda 34 cm por milésimo de segundo. O eco voltou em <b>${ms} ms</b>. A quantos cm está a parede?`, a: 17 * ms, exp: `Caminho de ida e volta: ${ms} × 34 = ${34 * ms} cm. Distância = metade: ${34 * ms} ÷ 2 = ${17 * ms} cm (ou 17 × ${ms}).` }; }
          if (t == 1) { const ms = R(1, 12), d = 17 * ms; return { q: `A parede está a <b>${d} cm</b>. Em quantos milésimos de segundo o eco volta? (o som anda 34 cm por ms)`, a: ms, exp: `Caminho: 2 × ${d} = ${2 * d} cm. Tempo: ${2 * d} ÷ 34 = ${ms} ms.` }; }
          const m = R(3, 40), k = R(3, 40), op = P(['<', '>']), res = op == '<' ? m < k : m > k;
          return { q: `O sensor mede <b>${m} cm</b>. A condição <b>distância ${op == '<' ? '&lt;' : '&gt;'} ${k}</b> é verdadeira ou falsa?`, opts: ['verdadeira', 'falsa'], a: res ? 'verdadeira' : 'falsa', exp: `${m} ${res ? 'é' : 'não é'} ${op == '<' ? 'menor' : 'maior'} que ${k}.` };
        },
        3: () => {
          const t = R(0, 1), F = [['azul', 55, 77], ['verde', 95, 117], ['vermelho', 135, 157], ['amarelo', 170, 192]];
          if (t == 0) { const f = P(F), d = f[1] - 18; return { q: `A 9 cm/s, saindo de 18 cm, quantos centímetros o robô anda até chegar à faixa <b>${f[0]}</b>, que começa em ${f[1]} cm?`, a: d, exp: `${f[1]} − 18 = ${d} cm.` }; }
          for (; ;) { const s = R(4, 19), x = 18 + 9 * s, f = F.find(f => x >= f[1] && x <= f[2]); const cor = f ? f[0] : 'branco';
            return { q: `Faixas: azul 55–77, verde 95–117, vermelho 135–157, amarelo 170–192 cm. O robô sai de 18 cm a 9 cm/s. Que cor está embaixo dele depois de <b>${s} segundos</b>?`, opts: ['azul', 'verde', 'vermelho', 'amarelo', 'branco'], a: cor, exp: `Anda ${s} × 9 = ${9 * s} cm; posição 18 + ${9 * s} = ${x} cm: ${cor}.` }; }
        },
        4: () => {
          const t = R(0, 1);
          if (t == 0) { const c = P([['branco', 'branco', 'seguir reto'], ['preto', 'branco', 'virar para a esquerda'], ['branco', 'preto', 'virar para a direita'], ['preto', 'preto', 'parar (cruzamento)']]);
            return { q: `Sensor esquerdo vê <b>${c[0]}</b> e sensor direito vê <b>${c[1]}</b>. O que o seguidor de linha deve fazer?`, opts: ['seguir reto', 'virar para a esquerda', 'virar para a direita', 'parar (cruzamento)'], a: c[2], exp: 'O lado que vê preto é o lado para onde a linha foi. Os dois brancos: a linha está entre eles. Os dois pretos: cruzamento.' }; }
          const n = R(2, 5);
          return { q: `Um robô tem <b>${n}</b> sensores de linha, cada um vê preto ou branco. Quantos casos diferentes ele pode ver?`, a: 2 ** n, exp: `${Array(n).fill(2).join(' × ')} = ${2 ** n}.` };
        },
        5: () => {
          const n = R(2, 4), gs = Array.from({ length: n }, () => (R(0, 1) ? 1 : -1) * P([30, 45, 60, 90, 120, 180]));
          const tot = gs.reduce((a, b) => a + b, 0), f = g => g > 0 ? `${g}° para a direita` : `${-g}° para a esquerda`;
          let parc = gs[0], passos = [`começa em ${gs[0]}`.replace('-', '−')];
          for (const g of gs.slice(1)) { passos.push(`${parc} ${g > 0 ? '+' : '−'} ${Math.abs(g)} = ${parc + g}`.replace(/-(\d)/g, '−$1')); parc += g; }
          return { q: `O giroscópio começa em 0 (direita conta +, esquerda conta −). O robô gira ${gs.map(f).join(', depois ')}. Quanto mostra o giroscópio? (para negativo, use o sinal de menos)`, a: tot, neg: true, exp: passos.join('; ') + '.' };
        },
        6: () => {
          const t = R(0, 2);
          if (t == 0) { const a = R(10, 40) * 10, b = R(8, 30) * 10; return { q: `Qual a área, em cm², de uma sala de <b>${a} cm</b> por <b>${b} cm</b>?`, a: a * b, exp: `${a} × ${b} = ${a * b} cm².` }; }
          if (t == 1) { const a = R(5, 20) * 10, b = R(4, 15) * 10; return { q: `O aspirador dá voltas num retângulo de <b>${a} cm</b> por <b>${b} cm</b>. Quantos cm ele anda numa volta?`, a: 2 * (a + b), exp: `${a} + ${b} + ${a} + ${b} = ${2 * (a + b)} cm.` }; }
          const l = P([20, 25, 30, 40]), c = R(2, 10) * 500, ar = l * c;
          return { q: `Um aspirador de <b>${l} cm</b> de largura anda <b>${c} cm</b> sem passar duas vezes no mesmo lugar. Quantos cm² ele limpa?`, a: ar, exp: `A faixa limpa é um retângulo: ${c} × ${l} = ${ar} cm² (${ar / 10000} m², porque 1 m² = 10 000 cm²).` };
        },
      },
    },
    rob_a3: {
      T: ['Variáveis: o robô que conta', 'E, ou, não: juntando perguntas', 'Labirintos', 'O robô que sorteia', 'O robô cientista', 'Projeto: o robô de resgate'],
      G: {
        1: () => {
          const t = R(0, 1);
          if (t == 0) { const a = R(0, 9), ops = Array.from({ length: R(3, 5) }, () => P([1, 2, 3, -1, -2])); let v = a, ps = [`começa em ${a}`];
            for (const o of ops) { ps.push(`${v} ${o > 0 ? '+' : '−'} ${Math.abs(o)} = ${v + o}`); v += o; }
            return { q: `A variável <b>pontos</b> começa em ${a}. O programa faz, em ordem: ${ops.map(o => `alterar pontos por ${o}`.replace('-', '−')).join('; ')}. Quanto vale pontos no fim?`, a: v, neg: true, exp: ps.join('; ') + '.' }; }
          const v = P([9, 12, 15, 18]), tt = R(2, 12);
          return { q: `O robô anda ${v} cm por segundo: d = ${v} × t. Em ${v} × t = <b>${v * tt}</b>, quanto vale a incógnita t?`, a: tt, exp: `${v} × ${tt} = ${v * tt}, então t = ${tt}.` };
        },
        2: () => {
          const a = R(0, 1) == 1, b = R(0, 1) == 1, op = P(['e', 'ou', 'não A', 'não B']);
          const r = op == 'e' ? a && b : op == 'ou' ? a || b : op == 'não A' ? !a : !b, VF = x => x ? 'V' : 'F';
          const q = op == 'e' ? 'A e B' : op == 'ou' ? 'A ou B' : op;
          return { q: `A = <b>${VF(a)}</b> e B = <b>${VF(b)}</b>. Quanto vale <b>${q}</b>?`, opts: ['V', 'F'], a: VF(r), exp: op == 'e' ? '"e" só é V quando as duas partes são V.' : op == 'ou' ? '"ou" é V quando pelo menos uma parte é V.' : '"não" inverte: V vira F e F vira V.' };
        },
        3: () => {
          const D = ['norte', 'leste', 'sul', 'oeste'], ini = R(0, 3), gs = Array.from({ length: R(2, 5) }, () => P(['D', 'E']));
          let k = ini; for (const g of gs) k = (k + (g == 'D' ? 1 : 3)) % 4;
          return { q: `O robô está virado para o <b>${D[ini]}</b> e faz os giros <b>${gs.join(', ')}</b> (D = 90° à direita, E = 90° à esquerda). Para onde fica virado?`, opts: D, a: D[k], exp: `Cada D anda uma posição em norte → leste → sul → oeste; cada E volta uma. Resultado: ${D[k]}.` };
        },
        4: () => {
          const t = R(0, 1);
          if (t == 0) { const n = P([4, 5, 8, 10, 20]), f = R(1, n - 1);
            return { q: `O robô sorteia um número inteiro de 1 a ${n}. Qual a probabilidade, em porcentagem, de sair um número de 1 a ${f}?`, a: 100 * f / n, exp: `${f} favoráveis em ${n} possíveis: ${f}/${n} = ${(f / n).toString().replace('.', ',')} = ${100 * f / n}%.` }; }
          const a = R(10, 80), b = a + R(10, 100);
          return { q: `Quantos números inteiros existem no sorteio de <b>${a}</b> a <b>${b}</b> (os dois extremos contam)?`, a: b - a + 1, exp: `${b} − ${a} + 1 = ${b - a + 1}.` };
        },
        5: () => {
          const n = R(4, 6), m = R(20, 60);
          let v = Array.from({ length: n - 1 }, () => m + R(-4, 4)); v.push(n * m - v.reduce((x, y) => x + y, 0));
          if (Math.abs(v[n - 1] - m) > 6) v[n - 1] = m, v[0] = n * m - v.slice(1).reduce((x, y) => x + y, 0);
          v = E(v); const t = R(0, 1);
          if (t == 0) return { q: `Um sensor mediu: <b>${v.join(', ')}</b> cm. Qual a média?`, a: m, exp: `Soma: ${v.join(' + ')} = ${n * m}. Média: ${n * m} ÷ ${n} = ${m} cm.` };
          return { q: `Um sensor mediu: <b>${v.join(', ')}</b> cm. Qual a amplitude?`, a: Math.max(...v) - Math.min(...v), exp: `Maior menos menor: ${Math.max(...v)} − ${Math.min(...v)} = ${Math.max(...v) - Math.min(...v)} cm.` };
        },
        6: () => {
          const t = R(0, 1);
          if (t == 0) { const a = R(3, 10) * 10, b = R(1, 10) * 10, m = (a + b) / 2;
            return { q: `Rodas a <b>${a}%</b> e <b>${b}%</b>. Qual a velocidade média do centro, em cm/s? (100% = 30 cm/s)`, a: m * 0.3, tol: 0.01, exp: `Média das rodas: (${a} + ${b}) ÷ 2 = ${m}%. 10% = 3 cm/s, então ${m}% = ${(m / 10).toString().replace('.', ',')} × 3 = ${(m * 0.3).toFixed(1).replace('.', ',').replace(',0', '')} cm/s.` }; }
          const v = P([15, 18, 12]), s = R(5, 20);
          return { q: `O robô de resgate anda a <b>${v} cm/s</b>. Quantos cm anda em <b>${s} s</b>?`, a: v * s, exp: `${s} × ${v} = ${v * s} cm.` };
        },
      },
    },
    rob_b1: {
      T: ['Fluxograma, pseudocódigo e Python', 'O robô no plano cartesiano', 'Velocidade, distância e tempo', 'A roda e o π', 'Figuras com a caneta'],
      G: {
        1: () => {
          const t = R(0, 2);
          if (t == 0) { const n = R(3, 12); return { q: `Quantas vezes repete <b>for i in range(${n}):</b>?`, a: n, exp: `i vale 0, 1, …, ${n - 1}: são ${n} valores, ${n} repetições.` }; }
          if (t == 1) { const n = R(3, 9); return { q: `Em <b>for i in range(${n}):</b>, qual é o último valor de i?`, a: n - 1, exp: `range(${n}) começa em 0 e para antes de ${n}: o último é ${n - 1}.` }; }
          const n = R(3, 6), k = P([5, 10, 2, 3]); let soma = 0, ps = []; for (let i = 0; i < n; i++) { soma += k * i; ps.push(k * i); }
          return { q: `Um programa tem <b>for i in range(${n}):</b> e, dentro, <b>robo.mover(${k} * i)</b>. Quanto o robô anda ao todo, em cm?`, a: soma, exp: `i vale 0 a ${n - 1}; os movimentos são ${ps.join(', ')}. Soma: ${soma} cm.` };
        },
        2: () => {
          const t = R(0, 2), T3 = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [7, 24, 25], [9, 12, 15], [20, 21, 29]];
          if (t == 0) { const [a, b, c] = P(T3), k = P([1, 2, 5, 10]), x0 = R(0, 6) * 5, y0 = R(0, 4) * 5;
            const A = [x0, y0], B = [x0 + a * k, y0 + b * k];
            return { q: `Qual a distância em linha reta de <b>(${A[0]}, ${A[1]})</b> até <b>(${B[0]}, ${B[1]})</b>, em cm?`, a: c * k, exp: `Catetos: ${a * k} e ${b * k}. ${a * k}² + ${b * k}² = ${a * a * k * k} + ${b * b * k * k} = ${c * c * k * k}. √${c * c * k * k} = ${c * k} cm.` }; }
          if (t == 1) { const x1 = R(0, 10) * 10, x2 = R(0, 18) * 10 + 20, y1 = R(0, 7) * 10, y2 = R(0, 12) * 10, c = P(['x', 'y']);
            const m = c == 'x' ? (x1 + x2) / 2 : (y1 + y2) / 2;
            return { q: `Qual a coordenada <b>${c}</b> do ponto médio entre (${x1}, ${y1}) e (${x2}, ${y2})?`, a: m, tol: 0.01, exp: c == 'x' ? `(${x1} + ${x2}) ÷ 2 = ${x1 + x2} ÷ 2 = ${String(m).replace('.', ',')}.` : `(${y1} + ${y2}) ÷ 2 = ${y1 + y2} ÷ 2 = ${String(m).replace('.', ',')}.` }; }
          const x1 = R(1, 9) * 10, x2 = R(1, 19) * 10, y = R(1, 13) * 10;
          return { q: `O robô vai de (${x1}, ${y}) até (${x2}, ${y}). Quantos centímetros ele anda?`, a: Math.abs(x2 - x1), exp: `O y não muda. No x: ${Math.max(x1, x2)} − ${Math.min(x1, x2)} = ${Math.abs(x2 - x1)} cm.` };
        },
        3: () => {
          const t = R(0, 3);
          if (t == 0) { const p = R(1, 10) * 10; return { q: `No Laboratório, 100% = 30 cm/s. Quantos cm/s o robô anda com os motores a <b>${p}%</b>?`, a: p * 0.3, tol: 0.01, exp: `10% = 3 cm/s; ${p}% = ${p / 10} × 3 = ${String(p * 0.3).replace('.', ',')} cm/s.` }; }
          if (t == 1) { const v = P([6, 9, 12, 15, 18, 21, 24]), tt = R(2, 12); return { q: `Um robô andou <b>${v * tt} cm</b> em <b>${tt} s</b>. Qual a velocidade média, em cm/s?`, a: v, exp: `v = d ÷ t = ${v * tt} ÷ ${tt} = ${v} cm/s.` }; }
          if (t == 2) { const v = P([9, 12, 15, 18, 30]), tt = R(2, 10); return { q: `A <b>${v} cm/s</b>, quanto tempo o robô leva para andar <b>${v * tt} cm</b>?`, a: tt, exp: `t = d ÷ v = ${v * tt} ÷ ${v} = ${tt} s.` }; }
          const x0 = R(0, 6) * 5, v = P([6, 9, 12, 15, 18]), tt = R(1, 8);
          return { q: `A posição do robô é <b>x = ${x0} + ${v} × t</b>. Quanto vale x para t = ${tt}?`, a: x0 + v * tt, exp: `${x0} + ${v} × ${tt} = ${x0} + ${v * tt} = ${x0 + v * tt}.` };
        },
        4: () => {
          const t = R(0, 2), pi = 3.14;
          if (t == 0) { const d = P([4, 5, 6, 8, 10, 12, 20]); return { q: `Uma roda tem <b>${d} cm</b> de diâmetro. Quanto ela anda numa volta, em cm? (use π = 3,14)`, a: +(pi * d).toFixed(2), tol: 0.01, exp: `C = π × d = 3,14 × ${d} = ${(pi * d).toFixed(2).replace('.', ',')} cm.` }; }
          if (t == 1) { const d = P([4, 5, 6, 8, 10]), n = R(2, 12); return { q: `Uma roda de <b>${d} cm</b> de diâmetro dá <b>${n} voltas</b>. Quanto o robô anda, em cm? (π = 3,14)`, a: +(pi * d * n).toFixed(2), tol: 0.02, exp: `Uma volta: 3,14 × ${d} = ${(pi * d).toFixed(2).replace('.', ',')} cm. ${n} voltas: ${n} × ${(pi * d).toFixed(2).replace('.', ',')} = ${(pi * d * n).toFixed(2).replace('.', ',')} cm.` }; }
          const d = P([5, 10, 20]), n = R(2, 10);
          return { q: `Uma roda anda <b>${(pi * d * n).toFixed(1).replace('.', ',')} cm</b> em <b>${n} voltas</b>. Qual o diâmetro da roda, em cm? (π = 3,14)`, a: d, tol: 0.05, exp: `Uma volta: ${(pi * d * n).toFixed(1).replace('.', ',')} ÷ ${n} = ${(pi * d).toFixed(1).replace('.', ',')} cm. Diâmetro: ${(pi * d).toFixed(1).replace('.', ',')} ÷ 3,14 = ${d} cm.` };
        },
        5: () => {
          const t = R(0, 3), [n, nome] = P(POLI);
          if (t == 0) return { q: `Quanto vale cada giro do robô para desenhar um <b>${nome}</b>, em graus?`, a: 360 / n, tol: 0.01, exp: `${n} giros iguais somam 360°: 360 ÷ ${n} = ${String(+(360 / n).toFixed(2)).replace('.', ',')}°.` };
          if (t == 1) return { q: `Qual o ângulo interno de um <b>${nome}</b>, em graus?`, a: 180 - 360 / n, tol: 0.01, exp: `Giro: 360 ÷ ${n} = ${String(+(360 / n).toFixed(2)).replace('.', ',')}°. Interno: 180 − giro = ${String(+(180 - 360 / n).toFixed(2)).replace('.', ',')}°.` };
          if (t == 2) { const g = P([20, 24, 30, 36, 40, 45, 60, 72, 90, 120]); return { q: `O robô gira sempre <b>${g}°</b> e fecha a figura depois de uma volta. Quantos lados tem o polígono?`, a: 360 / g, exp: `360 ÷ ${g} = ${360 / g} lados.` }; }
          const l = R(2, 12) * 5; return { q: `Qual o perímetro de um <b>${nome}</b> de lado ${l} cm?`, a: n * l, exp: `${n} × ${l} = ${n * l} cm.` };
        },
      },
    },
    rob_b2: {
      T: ['Liga-desliga', 'Controle proporcional', 'Seguidor com dois sensores', 'Ruído e média', 'Projeto: a corrida na pista'],
      G: {
        1: () => {
          const t = R(0, 2);
          if (t == 0) { const alvo = P([15, 20, 25, 30, 40]), m = R(5, 120); return { q: `O alvo é <b>${alvo} cm</b> e o sensor mede <b>${m} cm</b>. Qual o erro (medida − alvo)?`, a: m - alvo, neg: true, exp: `${m} − ${alvo} = ${m - alvo}.` }; }
          if (t == 1) { const p = R(1, 10) * 10, dt = P([0.1, 0.2, 0.5]); const v = p * 0.3; return { q: `A <b>${p}%</b> (100% = 30 cm/s), quantos cm o robô anda entre duas medidas de um sensor que mede a cada <b>${String(dt).replace('.', ',')} s</b>?`, a: +(v * dt).toFixed(2), tol: 0.01, exp: `${p}% = ${String(v).replace('.', ',')} cm/s. ${String(v).replace('.', ',')} × ${String(dt).replace('.', ',')} = ${String(+(v * dt).toFixed(2)).replace('.', ',')} cm.` }; }
          const n = P([2, 4, 5, 10, 20]); return { q: `Um sensor mede <b>${n} vezes por segundo</b>. De quanto em quanto tempo ele mede, em segundos?`, a: 1 / n, tol: 0.001, exp: `1 ÷ ${n} = ${String(1 / n).replace('.', ',')} s.` };
        },
        2: () => {
          const t = R(0, 1), k = P([0.5, 1, 2, 3, 4]), alvo = P([20, 25, 30]);
          if (t == 0) { const d = alvo + R(-5, 40), m = Math.max(-100, Math.min(100, k * (d - alvo)));
            return { q: `Controle proporcional: motor = ${String(k).replace('.', ',')} × (distância − ${alvo}), limitado entre −100 e 100. Quanto vale o motor (em %) quando a distância é <b>${d} cm</b>?`, a: m, neg: true, tol: 0.01, exp: `Erro: ${d} − ${alvo} = ${d - alvo}. ${String(k).replace('.', ',')} × ${d - alvo} = ${String(k * (d - alvo)).replace('.', ',')}${Math.abs(k * (d - alvo)) > 100 ? ', que passa do limite: ' + m + '%' : '%'}.` }; }
          const kk = P([2, 3, 4, 5]); return { q: `Escreva motor = ${kk} × (d − ${alvo}) como função afim: motor = ${kk}d − <b>?</b>`, a: kk * alvo, exp: `Distributiva: ${kk} × d − ${kk} × ${alvo} = ${kk}d − ${kk * alvo}.` };
        },
        3: () => {
          const t = R(0, 1);
          if (t == 0) { const a = R(20, 40), b = R(12, a - 2); const red = Math.round((a - b) / a * 1000) / 10;
            return { q: `Um programa fazia a volta em <b>${a} s</b> e o novo faz em <b>${b} s</b>. Qual a redução do tempo, em porcentagem? (uma casa decimal)`, a: red, tol: 0.06, exp: `${a} − ${b} = ${a - b}; ${a - b} ÷ ${a} ≈ ${String(red).replace('.', ',')}%.` }; }
          const v = P([15, 18, 20, 24, 25]), tt = R(12, 30); return { q: `Uma pista tem <b>${v * tt} cm</b> e o robô faz a volta em <b>${tt} s</b>. Qual a velocidade média, em cm/s?`, a: v, exp: `${v * tt} ÷ ${tt} = ${v} cm/s.` };
        },
        4: () => {
          const n = R(4, 6), m = R(20, 60); let v = Array.from({ length: n - 1 }, () => m + R(-6, 6)); v.push(n * m - v.reduce((x, y) => x + y, 0));
          if (Math.abs(v[n - 1] - m) > 8) { v[n - 1] = m; v[0] = n * m - v.slice(1).reduce((x, y) => x + y, 0); }
          v = E(v); const t = R(0, 1);
          if (t == 0) return { q: `Leituras de um sensor com ruído: <b>${v.join(', ')}</b> cm. Qual a média?`, a: m, exp: `Soma: ${v.join(' + ')} = ${n * m}. Média: ${n * m} ÷ ${n} = ${m} cm.` };
          return { q: `Leituras de um sensor com ruído: <b>${v.join(', ')}</b> cm. Qual a amplitude?`, a: Math.max(...v) - Math.min(...v), exp: `${Math.max(...v)} − ${Math.min(...v)} = ${Math.max(...v) - Math.min(...v)} cm.` };
        },
        5: () => {
          const t = R(0, 1);
          if (t == 0) { const le = R(15, 100), ld = R(15, 100); return { q: `Luz esquerda <b>${le}</b> e luz direita <b>${ld}</b>. Qual o erro (esquerda − direita)?`, a: le - ld, neg: true, exp: `${le} − ${ld} = ${le - ld}.` }; }
          const base = P([60, 70, 80]), k = P([0.5, 1]), e = R(-30, 30), lado = P(['esquerdo', 'direito']);
          const m = lado == 'esquerdo' ? base + k * e : base - k * e, mm = Math.max(-100, Math.min(100, m));
          return { q: `Base ${base}, k = ${String(k).replace('.', ',')}, erro = <b>${e}</b>. Quanto vale o motor <b>${lado}</b>? (esquerdo = base + k × erro; direito = base − k × erro; limite 100)`, a: mm, neg: true, tol: 0.01,
            exp: `${lado == 'esquerdo' ? `${base} + ${String(k).replace('.', ',')} × (${e})` : `${base} − ${String(k).replace('.', ',')} × (${e})`} = ${String(m).replace('.', ',')}${m > 100 ? ' → 100 (limite)' : ''}.` };
        },
      },
    },
    rob_b3: {
      T: ['Onde estou? Seno e cosseno', 'O mapa em grade', 'O caminho mais curto', 'Funções: os seus próprios blocos', 'Projeto: o resgate completo'],
      G: {
        1: () => {
          const V = n => String(n).replace('.', ','), t = R(0, 2);
          if (t == 2) { const a = P([0, 30, 45, 90]), e = P([30, 45, 60, 90]), d = P([30, 45, 60, 90, 120]), fim = a + e - d;
            return { q: `O ângulo do robô é <b>${a}°</b>. Ele gira <b>${e}° à esquerda</b> e depois <b>${d}° à direita</b>. Qual o ângulo no fim?`, a: fim, neg: true, exp: `Esquerda soma, direita subtrai: ${a} + ${e} − ${d} = ${fim}°.` }; }
          const T = { 0: [1, 0], 30: [0.866, 0.5], 60: [0.5, 0.866], 90: [0, 1], 180: [-1, 0] }, ang = P([0, 30, 60, 90, 180]), d = P([20, 40, 50, 60, 80, 100]);
          const [c, sn] = T[ang], eixo = t == 0 ? 'x' : 'y', f = t == 0 ? c : sn, r = +(d * f).toFixed(2);
          return { q: `O robô anda <b>${d} cm</b> na direção de <b>${ang}°</b>. Quanto muda o <b>${eixo}</b>? (cos ${ang}° = ${V(c)}; sen ${ang}° = ${V(sn)})`, a: r, neg: true, tol: 0.06,
            exp: `${eixo} muda ${d} × ${t == 0 ? 'cos' : 'sen'} ${ang}° = ${d} × ${V(f)} = ${V(r)} cm.` };
        },
        2: () => {
          const t = R(0, 2);
          if (t == 0) { const c = R(0, 9), l = R(0, 6), e = P(['x', 'y']), v = 20 * (e == 'x' ? c : l) + 10;
            return { q: `Casas de 20 cm. Qual o <b>${e}</b> do centro da casa <b>(${c}, ${l})</b>, em cm?`, a: v, exp: `20 × ${e == 'x' ? c : l} + 10 = ${v} cm.` }; }
          if (t == 1) { const a = [R(0, 4), R(0, 3)], b = [R(5, 9), R(3, 6)], n = (b[0] - a[0]) + (b[1] - a[1]);
            return { q: `Andando só na horizontal e na vertical, quantas casas no mínimo de <b>(${a[0]}, ${a[1]})</b> até <b>(${b[0]}, ${b[1]})</b>, sem paredes?`, a: n, exp: `(${b[0]} − ${a[0]}) + (${b[1]} − ${a[1]}) = ${b[0] - a[0]} + ${b[1] - a[1]} = ${n} casas.` }; }
          const [p, q, h] = P([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 6, 10]]);
          return { q: `Qual a distância <b>em linha reta</b>, em casas, de (0, 0) até <b>(${p}, ${q})</b>?`, a: h, exp: `${p}² + ${q}² = ${p * p} + ${q * q} = ${h * h}; √${h * h} = ${h} casas.` };
        },
        3: () => {
          const t = R(0, 2);
          if (t == 0) { const c = R(0, 7), l = R(0, 5);
            return { q: `Numa grade sem paredes, as ondas começam com 0 na casa (0, 0). Que número recebe a casa <b>(${c}, ${l})</b>?`, a: c + l, exp: `Sem paredes, o número é ${c} + ${l} = ${c + l}.` }; }
          const n = R(8, 25);
          if (t == 1) return { q: `A chegada recebeu o número <b>${n}</b> nas ondas. Quantos cm tem o caminho mais curto (casas de 20 cm)?`, a: 20 * n, exp: `${n} × 20 = ${20 * n} cm.` };
          const tm = Math.round(20 * n / 18 * 10) / 10;
          return { q: `O caminho mais curto tem <b>${n} casas</b> de 20 cm. A 18 cm/s, quantos segundos o robô leva andando, sem contar os giros? (uma casa decimal)`, a: tm, tol: 0.06, exp: `${n} × 20 = ${20 * n} cm; ${20 * n} ÷ 18 ≈ ${String(tm).replace('.', ',')} s.` };
        },
        4: () => {
          const t = R(0, 2);
          if (t == 0) { const n = P([3, 4, 5, 6, 8, 9, 10, 12]); return { q: `Uma flor de <b>${n}</b> quadrados deve fechar uma volta. Qual o giro entre um quadrado e outro, em graus?`, a: 360 / n, exp: `360 ÷ ${n} = ${360 / n}°.` }; }
          if (t == 1) { const n = R(3, 8), l = P([10, 15, 20, 25, 30]); return { q: `A flor tem <b>${n}</b> quadrados feitos com quadrado(<b>${l}</b>). Qual o traço total, em cm?`, a: 4 * l * n, exp: `${n} × 4 × ${l} = ${4 * l * n} cm.` }; }
          const p = P([5, 10, 15, 20]), s0 = p * R(3, 7); let soma = 0, lados = []; for (let x = s0; x > 0; x -= p) { soma += x; lados.push(x); }
          return { q: `espiral(lado): se lado &gt; 0, anda lado, gira 90° e chama espiral(lado − ${p}). Qual o traço total de <b>espiral(${s0})</b>, em cm?`, a: soma, exp: `Lados ${lados.join(', ')}. Soma: ${soma} cm.` };
        },
        5: () => {
          const t = R(0, 2);
          if (t == 0) { const k = R(1, 9), c = P([20, 25, 30]); return { q: `função frente(casas): mover ${c} × casas cm. Quantos cm anda <b>frente(${k})</b>?`, a: c * k, exp: `${c} × ${k} = ${c * k} cm.` }; }
          if (t == 1) { const g = P([270, 360, 450, 540, 720]); return { q: `Os giros de um percurso somam <b>${g}°</b>. A 120° por segundo, quantos segundos levam?`, a: g / 120, tol: 0.01, exp: `${g} ÷ 120 = ${String(g / 120).replace('.', ',')} s.` }; }
          const n = P([9, 12, 15, 18]); return { q: `A ida até a vítima tem <b>${n} casas</b> de 20 cm. Ida e volta pelo mesmo caminho somam quantos cm?`, a: 2 * n * 20, exp: `${n} + ${n} = ${2 * n} casas; ${2 * n} × 20 = ${40 * n} cm.` };
        },
      },
    },
    rob_b4: {
      T: ['Ângulos e giros', 'A volta da roda e o número π', 'Gráficos de sensores', 'Médias e erros', 'A chance de um sensor errar', 'Robôs na fábrica e no espaço'],
      G: {
        1: () => {
          const n = P([3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20]), t = R(0, 2), e = 360 / n;
          if (t == 0) return { q: `Qual o giro do robô (ângulo externo), em graus, para desenhar um polígono regular de <b>${n}</b> lados?`, a: e, exp: `360 ÷ ${n} = ${e}°.` };
          if (t == 1) return { q: `Qual o ângulo <b>interno</b> de um polígono regular de <b>${n}</b> lados, em graus?`, a: 180 - e, exp: `Externo: 360 ÷ ${n} = ${e}°. Interno: 180 − ${e} = ${180 - e}°.` };
          return { q: `Qual a <b>soma dos ângulos internos</b> de um polígono de <b>${n}</b> lados, em graus?`, a: (n - 2) * 180, exp: `(${n} − 2) × 180 = ${n - 2} × 180 = ${(n - 2) * 180}°.` };
        },
        2: () => {
          const V = x => String(x).replace('.', ','), t = R(0, 2), d = P([4, 5, 6, 8, 10, 12, 15]), c = +(Math.PI * d).toFixed(2);
          if (t == 0) return { q: `Quantos cm anda, em uma volta, uma roda de <b>${d} cm</b> de diâmetro? (use π ≈ 3,1416; duas casas decimais)`, a: c, tol: 0.05, exp: `3,1416 × ${d} ≈ ${V(c)} cm.` };
          if (t == 1) { const k = R(2, 8), dist = +(k * c).toFixed(1); return { q: `Uma roda de <b>${d} cm</b> (uma volta ≈ ${V(c)} cm). Quantas voltas para andar <b>${V(dist)} cm</b>?`, a: k, tol: 0.05, exp: `${V(dist)} ÷ ${V(c)} ≈ ${k} voltas.` }; }
          const rpm = P([30, 60, 90, 120]), v = +(rpm * c / 60).toFixed(1);
          return { q: `Motor a <b>${rpm} voltas por minuto</b> com roda de ${d} cm (uma volta ≈ ${V(c)} cm). Qual a velocidade em cm/s? (uma casa decimal)`, a: v, tol: 0.1, exp: `${rpm} × ${V(c)} = ${V(+(rpm * c).toFixed(1))} cm por minuto; ÷ 60 ≈ ${V(v)} cm/s.` };
        },
        3: () => {
          const d0 = P([120, 138, 150, 180]), v = P([10, 12, 15, 20]), t = R(0, 1);
          if (t == 0) { const tt = R(1, Math.floor((d0 - 20) / v)); return { q: `A distância à parede segue <b>d = ${d0} − ${v} × t</b>. Quanto vale d em <b>t = ${tt} s</b>?`, a: d0 - v * tt, exp: `${d0} − ${v} × ${tt} = ${d0} − ${v * tt} = ${d0 - v * tt} cm.` }; }
          const k = R(2, Math.floor((d0 - 20) / v)), alvo = d0 - v * k;
          return { q: `A distância segue <b>d = ${d0} − ${v} × t</b>. Em que instante t (s) a distância é <b>${alvo} cm</b>?`, a: k, exp: `${d0} − ${v}t = ${alvo} → ${v}t = ${d0 - alvo} → t = ${d0 - alvo} ÷ ${v} = ${k} s.` };
        },
        4: () => {
          const t = R(0, 2), f = P([0.8, 0.85, 0.9, 0.95]), V = x => String(x).replace('.', ',');
          if (t == 0) { const p = P([50, 100, 200]), a = +(p * f).toFixed(1); return { q: `Pedimos <b>${p} cm</b> e o robô andou <b>${V(a)} cm</b>. Qual o fator de correção?`, a: f, tol: 0.001, exp: `${V(a)} ÷ ${p} = ${V(f)}.` }; }
          if (t == 1) { const want = P([60, 90, 120, 150]), r = +(want / f).toFixed(1); return { q: `Com fator <b>${V(f)}</b>, quanto pedir para o robô andar <b>${want} cm</b>? (uma casa decimal)`, a: r, tol: 0.1, exp: `${want} ÷ ${V(f)} ≈ ${V(r)} cm.` }; }
          const want = P([40, 50, 80, 100, 120, 200]), err = P([2, 4, 5, 6, 8, 10]), pct = +(err / want * 100).toFixed(1);
          return { q: `Queria parar a <b>${want} cm</b> e o erro absoluto foi de <b>${err} cm</b>. Qual o erro relativo, em %? (uma casa decimal)`, a: pct, tol: 0.06, exp: `${err} ÷ ${want} = ${V(+(err / want).toFixed(4))} = ${V(pct)}%.` };
        },
        5: () => {
          const p = P([0.1, 0.2, 0.05, 0.3]), n = R(2, 3), t = R(0, 1), V = x => String(x).replace('.', ',');
          if (t == 0) { const r = +(p ** n).toFixed(6); return { q: `Um sensor erra com probabilidade <b>${V(p)}</b>, e as leituras são independentes. Qual a chance de errar <b>${n} vezes seguidas</b>? (número decimal)`, a: r, tol: 1e-6, exp: `${Array(n).fill(V(p)).join(' × ')} = ${V(r)}.` }; }
          const r = +((1 - p) ** n).toFixed(6); return { q: `Um sensor erra com probabilidade <b>${V(p)}</b>. Qual a chance de <b>acertar ${n} leituras seguidas</b>? (número decimal)`, a: r, tol: 1e-4, exp: `Acerto: 1 − ${V(p)} = ${V(+(1 - p).toFixed(2))}. ${Array(n).fill(V(+(1 - p).toFixed(2))).join(' × ')} ≈ ${V(r)}.` };
        },
        6: () => {
          const t = R(0, 2);
          if (t == 0) { const n = R(3, 6); let f = 1; for (let i = 2; i <= n; i++) f *= i; return { q: `Com <b>${n}</b> máquinas para visitar, quantas ordens de visita existem?`, a: f, exp: `${Array.from({ length: n }, (_, i) => n - i).join(' × ')} = ${f}.` }; }
          if (t == 1) { const a = [R(0, 9), R(0, 6)], b = [R(0, 9), R(0, 6)], d = Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]);
            return { q: `Andando só na horizontal e na vertical, quantas casas de <b>(${a[0]}, ${a[1]})</b> até <b>(${b[0]}, ${b[1]})</b>?`, a: d, exp: `|${a[0]} − ${b[0]}| + |${a[1]} − ${b[1]}| = ${Math.abs(a[0] - b[0])} + ${Math.abs(a[1] - b[1])} = ${d}.` }; }
          const m = R(3, 22), km = m * 60 * 3e5; return { q: `O sinal levou <b>${m} minutos</b> de Marte à Terra. A luz anda 300 000 km/s. Quantos <b>milhões</b> de km separam os planetas?`, a: km / 1e6, exp: `${m} × 60 = ${m * 60} s; ${m * 60} × 300 000 = ${(km).toLocaleString('pt-BR')} km = ${km / 1e6} milhões de km.` };
        },
      },
    },
    rob_a4: {
      N: 'Seção',
      T: ['Andar, girar e medir', 'Repetir e desenhar', 'Sensores em ação', 'Linha, giroscópio e aspirador', 'Decisões e variáveis', 'Acaso, medidas e projeto'],
      G: {
        1: () => P([() => L.rob_a1.G[3](), () => L.rob_a1.G[5]()])(),
        2: () => L.rob_a1.G[4](),
        3: () => P([() => L.rob_a2.G[1](), () => L.rob_a2.G[2](), () => L.rob_a2.G[3]()])(),
        4: () => P([() => L.rob_a2.G[4](), () => L.rob_a2.G[5](), () => L.rob_a2.G[6]()])(),
        5: () => P([() => L.rob_a3.G[1](), () => L.rob_a3.G[2](), () => L.rob_a3.G[3]()])(),
        6: () => P([() => L.rob_a3.G[4](), () => L.rob_a3.G[5](), () => L.rob_a3.G[6]()])(),
      },
    },
  };
  return L;
})();
