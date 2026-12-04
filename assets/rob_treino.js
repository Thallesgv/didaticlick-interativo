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
  return {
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
  };
})();
