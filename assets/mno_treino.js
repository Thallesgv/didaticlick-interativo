// Mão na Obra · Projetos STEAM Maker: geradores de exercícios sorteados (mno/treino.html?l=<livro>&m=<módulo>).
const MNO_LIV = (() => {
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const P = a => a[Math.floor(Math.random() * a.length)];
  const F = (v, d = 2) => (Math.round(v * 10 ** d) / 10 ** d).toLocaleString('pt-BR', { maximumFractionDigits: d });
  const LIV = {
    st2: {
      T: ['O edital da ponte', 'Por que o triângulo', 'Tração e compressão', 'Treliças e pontes reais', 'Desenho e lista de corte', 'Construir com gabarito', 'O teste de carga', 'Refazer e apresentar'],
      G: {
        1: () => {
          if (R(0, 1)) { const m = R(15, 30) * 10, e = R(25, 55), c = +(e * m / 1000).toFixed(1); return { q: `Uma ponte de <b>${m} g</b> aguentou <b>${F(c, 1)} kg</b>. Qual é a eficiência? (uma casa)`, a: +(c / (m / 1000)).toFixed(1), tol: 0.1, exp: `${m} g = ${F(m / 1000, 3)} kg; ${F(c, 1)} ÷ ${F(m / 1000, 3)} ≈ ${F(c / (m / 1000), 1)}.` }; }
          const r = R(6, 15), p = +(r * (1 + P([-0.3, -0.15, -0.05, 0.05, 0.2, 0.4, 0.6]))).toFixed(1), d = Math.abs(p - r) / r, f = d <= 0.1 ? 1.5 : d <= 0.25 ? 1.2 : d <= 0.5 ? 1 : 0.5;
          return { q: `A previsão foi <b>${F(p, 1)} kg</b> e a ponte aguentou <b>${r} kg</b>. Qual é o fator de previsão do edital da turma?`, opts: ['1,5', '1,2', '1', '0,5'], a: [1.5, 1.2, 1, 0.5].indexOf(f), exp: `Diferença: ${F(Math.abs(p - r), 1)} ÷ ${r} ≈ ${F(d * 100, 0)}% → fator ${F(f, 1)}.` };
        },
        2: () => {
          const tr = P([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20]]);
          if (R(0, 1)) return { q: `Um retângulo de palitos mede <b>${tr[0]} cm</b> por <b>${tr[1]} cm</b>. Quanto mede a diagonal?`, a: tr[2], exp: `${tr[0]} × ${tr[0]} + ${tr[1]} × ${tr[1]} = ${tr[0] ** 2} + ${tr[1] ** 2} = ${tr[2] ** 2}; √${tr[2] ** 2} = ${tr[2]} cm.` };
          return { q: `A diagonal de um painel mede <b>${tr[2]} cm</b> e a largura, <b>${tr[1]} cm</b>. Qual é a altura?`, a: tr[0], exp: `${tr[2] ** 2} − ${tr[1] ** 2} = ${tr[0] ** 2}; √${tr[0] ** 2} = ${tr[0]} cm.` };
        },
        3: () => {
          const tr = P([[20, 15, 25], [12, 9, 15], [16, 12, 20], [30, 40, 50], [24, 10, 26]]), P0 = R(2, 12) * 2, r = (P0 / 2) / tr[1];
          if (R(0, 1)) return { q: `Ponte de um triângulo: meia base <b>${tr[0]} cm</b>, altura <b>${tr[1]} cm</b>, lados <b>${tr[2]} cm</b>, carga de <b>${P0} kg</b> no topo. Qual é a compressão em cada lado inclinado, em kg? (duas casas)`, a: +(tr[2] * r).toFixed(2), tol: 0.02, exp: `Cada apoio: ${P0 / 2} kg. Razão: ${P0 / 2} ÷ ${tr[1]} = ${F(r, 3)} kg/cm. Compressão: ${tr[2]} × ${F(r, 3)} ≈ ${F(tr[2] * r)} kg.` };
          return { q: `Ponte de um triângulo: meia base <b>${tr[0]} cm</b>, altura <b>${tr[1]} cm</b>, carga de <b>${P0} kg</b> no topo. Qual é a tração na base, em kg? (duas casas)`, a: +(tr[0] * r).toFixed(2), tol: 0.02, exp: `Razão: ${P0 / 2} ÷ ${tr[1]} = ${F(r, 3)} kg/cm. Tração: ${tr[0]} × ${F(r, 3)} ≈ ${F(tr[0] * r)} kg.` };
        },
        4: () => {
          const t = R(0, 2);
          if (t == 0) { const n = R(3, 9); return { q: `Uma treliça Warren tem <b>${n}</b> triângulos apoiados na base. Quantas diagonais ela tem?`, a: 2 * n, exp: `${n} × 2 = ${2 * n}.` }; }
          if (t == 1) return { q: 'Na treliça <b>Pratt</b> com a carga no meio, as diagonais ficam em:', opts: ['tração', 'compressão'], a: 0, exp: 'Diagonais puxadas; as verticais, mais curtas, ficam comprimidas.' };
          return { q: 'Na treliça <b>Howe</b> com a carga no meio, as diagonais ficam em:', opts: ['tração', 'compressão'], a: 1, exp: 'Diagonais empurradas; as verticais ficam puxadas.' };
        },
        5: () => {
          const t = R(0, 2);
          if (t == 0) { const tot = R(50, 110) * 10, u = 10; const n = Math.ceil(tot / u * 1.1); return { q: `A lista de corte deu <b>${tot} cm</b> de palito, com <b>10 cm</b> úteis por palito. Quantos palitos comprar, com 10% a mais (arredonde para cima)?`, a: n, exp: `${tot} ÷ 10 = ${tot / 10}; × 1,1 = ${F(tot / 10 * 1.1, 1)} → ${n}.` }; }
          if (t == 1) { const n = R(60, 130), m = P([1.6, 1.8, 2, 2.2]), k = P([10, 15, 20, 25]); return { q: `São <b>${n}</b> palitos de <b>${F(m, 1)} g</b>, e a cola acrescenta <b>${k}%</b>. Qual é a massa estimada, em g? (uma casa)`, a: +(n * m * (1 + k / 100)).toFixed(1), tol: 0.2, exp: `${n} × ${F(m, 1)} = ${F(n * m, 1)} g; × ${F(1 + k / 100, 2)} ≈ ${F(n * m * (1 + k / 100), 1)} g.` }; }
          const p = R(3, 8), lp = R(8, 15); return { q: `Uma ponte tem <b>${p}</b> painéis de <b>${lp} cm</b>. Qual é o comprimento do banzo de baixo?`, a: p * lp, exp: `${p} × ${lp} = ${p * lp} cm.` };
        },
        6: () => {
          if (R(0, 1)) { const a = R(18, 26) * 10, b = Math.round(a * (1 + R(5, 40) / 100)); return { q: `A massa prevista era <b>${a} g</b> e a ponte pesou <b>${b} g</b>. Quanto passou, em %? (uma casa)`, a: +((b - a) / a * 100).toFixed(1), tol: 0.1, exp: `${b} − ${a} = ${b - a}; ${b - a} ÷ ${a} ≈ ${F((b - a) / a, 3)} → ${F((b - a) / a * 100, 1)}%.` }; }
          const L = R(4, 8) * 10; return { q: `Um banzo de <b>${L} cm</b> é feito com palitos de 10 cm, em 2 camadas. Quantos palitos ele usa?`, a: L / 10 * 2, exp: `${L} ÷ 10 = ${L / 10} por camada; × 2 = ${L / 5}.` };
        },
        7: () => {
          if (R(0, 1)) { const c = R(8, 16), k = P([0.5, 0.6, 0.75, 0.8, 1]); return { q: `A barra mais comprimida aguenta <b>${c} kg</b> e recebe <b>${F(k)} kg</b> para cada kg no balde. Qual é a carga máxima no balde? (uma casa)`, a: +(c / k).toFixed(1), tol: 0.1, exp: `${c} ÷ ${F(k)} ≈ ${F(c / k, 1)} kg.` }; }
          const e = R(25, 50), f = P([1.5, 1.2, 1, 0.5]); return { q: `Eficiência <b>${e}</b> e fator de previsão <b>${F(f, 1)}</b>. Qual é a nota?`, a: e * f, tol: 0.01, exp: `${e} × ${F(f, 1)} = ${F(e * f, 1)}.` };
        },
        8: () => {
          const a = R(20, 40), b = a + R(4, 25); return { q: `A eficiência foi de <b>${a}</b> para <b>${b}</b>. Qual foi a melhora em %? (uma casa)`, a: +((b - a) / a * 100).toFixed(1), tol: 0.1, exp: `${b} − ${a} = ${b - a}; ${b - a} ÷ ${a} ≈ ${F((b - a) / a, 3)} → ${F((b - a) / a * 100, 1)}%.` };
        },
      },
    },
    st1: {
      T: ['O desafio do recesso', 'Como a planta bebe água', 'O sensor vira função', 'A estufa em escala', 'Programar a bomba', 'Sete dias de dados', 'Refazer: a versão 2', 'Feira Maker'],
      G: {
        1: () => {
          const t = R(0, 2);
          if (t == 0) { const g = R(12, 40), k = P([15, 20, 25]); return { q: `Uma garrafa gotejadora solta <b>${g} gotas por minuto</b>, e <b>${k} gotas</b> fazem 1 mL. Quantos mL saem por hora?`, a: g * 60 / k, tol: 0.1, exp: `${g} × 60 = ${g * 60} gotas por hora; ${g * 60} ÷ ${k} = ${F(g * 60 / k, 1)} mL.` }; }
          if (t == 1) { const v = P([500, 600, 1000, 1500, 2000]), h = P([40, 50, 60, 75, 80, 100, 125]); return { q: `Uma garrafa de <b>${v} mL</b> perde <b>${h} mL por hora</b>. Em quantas horas ela esvazia? (uma casa decimal)`, a: +(v / h).toFixed(1), tol: 0.1, exp: `${v} ÷ ${h} = ${F(v / h, 1)} horas.` }; }
          const d = R(5, 30); return { q: `Quantas horas há em <b>${d} dias</b>?`, a: d * 24, exp: `${d} × 24 = ${d * 24} horas.` };
        },
        2: () => {
          const t = R(0, 2);
          if (t == 0) { const n = P([20, 25, 40, 50]), g = R(Math.round(n * 0.4), n); return { q: `De <b>${n}</b> sementes, <b>${g}</b> germinaram. Qual é a porcentagem de germinação?`, a: g / n * 100, tol: 0.1, exp: `${g} ÷ ${n} = ${F(g / n, 3)}; × 100 = ${F(g / n * 100, 1)}%.` }; }
          if (t == 1) { const a = R(1000, 1600), p = [R(90, 140), R(90, 140), R(90, 140)], b = [a, a - p[0], a - p[0] - p[1], a - p[0] - p[1] - p[2]], s = p[0] + p[1] + p[2];
            return { q: `Um vaso pesou <b>${b.join(' g, ')} g</b> em quatro dias seguidos. Qual é a média de água perdida por dia, em mL?`, a: +(s / 3).toFixed(1), tol: 0.1, exp: `Perdas: ${p.join(', ')} g. Soma: ${s}. Média: ${s} ÷ 3 ≈ ${F(s / 3, 1)} g = ${F(s / 3, 1)} mL.` }; }
          const m = R(80, 160), n = R(4, 12), d = P([7, 10, 15]); return { q: `Cada muda usa <b>${m} mL</b> de água por dia. Quantos litros <b>${n} mudas</b> usam em <b>${d} dias</b>?`, a: m * n * d / 1000, tol: 0.01, exp: `${m} × ${n} × ${d} = ${m * n * d} mL = ${F(m * n * d / 1000, 2)} L.` };
        },
        3: () => {
          const a = P([500, 520, 540, 560, 600]), w = P([240, 260, 280, 300]), t = R(0, 1);
          if (t == 0) { const U = P([10, 20, 25, 30, 40, 50, 60, 75, 80]), L = a - (a - w) * U / 100; return { q: `O sensor deu <b>${a}</b> no ar e <b>${w}</b> na água. Com a leitura <b>L = ${F(L, 1)}</b>, qual é a umidade, em %?`, a: U, tol: 0.1, exp: `(${a} − ${F(L, 1)}) ÷ ${a - w} × 100 = ${F(a - L, 1)} ÷ ${a - w} × 100 = ${U}%.` }; }
          const U = P([20, 30, 40, 50, 60, 70]); return { q: `O sensor deu <b>${a}</b> no ar e <b>${w}</b> na água. Que leitura L corresponde a <b>${U}%</b> de umidade?`, a: a - (a - w) * U / 100, tol: 0.1, exp: `${U}% = ${F(U / 100, 2)}; ${F(U / 100, 2)} × ${a - w} = ${F((a - w) * U / 100, 1)}; ${a} − ${F((a - w) * U / 100, 1)} = ${F(a - (a - w) * U / 100, 1)}.` };
        },
        4: () => {
          const t = R(0, 2);
          if (t == 0) { const e = P([2, 5, 10, 20]), m = R(3, 30) * 5; return { q: `Na escala <b>1 : ${e}</b>, quanto mede no desenho uma medida real de <b>${m} cm</b>?`, a: m / e, tol: 0.01, exp: `${m} ÷ ${e} = ${F(m / e)} cm.` }; }
          if (t == 1) { const d = R(10, 30) * 2; return { q: `Qual é o comprimento de um arco de meia-volta com diâmetro <b>${d} cm</b>? Use π ≈ 3,14.`, a: 3.14 * d / 2, tol: 0.1, exp: `3,14 × ${d} = ${F(3.14 * d)}; ÷ 2 = ${F(3.14 * d / 2)} cm.` }; }
          const r = R(10, 30), c = R(4, 12) * 10; return { q: `Quantos litros de ar há num meio cilindro de raio <b>${r} cm</b> e comprimento <b>${c} cm</b>? Use π ≈ 3,14 (duas casas).`, a: +(3.14 * r * r * c / 2 / 1000).toFixed(2), tol: 0.02, exp: `3,14 × ${r} × ${r} × ${c} = ${F(3.14 * r * r * c)} cm³; ÷ 2 = ${F(3.14 * r * r * c / 2)} cm³; ÷ 1 000 = ${F(3.14 * r * r * c / 2000)} L.` };
        },
        5: () => {
          const t = R(0, 2);
          if (t == 0) { const v = R(5, 30), s = R(4, 20); return { q: `Uma bomba encheu <b>${v * s} mL</b> em <b>${s} segundos</b>. Qual é a vazão, em mL/s?`, a: v, exp: `${v * s} ÷ ${s} = ${v} mL/s.` }; }
          if (t == 1) { const v = R(8, 25), s = R(2, 6), m = R(4, 10), b = R(8, 16) * 10, N = Math.ceil(m * b / (v * s)); return { q: `Vazão de <b>${v} mL/s</b>, regas de <b>${s} s</b>. A estufa tem <b>${m} mudas</b> que bebem <b>${b} mL</b> por dia cada. Quantas regas por dia, no mínimo?`, a: N, exp: `Cada rega: ${v} × ${s} = ${v * s} mL. Por dia: ${m} × ${b} = ${m * b} mL. ${m * b} ÷ ${v * s} = ${F(m * b / (v * s))} → ${N} regas.` }; }
          const s = R(1, 10) * (R(0, 1) ? 60 : 1); return { q: `Quantos milissegundos se escrevem no delay para esperar <b>${s >= 60 ? s / 60 + ' minuto(s)' : s + ' segundo(s)'}</b>?`, a: s * 1000, exp: `${s} s × 1 000 = ${s * 1000} ms.` };
        },
        6: () => {
          const t = R(0, 2), n = P([5, 7]), x = Array.from({ length: n }, () => R(16, 34)), s = x.reduce((a, b) => a + b, 0), o = [...x].sort((a, b) => a - b);
          if (t == 0) return { q: `Temperaturas: <b>${x.join(', ')} °C</b>. Qual é a média? (uma casa decimal)`, a: +(s / n).toFixed(1), tol: 0.1, exp: `Soma: ${s}. ${s} ÷ ${n} ≈ ${F(s / n, 1)} °C.` };
          if (t == 1) return { q: `Temperaturas: <b>${x.join(', ')} °C</b>. Qual é a mediana?`, a: o[(n - 1) / 2], exp: `Em ordem: ${o.join(', ')}. O valor do meio é ${o[(n - 1) / 2]}.` };
          const a = R(50, 70), b = R(30, a - 10), h = R(4, 10); return { q: `A umidade foi de <b>${a}%</b> para <b>${b}%</b> em <b>${h} horas</b>. Quantos pontos caiu por hora? (uma casa decimal)`, a: +((a - b) / h).toFixed(1), tol: 0.1, exp: `${a} − ${b} = ${a - b}; ${a - b} ÷ ${h} ≈ ${F((a - b) / h, 1)}.` };
        },
        7: () => {
          const t = R(0, 1);
          if (t == 0) { const a = R(20, 60), b = R(2, a - 5); return { q: `A bomba ligava <b>${a} vezes</b> por dia e passou a ligar <b>${b}</b>. Qual foi a queda em %? (uma casa decimal)`, a: +((a - b) / a * 100).toFixed(1), tol: 0.1, exp: `${a} − ${b} = ${a - b}; ${a - b} ÷ ${a} ≈ ${F((a - b) / a, 3)}; × 100 ≈ ${F((a - b) / a * 100, 1)}%.` }; }
          const l = P([30, 35, 40]), s = P([55, 60, 65]), u = R(l + 2, s - 2), on = R(0, 1);
          return { q: `Histerese: liga abaixo de <b>${l}%</b> e desliga acima de <b>${s}%</b>. A umidade está em <b>${u}%</b> e a bomba está <b>${on ? 'ligada' : 'desligada'}</b>. Como ela fica?`, opts: ['ligada', 'desligada'], a: on ? 0 : 1, exp: `Entre ${l}% e ${s}%, a bomba continua como estava: ${on ? 'ligada' : 'desligada'}.` };
        },
        8: () => {
          const t = R(0, 1);
          if (t == 0) { const v = R(3, 12) * 1000, d = R(150, 400), n = P([10, 15, 20]); return { q: `O reservatório tem <b>${v / 1000} L</b> e a estufa gasta <b>${d} mL</b> por dia. Quanto sobra, em mL, depois de <b>${n} dias</b>? (resposta negativa se faltar)`, a: v - d * n, neg: true, exp: `${d} × ${n} = ${d * n} mL; ${v} − ${d * n} = ${v - d * n} mL.` }; }
          const p = R(2, 5), a = R(0, 5 - p); return { q: `Na rubrica, “Pronto” vale 3 e “Além” vale 4. Uma equipe teve <b>${p}</b> critérios “Pronto” e <b>${a}</b> “Além”. Qual é a soma?`, a: 3 * p + 4 * a, exp: `3 × ${p} + 4 × ${a} = ${3 * p} + ${4 * a} = ${3 * p + 4 * a}.` };
        },
      },
    },
  };
  for (const k in LIV) for (const m in LIV[k].G) { const g = LIV[k].G[m]; LIV[k].G[m] = () => { const r = g(); if (r.opts && typeof r.a == 'number') r.a = r.opts[r.a]; return r; }; }
  return LIV;
})();
