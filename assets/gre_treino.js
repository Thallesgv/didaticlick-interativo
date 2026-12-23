// A Matemática de uma Olimpíada na Grécia Antiga: geradores de exercícios sorteados (gre/treino.html?l=<livro>&m=<módulo>).
const GRE_LIV = (() => {
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const P = a => a[Math.floor(Math.random() * a.length)];
  const F = (v, d = 2) => (Math.round(v * 10 ** d) / 10 ** d).toLocaleString('pt-BR', { maximumFractionDigits: d });
  return {
    gre1: {
      T: ['Pé, palmo e estádio', 'Medir com a sombra', 'Marcar o tempo com água', 'As razões do corpo', 'Médias para escolher atletas', 'Escala e rota da viagem'],
      G: {
        1: () => {
          const t = R(0, 3), p = R(2, 7), d = R(1, 15), n = 16 * p + d;
          if (t == 0) return { q: `Quantos dedos têm <b>${p} pés e ${d} dedos</b>?`, a: n, exp: `${p} × 16 + ${d} = ${16 * p} + ${d} = ${n} dedos.` };
          if (t == 1) return { q: `Uma vara tem <b>${n} dedos</b>. Tirando os pés inteiros (16 dedos cada), quantos dedos sobram?`, a: d, exp: `${n} ÷ 16 = ${p}, com resto ${d}.` };
          if (t == 2) { const k = R(2, 40); return { q: `Quantos centímetros têm <b>${k} pés</b> de Atenas (1 pé = 30,8 cm)?`, a: +(k * 30.8).toFixed(1), tol: 0.06, exp: `${k} × 30,8 = ${F(k * 30.8, 1)} cm.` }; }
          const m = R(70, 110), u = P([1.8, 1.9, 2, 2.1]), h = +(m * u).toFixed(1); return { q: `Uma pessoa de <b>${F(h, 1)} cm</b> mede <b>${m} dedos</b> numa vara. Quantos centímetros vale cada dedo? (uma casa decimal)`, a: u, tol: 0.051, exp: `${F(h, 1)} ÷ ${m} = ${F(u, 1)} cm.` };
        },
        2: () => {
          const h = R(2, 6), s = R(2, 6), k = R(3, 12), t = R(0, 2);
          if (t == 0) return { q: `Uma estaca de <b>${h} pés</b> faz sombra de <b>${s} pés</b>. No mesmo instante, uma árvore faz sombra de <b>${s * k} pés</b>. Qual a altura da árvore, em pés?`, a: h * k, exp: `${s * k} × ${h} ÷ ${s} = ${h * k} pés.` };
          if (t == 1) return { q: `Uma estaca de <b>${h} pés</b> faz sombra de <b>${s} pés</b>. Que sombra faz, no mesmo instante, uma coluna de <b>${h * k} pés</b>?`, a: s * k, exp: `${h * k} × ${s} ÷ ${h} = ${s * k} pés.` };
          const b = 2 * R(1, s * k - 1); return { q: `Um monte em forma de cone tem <b>${b} pés</b> de lado a lado, e a sombra passa <b>${s * k - b / 2} ${s * k - b / 2 == 1 ? 'pé' : 'pés'}</b> da borda. Uma estaca de ${h} pés faz sombra de ${s} pés. Qual a altura do monte, em pés?`, a: h * k, exp: `Sombra desde o centro: ${b / 2} + ${s * k - b / 2} = ${s * k}. Altura: ${s * k} × ${h} ÷ ${s} = ${h * k} pés.` };
        },
        3: () => {
          const t = R(0, 3), k = R(3, 9), n = R(2, 12);
          if (t == 0) { const c = R(20, 99) / 10; return { q: `Num relógio de água sempre cheio, cada ciato vale <b>${k} segundos</b>. Quantos segundos são <b>${F(c, 1)} ciatos</b>?`, a: +(k * c).toFixed(1), tol: 0.06, exp: `${k} × ${F(c, 1)} = ${F(k * c, 1)} s.` }; }
          if (t == 1) return { q: `O vaso sempre cheio enche <b>${n} ciatos</b> em <b>${n * k} segundos</b>. Quantos segundos vale cada ciato?`, a: k, exp: `${n * k} ÷ ${n} = ${k} s.` };
          if (t == 2) { const s = P([24, 25, 26, 27, 28, 30]); return { q: `Um atleta corre o estádio de <b>185 m</b> em <b>${s} s</b>. Qual a velocidade média, em m/s? (uma casa decimal)`, a: +(185 / s).toFixed(1), tol: 0.06, exp: `185 ÷ ${s} ≈ ${F(185 / s, 2)} m/s.` }; }
          const T = P([4, 5, 6, 10]), q = R(1, T - 1), V = T * T / P([1, 2]), r = V * (T - q) ** 2 / T ** 2; return { q: `Um vaso de paredes retas tem <b>${F(V)} L</b> e esvazia em <b>${T} min</b>. A água que resta é V × (tempo que falta ÷ ${T})². Quantos litros restam depois de <b>${q} min</b>?`, a: r, tol: 0.02, exp: `Faltam ${T - q} min: ${F(V)} × (${T - q}/${T})² = ${F(r)} L.` };
        },
        4: () => {
          const t = R(0, 2), A = R(75, 105);
          if (t == 0) { const p = Math.round(A * R(43, 50) / 100); return { q: `Um atleta tem altura de <b>${A} dedos</b> e perna de <b>${p} dedos</b>. Qual a razão perna ÷ altura? (duas casas decimais)`, a: +(p / A).toFixed(2), tol: 0.0051, exp: `${p} ÷ ${A} ≈ ${F(p / A, 3)}.` }; }
          if (t == 1) { const r = P([0.14, 0.15, 0.16]), h = 10 * R(14, 20); return { q: `A razão pé ÷ altura de uma pessoa é <b>${F(r)}</b>, e ela tem <b>${h} cm</b>. Quantos centímetros tem o pé?`, a: +(h * r).toFixed(1), tol: 0.06, exp: `${h} × ${F(r)} = ${F(h * r, 1)} cm.` }; }
          const l = R(5, 30); return { q: `Um quadrado tem lado de <b>${l} dedos</b>. Use √2 = 1,41 e calcule a diagonal.`, a: +(l * 1.41).toFixed(2), tol: 0.06, exp: `${l} × 1,41 = ${F(l * 1.41)} dedos.` };
        },
        5: () => {
          const v = [0, 1, 2, 3, 4].map(() => R(22, 31)), o = [...v].sort((a, b) => a - b), s = v.reduce((a, b) => a + b), t = R(0, 3), L = v.join(', ');
          if (t == 0) return { q: `Tempos em segundos: <b>${L}</b>. Qual a média?`, a: s / 5, tol: 0.01, exp: `Soma ${s}; ${s} ÷ 5 = ${F(s / 5)} s.` };
          if (t == 1) return { q: `Tempos em segundos: <b>${L}</b>. Qual a mediana?`, a: o[2], exp: `Em ordem: ${o.join(', ')}. O do meio é ${o[2]}.` };
          if (t == 2) return { q: `Tempos em segundos: <b>${L}</b>. Qual a amplitude?`, a: o[4] - o[0], exp: `${o[4]} − ${o[0]} = ${o[4] - o[0]} s.` };
          const n = [R(4, 10), R(4, 10), R(4, 10)], w = P([[5, 3, 2], [4, 4, 2], [6, 3, 1], [7, 2, 1]]), m = n[0] * w[0] + n[1] * w[1] + n[2] * w[2]; return { q: `Notas <b>${n.join(', ')}</b> com pesos <b>${w.join(', ')}</b>, nessa ordem. Qual a média ponderada?`, a: m / 10, tol: 0.01, exp: `(${n.map((x, i) => x + ' × ' + w[i]).join(' + ')}) ÷ 10 = ${m} ÷ 10 = ${F(m / 10)}.` };
        },
        6: () => {
          const t = R(0, 4), k = P([5, 10, 20, 25, 50]), m = R(11, 99) / 10;
          if (t == 0) return { q: `Num mapa em que 1 cm vale <b>${k} km</b>, duas cidades estão a <b>${F(m, 1)} cm</b>. Qual a distância em linha reta, em km?`, a: +(m * k).toFixed(1), tol: 0.06, exp: `${F(m, 1)} × ${k} = ${F(m * k, 1)} km.` };
          if (t == 1) return { q: `Na escala <b>1:${(k * 100000).toLocaleString('pt-BR')}</b>, quantos quilômetros vale 1 cm?`, a: k, exp: `${(k * 100000).toLocaleString('pt-BR')} ÷ 100.000 = ${k} km.` };
          if (t == 2) { const e = 50 * R(5, 40) + P([0, 30]); return { q: `Uma estrada tem <b>${e.toLocaleString('pt-BR')} estádios</b>. A 150 estádios por dia, quantos dias inteiros é preciso reservar?`, a: Math.ceil(e / 150), exp: `${e} ÷ 150 = ${F(e / 150)}; arredonde para cima: ${Math.ceil(e / 150)} dias.` }; }
          if (t == 3) { const [a, b, h] = P([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15]]); return { q: `No mapa, uma cidade fica <b>${a} cm</b> a leste e <b>${b} cm</b> ao norte de outra. Qual a distância no papel, em cm?`, a: h, exp: `√(${a * a} + ${b * b}) = √${h * h} = ${h} cm.` }; }
          const r = 10 * R(4, 30), f = P([1.2, 1.3, 1.4, 1.5]); return { q: `A linha reta tem <b>${r} km</b> e a estrada tem <b>${F(f)}</b> vez esse comprimento. Quantos quilômetros tem a estrada?`, a: +(r * f).toFixed(1), tol: 0.06, exp: `${r} × ${F(f)} = ${F(r * f, 1)} km.` };
        },
      },
    },
    gre2: {
      T: ['Velocidade média', 'Comprimento × frequência', 'O gráfico de posição e tempo', 'Aceleração na largada', 'A volta no poste', 'O ritmo da corrida longa', 'Correr com armadura'],
      G: {
        1: () => {
          const t = R(0, 4), v = R(4, 9), s = R(8, 40);
          if (t == 0) return { q: `Um corredor percorre <b>${v * s} m</b> em <b>${s} s</b>. Qual a velocidade média, em m/s?`, a: v, exp: `${v * s} ÷ ${s} = ${v} m/s.` };
          if (t == 1) return { q: `A <b>${v} m/s</b>, quantos segundos leva para percorrer <b>${v * s} m</b>?`, a: s, exp: `${v * s} ÷ ${v} = ${s} s.` };
          if (t == 2) { const k = R(5, 30) / 2; return { q: `Passe <b>${F(k)} m/s</b> para km/h.`, a: +(k * 3.6).toFixed(2), tol: 0.06, exp: `${F(k)} × 3,6 = ${F(k * 3.6)} km/h.` }; }
          if (t == 3) { const a = R(50, 75) / 10, b = R(50, 75) / 10, d = R(50, 75) / 10; return { q: `Os vasos marcaram <b>${F(a, 1)} s</b>, <b>${F(a + b, 1)} s</b> e <b>${F(a + b + d, 1)} s</b> desde a largada. Quanto durou o 3º trecho, em segundos?`, a: d, tol: 0.01, exp: `${F(a + b + d, 1)} − ${F(a + b, 1)} = ${F(d, 1)} s.` }; }
          const [x, y] = P([[8, 5], [10, 5], [8, 4], [5, 4], [10, 8], [6, 4]]), d = 120; return { q: `Um atleta corre <b>${d} m</b> a <b>${x} m/s</b> e mais <b>${d} m</b> a <b>${y} m/s</b>. Qual a velocidade média dos ${2 * d} m? (duas casas decimais)`, a: +(2 * d / (d / x + d / y)).toFixed(2), tol: 0.011, exp: `Tempos: ${F(d / x)} s e ${F(d / y)} s. ${2 * d} ÷ ${F(d / x + d / y)} = ${F(2 * d / (d / x + d / y))} m/s.` };
        },
        2: () => {
          const t = R(0, 3), k = R(14, 24) / 10, f = R(6, 10) / 2;
          if (t == 0) return { q: `Passos de <b>${F(k, 1)} m</b>, a <b>${F(f, 1)} passos por segundo</b>. Qual a velocidade, em m/s?`, a: +(k * f).toFixed(2), tol: 0.011, exp: `${F(k, 1)} × ${F(f, 1)} = ${F(k * f)} m/s.` };
          if (t == 1) { const n = R(10, 60); return { q: `Um corredor deu <b>${n} passos</b> em <b>${F(n * k, 1)} m</b>. Qual o comprimento médio do passo, em metros?`, a: k, tol: 0.011, exp: `${F(n * k, 1)} ÷ ${n} = ${F(k, 1)} m.` }; }
          if (t == 2) return { q: `A <b>${F(k * f)} m/s</b>, com passos de <b>${F(k, 1)} m</b>, quantos passos por segundo?`, a: f, tol: 0.011, exp: `${F(k * f)} ÷ ${F(k, 1)} = ${F(f, 1)}.` };
          const a = 5 * R(14, 19), b = 5 * R(14, 19); return { q: `O comprimento do passo caiu para <b>${a}%</b> e a frequência caiu para <b>${b}%</b>. A velocidade ficou em quantos por cento do que era?`, a: a * b / 100, tol: 0.06, exp: `${F(a / 100)} × ${F(b / 100)} = ${F(a * b / 1e4, 4)}, ou ${F(a * b / 100)}%.` };
        },
        3: () => {
          const t = R(0, 3), v = R(4, 9), a = R(2, 12), d = R(3, 9), s = 5 * R(2, 12);
          if (t == 0) return { q: `Um corredor está em <b>${s} m</b> quando t = <b>${a} s</b> e em <b>${s + v * d} m</b> quando t = <b>${a + d} s</b>. Qual a velocidade média entre os dois pontos, em m/s?`, a: v, exp: `(${s + v * d} − ${s}) ÷ (${a + d} − ${a}) = ${v * d} ÷ ${d} = ${v} m/s.` };
          if (t == 1) return { q: `A posição de um corredor é <b>s = ${s} + ${v}t</b>, em metros. Onde ele está em t = <b>${a} s</b>?`, a: s + v * a, exp: `${s} + ${v} × ${a} = ${s + v * a} m.` };
          if (t == 2) return { q: `Com <b>s = ${s} + ${v}t</b>, em que instante, em segundos, o corredor passa pela marca de <b>${s + v * a} m</b>?`, a: a, exp: `${s + v * a} − ${s} = ${v * a}; ${v * a} ÷ ${v} = ${a} s.` };
          const w = R(1, 3), T = R(4, 15); return { q: `Um corredor está <b>${w * T} m</b> à frente e vai a <b>${v} m/s</b>. Outro vem atrás a <b>${v + w} m/s</b>. Em quantos segundos o de trás alcança o da frente?`, a: T, exp: `Ele tira ${v + w} − ${v} = ${w} m por segundo: ${w * T} ÷ ${w} = ${T} s.` };
        },
        4: () => {
          const t = R(0, 3), T = R(2, 6), a = R(3, 8) / 2, V = a * T, m = R(2, 9);
          if (t == 0) return { q: `Um corredor sai do zero e chega a <b>${F(V)} m/s</b> em <b>${T} s</b>. Qual a aceleração, em m/s²?`, a: a, tol: 0.011, exp: `${F(V)} ÷ ${T} = ${F(a)} m/s².` };
          if (t == 1) return { q: `Saindo do zero, com aceleração de <b>${F(a)} m/s²</b>, qual a velocidade depois de <b>${T} s</b>, em m/s?`, a: V, tol: 0.011, exp: `${F(a)} × ${T} = ${F(V)} m/s.` };
          if (t == 2) return { q: `Um corredor vai de 0 a <b>${F(V)} m/s</b> em <b>${T} s</b>, sempre no mesmo ritmo. Quantos metros percorre?`, a: V * T / 2, tol: 0.011, exp: `Área do triângulo: ${F(V)} × ${T} ÷ 2 = ${F(V * T / 2)} m.` };
          return { q: `Um corredor vai de 0 a <b>${F(V)} m/s</b> em <b>${T} s</b> e mantém essa velocidade por mais <b>${m} s</b>. Quantos metros percorre no total?`, a: V * T / 2 + V * m, tol: 0.011, exp: `${F(V)} × ${T} ÷ 2 = ${F(V * T / 2)}; ${F(V)} × ${m} = ${F(V * m)}; soma ${F(V * T / 2 + V * m)} m.` };
        },
        5: () => {
          const t = R(0, 3), r = R(1, 12) / 2, v = R(2, 9);
          if (t == 0) return { q: `Use 3,14. Quantos metros tem a meia volta de raio <b>${F(r)} m</b>?`, a: +(3.14 * r).toFixed(2), tol: 0.011, exp: `3,14 × ${F(r)} = ${F(3.14 * r)} m.` };
          if (t == 1) return { q: `Que aceleração para o lado, em m/s², exige uma curva de raio <b>${F(r)} m</b> a <b>${v} m/s</b>? (uma casa decimal)`, a: +(v * v / r).toFixed(1), tol: 0.06, exp: `v² ÷ r = ${v * v} ÷ ${F(r)} = ${F(v * v / r)} m/s².` };
          if (t == 2) { const [k, q, w] = P([[5, 5, 5], [5, 0.8, 2], [5, 1.8, 3], [4, 4, 4], [4, 1, 2], [8, 2, 4], [6, 1.5, 3], [2, 8, 4], [3, 3, 3]]); return { q: `O chão aguenta até <b>${k} m/s²</b> para o lado. Qual a maior velocidade, em m/s, numa curva de raio <b>${F(q)} m</b>?`, a: w, exp: `v = √(${k} × ${F(q)}) = √${w * w} = ${w} m/s.` }; }
          const a = R(1, 3), b = a + R(1, 4); return { q: `Use 3,14. Um corredor faz a meia volta com raio <b>${b} m</b> e outro, com raio <b>${a} m</b>. Quantos metros a mais corre o primeiro?`, a: +(3.14 * (b - a)).toFixed(2), tol: 0.011, exp: `3,14 × (${b} − ${a}) = ${F(3.14 * (b - a))} m.` };
        },
        6: () => {
          const t = R(0, 4), r = 10 * R(5, 30), v = R(6, 11) / 2, T = 20 * R(5, 40), p = R(30, 45), k = R(1, 3), n = R(6, 24);
          if (t == 0) return { q: `Um corredor alcança <b>d = ${r} + ${F(v)} · t</b> metros em t segundos. Que distância faz em <b>${T} s</b>?`, a: r + v * T, exp: `${r} + ${F(v)} × ${T} = ${r} + ${F(v * T)} = ${F(r + v * T)} m.` };
          if (t == 1) return { q: `Com <b>d = ${r} + ${F(v)} · t</b>, em quantos segundos ele faz <b>${F(r + v * T)} m</b>?`, a: T, exp: `${F(r + v * T)} − ${r} = ${F(v * T)}; ${F(v * T)} ÷ ${F(v)} = ${T} s.` };
          if (t == 2) return { q: `O 1º estádio foi feito em <b>${p} s</b>, e cada um dos seguintes levou <b>${k} s</b> a mais que o anterior. Quantos segundos durou o <b>${n}º</b>?`, a: p + k * (n - 1), exp: `${p} + ${n - 1} × ${k} = ${p + k * (n - 1)} s.` };
          if (t == 3) { const u = p + k * (n - 1); return { q: `Uma PA de <b>${n} termos</b> começa em <b>${p}</b> e termina em <b>${u}</b>. Qual é a soma?`, a: (p + u) * n / 2, exp: `(${p} + ${u}) × ${n} ÷ 2 = ${F((p + u) * n / 2)}.` }; }
          const T2 = T + 20 * R(5, 20); return { q: `Um corredor fez <b>${F(r + v * T)} m</b> em <b>${T} s</b> e, noutro dia, <b>${F(r + v * T2)} m</b> em <b>${T2} s</b>. Qual a taxa da reta, em m/s?`, a: v, tol: 0.011, exp: `(${F(r + v * T2)} − ${F(r + v * T)}) ÷ (${T2} − ${T}) = ${F(v * (T2 - T))} ÷ ${T2 - T} = ${F(v)} m/s.` };
        },
        7: () => {
          const t = R(0, 3), m = 10 * R(5, 10), x = R(4, 10), T = R(50, 70);
          if (t == 0) return { q: `Uma armadura de <b>${x} kg</b> aumenta em quantos por cento a massa de um atleta de <b>${m} kg</b>? (uma casa decimal)`, a: +(100 * x / m).toFixed(1), tol: 0.06, exp: `${x} ÷ ${m} = ${F(x / m, 4)}, ou ${F(100 * x / m, 1)}%.` };
          if (t == 1) return { q: `Um atleta de <b>${m} kg</b> faz a prova em <b>${T} s</b> sem carga. Pelo modelo, quantos segundos faria com <b>${x} kg</b>? (uma casa decimal)`, a: +(T * (m + x) / m).toFixed(1), tol: 0.06, exp: `${T} × ${m + x} ÷ ${m} = ${F(T * (m + x) / m)} s.` };
          if (t == 2) { const k = R(5, 12) / 10; return { q: `Com <b>T = ${T} + ${F(k, 1)} · x</b>, que carga x, em kg, dá o tempo de <b>${F(T + k * x, 1)} s</b>?`, a: x, tol: 0.011, exp: `${F(T + k * x, 1)} − ${T} = ${F(k * x, 1)}; ${F(k * x, 1)} ÷ ${F(k, 1)} = ${x} kg.` }; }
          const [M, V, c] = P([[60, 7, 10], [70, 8, 10], [80, 6, 16], [50, 6, 10], [90, 7, 15], [60, 8, 4], [75, 6, 15]]); return { q: `Massa e velocidade são inversamente proporcionais. Um corredor de <b>${M} kg</b> vai a <b>${V} m/s</b>. A que velocidade iria com <b>${c} kg</b> de carga? (uma casa decimal)`, a: +(M * V / (M + c)).toFixed(1), tol: 0.06, exp: `${M} × ${V} = ${M * V}; ${M * V} ÷ ${M + c} = ${F(M * V / (M + c))} m/s.` };
        },
      },
    },
    gre3: {
      T: ['Metade da corda: a oitava', 'A quinta e a quarta', 'Multiplicar e dividir razões', 'Frequência e onda', 'Ritmo e frações', 'Por que a afinação nunca fecha'],
      G: {
        1: () => {
          const t = R(0, 4), n = R(1, 4), b = R(3, 12), L = b * 2 ** n, o = n == 1 ? 'uma oitava' : n + ' oitavas';
          if (t == 0) return { q: `Uma corda de <b>${L} cm</b> sobe <b>${o}</b>. Quantos centímetros vibram?`, a: b, exp: `${L} ÷ ${2 ** n} = ${b} cm.` };
          if (t == 1) return { q: `A parte que vibra tem <b>${b} cm</b>. Que comprimento soa <b>${o} abaixo</b>?`, a: L, exp: `${b} × ${2 ** n} = ${L} cm.` };
          if (t == 2) return { q: `Quantas oitavas há entre cordas iguais de <b>${L} cm</b> e <b>${b} cm</b>?`, a: n, exp: `${L} ÷ ${b} = ${2 ** n}, que é 2 multiplicado por si mesmo: ${n} ${n == 1 ? 'oitava' : 'oitavas'}.` };
          if (t == 3) { const k = R(10, 40); return { q: `Uma corda de <b>${3 * k} cm</b> tem um cavalete, e um lado soa uma oitava acima do outro. Quanto mede o lado <b>menor</b>, em cm?`, a: k, exp: `São 2 + 1 = 3 partes: ${3 * k} ÷ 3 = ${k} cm.` }; }
          const k = R(4, 20); return { q: `Uma corda de <b>${5 * k} cm</b> tem um cavalete, e um lado soa <b>duas oitavas</b> acima do outro. Quanto mede o lado <b>maior</b>, em cm?`, a: 4 * k, exp: `Um lado é 4 vezes o outro: 5 partes de ${k} cm. Lado maior: 4 × ${k} = ${4 * k} cm.` };
        },
        2: () => {
          const t = R(0, 3), [nm, a, b] = P([['quinta', 3, 2], ['quarta', 4, 3]]), k = R(5, 25);
          if (t == 0) return { q: `Uma corda tem <b>${a * k} cm</b>. Que comprimento soa uma <b>${nm}</b> acima, em cm?`, a: b * k, exp: `${a * k} × ${b}/${a} = ${b * k} cm.` };
          if (t == 1) return { q: `Uma corda de <b>${b * k} cm</b> soa uma <b>${nm}</b> acima de outra. Quanto mede a outra, em cm?`, a: a * k, exp: `${b * k} × ${a}/${b} = ${a * k} cm.` };
          if (t == 2) { const p = R(2, 7), q = R(1, p - 1), n = p + q; return { q: `Divida <b>${n * k} cm</b> na razão <b>${p} : ${q}</b>. Quanto mede a parte <b>maior</b>, em cm?`, a: p * k, exp: `${n * k} ÷ ${n} = ${k}; ${p} × ${k} = ${p * k} cm.` }; }
          return { q: `Os dois lados do cavalete formam uma <b>${nm}</b>. O lado maior mede <b>${a * k} cm</b>. Quanto mede a corda <b>inteira</b>, em cm?`, a: (a + b) * k, exp: `Cada parte: ${a * k} ÷ ${a} = ${k}. São ${a + b} partes: ${(a + b) * k} cm.` };
        },
        3: () => {
          const I = [['uma quinta', 3, 2], ['uma quarta', 4, 3], ['um tom', 9, 8], ['uma oitava', 2, 1]], t = R(0, 2), f = ([, a, b]) => b == 1 ? '' + a : a + '/' + b;
          if (t == 0) { const x = P(I), y = P(I), r = x[1] * y[1] / (x[2] * y[2]); return { q: `Suba <b>${x[0]}</b> e depois <b>${y[0]}</b>. Qual a razão total? (número decimal, duas casas)`, a: +r.toFixed(2), tol: 0.011, exp: `${f(x)} × ${f(y)} = ${x[1] * y[1]}/${x[2] * y[2]} ≈ ${F(r, 4)}.` }; }
          if (t == 1) { const [x, y] = P([[I[3], I[0]], [I[3], I[1]], [I[3], I[2]], [I[0], I[1]], [I[0], I[2]], [I[1], I[2]]]), r = x[1] * y[2] / (x[2] * y[1]); return { q: `Quanto falta para ir de <b>${y[0]}</b> até <b>${x[0]}</b>? Dê a razão em número decimal, com duas casas.`, a: +r.toFixed(2), tol: 0.011, exp: `${f(x)} ÷ ${f(y)} = ${x[1] * y[2]}/${x[2] * y[1]} ≈ ${F(r, 4)}.` }; }
          const k = 9 * R(4, 12); return { q: `Uma corda soa com <b>${k} cm</b>. Que comprimento soa <b>um tom</b> acima, em cm?`, a: k * 8 / 9, exp: `${k} × 8/9 = ${k * 8 / 9} cm.` };
        },
        4: () => {
          const t = R(0, 4);
          if (t == 0) { const s = R(2, 9), f = 10 * R(8, 60); return { q: `Uma corda vibra <b>${F(f * s)} vezes</b> em <b>${s} segundos</b>. Qual a frequência, em Hz?`, a: f, exp: `${F(f * s)} ÷ ${s} = ${f} Hz.` }; }
          if (t == 1) { const [L, M] = P([[60, 40], [60, 45], [60, 30], [50, 40], [80, 60], [90, 60], [72, 48]]), f = 60 * R(2, 6); return { q: `Uma corda de <b>${L} cm</b> soa a <b>${f} Hz</b>. A quantos Hz soa com <b>${M} cm</b>, no mesmo aperto?`, a: f * L / M, tol: 0.06, exp: `${L} × ${f} ÷ ${M} = ${F(f * L / M)} Hz.` }; }
          if (t == 2) { const r = R(2, 8) / 2, k = 10 * R(6, 15); return { q: `Numa corda vale <b>f = ${k} × √P</b>. Qual a frequência, em Hz, com <b>P = ${F(r * r)} kg</b>?`, a: k * r, exp: `√${F(r * r)} = ${F(r)}; ${k} × ${F(r)} = ${F(k * r)} Hz.` }; }
          if (t == 3) { const v = P([2, 3, 1.5, 4]), m = R(1, 5); return { q: `Uma corda está esticada por <b>${m} kg</b>. Que peso, em kg, multiplica a frequência por <b>${F(v)}</b>?`, a: m * v * v, tol: 0.011, exp: `${F(v)} × ${F(v)} = ${F(v * v)}; ${m} × ${F(v * v)} = ${F(m * v * v)} kg.` }; }
          const f = P([50, 80, 100, 125, 200, 250, 400, 500]); return { q: `Um som tem <b>${f} Hz</b>. Qual o período, em <b>milésimos de segundo</b>?`, a: 1000 / f, tol: 0.011, exp: `1 ÷ ${f} = ${F(1 / f, 4)} s = ${F(1000 / f)} milésimos de segundo.` };
        },
        5: () => {
          const t = R(0, 4), a = R(3, 10), g = (x, y) => y ? g(y, x % y) : x; let b = R(3, 10); if (a == b) b++;
          const m = a * b / g(a, b);
          if (t == 0) return { q: `Uma pessoa bate de <b>${a} em ${a}</b> tempos, e outra, de <b>${b} em ${b}</b>. Começam juntas. Depois de quantos tempos batem juntas de novo?`, a: m, exp: `MMC(${a}, ${b}) = ${m}.` };
          if (t == 1) { const s = P([0.1, 0.2, 0.25, 0.5]); return { q: `Batidas de <b>${a} em ${a}</b> e de <b>${b} em ${b}</b> tempos começam juntas. Cada tempo dura <b>${F(s)} s</b>. Em quantos segundos se encontram de novo?`, a: +(m * s).toFixed(2), tol: 0.011, exp: `MMC = ${m}; ${m} × ${F(s)} = ${F(m * s)} s.` }; }
          if (t == 2) { const q = Array.from({ length: R(4, 8) }, () => P(['L', 'B'])), n = q.reduce((x, y) => x + (y == 'L' ? 2 : 1), 0); return { q: `A longa (L) vale 2 tempos, e a breve (B), 1. Quantos tempos tem <b>${q.join(' ')}</b>?`, a: n, exp: `${q.map(y => y == 'L' ? 2 : 1).join(' + ')} = ${n}.` }; }
          if (t == 3) { const n = R(4, 10), f = [1, 1]; for (let i = 2; i <= n; i++) f.push(f[i - 1] + f[i - 2]); return { q: `De quantos jeitos se enchem <b>${n} tempos</b> com longas (2) e breves (1)?`, a: f[n], exp: `Cada total é a soma dos dois anteriores: ${f.slice(1).join(', ')}.` }; }
          const [nm, k] = P([['iambos (B L)', 3], ['dátilos (L B B)', 4], ['peônios (L B L)', 5]]), n = R(5, 40); return { q: `Quantos <b>${nm}</b> cabem em <b>${k * n} tempos</b>?`, a: n, exp: `Cada um tem ${k} tempos: ${k * n} ÷ ${k} = ${n}.` };
        },
        6: () => {
          const t = R(0, 4);
          if (t == 0) { const f = R(100, 500), d = R(1, 9); return { q: `Dois sons, de <b>${f} Hz</b> e <b>${f + d} Hz</b>, tocam juntos. Quantos batimentos por segundo?`, a: d, exp: `${f + d} − ${f} = ${d}.` }; }
          if (t == 1) { const n = R(2, 5); return { q: `Suba <b>${n} quintas</b>. Qual a razão total, (3/2)<sup>${n}</sup>, com duas casas decimais?`, a: +(1.5 ** n).toFixed(2), tol: 0.011, exp: `${3 ** n} ÷ ${2 ** n} ≈ ${F(1.5 ** n, 4)}.` }; }
          if (t == 2) { const n = R(1, 11); return { q: `Num teclado moderno, a oitava tem 12 semitons iguais. Qual a razão de <b>${n} ${n == 1 ? 'semitom' : 'semitons'}</b>? (duas casas decimais; use calculadora)`, a: +(2 ** (n / 12)).toFixed(2), tol: 0.011, exp: `2 elevado a ${n}/12 ≈ ${F(2 ** (n / 12), 4)}.` }; }
          if (t == 3) { const f = 16 * R(8, 30); return { q: `A 1ª corda soa a <b>${f} Hz</b>. A quantos Hz soa a 3ª corda, afinada em <b>5/4</b>?`, a: f * 5 / 4, exp: `${f} × 5 ÷ 4 = ${f * 5 / 4} Hz.` }; }
          const n = R(1, 5); return { q: `Um instrumento divide <b>${n} ${n == 1 ? 'oitava' : 'oitavas'}</b> em semitons iguais, 12 por oitava. Quantas <b>quintas</b> de 7 semitons cabem inteiras?`, a: Math.floor(12 * n / 7), exp: `${12 * n} ÷ 7 ≈ ${F(12 * n / 7)}: cabem ${Math.floor(12 * n / 7)} inteiras.` };
        },
      },
    },
    gre4: {
      T: ['Centro de massa: média ponderada', 'O ângulo de saída', 'A função do 2º grau', 'A altura máxima', 'O melhor peso', 'Margem de erro'],
      G: {
        1: () => {
          const t = R(0, 2);
          if (t == 0) { const a = R(1, 9), b = R(1, 9), k = R(2, 9), d = (a + b) * k; return { q: `Numa régua sem peso há <b>${a} kg</b> na marca 0 e <b>${b} kg</b> na marca <b>${d} cm</b>. Em que marca ela se equilibra, em cm?`, a: b * k, exp: `${b} × ${d} ÷ (${a} + ${b}) = ${b * d} ÷ ${a + b} = ${b * k} cm.` }; }
          if (t == 1) { const m = 10 * R(5, 9), p = R(2, 8), x = R(4, 9) / 10; return { q: `Um corpo de <b>${m} kg</b> está na posição 0, e pesos de <b>${p} kg</b> estão <b>${F(x)} m</b> à frente. Quantos <b>centímetros</b> à frente está o centro de massa? (uma casa decimal)`, a: +(100 * p * x / (m + p)).toFixed(1), tol: 0.06, exp: `${p} × ${F(x)} ÷ ${m + p} = ${F(p * x / (m + p), 4)} m = ${F(100 * p * x / (m + p), 1)} cm.` }; }
          const a = P([20, 24, 30, 36]), d = R(2, 5) / 2, k = P([[2, 3], [3, 4], [4, 5], [1, 2]]), b = a * k[1] / k[0]; return { q: `Numa gangorra, uma criança de <b>${a} kg</b> senta a <b>${F(d)} m</b> do apoio. A quantos metros do apoio, do outro lado, deve sentar alguém de <b>${F(b)} kg</b>? (duas casas decimais)`, a: +(a * d / b).toFixed(2), tol: 0.011, exp: `${a} × ${F(d)} ÷ ${F(b)} = ${F(a * d / b)} m.` };
        },
        2: () => {
          const t = R(0, 3), [g, s, c, k] = P([[20, .342, .940, .364], [25, .423, .906, .466], [30, .5, .866, .577], [35, .574, .819, .7], [40, .643, .766, .839], [45, .707, .707, 1]]), v = R(6, 16) / 2, F3 = x => F(x, 3);
          if (t == 0) return { q: `Um atleta sai a <b>${F(v)} m/s</b>, com <b>${g}°</b> (cos ${g}° = ${F3(c)}). Qual a parte da velocidade <b>para a frente</b>, em m/s? (duas casas)`, a: +(v * c).toFixed(2), tol: 0.011, exp: `${F(v)} × ${F3(c)} = ${F(v * c)} m/s.` };
          if (t == 1) return { q: `Um atleta sai a <b>${F(v)} m/s</b>, com <b>${g}°</b> (sen ${g}° = ${F3(s)}). Qual a parte da velocidade <b>para cima</b>, em m/s? (duas casas)`, a: +(v * s).toFixed(2), tol: 0.011, exp: `${F(v)} × ${F3(s)} = ${F(v * s)} m/s.` };
          if (t == 2) { const [a, b, h] = P([[3, 4, 5], [6, 8, 10], [5, 12, 13], [1.5, 2, 2.5], [4.5, 6, 7.5], [2.4, 3.2, 4]]); return { q: `As partes da velocidade são <b>${F(b)} m/s</b> para a frente e <b>${F(a)} m/s</b> para cima. Qual a velocidade de saída, em m/s?`, a: h, tol: 0.011, exp: `√(${F(b * b)} + ${F(a * a)}) = √${F(h * h)} = ${F(h)} m/s.` }; }
          const a = R(4, 8) / 10, b = R(18, 23) / 10, d = R(1, 3) / 10; return { q: `Num salto, a saída vale <b>${F(a)} m</b>, o voo, <b>${F(b)} m</b>, e a chegada, <b>${F(d)} m</b>. Qual a distância medida, em metros?`, a: +(a + b + d).toFixed(1), tol: 0.011, exp: `${F(a)} + ${F(b)} + ${F(d)} = ${F(a + b + d)} m.` };
        },
        3: () => {
          const t = R(0, 3), p = R(1, 9), q = R(1, 9);
          if (t == 0) { const x = R(1, 5), a = -R(1, 3), b = R(2, 9), k = R(1, 9); return { q: `Em <b>y = −${a == -1 ? '' : -a}x² + ${b}x + ${k}</b>, quanto vale y quando <b>x = ${x}</b>?`, a: a * x * x + b * x + k, neg: 1, exp: `${a * x * x} + ${b * x} + ${k} = ${a * x * x + b * x + k}.` }; }
          if (t == 1) { const g = Math.max(p, q), m = Math.min(p, q); return { q: `Qual a <b>maior</b> raiz de <b>x² − ${p + q}x + ${p * q} = 0</b>?`, a: g, exp: `Dois números com soma ${p + q} e produto ${p * q}: ${m} e ${g}.` }; }
          if (t == 2) return { q: `Qual a raiz <b>positiva</b> de <b>x² ${p == q ? '' : (p > q ? '− ' : '+ ') + (Math.abs(p - q) == 1 ? '' : Math.abs(p - q)) + 'x '}− ${p * q} = 0</b>?`, a: p, exp: `Δ = ${(p - q) ** 2} + ${4 * p * q} = ${(p + q) ** 2}, e a raiz de Δ é ${p + q}. x = (${p - q} + ${p + q}) ÷ 2 = ${p}.` };
          const a = R(1, 4), b = R(5, 12), k = R(1, 3); return { q: `Calcule o discriminante de <b>${a == 1 ? '' : a}x² − ${b}x + ${k} = 0</b>.`, a: b * b - 4 * a * k, neg: 1, exp: `${b * b} − 4 × ${a} × ${k} = ${b * b - 4 * a * k}.` };
        },
        4: () => {
          const t = R(0, 3), h = R(1, 8), k = R(1, 9);
          if (t == 0) return { q: `Em que x está o vértice de <b>y = −x² + ${2 * h}x + ${k}</b>?`, a: h, exp: `−${2 * h} ÷ (−2) = ${h}.` };
          if (t == 1) return { q: `Qual o maior valor de <b>y = −x² + ${2 * h}x + ${k}</b>?`, a: h * h + k, exp: `Vértice em x = ${h}: −${h * h} + ${2 * h * h} + ${k} = ${h * h + k}.` };
          if (t == 2) { const v = P([1.96, 2.45, 2.94, 3.43, 3.92, 4.9]); return { q: `Um atleta sai com <b>${F(v)} m/s</b> para cima. Com gravidade de 9,8 m/s², em quantos segundos chega ao topo?`, a: +(v / 9.8).toFixed(2), tol: 0.006, exp: `${F(v)} ÷ 9,8 = ${F(v / 9.8)} s.` }; }
          const a = R(0, 6), b = a + 2 * R(1, 6); return { q: `Uma parábola tem a mesma altura em <b>x = ${a}</b> e em <b>x = ${b}</b>. Em que x fica o eixo de simetria?`, a: (a + b) / 2, exp: `(${a} + ${b}) ÷ 2 = ${(a + b) / 2}.` };
        },
        5: () => {
          const t = R(0, 3), z = 2 * R(4, 10), n = R(2, 4), p = R(1, z - 1);
          if (t == 0) return { q: `O ganho é <b>G = p × (${z} − p) ÷ ${n}</b>, em centímetros. Quanto se ganha com <b>${p} kg</b>? (uma casa decimal)`, a: +(p * (z - p) / n).toFixed(1), tol: 0.06, exp: `${p} × ${z - p} ÷ ${n} = ${F(p * (z - p) / n, 1)} cm.` };
          if (t == 1) return { q: `O ganho é <b>G = p × (${z} − p) ÷ ${n}</b>. Qual o melhor peso, em kg?`, a: z / 2, exp: `O ganho é zero em 0 e em ${z}. O meio é ${z / 2} kg.` };
          if (t == 2) return { q: `O ganho é <b>G = p × (${z} − p) ÷ ${n}</b>. Qual o <b>maior</b> ganho, em cm? (uma casa decimal)`, a: +(z * z / 4 / n).toFixed(1), tol: 0.06, exp: `Com p = ${z / 2}: ${z / 2} × ${z / 2} ÷ ${n} = ${F(z * z / 4 / n, 1)} cm.` };
          const m = 5 * R(10, 20); return { q: `A melhor carga é 8% da massa do corpo. Quantos quilos em <b>cada mão</b> para um atleta de <b>${m} kg</b>?`, a: +(m * .04).toFixed(1), tol: 0.011, exp: `0,08 × ${m} = ${F(m * .08)} kg; dividido por 2: ${F(m * .04)} kg.` };
        },
        6: () => {
          const t = R(0, 3);
          if (t == 0) { const e = R(1, 4), m = P([2, 2.5, 4, 5]); return { q: `Uma medida é <b>${F(m)} m ± ${F(e / 100)} m</b>. Qual o erro relativo, em porcentagem?`, a: +(e / m).toFixed(2), tol: 0.011, exp: `${F(e / 100)} ÷ ${F(m)} = ${F(e / 100 / m, 4)} = ${F(e / m)}%.` }; }
          if (t == 1) { const m = 300 + R(0, 15), d = [R(1, 6), R(1, 6)], q = [m - d[0], m + d[0], m - d[1], m + d[1]].sort(() => Math.random() - .5); return { q: `Quatro saltos, em centímetros: <b>${q.join('; ')}</b>. Qual o desvio médio, em cm?`, a: (d[0] + d[1]) / 2, tol: 0.011, exp: `Média: ${m}. Distâncias até ela: ${q.map(x => Math.abs(x - m)).join(', ')}. Soma ${2 * (d[0] + d[1])} ÷ 4 = ${F((d[0] + d[1]) / 2)} cm.` }; }
          if (t == 2) { const k = R(1, 9); return { q: `As duas partes da velocidade aumentam <b>${k}%</b>. Quantos por cento aumenta o alcance R = 2 × vx × vy ÷ g? (uma casa decimal)`, a: +(100 * ((1 + k / 100) ** 2 - 1)).toFixed(1), tol: 0.06, exp: `1,0${k} × 1,0${k} = ${F((1 + k / 100) ** 2, 4)}: ${F(100 * ((1 + k / 100) ** 2 - 1), 1)}% a mais.` }; }
          const m = 290 + R(0, 25), f = R(1, 3); return { q: `Dois saltos são medidos com folga de <b>${f} cm</b> cada um. O primeiro deu ${F(m / 100)} m. A partir de que diferença, em cm, as faixas deixam de se cruzar? (Responda a soma das folgas.)`, a: 2 * f, exp: `${f} + ${f} = ${2 * f} cm: só uma diferença maior que isso decide.` };
        },
      },
    },
    gre5: {
      T: ['Raio e velocidade no giro', 'O instante de soltar', 'Vetores', 'Alcance e ângulo', 'O disco e o ar', 'A tira do dardo', 'Precisão × distância'],
      G: {
        1: () => {
          const t = R(0, 3), w = R(6, 18), r = R(5, 12) / 10;
          if (t == 0) return { q: `Um disco gira a <b>${F(r)} m</b> do eixo, com ω = <b>${w} rad/s</b>. Qual a velocidade dele, em m/s?`, a: +(w * r).toFixed(1), tol: 0.011, exp: `v = ω × r = ${w} × ${F(r)} = ${F(w * r)} m/s.` };
          if (t == 1) return { q: `Um disco a <b>${F(r)} m</b> do eixo anda a <b>${F(w * r)} m/s</b>. Qual é ω, em rad/s?`, a: w, tol: 0.011, exp: `ω = v ÷ r = ${F(w * r)} ÷ ${F(r)} = ${w} rad/s.` };
          if (t == 2) { const n = R(2, 8) / 2; return { q: `Uma roda dá <b>${F(n)}</b> voltas por segundo. Qual é ω, em rad/s? (Use uma volta = 6,28 rad.)`, a: +(n * 6.28).toFixed(2), tol: 0.02, exp: `${F(n)} × 6,28 = ${F(n * 6.28)} rad/s.` }; }
          const k = P([10, 20, 25, 30, 40]); return { q: `O braço dobrado deixa o raio <b>${k}%</b> menor. O giro não muda, e a velocidade era <b>${w} m/s</b>. Qual é a nova velocidade, em m/s?`, a: +(w * (1 - k / 100)).toFixed(2), tol: 0.011, exp: `${w} × ${F(1 - k / 100)} = ${F(w * (1 - k / 100))} m/s.` };
        },
        2: () => {
          const t = R(0, 3), w = R(8, 16), m = R(1, 4);
          if (t == 0) return { q: `Com ω = <b>${w} rad/s</b>, o atleta solta <b>0,0${m} s</b> atrasado. Quantos graus o disco sai torto? (1 rad = 57,3°; uma casa decimal)`, a: +(w * m / 100 * 57.3).toFixed(1), tol: 0.11, exp: `${w} × 0,0${m} = ${F(w * m / 100)} rad; × 57,3 = ${F(w * m / 100 * 57.3, 1)}°.` };
          if (t == 1) { const [g, tg] = P([[3, .052], [4, .07], [5, .087], [6, .105], [8, .141], [10, .176]]), d = R(10, 30); return { q: `Um disco sai <b>${g}°</b> torto (tan ${g}° = ${F(tg, 3)}). Qual o desvio a <b>${d} m</b>, em metros? (duas casas)`, a: +(d * tg).toFixed(2), tol: 0.011, exp: `${d} × ${F(tg, 3)} = ${F(d * tg)} m.` }; }
          if (t == 2) { const v = R(8, 16); return { q: `A mão anda a <b>${v} m/s</b>. Quantos <b>centímetros</b> de arco ela percorre em <b>0,0${m} s</b>?`, a: v * m, exp: `${v} × 0,0${m} = ${F(v * m / 100)} m = ${v * m} cm.` }; }
          const [a, b, h] = P([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [7, 24, 25]]); return { q: `O raio de um círculo é <b>${a} m</b>, e um ponto está a <b>${h} m</b> do centro. Quanto mede, em metros, a reta tangente desse ponto até o círculo?`, a: b, exp: `O raio e a tangente formam 90°: √(${h * h} − ${a * a}) = √${b * b} = ${b} m.` };
        },
        3: () => {
          const t = R(0, 3), S = x => x < 0 ? '−' + -x : x;
          if (t == 0) { const [a, b, h] = P([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15]]); return { q: `Qual o tamanho do vetor <b>(${a}; ${b})</b>?`, a: h, exp: `√(${a * a} + ${b * b}) = √${h * h} = ${h}.` }; }
          if (t == 1) { const a = R(-5, 5), b = R(6, 14), k = R(-4, 4), d = R(1, 4), i = R(0, 1); return { q: `Some <b>(${S(a)}; ${b})</b> e <b>(${S(k)}; ${d})</b>. Qual é o <b>${i ? 'segundo' : 'primeiro'}</b> número do resultado?`, a: i ? b + d : a + k, neg: 1, exp: `(${S(a + k)}; ${b + d}).` }; }
          if (t == 2) { const f = R(10, 16), l = R(1, 3), k = R(1, 3); return { q: `Um disco sai com velocidade <b>(−${l}; ${f})</b>. Quantos metros ele se desvia para a esquerda depois de avançar <b>${f * k} m</b>?`, a: l * k, exp: `${f * k} × ${l} ÷ ${f} = ${l * k} m.` }; }
          const k = 2 * R(1, 5); return { q: `O corpo anda a <b>${k} m/s</b>, numa direção a <b>60°</b> da direção do alvo (cos 60° = 0,5). Quantos m/s apontam para o alvo?`, a: k / 2, exp: `${k} × 0,5 = ${k / 2} m/s.` };
        },
        4: () => {
          const t = R(0, 3), v = R(10, 20), [g, s] = P([[15, .5], [20, .643], [25, .766], [30, .866], [35, .94], [40, .985], [45, 1]]);
          if (t == 0) return { q: `Um disco sai a <b>${v} m/s</b>, com <b>${g}°</b> (sen ${2 * g}° = ${F(s, 3)}). Qual o alcance, em metros, sem contar a altura da mão? (g = 9,8; uma casa decimal)`, a: +(v * v * s / 9.8).toFixed(1), tol: 0.06, exp: `${v * v} × ${F(s, 3)} ÷ 9,8 = ${F(v * v * s / 9.8, 1)} m.` };
          if (t == 1) { const q = P([10, 15, 20, 25, 30, 35, 40, 50, 55, 65, 70]); return { q: `Soltando do chão, que outro ângulo tem o mesmo alcance que <b>${q}°</b>?`, a: 90 - q, exp: `Os dois somam 90°: 90 − ${q} = ${90 - q}°.` }; }
          if (t == 2) { const k = R(2, 5) * (R(0, 1) ? 1 : 10); return k > 9 ? { q: `A velocidade aumentou <b>${k}%</b>. Quantos por cento aumentou o alcance?`, a: +(((1 + k / 100) ** 2 - 1) * 100).toFixed(1), tol: 0.06, exp: `${F(1 + k / 100)}² = ${F((1 + k / 100) ** 2)}: ${F(((1 + k / 100) ** 2 - 1) * 100)}% a mais.` } : { q: `A velocidade ficou <b>${k} vezes</b> maior. O alcance ficou quantas vezes maior?`, a: k * k, exp: `${k}² = ${k * k}.` }; }
          const u = R(5, 15); return { q: `Um lançamento a <b>45°</b>, solto do chão, alcançou <b>${F(u * u / 9.8)} m</b>. Qual foi a velocidade, em m/s? (g = 9,8; arredonde para o inteiro)`, a: u, tol: 0.06, exp: `v² = ${F(u * u / 9.8)} × 9,8 ≈ ${u * u}; v ≈ ${u} m/s.` };
        },
        5: () => {
          const t = R(0, 3), v = R(12, 25), u = R(2, 8), f = R(0, 1);
          if (t == 0) return { q: `Um disco sai a <b>${v} m/s</b> com vento <b>${f ? 'contra' : 'a favor'}</b> de <b>${u} m/s</b>. Qual a velocidade em relação ao ar, em m/s?`, a: f ? v + u : v - u, exp: `${v} ${f ? '+' : '−'} ${u} = ${f ? v + u : v - u} m/s.` };
          if (t == 1) { const a = P([10, 20]), k = P([1.1, 1.2, 1.3, 1.5, 2, 3]); return { q: `A velocidade em relação ao ar foi de <b>${a}</b> para <b>${F(a * k)} m/s</b>. A sustentação ficou quantas vezes maior?`, a: +(k * k).toFixed(2), tol: 0.006, exp: `(${F(a * k)} ÷ ${a})² = ${F(k)}² = ${F(k * k)}.` }; }
          if (t == 2) { const d = 2 * R(8, 14); return { q: `Um disco tem <b>${d} cm</b> de diâmetro. Qual a área dele, em <b>cm²</b>? (π = 3,14; uma casa decimal)`, a: +(3.14 * d * d / 4).toFixed(1), tol: 0.06, exp: `Raio ${d / 2} cm: 3,14 × ${d * d / 4} = ${F(3.14 * d * d / 4, 1)} cm².` }; }
          const x = R(10, 25); return { q: `Com L = 0,01 × v², qual a sustentação, em newtons, a <b>${x} m/s</b>?`, a: +(x * x / 100).toFixed(2), tol: 0.006, exp: `0,01 × ${x * x} = ${F(x * x / 100)} N.` };
        },
        6: () => {
          const t = R(0, 3);
          if (t == 0) { const d = R(15, 35), k = P([20, 30, 40, 50, 58, 60]); return { q: `Sem a tira, o dardo vai a <b>${d} m</b>. Com a tira, vai <b>${k}%</b> mais longe. A quantos metros chega?`, a: +(d * (1 + k / 100)).toFixed(2), tol: 0.011, exp: `${d} × ${F(1 + k / 100)} = ${F(d * (1 + k / 100))} m.` }; }
          if (t == 1) { const k = P([1.1, 1.2, 1.3, 1.4, 1.5, 2, 3]); return { q: `O alcance ficou <b>${F(k * k)}</b> vezes maior. Por quanto a velocidade foi multiplicada?`, a: k, tol: 0.006, exp: `√${F(k * k)} = ${F(k)}.` }; }
          if (t == 2) { const n = R(3, 9), d = P([1.5, 2, 2.5, 3]); return { q: `Uma haste tem <b>${F(d)} cm</b> de grossura. Quantos centímetros de tira são precisos para <b>${n} voltas</b>? (π = 3,14; uma casa decimal)`, a: +(3.14 * d * n).toFixed(1), tol: 0.06, exp: `3,14 × ${F(d)} × ${n} = ${F(3.14 * d * n, 1)} cm.` }; }
          const a = 10 * R(2, 5), k = 5 * R(2, 12); return { q: `Um lançamento passou de <b>${a} m</b> para <b>${F(a * (1 + k / 100))} m</b>. De quantos por cento foi o aumento?`, a: k, tol: 0.011, exp: `${F(a * (1 + k / 100))} ÷ ${a} = ${F(1 + k / 100)}: ${k}% a mais.` };
        },
        7: () => {
          const t = R(0, 3), p = R(1, 9) / 10, d = R(18, 30);
          if (t == 0) return { q: `Um lançamento de <b>${d} m</b> tem chance <b>${F(p)}</b> de valer. Qual o valor esperado, em metros?`, a: +(d * p).toFixed(1), tol: 0.011, exp: `${d} × ${F(p)} = ${F(d * p)} m.` };
          if (t == 1) { const n = R(2, 3), x = 1 - (1 - p) ** n; return { q: `Cada lançamento vale com chance <b>${F(p)}</b>. Qual a chance de <b>pelo menos um</b> de ${n} valer? (três casas decimais)`, a: +x.toFixed(3), tol: 0.0011, exp: `Nenhum vale: ${F(1 - p)}${n == 2 ? '²' : '³'} = ${F((1 - p) ** n, 3)}. 1 − ${F((1 - p) ** n, 3)} = ${F(x, 3)}.` }; }
          if (t == 2) { const n = 10 * R(2, 9); return { q: `Com chance <b>${F(p)}</b> de valer, quantos de <b>${n}</b> lançamentos se espera que valham?`, a: +(n * p).toFixed(0), exp: `${n} × ${F(p)} = ${F(n * p)}.` }; }
          const v = R(3, 9); return { q: `De 10 lançamentos, <b>${v}</b> valeram. Usando essa frequência como chance, qual a chance de <b>dois seguidos</b> valerem? (duas casas decimais)`, a: +(v * v / 100).toFixed(2), tol: 0.0011, exp: `${F(v / 10)} × ${F(v / 10)} = ${F(v * v / 100)}.` };
        },
      },
    },
    gre6: {
      T: ['Alavanca e momento', 'A base de apoio', 'O ângulo das articulações', 'Força e pressão', 'O impulso do soco', 'A árvore de decisões', 'As chaves do torneio'],
      G: {
        1: () => {
          const t = R(0, 3), w = 100 * R(4, 20), a = R(2, 6) / 10, k = P([2, 4, 5]);
          if (t == 0) { const f = 10 * R(5, 40), d = R(4, 18) / 10; return { q: `Uma força de <b>${f} N</b> age a <b>${F(d)} m</b> do ponto de giro. Qual o momento, em N·m?`, a: Math.round(f * d), tol: 0.011, exp: `${f} × ${F(d)} = ${F(f * d)} N·m.` }; }
          if (t == 1) return { q: `Uma carga de <b>${F(w)} N</b> está a <b>${F(a)} m</b> do apoio. A mão está a <b>${F(a * k)} m</b>. Que força equilibra a alavanca, em newtons?`, a: w / k, tol: 0.011, exp: `${F(w)} × ${F(a)} = ${F(w * a)}; ${F(w * a)} ÷ ${F(a * k)} = ${F(w / k)} N.` };
          if (t == 2) return { q: `Uma carga de <b>${F(w)} N</b> está a <b>${F(a)} m</b> do apoio. A mão só faz <b>${F(w / k)} N</b>. A quantos metros do apoio ela deve ficar?`, a: +(a * k).toFixed(2), tol: 0.011, exp: `${F(w * a)} ÷ ${F(w / k)} = ${F(a * k)} m.` };
          const m = 10 * R(1, 9); return { q: `A mão está <b>${k} vezes</b> mais longe do apoio que a carga. Se a mão desce <b>${m * k / 2} cm</b>, quantos centímetros a carga sobe?`, a: m / 2, tol: 0.011, exp: `${m * k / 2} ÷ ${k} = ${m / 2} cm.` };
        },
        2: () => {
          const t = R(0, 3), m = 10 * R(5, 12), d = 5 * R(3, 10) / 100, h = R(8, 14) / 10;
          if (t == 0) return { q: `Uma pessoa de <b>${m} kg</b> tem d = <b>${F(d)} m</b> e é empurrada a <b>${F(h)} m</b> do chão. Que força começa a derrubá-la, em newtons? (g = 9,8; arredonde para o inteiro)`, a: Math.round(m * 9.8 * d / h), tol: 1.01, exp: `${F(m * 9.8)} × ${F(d)} ÷ ${F(h)} = ${F(m * 9.8 * d / h, 0)} N.` };
          if (t == 1) { const H = R(8, 11) / 10; return { q: `O centro de massa está a <b>${F(H)} m</b> do chão, e d = <b>${F(d)} m</b>. Qual é a <b>tangente</b> do ângulo sem volta? (duas casas decimais)`, a: +(d / H).toFixed(2), tol: 0.0101, exp: `${F(d)} ÷ ${F(H)} = ${F(d / H)}.` }; }
          if (t == 2) { const f = 10 * R(10, 30); return { q: `Uma pessoa pesa <b>${m * 10} N</b> e quer aguentar <b>${f} N</b> a <b>${F(h)} m</b> do chão. Que d é preciso, em metros? (duas casas decimais)`, a: +(f * h / (m * 10)).toFixed(2), tol: 0.0101, exp: `${f} × ${F(h)} ÷ ${m * 10} = ${F(f * h / (m * 10))} m.` }; }
          const f = 20 * R(5, 15); return { q: `Com os pés juntos, um lutador aguenta <b>${f} N</b>. Ele põe um pé atrás, e d fica <b>1,5 vez</b> maior. Quantos newtons aguenta agora?`, a: f * 1.5, exp: `São diretamente proporcionais: ${f} × 1,5 = ${F(f * 1.5)} N.` };
        },
        3: () => {
          const t = R(0, 3);
          if (t == 0) { const [a, b, x] = P([[5, 8, 7], [3, 8, 7], [8, 15, 13], [7, 15, 13], [10, 10, 10]]); return { q: `Um triângulo tem lados <b>${a}</b> e <b>${b}</b>, com <b>60°</b> entre eles (cos 60° = 0,5). Quanto mede o terceiro lado?`, a: x, exp: `${a * a} + ${b * b} − 2 × ${a} × ${b} × 0,5 = ${x * x}; √${x * x} = ${x}.` }; }
          if (t == 1) { const [a, b, x] = P([[3, 5, 7], [7, 8, 13], [5, 16, 19], [6, 10, 14]]); return { q: `Um triângulo tem lados <b>${a}</b> e <b>${b}</b>, com <b>120°</b> entre eles (cos 120° = −0,5). Quanto mede o terceiro lado?`, a: x, exp: `${a * a} + ${b * b} + ${a * b} = ${x * x}; √${x * x} = ${x}.` }; }
          if (t == 2) { const f = 20 * R(5, 20), [g, s] = P([[30, .5], [90, 1], [0, 0], [45, .707], [60, .866]]); return { q: `Uma força de <b>${f} N</b> puxa a mão, a <b>0,3 m</b> do cotovelo, a <b>${g}°</b> do osso (sen ${g}° = ${F(s, 3)}). Qual o momento, em N·m? (uma casa decimal)`, a: +(f * .3 * s).toFixed(1), tol: 0.11, exp: `${f} × 0,3 × ${F(s, 3)} = ${F(f * .3 * s, 1)} N·m.` }; }
          const k = 10 * R(4, 9), l = P([.25, .2, .4]); return { q: `Um cotovelo aguenta <b>${k} N·m</b>, com a mão a <b>${F(l)} m</b> dele. Que força segura, em ângulo reto, em newtons?`, a: k / l, tol: 0.5, exp: `${k} ÷ ${F(l)} = ${F(k / l)} N.` };
        },
        4: () => {
          const t = R(0, 3), f = 100 * R(3, 12), A = P([20, 50, 100, 200, 400]);
          if (t == 0) return { q: `Uma força de <b>${F(f)} N</b> se apoia em <b>${A} cm²</b>. Qual a pressão, em pascals?`, a: Math.round(f / (A / 1e4)), exp: `${A} cm² = ${F(A / 1e4, 4)} m²; ${F(f)} ÷ ${F(A / 1e4, 4)} = ${F(f / (A / 1e4))} Pa.` };
          if (t == 1) { const c = 10 * R(2, 60); return { q: `Escreva <b>${c} cm²</b> em metros quadrados.`, a: +(c / 1e4).toFixed(4), tol: 0.00001, exp: `${c} × 0,0001 = ${F(c / 1e4, 4)} m².` }; }
          if (t == 2) { const u = R(2, 9) / 10; return { q: `Com μ = <b>${F(u)}</b>, que empurrão faz escorregar quem pesa <b>${F(f)} N</b>?`, a: Math.round(u * f), exp: `${F(u)} × ${F(f)} = ${F(u * f)} N.` }; }
          const k = P([2, 4, 5, 10]), p = 1000 * R(5, 30); return { q: `A pressão é de <b>${F(p)} Pa</b>. A área de apoio fica <b>${k} vezes</b> menor, com a mesma força. Qual a nova pressão, em pascals?`, a: p * k, exp: `Inversamente proporcionais: ${F(p)} × ${k} = ${F(p * k)} Pa.` };
        },
        5: () => {
          const t = R(0, 3), m = R(2, 20), v = R(2, 10), d = P([.01, .02, .05, .1, .2, .5]);
          if (t == 0) return { q: `Um corpo de <b>${m} kg</b> a <b>${v} m/s</b> para em <b>${F(d)} s</b>. Qual a força média, em newtons?`, a: Math.round(m * v / d), tol: 0.5, exp: `${m} × ${v} = ${m * v}; ${m * v} ÷ ${F(d)} = ${F(m * v / d)} N.` };
          if (t == 1) return { q: `Um corpo de <b>${m} kg</b> a <b>${v} m/s</b> deve parar com força média de <b>${F(m * v / d)} N</b>. Em quantos segundos?`, a: d, tol: 0.0011, exp: `${m * v} ÷ ${F(m * v / d)} = ${F(d)} s.` };
          if (t == 2) { const [h, u] = P([[2.5, 7], [.4, 2.8], [.9, 4.2], [1.6, 5.6], [.1, 1.4]]); return { q: `Um corpo cai de <b>${F(h)} m</b>. Com que velocidade chega ao chão, em m/s? (g = 9,8; uma casa decimal)`, a: u, tol: 0.06, exp: `√(2 × 9,8 × ${F(h)}) = √${F(19.6 * h)} = ${F(u)} m/s.` }; }
          const a = R(4, 12), b = R(2, a - 1); return { q: `Uma bola de <b>0,5 kg</b> bate na parede a <b>${a} m/s</b> e volta a <b>${b} m/s</b>. Qual o impulso, em N·s?`, a: (a + b) / 2, tol: 0.011, exp: `A velocidade mudou ${a} + ${b} = ${a + b} m/s; 0,5 × ${a + b} = ${F((a + b) / 2)} N·s.` };
        },
        6: () => {
          const t = R(0, 3), p = R(2, 7) / 10, f = R(1, 8) / 10, r = P([.4, .5, .6]);
          if (t == 0) return { q: `Um golpe acerta com <b>${F(p)}</b>. Se falha, leva a queda com <b>${F(f)}</b> ou recomeça. Quando recomeça, ganha com <b>${F(r)}</b>. Qual a chance total de ganhar a queda? (três casas decimais)`, a: +(p + (1 - p) * (1 - f) * r).toFixed(3), tol: 0.0011, exp: `${F(p)} + ${F(1 - p)} × ${F(1 - f)} × ${F(r)} = ${F(p + (1 - p) * (1 - f) * r, 3)}.` };
          if (t == 1) return { q: `Um golpe falha com <b>${F(1 - p)}</b> e, quando falha, leva a queda com <b>${F(f)}</b>. Qual a chance desse caminho?`, a: +((1 - p) * f).toFixed(2), tol: 0.0011, exp: `${F(1 - p)} × ${F(f)} = ${F((1 - p) * f)}.` };
          if (t == 2) return { q: `Cada queda é ganha com chance <b>${F(p)}</b>. Qual a chance de vencer por <b>3 a 0</b>? (três casas decimais)`, a: +(p ** 3).toFixed(3), tol: 0.0011, exp: `${F(p)}³ = ${F(p ** 3, 3)}.` };
          return { q: `Cada queda é ganha com chance <b>${F(p)}</b>. Qual a chance de vencer por <b>3 a 1</b>? (três casas decimais)`, a: +(3 * p ** 3 * (1 - p)).toFixed(3), tol: 0.0011, exp: `São 3 ordens: 3 × ${F(p ** 3, 3)} × ${F(1 - p)} = ${F(3 * p ** 3 * (1 - p), 3)}.` };
        },
        7: () => {
          const t = R(0, 4), n = R(5, 60);
          if (t == 0) return { q: `Quantas lutas são precisas para achar o campeão entre <b>${n}</b> lutadores?`, a: n - 1, exp: `Cada luta elimina um: ${n} − 1 = ${n - 1}.` };
          const L = [n]; while (L[L.length - 1] > 1) L.push(Math.ceil(L[L.length - 1] / 2));
          if (t == 1) return { q: `Quantas rodadas tem um torneio com <b>${n}</b> lutadores?`, a: L.length - 1, exp: `${L.join(', ')}: ${L.length - 1} rodadas.` };
          if (t == 2) { const o = L.slice(0, -1).filter(x => x % 2).length; return { q: `Num torneio de <b>${n}</b> lutadores, em quantas rodadas alguém tira o lote livre?`, a: o, exp: `Restam ${L.join(', ')}. ${o ? 'Ímpares maiores que 1: ' + o + '.' : 'Nenhum número ímpar antes do campeão.'}` }; }
          if (t == 3) { const [k, x, e] = P([[4, 3, '3 × 1'], [6, 15, '5 × 3 × 1'], [8, 105, '7 × 5 × 3 × 1'], [10, 945, '9 × 7 × 5 × 3 × 1']]); return { q: `De quantos jeitos <b>${k}</b> lutadores podem formar pares?`, a: x, exp: `${e} = ${x}.` }; }
          const p = R(4, 8) / 10, k = R(2, 4); return { q: `Um lutador vence cada luta com chance <b>${F(p)}</b>. Qual a chance de vencer <b>${k} seguidas</b>? (três casas decimais)`, a: +(p ** k).toFixed(3), tol: 0.0011, exp: `${Array(k).fill(F(p)).join(' × ')} = ${F(p ** k, 3)}.` };
        },
      },
    },
    gre7: {
      T: ['Circunferência e raio da curva', 'Por dentro ou por fora', 'A força na curva', 'A distância em 12 voltas', 'Combinações de chegada', 'Probabilidade de acidente'],
      G: {
        1: () => {
          const t = R(0, 3), r = R(3, 30);
          if (t == 0) return { q: `Quanto mede uma circunferência de raio <b>${r} m</b>? (π = 3,14; duas casas decimais)`, a: +(6.28 * r).toFixed(2), tol: 0.011, exp: `2 × 3,14 × ${r} = ${F(6.28 * r)} m.` };
          if (t == 1) return { q: `Um carro faz <b>meia volta</b> a <b>${r} m</b> do poste. Quantos metros anda? (π = 3,14)`, a: +(3.14 * r).toFixed(2), tol: 0.011, exp: `3,14 × ${r} = ${F(3.14 * r)} m.` };
          if (t == 2) { const d = P([50, 60, 80, 90, 100]), n = R(5, 40); return { q: `Uma roda tem <b>${d} cm</b> de diâmetro. Quantos <b>metros</b> o carro anda em <b>${n} giros</b>? (π = 3,14; uma casa decimal)`, a: +(3.14 * d / 100 * n).toFixed(1), tol: 0.06, exp: `3,14 × ${F(d / 100)} × ${n} = ${F(3.14 * d / 100 * n, 1)} m.` }; }
          return { q: `O contorno de um círculo mede <b>${F(6.28 * r)} m</b>. Qual o raio, em metros? (π = 3,14)`, a: r, tol: 0.011, exp: `${F(6.28 * r)} ÷ 6,28 = ${r} m.` };
        },
        2: () => {
          const t = R(0, 3), d = R(1, 9), n = R(2, 12);
          if (t == 0) return { q: `Um carro corre <b>${d} m</b> por fora do outro. Quantos metros a mais anda em <b>${n} voltas</b>? (π = 3,14; uma casa decimal)`, a: +(6.28 * d * n).toFixed(1), tol: 0.06, exp: `6,28 × ${d} × ${n} = ${F(6.28 * d * n, 1)} m.` };
          if (t == 1) { const [a, b, h] = P([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [9, 40, 41], [20, 21, 29]]); return { q: `Um carro vai <b>${b} m</b> para a frente e, ao mesmo tempo, <b>${a} m</b> para o lado. Qual o caminho, em metros?`, a: h, exp: `√(${b * b} + ${a * a}) = √${h * h} = ${h} m.` }; }
          if (t == 2) { const g = P([.2, .4, .5, .8, 1]), m = 4 * R(2, 8); return { q: `Um carro é <b>${F(g)} m/s</b> mais rápido que o rival. Em quantos segundos ganha <b>${m} m</b>?`, a: +(m / g).toFixed(1), tol: 0.06, exp: `${m} ÷ ${F(g)} = ${F(m / g)} s.` }; }
          const L = 50 * R(4, 12), r = R(3, 12); return { q: `Uma pista tem duas retas de <b>${L} m</b> e duas meias voltas de raio <b>${r} m</b>. Quanto mede uma volta? (π = 3,14; duas casas decimais)`, a: +(2 * L + 6.28 * r).toFixed(2), tol: 0.011, exp: `${2 * L} + 6,28 × ${r} = ${F(2 * L + 6.28 * r)} m.` };
        },
        3: () => {
          const t = R(0, 3), v = R(3, 12), r = P([4, 5, 8, 10, 16, 20]), m = 20 * R(3, 10);
          if (t == 0) return { q: `Um carro de <b>${m} kg</b> faz uma curva de raio <b>${r} m</b> a <b>${v} m/s</b>. Qual a força, em newtons?`, a: +(m * v * v / r).toFixed(1), tol: 0.06, exp: `${m} × ${v * v} ÷ ${r} = ${F(m * v * v / r)} N.` };
          if (t == 1) { const [a, q, x] = P([[4, 9, 6], [2, 8, 4], [5, 20, 10], [4, 16, 8], [3, 12, 6], [2.5, 10, 5], [4.9, 10, 7]]); return { q: `O chão aguenta uma aceleração de <b>${F(a)} m/s²</b>. Qual a maior velocidade numa curva de raio <b>${q} m</b>, em m/s?`, a: x, tol: 0.011, exp: `√(${F(a)} × ${q}) = √${F(a * q)} = ${x} m/s.` }; }
          if (t == 2) { const k = R(2, 5); return { q: `A velocidade fica <b>${k} vezes</b> maior na mesma curva. A força fica quantas vezes maior?`, a: k * k, exp: `${k}² = ${k * k}.` }; }
          return { q: `Qual a aceleração, em m/s², de uma curva de raio <b>${r} m</b> a <b>${v} m/s</b>? (duas casas decimais)`, a: +(v * v / r).toFixed(2), tol: 0.011, exp: `${v * v} ÷ ${r} = ${F(v * v / r)} m/s².` };
        },
        4: () => {
          const t = R(0, 3), a = R(80, 110), q = R(1, 6), n = R(4, 14);
          if (t == 0) return { q: `A primeira volta leva <b>${a} s</b>, e cada uma leva <b>${q} s</b> a mais que a anterior. Quanto leva a volta <b>${n}</b>?`, a: a + q * (n - 1), exp: `${a} + ${n - 1} × ${q} = ${a + q * (n - 1)} s.` };
          if (t == 1) { const u = a + q * (n - 1); return { q: `Uma progressão aritmética tem <b>${n}</b> números. O primeiro é <b>${a}</b>, e o último, <b>${u}</b>. Quanto dá a soma?`, a: (a + u) * n / 2, exp: `(${a} + ${u}) × ${n} ÷ 2 = ${F((a + u) * n / 2)}.` }; }
          if (t == 2) { const k = R(2, 10), d = R(1, 4); return { q: `Os tempos por volta são <b>${a + d * k} + ${q}n</b> e <b>${a} + ${q + d}n</b>. Em que volta n eles são iguais?`, a: k, exp: `${a + d * k} − ${a} = ${d}n; ${d * k} = ${d}n; n = ${k}.` }; }
          const k = R(3, 20); return { q: `Quanto dá <b>1 + 2 + 3 + ... + ${k}</b>?`, a: k * (k + 1) / 2, exp: `(1 + ${k}) × ${k} ÷ 2 = ${k * (k + 1) / 2}.` };
        },
        5: () => {
          const t = R(0, 3), n = R(5, 15);
          if (t == 0) return { q: `De quantos jeitos <b>${n}</b> carros podem ocupar o <b>1º, 2º e 3º</b> lugares?`, a: n * (n - 1) * (n - 2), exp: `${n} × ${n - 1} × ${n - 2} = ${F(n * (n - 1) * (n - 2))}.` };
          if (t == 1) return { q: `De quantos jeitos se escolhem <b>2</b> carros entre <b>${n}</b>, sem ligar para a ordem?`, a: n * (n - 1) / 2, exp: `${n} × ${n - 1} ÷ 2 = ${n * (n - 1) / 2}.` };
          if (t == 2) { const k = R(5, 10); return { q: `De quantos jeitos se escolhem <b>3</b> carros entre <b>${k}</b>, sem ligar para a ordem?`, a: k * (k - 1) * (k - 2) / 6, exp: `${k} × ${k - 1} × ${k - 2} ÷ 6 = ${k * (k - 1) * (k - 2) / 6}.` }; }
          const k = R(2, n - 2), x = k * (k - 1) / (n * (n - 1)); return { q: `São <b>${n}</b> carros iguais, e <b>${k}</b> são do mesmo dono. Qual a chance de o 1º e o 2º serem dele? (três casas decimais)`, a: +x.toFixed(3), tol: 0.0011, exp: `(${k} × ${k - 1}) ÷ (${n} × ${n - 1}) = ${k * (k - 1)} ÷ ${n * (n - 1)} = ${F(x, 3)}.` };
        },
        6: () => {
          const t = R(0, 3), p = R(1, 5) / 10, n = R(2, 4), x = (1 - p) ** n;
          if (t == 0) return { q: `A chance de acidente em cada curva é <b>${F(p)}</b>. Qual a de escapar de <b>${n}</b> curvas seguidas? (três casas decimais)`, a: +x.toFixed(3), tol: 0.0011, exp: `${Array(n).fill(F(1 - p)).join(' × ')} = ${F(x, 3)}.` };
          if (t == 1) return { q: `Cada carro quebra com chance <b>${F(p)}</b>. Qual a chance de <b>pelo menos um</b> de ${n} terminar? (três casas decimais)`, a: +(1 - p ** n).toFixed(3), tol: 0.0011, exp: `1 − ${Array(n).fill(F(p)).join(' × ')} = ${F(1 - p ** n, 3)}.` };
          if (t == 2) { const m = 10 * R(1, 6), k = R(3, 9); return { q: `Cada carro termina com chance <b>${F(k / 10)}</b>. Quantos de <b>${m}</b> se espera que terminem?`, a: m * k / 10, exp: `${m} × ${F(k / 10)} = ${m * k / 10}.` }; }
          const e = P([[1, 24, .786], [2, 24, .616], [3, 24, .481], [1, 10, .904], [2, 10, .817], [5, 10, .599]]); return { q: `Escapar de ${e[1]} curvas com risco de ${e[0]}% em cada uma tem chance <b>${F(e[2], 3)}</b>. Qual a chance, em %, de sofrer acidente em alguma? (uma casa decimal)`, a: +((1 - e[2]) * 100).toFixed(1), tol: 0.06, exp: `1 − ${F(e[2], 3)} = ${F(1 - e[2], 3)}, ou ${F((1 - e[2]) * 100, 1)}%.` };
        },
      },
    },
    gre8: {
      T: ['O perfil do atleta', 'Média e desvio', 'Onde treinar mais', 'Regras do vencedor', 'A probabilidade de vencer', 'A lista de Hípias', 'Projeto final'],
      G: {
        1: () => {
          const t = R(0, 3);
          if (t == 0) { const m = P([20, 25, 40, 50]), k = R(12, 19) * 5, v = m * k / 100; return { q: `O melhor disco do grupo é <b>${m} m</b>. Que nota, de 0 a 100, tira quem lança <b>${F(v)} m</b>?`, a: k, exp: `${F(v)} ÷ ${m} × 100 = ${k}.` }; }
          if (t == 1) { const e = P([[24, 25, 96], [24, 30, 80], [27, 30, 90], [21, 28, 75], [24, 32, 75], [23, 25, 92], [22, 25, 88]]); return { q: `Na corrida, o melhor tempo é <b>${e[0]} s</b>. Que nota tira quem corre em <b>${e[1]} s</b>?`, a: e[2], exp: `Menor é melhor: ${e[0]} ÷ ${e[1]} × 100 = ${e[2]}.` }; }
          const n = [1, 2, 3, 4].map(() => R(10, 20) * 5);
          if (t == 2) { let x = R(10, 20) * 5; const s = n.reduce((a, b) => a + b) + x; return { q: `As notas de um atleta são <b>${n.join(', ')} e ${x}</b>. Qual a média?`, a: s / 5, exp: `${s} ÷ 5 = ${F(s / 5)}.` }; }
          const s = n.reduce((a, b) => a + b), x = R(10, 20) * 5, m = (s + x) / 5; return { q: `Quatro notas são <b>${n.join(', ')}</b>. Que nota na quinta prova deixa a média em <b>${F(m)}</b>?`, a: x, exp: `${F(m)} × 5 = ${s + x}; ${s + x} − ${s} = ${x}.` };
        },
        2: () => {
          const t = R(0, 3), m = R(20, 60), d = P([[-2, -1, 0, 1, 2], [-3, -1, 0, 1, 3], [-4, -2, 0, 2, 4], [-3, -3, 0, 3, 3], [-5, 0, 0, 0, 5], [-4, -3, 0, 3, 4]]), L = P([[2, 0, 4, 1, 3], [4, 1, 0, 3, 2], [1, 3, 2, 4, 0]]).map(i => m + d[i]), v = d.reduce((a, b) => a + b * b, 0) / 5;
          if (t == 0) return { q: `Lançamentos, em metros: <b>${L.join(', ')}</b>. Qual a média?`, a: m, exp: `${5 * m} ÷ 5 = ${m}.` };
          if (t == 1) return { q: `Lançamentos, em metros: <b>${L.join(', ')}</b>. Qual a variância, em m²?`, a: v, exp: `Média ${m}. Quadrados dos desvios: ${L.map(x => (x - m) ** 2).join(' + ')} = ${F(v * 5)}. Dividido por 5: ${F(v)}.` };
          if (t == 2) return { q: `Lançamentos, em metros: <b>${L.join(', ')}</b>. Qual o desvio padrão, em metros? (duas casas decimais)`, a: +Math.sqrt(v).toFixed(2), tol: 0.011, exp: `Média ${m}; variância ${F(v)}; √${F(v)} = ${F(Math.sqrt(v), 2)}.` };
          const k = R(2, 12); return { q: `A variância é <b>${k * k} cm²</b>. Qual o desvio padrão, em cm?`, a: k, exp: `√${k * k} = ${k}.` };
        },
        3: () => {
          const t = R(0, 3), x = R(2, 7), y = R(2, 7);
          if (t == 0) return { q: `Resolva <b>x + y = ${x + y}</b> e <b>2x + y = ${2 * x + y}</b>. Quanto vale x?`, a: x, exp: `Subtraindo: x = ${2 * x + y} − ${x + y} = ${x}.` };
          const g = R(2, 6), h = R(1, 5);
          if (t == 1) return { q: `Cada hora de luta rende <b>${g}</b> pontos, e cada hora de corrida, <b>${h}</b>. Qual o ganho de ${x} h de luta e ${y} h de corrida?`, a: g * x + h * y, exp: `${g} × ${x} + ${h} × ${y} = ${g * x + h * y}.` };
          if (t == 2) return { q: `A luta cansa <b>2</b> por hora, e a corrida, <b>1</b>. O limite de cansaço é <b>${2 * x + y}</b>. Depois de ${x} h de luta, quantas horas de corrida ainda cabem?`, a: y, exp: `${2 * x + y} − 2 × ${x} = ${y}.` };
          const C = [[x + y / 2, 0], [x, y], [0, x + y]].map(c => g * c[0] + h * c[1]), m = Math.max(0, ...C); return { q: `Os cantos da região são (0; 0), (${F(x + y / 2)}; 0), (${x}; ${y}) e (0; ${x + y}). Qual o maior valor de <b>G = ${g}x + ${h}y</b>?`, a: m, exp: `Nos cantos: 0, ${C.map(v => F(v)).join(', ')}. O maior é ${F(m)}.` };
        },
        4: () => {
          const t = R(0, 3), L = [1, 2, 3, 4, 5].map(() => R(1, 4)), s = L.reduce((a, b) => a + b);
          if (t == 0) return { q: `Um atleta ficou em <b>${L.map(v => v + 'º').join(', ')}</b>. Qual a soma dos lugares?`, a: s, exp: `${L.join(' + ')} = ${s}.` };
          if (t == 1) { const p = [5, 3, 2, 1], k = L.map(v => p[v - 1]), r = k.reduce((a, b) => a + b); return { q: `Pontos: 1º = 5, 2º = 3, 3º = 2, 4º = 1. Quantos pontos faz quem ficou em <b>${L.map(v => v + 'º').join(', ')}</b>?`, a: r, exp: `${k.join(' + ')} = ${r}.` }; }
          if (t == 2) { const a = R(2, 4), n = R(2, 5); return { q: `São <b>${a}</b> atletas e <b>${n}</b> provas, sem empates. De quantas maneiras as vitórias podem se distribuir?`, a: a ** n, exp: `${Array(n).fill(a).join(' × ')} = ${F(a ** n)}.` }; }
          const n = R(3, 9), q = n * (n - 1) / 2; return { q: `Para comparar <b>${n}</b> atletas dois a dois, quantos pares há?`, a: q, exp: `${n} × ${n - 1} ÷ 2 = ${q}.` };
        },
        5: () => {
          const t = R(0, 4), a = R(3, 8) / 10, b = R(3, 8) / 10;
          if (t == 0) return { q: `As chances nas duas provas que faltam são <b>${F(a)}</b> e <b>${F(b)}</b>. Qual a chance de vencer as duas?`, a: +(a * b).toFixed(2), exp: `${F(a)} × ${F(b)} = ${F(a * b, 2)}.` };
          if (t == 1) return { q: `As chances nas duas provas que faltam são <b>${F(a)}</b> e <b>${F(b)}</b>. Qual a chance de vencer <b>pelo menos uma</b>?`, a: +(1 - (1 - a) * (1 - b)).toFixed(2), exp: `1 − ${F(1 - a)} × ${F(1 - b)} = ${F(1 - (1 - a) * (1 - b), 2)}.` };
          if (t == 2) return { q: `As chances em duas provas são <b>${F(a)}</b> e <b>${F(b)}</b>. Qual a chance de vencer <b>exatamente uma</b>?`, a: +(a * (1 - b) + b * (1 - a)).toFixed(2), exp: `${F(a)} × ${F(1 - b)} + ${F(1 - a)} × ${F(b)} = ${F(a * (1 - b) + b * (1 - a), 2)}.` };
          if (t == 3) { const r = a * a * a + 3 * a * a * (1 - a); return { q: `Vence quem fizer <b>2 de 3</b> provas. A chance em cada uma é <b>${F(a)}</b>. Qual a chance de vencer? (três casas decimais)`, a: +r.toFixed(3), tol: 0.0011, exp: `${F(a)} três vezes: ${F(a ** 3, 3)}. Exatamente duas: 3 × ${F(a)} × ${F(a)} × ${F(1 - a)} = ${F(3 * a * a * (1 - a), 3)}. Soma: ${F(r, 3)}.` }; }
          const n = R(4, 7), k = R(2, 3), v = k == 2 ? n * (n - 1) / 2 : n * (n - 1) * (n - 2) / 6; return { q: `De quantos jeitos se escolhem as <b>${k}</b> provas vencidas entre <b>${n}</b>?`, a: v, exp: k == 2 ? `${n} × ${n - 1} ÷ 2 = ${v}.` : `${n} × ${n - 1} × ${n - 2} ÷ 6 = ${v}.` };
        },
        6: () => {
          const t = R(0, 3), n = R(2, 190), y = 776 - 4 * (n - 1);
          if (t == 0) return { q: `A 1ª Olimpíada foi em 776 a.C., e elas vêm de 4 em 4 anos. Em que ano a.C. foi a <b>${n}ª</b>?`, a: y, exp: `776 − 4 × ${n - 1} = ${y} a.C.` };
          if (t == 1) return { q: `Que número tem a Olimpíada de <b>${y} a.C.</b>? (A 1ª foi em 776 a.C.)`, a: n, exp: `(776 − ${y}) ÷ 4 = ${n - 1} intervalos; mais 1: ${n}ª.` };
          if (t == 2) { const a = R(10, 700), d = R(2, 1500); return { q: `Quantos anos passam de <b>${a} a.C.</b> até <b>${d} d.C.</b>? (Não existe ano zero.)`, a: a + d - 1, exp: `${a} + ${d} − 1 = ${a + d - 1}.` }; }
          const N = R(2, 12) * 10, k = R(2, 9) * 10; return { q: `Uma cidade guardou <b>${k}%</b> dos nomes e aparece com <b>${N * k / 100}</b> campeões na lista. Quantos ela teve?`, a: N, exp: `${N * k / 100} ÷ ${F(k / 100)} = ${N}.` };
        },
        7: () => {
          const t = R(0, 4);
          if (t == 0) { const v = P([6, 7.5, 8]), d = R(1, 5) / 10; return { q: `Um corredor vai a <b>${F(v)} m/s</b> e chega <b>${F(d)} s</b> depois do outro. A quantos metros da linha ele estava?`, a: +(v * d).toFixed(2), exp: `${F(v)} × ${F(d)} = ${F(v * d, 2)} m.` }; }
          if (t == 1) { const s = P([0.5, 0.75, 0.8, 1.25]), h = R(3, 15); return { q: `Uma estaca de 1 m faz sombra de <b>${F(s, 2)} m</b>. A sombra da estátua mede <b>${F(h * s, 2)} m</b>. Qual a altura dela?`, a: h, exp: `${F(h * s, 2)} ÷ ${F(s, 2)} = ${h} m.` }; }
          if (t == 2) { const f = R(1, 8) * 100, d = R(2, 9) / 10; return { q: `Uma força de <b>${f} N</b> age a <b>${F(d)} m</b> do apoio. Qual o momento, em N·m?`, a: f * d, exp: `${f} × ${F(d)} = ${F(f * d)}.` }; }
          if (t == 3) { const n = R(2, 10) * 10, p = R(5, 9) * 10; return { q: `Um grupo fez <b>${n}</b> previsões dando <b>${p}%</b> ao favorito. Quantas vitórias do favorito se espera?`, a: n * p / 100, exp: `${n} × ${F(p / 100)} = ${n * p / 100}.` }; }
          const x = R(5, 9) * 4 / 10, a = P([0.2, 0.25, 0.5]); return { q: `O salto segue <b>h = ${F(a * x, 3)}x − ${F(a, 2)}x²</b>, em metros. A que distância o atleta toca o chão?`, a: x, tol: 0.011, exp: `${F(a * x, 3)} ÷ ${F(a, 2)} = ${F(x)} m.` };
        },
      },
    },
  };
})();
