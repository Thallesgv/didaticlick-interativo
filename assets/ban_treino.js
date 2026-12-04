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
    ban2: {
      T: ['Dos blocos ao código', 'setup, loop e funções', 'Tempo e distância no motor', 'Girar com precisão', 'Achar o erro no robô real', 'Projeto: o mesmo programa nos dois'],
      G: {
        1: () => {
          const t = R(0, 2);
          if (t == 0) { const d = R(2, 16) * 5, v = P([15, 18, 20, 25]); return { q: `O bloco "mover <b>${d} cm</b>" vira andar(${d}). Com VEL = ${v}, quantos ms o motor fica ligado? (inteiro)`, a: Math.round(d / v * 1000), tol: 0.6, exp: `t = d ÷ v = ${d} ÷ ${v} = ${F(d / v, 3)} s; × 1000 = ${Math.round(d / v * 1000)} ms.` }; }
          if (t == 1) { const n = R(3, 8), lado = R(2, 8) * 5; return { q: `Um bloco "repita <b>${n}</b> vezes" tem dentro "mover ${lado} cm" e "girar". Quantas vezes andar(${lado}) é executada?`, a: n, exp: `O laço for repete o que está dentro ${n} vezes: andar(${lado}) roda ${n} vezes, andando ${n} × ${lado} = ${n * lado} cm no total.` }; }
          const g = P([30, 45, 60, 90, 120, 180]), T = P([1800, 2000, 2400]); return { q: `O bloco "girar <b>${g}°</b> à direita" vira virarDireita(${g}). Com T_VOLTA = ${T}, quantos ms o robô gira?`, a: g / 360 * T, tol: 0.6, exp: `${g} ÷ 360 = ${F(g / 360, 4)} da volta; × ${T} = ${F(g / 360 * T, 1)} ms.` };
        },
        2: () => {
          const t = R(0, 2);
          if (t == 0) { const d = R(2, 16) * 5, v = P([16, 20, 25]), pa = 200, ms = d / v * 1000; return { q: `Com VEL = ${v}, quanto tempo leva andar(${d}) inteira, contando a pausa de 200 ms? (ms)`, a: ms + pa, tol: 0.6, exp: `${d} ÷ ${v} × 1000 = ${F(ms, 1)} ms; mais 200 = ${F(ms + pa, 1)} ms.` }; }
          if (t == 1) { const a = R(2, 5), f = R(1, a - 1); return { q: `Um trecho de código abre <b>${a}</b> chaves { e fecha <b>${f}</b> chaves }. Quantas chaves faltam fechar?`, a: a - f, exp: `${a} − ${f} = ${a - f}. A conta tem que dar zero.` }; }
          const n = P([3, 4, 5, 6]), lado = R(4, 8) * 5, v = 20, T = 2000, g = 360 / n, tl = lado / v * 1000 + 200, tg = g / 360 * T + 200;
          return { q: `A função poligono(${n}, ${lado}) repete ${n} vezes: andar(${lado}) e virarDireita(${F(g, 1)}). Com VEL = 20, T_VOLTA = 2000 e pausa de 200 ms em cada movimento, quanto tempo leva? (ms)`, a: n * (tl + tg), tol: 1, exp: `Lado: ${lado} ÷ 20 × 1000 + 200 = ${F(tl, 1)} ms. Giro: ${F(g, 2)} ÷ 360 × 2000 + 200 = ${F(tg, 1)} ms. Total: ${n} × (${F(tl, 1)} + ${F(tg, 1)}) = ${F(n * (tl + tg), 1)} ms.` };
        },
        3: () => {
          const t = R(0, 3);
          if (t == 0) { const a = R(5, 99), b = R(2, 9); return { q: `Para a placa, quanto dá <b>${a} / ${b}</b> (dois int)?`, a: Math.trunc(a / b), exp: `${a} ÷ ${b} = ${F(a / b, 3)}; entre inteiros a placa corta a vírgula: ${Math.trunc(a / b)}.` }; }
          if (t == 1) { const pc = R(2, 19) * 5, M = P([180, 200, 220, 255]); return { q: `Com PWM_MAX = ${M}, que PWM recebe a roda em motores(${pc}, ${pc})?`, a: pc * M / 100, tol: 0.01, exp: `${pc} × ${M} ÷ 100 = ${pc * M} ÷ 100 = ${F(pc * M / 100)}.` }; }
          if (t == 2) { const a = R(33, 60) * 1000, w = a - 65536; return { q: `Num int do Uno (−32 768 a 32 767), a conta dá <b>${a}</b>. Que número a placa guarda?`, a: w, exp: `${a} passa de 32 767: dá a volta. ${a} − 65 536 = ${w}.` }; }
          const d = R(4, 20) * 5, v = P([10, 15, 20, 25, 30]); return { q: `Com VEL = ${v}, quantos ms para andar ${d} cm? (inteiro)`, a: Math.round(d / v * 1000), tol: 0.6, exp: `${d} ÷ ${v} × 1000 = ${F(d / v * 1000, 1)} ms.` };
        },
        4: () => {
          const t = R(0, 2);
          if (t == 0) { const T = P([1800, 2000, 2400, 3600]), g = P([30, 45, 60, 90, 135, 180, 270]); return { q: `Com T_VOLTA = ${T}, quantos ms para girar <b>${g}°</b>?`, a: g / 360 * T, tol: 0.6, exp: `${g} ÷ 360 = ${F(g / 360, 4)}; × ${T} = ${F(g / 360 * T, 1)} ms.` }; }
          if (t == 1) { const T = 2000, ms = R(2, 18) * 50; return { q: `Com T_VOLTA = 2000, quantos graus o robô gira em <b>${ms} ms</b>?`, a: ms / T * 360, tol: 0.05, exp: `${ms} ÷ 2000 = ${F(ms / T, 3)} da volta; × 360 = ${F(ms / T * 360, 1)}°.` }; }
          const L = P([12, 13, 14]), k = P([2, 3, 4]), d = P([20, 25, 30]), e = d * k;
          const R0 = L / 2 * (k + 1) / (k - 1);
          return { q: `motores(${e}, ${d}) num robô com rodas a <b>L = ${L} cm</b>. Qual o raio R da curva do centro? (cm)`, a: R0, tol: 0.06, exp: `${e} ÷ ${d} = ${k} = (R + ${F(L / 2)}) ÷ (R − ${F(L / 2)}). ${k}R − ${F(k * L / 2)} = R + ${F(L / 2)}; ${k - 1}R = ${F((k + 1) * L / 2)}; R = ${F(R0, 2)} cm.` };
        },
        5: () => {
          const t = R(0, 2), n = 5, base = R(3, 9), e = Array.from({ length: n }, () => base + R(-2, 2));
          const soma = e.reduce((a, b) => a + b, 0);
          if (t == 0) return { q: `Erros de chegada: <b>${e.join('; ')}</b> cm. Qual a média?`, a: soma / n, tol: 0.01, exp: `Soma: ${e.join(' + ')} = ${soma}. Média: ${soma} ÷ ${n} = ${F(soma / n)} cm.` };
          if (t == 1) { const o = [...e].sort((a, b) => a - b); return { q: `Erros de chegada: <b>${e.join('; ')}</b> cm. Qual a mediana?`, a: o[2], exp: `Em ordem: ${o.join(', ')}. O do meio (3º) é ${o[2]} cm.` }; }
          const a = R(6, 15), b = R(1, a - 1); return { q: `O erro médio caiu de <b>${a} cm</b> para <b>${b} cm</b>. De quantos por cento foi a queda?`, a: (a - b) / a * 100, tol: 0.06, exp: `Caiu ${a} − ${b} = ${a - b} cm. ${a - b} ÷ ${a} = ${F((a - b) / a, 4)} = ${F((a - b) / a * 100, 1)}%.` };
        },
        6: () => {
          const t = R(0, 1);
          if (t == 0) { const c = R(5, 20) * 10, e = R(2, 9); return { q: `Erro de <b>${e} cm</b> num caminho de <b>${c} cm</b>. Qual o erro percentual?`, a: e / c * 100, tol: 0.06, exp: `${e} ÷ ${c} = ${F(e / c, 4)} = ${F(e / c * 100, 2)}%.` }; }
          const d = R(8, 15) * 10, f = d - R(2, 8) * 2, v = 20; return { q: `O robô devia andar ${d} cm em linha reta, mas andou só <b>${f} cm</b>. VEL estava 20. Qual o VEL certo? (1 casa)`, a: v * f / d, tol: 0.06, exp: `Ele é mais lento do que o programa pensa: 20 × ${f} ÷ ${d} = ${F(v * f, 0)} ÷ ${d} ≈ ${F(v * f / d, 1)}.` };
        },
      },
    },
  };
})();
