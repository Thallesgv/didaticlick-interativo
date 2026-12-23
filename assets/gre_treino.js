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
  };
})();
