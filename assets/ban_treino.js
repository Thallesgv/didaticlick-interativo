// Robótica na Bancada: geradores de exercícios sorteados (bancada/treino.html?l=<livro>&m=<módulo>).
const BAN_LIV = (() => {
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const P = a => a[Math.floor(Math.random() * a.length)];
  const F = (v, d = 2) => (Math.round(v * 10 ** d) / 10 ** d).toString().replace('.', ',');
  const MARCOS = [['as tartarugas de Grey Walter', 1948], ['a linguagem Logo', 1967], ['a plataforma Wiring', 2004], ['o primeiro Arduino', 2005], ['a primeira OBR', 2007], ['o Arduino Uno', 2010]];
  return {
    ban1: {
      T: ['A história dos robôs de bancada', 'A placa, os pinos e a energia', 'Motores e a ponte H', 'Montagem passo a passo', 'Calibrar: régua e cronômetro', 'Projeto: o primeiro quadrado'],
      G: {
        1: () => {
          const t = R(0, 2);
          if (t == 0) {
            let a = P(MARCOS), b = P(MARCOS); while (b[1] == a[1]) b = P(MARCOS);
            if (a[1] > b[1]) [a, b] = [b, a];
            return { q: `Quantos anos se passaram entre <b>${a[0]}</b> (${a[1]}) e <b>${b[0]}</b> (${b[1]})?`, a: b[1] - a[1], exp: `${b[1]} − ${a[1]} = ${b[1] - a[1]}. Confira: ${a[1]} + ${b[1] - a[1]} = ${b[1]}.` };
          }
          if (t == 1) { const n = R(5, 40); return { q: `A OBR acontece uma vez por ano desde 2007. Em que ano acontece a <b>${n}ª</b> edição?`, a: 2007 + n - 1, exp: `A edição n acontece n − 1 anos depois de 2007: 2007 + (${n} − 1) = 2007 + ${n - 1} = ${2007 + n - 1}.` }; }
          const m = P(MARCOS), y = R(2025, 2040);
          return { q: `Em <b>${y}</b>, quantos anos fará que aconteceu ${m[0]} (${m[1]})?`, a: y - m[1], exp: `${y} − ${m[1]} = ${y - m[1]}.` };
        },
        2: () => {
          const t = R(0, 3);
          if (t == 0) { const n = R(2, 10), v = P([1.2, 1.5]); return { q: `Quantos volts dão <b>${n} pilhas de ${F(v)} V</b> em série?`, a: n * v, tol: 0.01, exp: `Em série, as tensões se somam: ${n} × ${F(v)} = ${F(n * v)} V.` }; }
          if (t == 1) { const V = P([4.5, 6, 7.5, 9, 10.5, 12]); return { q: `Quantas pilhas de 1,5 V em série dão <b>${F(V)} V</b>?`, a: V / 1.5, exp: `${F(V)} ÷ 1,5 = ${V / 1.5}.` }; }
          if (t == 2) { const i = P([200, 250, 400, 500, 800, 1000]), h = P([1, 2, 3, 4, 5, 6]), cap = i * h; return { q: `Pilhas de <b>${cap} mAh</b> e um robô que puxa <b>${i} mA</b>. Quantas horas elas duram?`, a: h, exp: `Tempo = capacidade ÷ corrente = ${cap} ÷ ${i} = ${h} h.` }; }
          const m = R(6, 30) * 20; return { q: `Um motor puxa <b>${m} mA</b>. Quantas vezes isso é maior que os 20 mA que um pino do Uno aguenta com folga?`, a: m / 20, exp: `${m} ÷ 20 = ${m / 20}.` };
        },
        3: () => {
          const t = R(0, 4);
          if (t == 0) { const p = P([10, 20, 25, 40, 50, 60, 75, 80, 90]); return { q: `Que valor de analogWrite dá <b>${p}%</b>? (arredonde para o inteiro mais próximo)`, a: Math.round(p / 100 * 255), tol: 0.6, exp: `${p}% de 255 = ${F(p / 100, 2)} × 255 = ${F(p / 100 * 255, 2)} ≈ ${Math.round(p / 100 * 255)}.` }; }
          if (t == 1) { const v = P([51, 102, 153, 204, 255, 128, 64]); return { q: `analogWrite com o valor <b>${v}</b> deixa o pino ligado quantos por cento do tempo? (uma casa decimal)`, a: Math.round(v / 255 * 1000) / 10, tol: 0.06, exp: `${v} ÷ 255 = ${F(v / 255, 4)}; vezes 100 = ${F(v / 255 * 100, 1)}%.` }; }
          if (t == 2) { const v = R(5, 25) * 10; return { q: `Chegam no máximo <b>7,2 V</b> ao motor. Qual a tensão média com o valor <b>${v}</b>? (duas casas)`, a: Math.round(7.2 * v / 255 * 100) / 100, tol: 0.011, exp: `7,2 × ${v} ÷ 255 = ${F(7.2 * v, 1)} ÷ 255 ≈ ${F(7.2 * v / 255, 2)} V.` }; }
          if (t == 3) { const d = P([4, 5, 6, 6.5, 7, 8, 10]); return { q: `Uma roda tem <b>${F(d)} cm</b> de diâmetro. Quantos cm o robô anda em uma volta? Use π = 3,14. (duas casas)`, a: Math.round(3.14 * d * 100) / 100, tol: 0.011, exp: `π × d = 3,14 × ${F(d)} = ${F(3.14 * d, 2)} cm.` }; }
          const IN = P([[1, 0, 'para a frente'], [0, 1, 'para trás'], [1, 1, 'freia'], [0, 0, 'freia']]);
          return { q: `Com ENA ligado, IN1 = <b>${IN[0] ? 'HIGH' : 'LOW'}</b> e IN2 = <b>${IN[1] ? 'HIGH' : 'LOW'}</b>. O motor esquerdo...`, opts: ['gira para a frente', 'gira para trás', 'freia'], a: IN[2] == 'freia' ? 'freia' : 'gira ' + IN[2], exp: 'HIGH e LOW: frente; LOW e HIGH: ré; iguais: freio.' };
        },
        4: () => {
          const t = R(0, 2);
          if (t == 0) { const a = R(1, 4), b = R(1, 5); return { q: `O loop faz frente por <b>${a} s</b> e para por <b>${b} s</b>. Quantos ciclos completos em 1 minuto? (inteiro)`, a: Math.floor(60 / (a + b)), exp: `Cada ciclo: ${a} + ${b} = ${a + b} s. 60 ÷ ${a + b} = ${F(60 / (a + b), 2)}: ${Math.floor(60 / (a + b))} ciclos completos.` }; }
          if (t == 1) { const s = P([['ENA', 'pino 5 (~)'], ['IN1', 'pino 7'], ['IN2', 'pino 8'], ['IN3', 'pino 9'], ['IN4', 'pino 10'], ['ENB', 'pino 6 (~)']]); return { q: `No mapa de ligações do livro, <b>${s[0]}</b> vai em qual pino do Arduino?`, opts: ['pino 5 (~)', 'pino 6 (~)', 'pino 7', 'pino 8', 'pino 9', 'pino 10'], a: s[1], exp: 'ENA 5, IN1 7, IN2 8, IN3 9, IN4 10, ENB 6. ENA e ENB precisam de pinos com PWM (~).' }; }
          const p = P([['Uma roda gira para trás', 'trocar os dois fios desse motor no borne'], ['Nenhuma roda gira, mas os LEDs acendem', 'conferir o GND comum e os fios de ENA e ENB'], ['Nada acende', 'conferir o + e o − das pilhas']]);
          return { q: `<b>${p[0]}.</b> O que fazer primeiro?`, opts: ['trocar os dois fios desse motor no borne', 'conferir o GND comum e os fios de ENA e ENB', 'conferir o + e o − das pilhas'], a: p[1], exp: 'Veja o quadro "Se não funcionou" do Módulo 4.' };
        },
        5: () => {
          const t = R(0, 3), v = P([12, 15, 16, 18, 20, 24, 25]);
          if (t == 0) { const s = R(2, 8); return { q: `Um robô andou <b>${v * s} cm</b> em <b>${s} s</b>. Qual a velocidade em cm/s?`, a: v, exp: `${v * s} ÷ ${s} = ${v} cm/s.` }; }
          if (t == 1) { const d = v * P([1.5, 2, 2.5, 3, 4]); return { q: `Com d = ${v} · t, quantos <b>milissegundos</b> de delay para andar <b>${F(d)} cm</b>?`, a: d / v * 1000, exp: `t = ${F(d)} ÷ ${v} = ${F(d / v)} s = ${d / v * 1000} ms.` }; }
          if (t == 2) { const T = P([1.6, 2, 2.4, 2.8, 3.2]), g = P([90, 180, 45]); return { q: `A volta inteira (360°) levou <b>${F(T)} s</b>. Quantos ms para girar <b>${g}°</b>?`, a: T * 1000 * g / 360, exp: `360 ÷ ${g} = ${360 / g}. ${T * 1000} ÷ ${360 / g} = ${T * 1000 * g / 360} ms.` }; }
          const n = 4, m = R(15, 25); const vs = [m - 1, m + 2, m - 2, m + 1].sort(() => Math.random() - .5);
          return { q: `Medidas de velocidade: <b>${vs.join('; ')}</b> cm/s. Qual a média?`, a: m, exp: `Soma: ${vs.join(' + ')} = ${4 * m}. Média: ${4 * m} ÷ 4 = ${m} cm/s.` };
        },
        6: () => {
          const t = R(0, 2);
          if (t == 0) { const T = R(8, 14) * 50, m = P([80, 85, 95, 100, 105, 110]); return { q: `Com <b>${T} ms</b> o robô girou <b>${m}°</b>. Quantos ms para 90°? (inteiro)`, a: Math.round(T * 90 / m), tol: 0.6, exp: `${T} × 90 ÷ ${m} = ${T * 90} ÷ ${m} ≈ ${Math.round(T * 90 / m)} ms.` }; }
          if (t == 1) { const e = P([21, 22, 23]), d = P([18, 19, 20]); return { q: `Com PWM 200, a roda esquerda anda <b>${e} cm/s</b> e a direita <b>${d} cm/s</b>. Que PWM dar à esquerda para igualar? (inteiro)`, a: Math.round(200 * d / e), tol: 0.6, exp: `200 × ${d} ÷ ${e} = ${200 * d} ÷ ${e} ≈ ${Math.round(200 * d / e)}.` }; }
          const n = P([3, 4, 5, 6, 8]); return { q: `Para um polígono regular de <b>${n} lados</b>, de quantos graus o robô gira em cada canto?`, a: 360 / n, exp: `Os ${n} giros completam uma volta: 360 ÷ ${n} = ${360 / n}°.` };
        },
      },
    },
  };
})();
