// Contagem Regressiva (foguetes da OBAFOG): geradores de exercícios sorteados (fog/treino.html?l=<livro>&m=<módulo>).
const FOG_LIV = (() => {
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const P = a => a[Math.floor(Math.random() * a.length)];
  const F = (v, d = 2) => (Math.round(v * 10 ** d) / 10 ** d).toString().replace('.', ',');
  const LIV = {
    fog3: {
      T: ['Goddard e o primeiro foguete', 'Desmontar para entender', 'O protótipo rápido', 'A versão 1 e a base', 'Água × alcance', 'O ângulo de 45 graus', 'A versão 2', 'O dia do lançamento'],
      G: {
        1: () => {
          const t = R(0, 2);
          if (t == 0) { const p = R(2, 30) * 10, m = p * 0.3048; return { q: `Um pé mede <b>0,3048 m</b>. Quantos metros são <b>${p} pés</b>?`, a: +m.toFixed(2), tol: 0.06, exp: `${p} × 0,3048 = ${F(m)} m.` }; }
          if (t == 1) { const d = R(20, 120), s = P([2, 2.5, 4, 5]); return { q: `Um foguete andou <b>${d} m</b> em <b>${F(s, 1)} s</b>. Qual a velocidade média? (em m/s)`, a: +(d / s).toFixed(2), tol: 0.06, exp: `Velocidade média = distância ÷ tempo = ${d} ÷ ${F(s, 1)} = ${F(d / s)} m/s.` }; }
          const a = R(1927, 2026); return { q: `Quantos anos se passaram do voo de Goddard (<b>1926</b>) até <b>${a}</b>?`, a: a - 1926, exp: `${a} − 1926 = ${a - 1926} anos.` };
        },
        2: () => {
          const t = R(0, 2);
          if (t == 0) { const p = R(3, 8) * 10; return { q: `O manômetro marca <b>${p} psi</b> acima do ar de fora. A pressão do ar de fora é cerca de <b>14,7 psi</b>. Qual a pressão total dentro da garrafa? (em psi)`, a: +(p + 14.7).toFixed(1), tol: 0.06, exp: `${p} + 14,7 = ${F(p + 14.7, 1)} psi.` }; }
          if (t == 1) { const f = P([['O foguete do Modelo 3 pode usar vinagre e bicarbonato.', 1], ['Só os alunos podem bombear o foguete na OBAFOG.', 0], ['O foguete do Modelo 3 tem que ter pelo menos 2 garrafas PET.', 0], ['O lançamento do Modelo 3 é feito a 45°.', 0], ['Pode usar um compressor elétrico para encher o foguete.', 1], ['O foguete do Modelo 3 tem um estágio só.', 0]]); return { q: `Verdadeiro ou falso, pelo regulamento do Modelo 3: "${f[0]}"`, a: f[1], opts: ['verdadeiro', 'falso'], exp: f[1] ? 'Falso: o regulamento não deixa.' : 'Verdadeiro: está no regulamento.' }; }
          const q = P([['A água sai para trás. Para onde vai o foguete?', 0, ['para a frente', 'para trás', 'fica parado']], ['O ar sai de um balão pela boca, que aponta para baixo. Para onde vai o balão?', 0, ['para cima', 'para baixo', 'para o lado']]]); return { q: q[0], a: q[1], opts: q[2], exp: 'Ação e reação: o que é empurrado para um lado empurra o foguete para o lado contrário.' };
        },
        3: () => {
          const t = R(0, 2), d = P([8, 9, 10, 11]);
          if (t == 0) { const cg = R(20, 35), cp = cg + R(5, 20); return { q: `Num foguete de <b>${d} cm</b> de diâmetro, o CG está a <b>${cg} cm</b> da ponta e o CP a <b>${cp} cm</b>. Quanto vale (CP − CG) ÷ d?`, a: +((cp - cg) / d).toFixed(2), tol: 0.02, exp: `CP − CG = ${cp} − ${cg} = ${cp - cg}. Dividindo: ${cp - cg} ÷ ${d} = ${F((cp - cg) / d)}. ${(cp - cg) / d >= 1 ? 'É pelo menos 1: estável.' : 'É menor que 1: instável.'}` }; }
          if (t == 1) { const cg = R(20, 35), cp = cg + R(2, 18); const ok = (cp - cg) / d >= 1; return { q: `Diâmetro <b>${d} cm</b>, CG a <b>${cg} cm</b> e CP a <b>${cp} cm</b> da ponta. O foguete é estável?`, a: ok ? 0 : 1, opts: ['sim', 'não'], exp: `(${cp} − ${cg}) ÷ ${d} = ${cp - cg} ÷ ${d} = ${F((cp - cg) / d)}. ${ok ? 'Pelo menos 1: estável.' : 'Menor que 1: precisa de mais peso na ponta ou aletas maiores.'}` }; }
          const cg = R(20, 35); return { q: `Diâmetro <b>${d} cm</b>, CG a <b>${cg} cm</b> da ponta. A partir de quantos cm da ponta o CP tem que estar para (CP − CG) ÷ d dar pelo menos 1?`, a: cg + d, exp: `CP − CG tem que ser pelo menos ${d} (um diâmetro). CP = ${cg} + ${d} = ${cg + d} cm.` };
        },
        4: () => {
          const t = R(0, 2), d = P([9, 10, 11]);
          if (t == 0) { const v = 3.14 * d; return { q: `A garrafa tem <b>${d} cm</b> de diâmetro. Quanto mede a volta dela? Use π ≈ 3,14. (em cm)`, a: +v.toFixed(2), tol: 0.06, exp: `Volta = π × d = 3,14 × ${d} = ${F(v)} cm.` }; }
          if (t == 1) { const n = P([3, 4, 6]), v = 3.14 * d; return { q: `A volta da garrafa mede <b>${F(v)} cm</b>. Para colar <b>${n} aletas</b> com espaços iguais, qual o espaço entre elas na fita? (em cm)`, a: +(v / n).toFixed(2), tol: 0.06, exp: `${F(v)} ÷ ${n} = ${F(v / n)} cm.` }; }
          const n = P([3, 4, 5, 6, 8]); return { q: `Com <b>${n} aletas</b> iguais em volta do foguete, qual o ângulo entre duas vizinhas? (em graus)`, a: 360 / n, exp: `360 ÷ ${n} = ${360 / n}°.` };
        },
        5: () => {
          const t = R(0, 2), a = R(48, 62), b = R(48, 62), c = R(48, 62);
          if (t == 0) { const s = a + b + c; return { q: `Três lançamentos deram <b>${a} m</b>, <b>${b} m</b> e <b>${c} m</b>. Qual a média? (em m)`, a: +(s / 3).toFixed(2), tol: 0.06, exp: `${a} + ${b} + ${c} = ${s}. ${s} ÷ 3 = ${F(s / 3)} m.` }; }
          if (t == 1) { const mx = Math.max(a, b, c), mn = Math.min(a, b, c); return { q: `Três lançamentos deram <b>${a} m</b>, <b>${b} m</b> e <b>${c} m</b>. Qual a amplitude (maior − menor)? (em m)`, a: mx - mn, exp: `${mx} − ${mn} = ${mx - mn} m.` }; }
          const g = P([1.5, 2, 2.5]), f = P([3, 4]); return { q: `A garrafa tem <b>${F(g, 1)} L</b>. Quantos mL é <b>1/${f}</b> dela? (1 L = 1000 mL)`, a: Math.round(g * 1000 / f), tol: 1, exp: `${F(g, 1)} L = ${g * 1000} mL. ${g * 1000} ÷ ${f} ≈ ${Math.round(g * 1000 / f)} mL.` };
        },
        6: () => {
          const t = R(0, 2);
          if (t == 0) { const x = R(10, 40); return { q: `Sem ar, um ângulo de <b>${x}°</b> dá o mesmo alcance que qual outro ângulo? (em graus)`, a: 90 - x, exp: `Os ângulos "gêmeos" somam 90°: 90 − ${x} = ${90 - x}°. Os dois ficam à mesma distância de 45°: 45 − ${x} = ${45 - x} e ${90 - x} − 45 = ${45 - x}.` }; }
          if (t == 1) { const x = R(46, 80); return { q: `Um ângulo de <b>${x}°</b> está quantos graus acima de 45°?`, a: x - 45, exp: `${x} − 45 = ${x - 45}°.` }; }
          const x = P([15, 30, 45, 60, 75]); return { q: `Sem ar, qual ângulo vai mais longe: <b>${x}°</b> ou <b>45°</b>?`, a: x == 45 ? 2 : 1, opts: [`${x}°`, '45°', 'empatam'], exp: x == 45 ? 'É o mesmo ângulo.' : `45° é o ângulo do maior alcance sem ar; ${x}° fica ${Math.abs(45 - x)}° longe dele.` };
        },
        7: () => {
          const t = R(0, 2), v1 = R(50, 65), v2 = v1 + R(5, 25);
          if (t == 0) { return { q: `A versão 1 foi a <b>${v1} m</b> e a versão 2 a <b>${v2} m</b>. Quantos metros a mais?`, a: v2 - v1, exp: `${v2} − ${v1} = ${v2 - v1} m.` }; }
          if (t == 1) { const p = (v2 - v1) / v1 * 100; return { q: `De <b>${v1} m</b> para <b>${v2} m</b>: quantos por cento o alcance melhorou? (arredonde para inteiro)`, a: Math.round(p), tol: 1, exp: `Ganho: ${v2} − ${v1} = ${v2 - v1}. Dividindo pelo valor antigo: ${v2 - v1} ÷ ${v1} = ${F((v2 - v1) / v1, 3)}. Vezes 100: ≈ ${Math.round(p)}%.` }; }
          return { q: `A Jornada de Foguetes pede pelo menos <b>90 m</b>. O foguete foi a <b>${v1} m</b>. Quantos metros faltam?`, a: 90 - v1, exp: `90 − ${v1} = ${90 - v1} m.` };
        },
        8: () => {
          const t = R(0, 2);
          if (t == 0) { const m = R(40, 95), c = R(1, 99); const v = m + c / 100; return { q: `A trena mostra o centro do foguete a <b>${F(v)} m</b>. Pela regra da OBAFOG (arredondar para o inteiro seguinte), qual alcance a equipe anota?`, a: m + 1, exp: `${F(v)} não é inteiro: sobe para o inteiro seguinte, ${m + 1} m.` }; }
          if (t == 1) { const m = R(40, 95); return { q: `A trena mostra exatamente <b>${m},00 m</b>. Qual alcance a equipe anota?`, a: m, exp: `Já é inteiro: fica ${m} m.` }; }
          const c = P([5, 6, 8, 10]), T = P([45, 50, 60, 90, 100]); return { q: `Cada lançamento leva <b>${c} min</b> (encher, conferir, lançar e medir). Quantos lançamentos inteiros cabem em <b>${T} min</b>?`, a: Math.floor(T / c), exp: `${T} ÷ ${c} = ${Math.floor(T / c)}${T % c ? `, sobram ${T % c} min` : ''}. Cabem ${Math.floor(T / c)} lançamentos.` };
        },
      },
    },
  };
  for (const k in LIV) for (const m in LIV[k].G) { const g = LIV[k].G[m]; LIV[k].G[m] = () => { const r = g(); if (r.opts && typeof r.a == 'number') r.a = r.opts[r.a]; return r; }; }
  return LIV;
})();
