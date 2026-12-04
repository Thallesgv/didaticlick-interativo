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
    ban3: {
      T: ['Como o robô sente o mundo', 'O ultrassom', 'Parar antes da parede', 'O sensor de linha', 'A cor e o para-choque', 'Projeto: o robô que desvia'],
      G: {
        1: () => {
          const t = R(0, 2);
          if (t == 0) { const l = R(50, 1000); return { q: `A leitura analógica deu <b>${l}</b>. Quantos volts? (2 casas)`, a: l * 5 / 1023, tol: 0.011, exp: `V = ${l} × 5 ÷ 1023 = ${l * 5} ÷ 1023 ≈ ${F(l * 5 / 1023)} V.` }; }
          if (t == 1) { const v = P([0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5]); return { q: `Que leitura a placa dá para <b>${F(v)} V</b>? (inteiro)`, a: Math.round(v * 1023 / 5), tol: 1, exp: `${F(v)} × 1023 ÷ 5 = ${F(v * 1023)} ÷ 5 ≈ ${Math.round(v * 1023 / 5)}.` }; }
          const n = R(4, 12); return { q: `Quantos números diferentes cabem em <b>${n} bits</b>?`, a: 2 ** n, exp: `2 multiplicado por ele mesmo ${n} vezes: 2<sup>${n}</sup> = ${2 ** n}.` };
        },
        2: () => {
          const t = R(0, 2);
          if (t == 0) { const d = R(5, 150), tt = Math.round(2 * d / 0.0343); return { q: `O eco voltou em <b>${tt} µs</b>. Qual a distância? (1 casa)`, a: tt * 0.0343 / 2, tol: 0.06, exp: `d = ${tt} × 0,0343 ÷ 2 = ${F(tt * 0.0343, 2)} ÷ 2 ≈ ${F(tt * 0.0343 / 2, 1)} cm.` }; }
          if (t == 1) { const d = R(5, 150); return { q: `Um objeto está a <b>${d} cm</b>. Quanto tempo o eco leva para voltar? Use o atalho de 58 µs por cm.`, a: d * 58, exp: `${d} × 58 = ${d * 58} µs (pela conta exata, ${2 * d} ÷ 0,0343 ≈ ${Math.round(2 * d / 0.0343)} µs).` }; }
          const T = R(0, 40); return { q: `Qual a velocidade do som a <b>${T} °C</b>? Use v ≈ 331,3 + 0,606 × T. (1 casa)`, a: 331.3 + 0.606 * T, tol: 0.06, exp: `0,606 × ${T} = ${F(0.606 * T, 3)}; 331,3 + ${F(0.606 * T, 3)} ≈ ${F(331.3 + 0.606 * T, 1)} m/s.` };
        },
        3: () => {
          const t = R(0, 2);
          if (t == 0) { const v = R(10, 35), dt = P([0.06, 0.1, 0.2, 0.25, 0.3, 0.5]); return { q: `A <b>${v} cm/s</b>, lendo o sensor a cada <b>${F(dt)} s</b>, quanto o robô anda entre duas leituras? (cm)`, a: v * dt, tol: 0.01, exp: `${v} × ${F(dt)} = ${F(v * dt)} cm.` }; }
          if (t == 1) { const b = R(20, 80), l = [b, b + R(-2, 2), b + R(-2, 2)]; const s = l.reduce((x, y) => x + y, 0); return { q: `Três leituras: <b>${l.join('; ')}</b> cm. Qual a média? (2 casas)`, a: s / 3, tol: 0.011, exp: `Soma: ${l.join(' + ')} = ${s}. Média: ${s} ÷ 3 ≈ ${F(s / 3)} cm.` }; }
          const d0 = R(8, 15) * 10, v = R(10, 25), t1 = R(1, 3), t2 = t1 + R(1, 3); const a = d0 - v * t1, b = d0 - v * t2;
          return { q: `Leituras: <b>${a} cm</b> em t = ${t1} s e <b>${b} cm</b> em t = ${t2} s. Qual a velocidade do robô? (cm/s)`, a: v, exp: `${a} − ${b} = ${a - b} cm em ${t2} − ${t1} = ${t2 - t1} s. ${a - b} ÷ ${t2 - t1} = ${v} cm/s.` };
        },
        4: () => {
          const t = R(0, 1);
          if (t == 0) { const b = R(8, 30) * 5, p = R(140, 200) * 5; return { q: `Branco lê <b>${b}</b> e preto lê <b>${p}</b>. Qual o limiar pela média?`, a: (b + p) / 2, exp: `(${b} + ${p}) ÷ 2 = ${b + p} ÷ 2 = ${F((b + p) / 2, 1)}.` }; }
          const l = [R(100, 140), R(100, 140), R(100, 140), R(100, 140)]; const s = l.reduce((x, y) => x + y, 0); return { q: `Quatro leituras no branco: <b>${l.join('; ')}</b>. Qual a média?`, a: s / 4, tol: 0.01, exp: `Soma: ${s}. ${s} ÷ 4 = ${F(s / 4)}.` };
        },
        5: () => {
          const t = R(0, 1);
          if (t == 0) { const p = R(20, 60), k = P([2, 3, 4]); return { q: `Um pulso de cor mede <b>${p} µs</b>. Se a luz que chega ao sensor cai para 1/${k}, quanto passa a medir o pulso? (µs)`, a: p * k, exp: `Pulso e luz são inversamente proporcionais: a luz divide por ${k}, o pulso multiplica por ${k}. ${p} × ${k} = ${p * k} µs.` }; }
          const pr = R(220, 320), co = R(80, 140); return { q: `O menor pulso no preto é <b>${pr} µs</b> e o maior pulso nas cores é <b>${co} µs</b>. Qual o ESCURO pelo meio?`, a: (pr + co) / 2, exp: `(${co} + ${pr}) ÷ 2 = ${co + pr} ÷ 2 = ${F((co + pr) / 2, 1)} µs.` };
        },
        6: () => {
          const t = R(0, 1);
          if (t == 0) { const n = R(12, 30), b = R(1, Math.floor(n / 3)); return { q: `Em 2 minutos, <b>${n}</b> desvios, <b>${b}</b> com batida. Qual a porcentagem de desvios limpos? (1 casa)`, a: (n - b) / n * 100, tol: 0.06, exp: `Limpos: ${n} − ${b} = ${n - b}. ${n - b} ÷ ${n} = ${F((n - b) / n, 4)} = ${F((n - b) / n * 100, 1)}%.` }; }
          const d0 = R(8, 15) * 10, v = R(12, 25), alvo = R(1, 3) * 10; return { q: `A regra é d = ${d0} − ${v} × t. Em quantos segundos o robô chega a <b>${alvo} cm</b>? (2 casas)`, a: (d0 - alvo) / v, tol: 0.011, exp: `${alvo} = ${d0} − ${v}t; ${v}t = ${d0 - alvo}; t = ${d0 - alvo} ÷ ${v} ≈ ${F((d0 - alvo) / v)} s.` };
        },
      },
    },
    ban4: {
      T: ['A pista e os pontos', 'Seguir a linha suave', 'Cruzamentos e marcas verdes', 'A falha e a rampa', 'O obstáculo', 'Projeto: a prova completa', 'A sala de resgate'],
      G: {
        1: () => {
          const t = R(0, 1);
          if (t == 0) { const m = R(0, 2), s = R(0, 59), tt = m * 60 + s, b = Math.floor((180 - tt) / 10); return { q: `Completou a prova em <b>${m} min ${s} s</b>. Quantos pontos de bônus (1 a cada 10 s que sobraram dos 180)?`, a: b, exp: `${m} × 60 + ${s} = ${tt} s. Sobraram 180 − ${tt} = ${180 - tt} s. ${180 - tt} ÷ 10 = ${F((180 - tt) / 10, 1)}: ${b} pontos.` }; }
          const v = [R(40, 100), R(40, 100), R(40, 100)], s = v.reduce((a, b) => a + b, 0); return { q: `Tentativas: <b>${v.join('; ')}</b> pontos. Qual a média? (1 casa)`, a: s / 3, tol: 0.06, exp: `Soma: ${v.join(' + ')} = ${s}. ${s} ÷ 3 ≈ ${F(s / 3, 1)}.` };
        },
        2: () => {
          const t = R(0, 2), E = R(10, 90) * 10, D = R(10, 90) * 10, k = P([0.02, 0.03, 0.04, 0.05, 0.08, 0.1]), B = P([40, 50, 60]);
          if (t == 0) return { q: `Esquerda lê <b>${E}</b> e direita lê <b>${D}</b>. Qual o erro (esquerda − direita)?`, a: E - D, exp: `${E} − ${D} = ${E - D}.` };
          if (t == 1) return { q: `Kp = ${F(k)} e erro <b>${E - D}</b>. Qual a correção?`, a: k * (E - D), tol: 0.01, exp: `${F(k)} × (${E - D}) = ${F(k * (E - D))}.` };
          const c = Math.round(k * (E - D)); return { q: `Base ${B} e correção <b>${c}</b>. Qual a porcentagem da roda direita (base + correção)? (sem limitar em 100)`, a: B + c, exp: `${B} + (${c}) = ${B + c}. A esquerda fica ${B} − (${c}) = ${B - c}.` };
        },
        3: () => {
          const t = R(0, 1);
          if (t == 0) { const c0 = R(0, 10), k = R(1, 5), n = R(3, 8); return { q: `c começa em <b>${c0}</b> e a regra é c = c + ${k}. Quanto vale c depois de <b>${n}</b> vezes?`, a: c0 + k * n, exp: `Cada vez soma ${k}: ${c0} + ${n} × ${k} = ${c0 + k * n}.` }; }
          const d = R(3, 8) * 10, n = R(2, 6), v = P([10, 15, 20, 25]); return { q: `Cruzamentos a cada <b>${d} cm</b>. A ${v} cm/s, em quantos segundos o robô chega ao ${n}º? (2 casas)`, a: n * d / v, tol: 0.011, exp: `${n} × ${d} = ${n * d} cm; ${n * d} ÷ ${v} ≈ ${F(n * d / v)} s.` };
        },
        4: () => {
          const t = R(0, 2);
          if (t == 0) { const a = R(4, 20) * 5, h = R(2, 8) * a / 20; return { q: `Uma rampa avança <b>${a} cm</b> e sobe <b>${F(h, 1)} cm</b>. Qual a inclinação em %? (1 casa)`, a: h / a * 100, tol: 0.06, exp: `${F(h, 1)} ÷ ${a} = ${F(h / a, 4)}; × 100 = ${F(h / a * 100, 1)}%.` }; }
          if (t == 1) { const g = R(5, 20), v = P([10, 15, 20, 25]); return { q: `Falha de <b>${g} cm</b> a ${v} cm/s: quantos ms para atravessar? (inteiro)`, a: Math.round(g / v * 1000), tol: 0.6, exp: `${g} ÷ ${v} = ${F(g / v, 3)} s = ${Math.round(g / v * 1000)} ms.` }; }
          const p = P([40, 50, 60]), v1 = R(10, 16), v2 = R(17, 24); return { q: `Com ${p}% o robô sobe a rampa a <b>${v1} cm/s</b>. Que potência para <b>${v2} cm/s</b>? (1 casa)`, a: p * v2 / v1, tol: 0.06, exp: `${p} × ${v2} ÷ ${v1} = ${p * v2} ÷ ${v1} ≈ ${F(p * v2 / v1, 1)}%.` };
        },
        5: () => {
          const t = R(0, 1);
          if (t == 0) { const r = R(8, 30); return { q: `Semicírculo de raio <b>${r} cm</b>: qual o caminho? Use π ≈ 3,14. (1 casa)`, a: 3.14 * r, tol: 0.06, exp: `π × r = 3,14 × ${r} = ${F(3.14 * r, 2)} cm.` }; }
          const a = R(10, 30), c = R(20, 50); return { q: `Contorno em retângulo: afastamento <b>${a} cm</b> e trecho de <b>${c} cm</b>. Qual o caminho?`, a: 2 * a + c, exp: `${a} + ${c} + ${a} = ${2 * a + c} cm.` };
        },
        6: () => {
          const t = R(0, 1);
          if (t == 0) { const n = R(8, 15), a = R(3, n), p = P([15, 20, 30]); return { q: `Um trecho de <b>${p} pontos</b> deu certo ${a} vezes em ${n}. Quantos pontos esperados? (2 casas)`, a: a / n * p, tol: 0.011, exp: `Frequência: ${a} ÷ ${n} ≈ ${F(a / n, 3)}. ${F(a / n, 3)} × ${p} ≈ ${F(a / n * p)}.` }; }
          const n = R(8, 12), a = R(3, n), p = 15, a2 = Math.min(n, a + R(1, 3)); return { q: `A falha (${p} pontos) passou de ${a} para ${a2} acertos em ${n}. Quantos pontos esperados a mais? (2 casas)`, a: (a2 - a) / n * p, tol: 0.011, exp: `${a2} ÷ ${n} × ${p} − ${a} ÷ ${n} × ${p} = (${a2} − ${a}) ÷ ${n} × ${p} ≈ ${F((a2 - a) / n * p)}.` };
        },
         7: () => {
          const t = R(0, 2);
          if (t == 0) { const f = R(0, 14), c = Math.max(0, 60 - 5 * f); return { q: `Na OBR, a chegada vale 60 − 5 × (falhas). Quanto vale com <b>${f} falhas</b>? (nunca negativa)`, a: c, exp: `60 − 5 × ${f} = ${60 - 5 * f}${60 - 5 * f < 0 ? ' → não pode ser negativa: 0' : ''}.` }; }
          if (t == 1) { const b = R(10, 40) * 5, n = R(1, 3); let v = b; const st = []; for (let k = 0; k < n; k++) { const nv = v * 1.3; st.push(`${F(v, 2)} × 1,3 = ${F(nv, 2)}`); v = nv; } const fin = Math.ceil(v - 1e-9);
            return { q: `Trajeto + chegada = <b>${b}</b>. O robô levou <b>${n}</b> vítima(s) para a área certa (× 1,3 cada). Pontuação final, arredondada para cima?`, a: fin, exp: st.join('; ') + `. Para cima: ${fin}.` }; }
          const s1 = R(20, 60), b1 = R(70, 120); return { q: `O sensor lê <b>${s1}</b> na fita prateada e <b>${b1}</b> no branco. Qual o limiar (média)? (1 casa)`, a: (s1 + b1) / 2, tol: 0.06, exp: `(${s1} + ${b1}) ÷ 2 = ${F((s1 + b1) / 2, 1)}.` };
        },
     },
    },
    ban5: {
      N: 'Seção',
      T: ['A lista de compras', 'O orçamento da turma', 'Comparar lojas e kits', 'Montagem e conferência', 'Diário de calibração', 'Pilhas, manutenção e custo por aula'],
      G: {
        1: () => {
          const t = R(0, 1);
          if (t == 0) { const n = R(2, 12); return { q: `O robô completo custa R$ 208,00. Quanto custam <b>${n}</b> robôs? (R$)`, a: 208 * n, exp: `208 × ${n} = ${208 * n}.` }; }
          const q = R(2, 9), pr = P([2.9, 3.5, 4.9, 5, 10.9, 15.5]); return { q: `Quanto custam <b>${q}</b> unidades de R$ ${F(pr)}? (R$)`, a: q * pr, tol: 0.01, exp: `${q} × ${F(pr)} = ${F(q * pr)}.` };
        },
        2: () => {
          const t = R(0, 1);
          if (t == 0) { const v = R(50, 300) * 10; return { q: `Reserva de 10% sobre <b>R$ ${v},00</b>: quanto? (R$)`, a: v / 10, tol: 0.01, exp: `0,10 × ${v} = ${F(v / 10)}.` }; }
          const n = R(20, 36), k = P([3, 4, 5]), e = Math.floor(n / k); return { q: `<b>${n} alunos</b> em equipes de ${k} (quem sobra entra numa equipe que já existe). Quantas equipes?`, a: e, exp: `${n} ÷ ${k} = ${e}, resto ${n % k}. São ${e} equipes${n % k ? `; ${n % k} equipe${n % k > 1 ? 's ficam' : ' fica'} com ${k + 1}` : ''}.` };
        },
        3: () => {
          const t = R(0, 2);
          if (t == 0) { const v = R(20, 200), d = P([5, 10, 15, 20, 25]); return { q: `Desconto de <b>${d}%</b> em R$ ${v},00: quanto se paga? (R$)`, a: v * (100 - d) / 100, tol: 0.01, exp: `${(100 - d)}% de ${v}: ${F((100 - d) / 100)} × ${v} = ${F(v * (100 - d) / 100)}.` }; }
          if (t == 1) { const a = R(20, 60), b = a - R(2, 10); return { q: `O preço caiu de <b>R$ ${a},00</b> para <b>R$ ${b},00</b>. Desconto de quantos %? (1 casa)`, a: (a - b) / a * 100, tol: 0.06, exp: `${a} − ${b} = ${a - b}; ${a - b} ÷ ${a} ≈ ${F((a - b) / a, 4)} = ${F((a - b) / a * 100, 1)}%.` }; }
          const q = P([4, 8, 10, 12, 16, 20, 40]), v = R(10, 60) + 0.9; return { q: `Pacote com <b>${q}</b> unidades por R$ ${F(v)}. Preço de cada unidade? (2 casas)`, a: v / q, tol: 0.006, exp: `${F(v)} ÷ ${q} ≈ ${F(v / q)}.` };
        },
        4: () => {
          const t = R(0, 1);
          if (t == 0) { const c = P([1800, 2000, 2400, 2600]), i = P([200, 250, 300, 400, 500, 600]); return { q: `Pilhas de <b>${c} mAh</b> e robô puxando <b>${i} mA</b>: quantas horas? (2 casas)`, a: c / i, tol: 0.006, exp: `${c} ÷ ${i} ≈ ${F(c / i)} h.` }; }
          const n = R(4, 8), pw = R(10, 25) * 10; return { q: `${n} pilhas de 1,5 V, queda de 1,8 V na ponte H e PWM ${pw}. Tensão média no motor? (1 casa)`, a: (n * 1.5 - 1.8) * pw / 255, tol: 0.06, exp: `${n} × 1,5 − 1,8 = ${F(n * 1.5 - 1.8, 1)} V; × ${pw} ÷ 255 ≈ ${F((n * 1.5 - 1.8) * pw / 255, 1)} V.` };
        },
        5: () => {
          const t = R(0, 1), b = R(30, 45), v = [b, b + R(-2, 2), b + R(-2, 2), b + R(-2, 2), b + R(-2, 2)], s = v.reduce((x, y) => x + y, 0);
          if (t == 0) return { q: `Distâncias em 2 s: <b>${v.join('; ')}</b> cm. Qual a velocidade (média ÷ 2)? (2 casas)`, a: s / 5 / 2, tol: 0.006, exp: `Soma ${s}; média ${s} ÷ 5 = ${F(s / 5)}; velocidade ${F(s / 5)} ÷ 2 = ${F(s / 10)} cm/s.` };
          const T = R(16, 26) * 100, g = R(75, 105); return { q: `Com <b>${T / 4} ms</b> o robô girou <b>${g}°</b>. Tempo para 90°? (inteiro)`, a: Math.round(T / 4 * 90 / g), tol: 0.6, exp: `${T / 4} × 90 ÷ ${g} = ${T / 4 * 90} ÷ ${g} ≈ ${Math.round(T / 4 * 90 / g)} ms.` };
        },
        6: () => {
          const t = R(0, 1);
          if (t == 0) { const p = P([12, 15, 18]), c = P([60, 80, 100]), tr = 21, tot = 6 * p + c; return { q: `Recarregáveis: 6 de R$ ${p},00 e carregador de R$ ${c},00. Alcalinas: R$ 21,00 por troca. A partir de quantas trocas as recarregáveis ficam mais baratas?`, a: Math.floor(tot / tr) + 1, exp: `6 × ${p} + ${c} = ${tot}. ${tot} ÷ 21 ≈ ${F(tot / 21)}: a partir da ${Math.floor(tot / tr) + 1}ª troca.` }; }
          const v = P([155.1, 208]), a = R(20, 40), y = R(1, 3); return { q: `Robô de R$ ${F(v)} usado em ${a} aulas por ano durante ${y} ano(s). Custo por aula? (2 casas)`, a: v / (a * y), tol: 0.006, exp: `${a} × ${y} = ${a * y} aulas; ${F(v)} ÷ ${a * y} ≈ ${F(v / (a * y))}.` };
        },
      },
    },
  };
})();
