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
    fog5: {
      T: ['A história do paraquedas', 'A cúpula e as cordas', 'A placa que abre o paraquedas', 'Medir a altura com clinômetro', 'Treinar com Arduino', 'A descida segura', 'A versão 2', 'O dia do lançamento'],
      G: {
        1: () => {
          const t = R(0, 2);
          if (t == 0) { const p = R(5, 60) * 100, m = p * 0.3048; return { q: `Quantos metros são <b>${p} pés</b>? (1 pé = 0,3048 m)`, a: +m.toFixed(2), tol: 0.06, exp: `${p} × 0,3048 = ${F(m)} m.` }; }
          if (t == 1) { const L = []; const H = R(15, 60); for (let i = 0; i <= 6; i++) L.push(Math.round(H * (1 - Math.pow((4 - i) / 4, 2)))); return { q: `Uma placa anotou estas alturas: <b>${L.join(', ')}</b> m. Qual foi o apogeu?`, a: Math.max(...L), exp: `O apogeu é o maior número da lista: ${Math.max(...L)} m.` }; }
          const h = R(3, 12) * 100, v = P([4, 5, 8, 10]); return { q: `Descendo de <b>${h} m</b> a <b>${v} m/s</b> constantes, quantos segundos leva a descida?`, a: h / v, exp: `Tempo = distância ÷ velocidade = ${h} ÷ ${v} = ${h / v} s.` };
        },
        2: () => {
          const t = R(0, 2), d = P([30, 40, 50, 60, 70, 80, 90, 100]), r = d / 2;
          if (t == 0) return { q: `Qual é a área de um círculo de <b>${d} cm</b> de diâmetro? Use π = 3,14. (em cm²)`, a: +(3.14 * r * r).toFixed(1), tol: 1, exp: `r = ${r}; 3,14 × ${r} × ${r} = 3,14 × ${r * r} = ${F(3.14 * r * r, 1)} cm².` };
          if (t == 1) { const k = P([0.8, 1, 1.2, 1.5]), n = P([6, 8, 12]); return { q: `Um paraquedas de <b>${d} cm</b> tem <b>${n} cordas</b>, cada uma com <b>${F(k, 1)} vez${k == 1 ? '' : 'es'}</b> o diâmetro. Quantos cm de linha cortar, sem contar os nós?`, a: Math.round(n * k * d), exp: `Cada corda: ${F(k, 1)} × ${d} = ${F(k * d, 1)} cm. Todas: ${n} × ${F(k * d, 1)} = ${F(n * k * d, 1)} cm.` }; }
          const c = R(2, 12); return { q: `Num triângulo retângulo com os dois catetos de <b>${c} cm</b>, quanto mede a hipotenusa? (em cm)`, a: +(c * Math.SQRT2).toFixed(2), tol: 0.05, exp: `${c}² + ${c}² = ${2 * c * c}; √${2 * c * c} ≈ ${F(c * Math.SQRT2)} cm.` };
        },
        3: () => {
          const t = R(0, 2);
          if (t == 0) { const v = R(150, 799) / 10; return { q: `A placa marcou <b>${F(v, 1)} m</b>. Que número vai para a planilha? (inteiro seguinte)`, a: Math.ceil(v - 1e-9), exp: Number.isInteger(v) ? `${F(v, 1)} já é inteiro: fica ${v} m.` : `${F(v, 1)} sobe para o inteiro seguinte: ${Math.ceil(v)} m.` }; }
          if (t == 1) { const s = P([0.5, 1, 1.5, 2, 2.5, 3]); return { q: `Em queda livre, sem contar o ar, qual é a velocidade depois de <b>${F(s, 1)} s</b>? (em m/s)`, a: +(9.8 * s).toFixed(2), tol: 0.05, exp: `9,8 × ${F(s, 1)} = ${F(9.8 * s)} m/s.` }; }
          const s = P([0.5, 1, 2, 3]); return { q: `Em queda livre, quantos metros um corpo cai em <b>${F(s, 1)} s</b>? (use 4,9 × t²)`, a: +(4.9 * s * s).toFixed(2), tol: 0.06, exp: `4,9 × ${F(s, 1)}² = 4,9 × ${F(s * s, 2)} = ${F(4.9 * s * s)} m.` };
        },
        4: () => {
          const t = R(0, 2);
          if (t == 0) { const d = R(10, 50), o = P([1.4, 1.5, 1.6]); return { q: `A mira do clinômetro marcou <b>45°</b> a <b>${d} m</b> do ponto embaixo do foguete. Os olhos estão a <b>${F(o, 1)} m</b>. Qual é a altura do foguete? (em m)`, a: +(d + o).toFixed(1), tol: 0.06, exp: `A 45°, acima dos olhos = distância = ${d} m. Somando os olhos: ${d} + ${F(o, 1)} = ${F(d + o, 1)} m.` }; }
          if (t == 1) { const e = P([100, 200, 500]), h = R(3, 18); return { q: `No desenho em escala <b>1 : ${e}</b>, a altura deu <b>${h} cm</b>. Quanto é no campo? (em m)`, a: h * e / 100, exp: `1 cm no papel = ${e} cm = ${e / 100} m. ${h} × ${e / 100} = ${h * e / 100} m.` }; }
          const b = P([0.5, 1, 2]), sb = P([0.4, 0.8, 1.2, 1.5]), sm = R(3, 12); return { q: `Um bastão de <b>${F(b, 1)} m</b> faz uma sombra de <b>${F(sb, 1)} m</b>. Na mesma hora, um mastro faz uma sombra de <b>${sm} m</b>. Qual é a altura do mastro? (em m)`, a: +(sm * b / sb).toFixed(2), tol: 0.06, exp: `Triângulos semelhantes: altura ÷ sombra = ${F(b, 1)} ÷ ${F(sb, 1)} = ${F(b / sb, 3)}. Mastro: ${sm} × ${F(b / sb, 3)} ≈ ${F(sm * b / sb)} m.` };
        },
        5: () => {
          const t = R(0, 2);
          if (t == 0) { const h = R(2, 60); return { q: `No chão, o sensor leu <b>101.325 Pa</b>. Lá em cima, leu <b>${(101325 - 12 * h).toLocaleString('pt-BR')} Pa</b>. A que altura está? (12 Pa por metro)`, a: h, exp: `A pressão caiu ${12 * h} Pa. ${12 * h} ÷ 12 = ${h} m.` }; }
          if (t == 1) { const ms = P([20, 25, 40, 50, 100, 200, 250]); return { q: `O programa espera <b>${ms} ms</b> entre leituras. Quantas leituras faz por segundo?`, a: 1000 / ms, exp: `1.000 ÷ ${ms} = ${1000 / ms} leituras.` }; }
          const L = [0, 3, 7, 10, 12, 13, 13, 12, 10, 8].map(v => v + R(0, 2)); let mx = -1, ab = -1; L.forEach((v, i) => { if (v > mx) mx = v; if (ab < 0 && mx > 3 && mx - v >= 1.5) ab = i; });
          return { q: `Leituras: <b>${L.join(', ')}</b>. O programa abre quando a leitura cai <b>1,5 m ou mais</b> abaixo do maior (e o maior já passou de 3 m). Em qual leitura (1ª, 2ª...) ele abre?`, a: ab + 1, exp: `O maior chega a ${mx}. A primeira leitura com ${mx} − leitura ≥ 1,5 é a ${ab + 1}ª (${L[ab]} m).` };
        },
        6: () => {
          const t = R(0, 2);
          if (t == 0) { const d = P([30, 40, 50, 60, 75, 100, 120, 150]); return { q: `Para o foguete de 350 g, diâmetro × velocidade ≈ 300. Qual a velocidade de descida com um paraquedas de <b>${d} cm</b>? (em m/s)`, a: +(300 / d).toFixed(2), tol: 0.05, exp: `300 ÷ ${d} = ${F(300 / d)} m/s.` }; }
          if (t == 1) { const v = P([3, 4, 5, 6, 7.5, 10]); return { q: `Diâmetro × velocidade ≈ 300. Que diâmetro dá uma descida de <b>${F(v, 1)} m/s</b>? (em cm)`, a: 300 / v, exp: `300 ÷ ${F(v, 1)} = ${300 / v} cm.` }; }
          const h = R(20, 60), v = P([4, 5, 6]), w = P([1, 2, 3, 4]); return { q: `O paraquedas abre a <b>${h} m</b> e desce a <b>${v} m/s</b>. Com vento de <b>${w} m/s</b>, quantos metros o foguete anda de lado (deriva)?`, a: +(w * h / v).toFixed(1), tol: 0.11, exp: `Tempo: ${h} ÷ ${v} = ${F(h / v)} s. Deriva: ${w} × ${F(h / v)} ≈ ${F(w * h / v, 1)} m.` };
        },
        7: () => {
          const t = R(0, 2), v1 = R(20, 40), v2 = v1 + R(4, 20);
          if (t == 0) { const p = (v2 - v1) / v1 * 100; return { q: `A versão 1 subiu <b>${v1} m</b> e a versão 2, <b>${v2} m</b>. Quantos por cento melhorou? (arredonde para inteiro)`, a: Math.round(p), tol: 1, exp: `${v2} − ${v1} = ${v2 - v1}. ${v2 - v1} ÷ ${v1} ≈ ${F((v2 - v1) / v1, 3)}. Vezes 100: ≈ ${Math.round(p)}%.` }; }
          if (t == 1) { const a = P([10, 20, 25, 30]), b = P([10, 20, 50]); const tot = ((1 + a / 100) * (1 + b / 100) - 1) * 100; return { q: `Um foguete melhorou <b>${a}%</b> e depois mais <b>${b}%</b>. Quantos por cento ao todo?`, a: +tot.toFixed(1), tol: 0.06, exp: `${F(1 + a / 100)} × ${F(1 + b / 100)} = ${F(1 + tot / 100, 3)}: ${F(tot, 1)}% (e não ${a + b}%).` }; }
          return { q: `A meta da Jornada no Modelo 7 é <b>50 m</b> de apogeu. O foguete subiu <b>${v1} m</b>. Quantos metros faltam?`, a: 50 - v1, exp: `50 − ${v1} = ${50 - v1} m.` };
        },
        8: () => {
          const t = R(0, 2), a = R(30, 55), b = R(30, 55), c = R(30, 55);
          if (t == 0) return { q: `Três lançamentos: <b>${a} m</b>, <b>${b} m</b> e <b>${c} m</b>. Qual número vale na olimpíada?`, a: Math.max(a, b, c), exp: `No Modelo 7 vale o maior apogeu: ${Math.max(a, b, c)} m.` };
          if (t == 1) { const s = a + b + c; return { q: `Três lançamentos: <b>${a} m</b>, <b>${b} m</b> e <b>${c} m</b>. Qual é a média? (em m)`, a: +(s / 3).toFixed(2), tol: 0.06, exp: `${a} + ${b} + ${c} = ${s}; ${s} ÷ 3 = ${F(s / 3)} m.` }; }
          const pl = R(300, 600) / 10, cl = Math.round(pl - R(1, 4)); return { q: `A placa marcou <b>${F(pl, 1)} m</b> e o clinômetro, <b>${cl} m</b>. Qual a diferença em porcentagem da leitura da placa? (arredonde para inteiro)`, a: Math.round((pl - cl) / pl * 100), tol: 1, exp: `${F(pl, 1)} − ${cl} = ${F(pl - cl, 1)}. ${F(pl - cl, 1)} ÷ ${F(pl, 1)} ≈ ${F((pl - cl) / pl, 3)} ≈ ${Math.round((pl - cl) / pl * 100)}%.` };
        },
      },
    },
  };
  for (const k in LIV) for (const m in LIV[k].G) { const g = LIV[k].G[m]; LIV[k].G[m] = () => { const r = g(); if (r.opts && typeof r.a == 'number') r.a = r.opts[r.a]; return r; }; }
  return LIV;
})();
