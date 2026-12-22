// Mão na Obra · Projetos STEAM Maker: geradores de exercícios sorteados (mno/treino.html?l=<livro>&m=<módulo>).
const MNO_LIV = (() => {
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const P = a => a[Math.floor(Math.random() * a.length)];
  const F = (v, d = 2) => (Math.round(v * 10 ** d) / 10 ** d).toLocaleString('pt-BR', { maximumFractionDigits: d });
  const LIV = {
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
