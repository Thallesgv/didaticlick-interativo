// A Matemática das Civilizações: geradores de exercícios sorteados (civ/treino.html?l=<livro>&m=<módulo>).
const CIV_LIV = (() => {
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const P = a => a[Math.floor(Math.random() * a.length)];
  const F = (v, d = 2) => (Math.round(v * 10 ** d) / 10 ** d).toLocaleString('pt-BR', { maximumFractionDigits: d });
  const NOM = { 1: 'traço', 10: 'peia', 100: 'rolo de corda', 1000: 'flor de lótus', 10000: 'dedo dobrado', 100000: 'girino' };
  const VAL = [100000, 10000, 1000, 100, 10, 1];
  const parts = n => VAL.map(v => { const q = Math.floor(n / v); n -= q * v; return [v, q]; }).filter(p => p[1]);
  const dobros = n => { const r = []; for (let v = 1 << 10; v >= 1; v >>= 1) if (n >= v) { r.push(v); n -= v; } return r; };
  return {
    civ1: {
      T: ['Os hieróglifos', 'O hierático', 'Multiplicar dobrando', 'Frações unitárias e o hekat', 'A tabela 2/n', 'O rolo de couro', 'Os problemas de "aha"', 'O pesu', 'Os 100 pães em escada', 'O côvado e as áreas', 'O seked', 'Os volumes', 'O calendário'],
      G: {
        1: () => {
          if (R(0, 1)) { const n = R(11, 99999), p = parts(n); return { q: `Na parede do celeiro há: ${p.map(x => `<b>${x[1]}</b> × ${NOM[x[0]]}`).join(', ')}. Que número é?`, a: n, exp: p.map(x => `${x[1]} × ${x[0]}`).join(' + ') + ` = ${n}.` }; }
          const n = R(11, 9999), p = parts(n), s = p.reduce((a, x) => a + x[1], 0); return { q: `Quantos sinais o escriba desenha para escrever <b>${n}</b> em hieróglifos?`, a: s, exp: p.map(x => `${x[1]} ${NOM[x[0]]}${x[1] > 1 ? 's' : ''}`).join(' + ') + ` = ${s} sinais (é a soma dos algarismos).` };
        },
        2: () => {
          const n = R(101, 99999), d = String(n).split('').map(Number), h = d.filter(x => x > 0).length, g = d.reduce((a, b) => a + b, 0);
          return R(0, 1) ? { q: `Quantos sinais o número <b>${n}</b> usa em hierático (um sinal por algarismo diferente de zero)?`, a: h, exp: `Algarismos não nulos de ${n}: ${d.filter(x => x).join(', ')}. São ${h} sinais.` }
            : { q: `Quantos sinais a mais os hieróglifos gastam que o hierático para escrever <b>${n}</b>?`, a: g - h, exp: `Hieróglifos: ${d.join(' + ')} = ${g}. Hierático: ${h}. Diferença: ${g - h}.` };
        },
        3: () => {
          const a = R(11, 63), b = R(3, 40), ds = dobros(a);
          return { q: `Faça <b>${a} × ${b}</b> dobrando. (Dica: escreva ${a} como soma de 1, 2, 4, 8, 16, 32...)`, a: a * b, exp: `${a} = ${ds.join(' + ')}. Linhas: ${ds.map(v => v * b).join(' + ')} = ${a * b}.` };
        },
        4: () => {
          const t = R(0, 2);
          if (t == 0) { const k = R(2, 6), s = 64 - 64 / 2 ** k; return { q: `Quanto falta, em 64 avos de hekat, para completar 1 hekat depois de somar 1/2 + 1/4 + ... até 1/${2 ** k}?`, a: 64 / 2 ** k, exp: `A soma dá ${s}/64; falta ${64 / 2 ** k}/64 = 1/${2 ** k}.` }; }
          if (t == 1) { const f = P([2, 4, 8, 16, 32, 64]); return { q: `Quantos litros tem 1/${f} de hekat (1 hekat ≈ 4,8 L)?`, a: +(4.8 / f).toFixed(3), tol: 0.01, exp: `4,8 ÷ ${f} ≈ ${F(4.8 / f, 3)} L.` }; }
          const f = P([2, 4, 8, 16, 32, 64]); return { q: `Quantos ro tem 1/${f} de hekat (1 ro = 1/320 de hekat)?`, a: 320 / f, exp: `320 ÷ ${f} = ${320 / f} ro.` };
        },
        5: () => {
          const k = R(3, 33), n = 3 * k; return R(0, 1) ? { q: `Pela regra dos múltiplos de 3, 2/${n} = 1/x + 1/y com x < y. Quanto vale <b>x</b>?`, a: 2 * k, exp: `n = 3 × ${k}; x = 2 × ${k} = ${2 * k} e y = 6 × ${k} = ${6 * k}.` }
            : { q: `Pela regra dos múltiplos de 3, 2/${n} = 1/x + 1/y com x < y. Quanto vale <b>y</b>?`, a: 6 * k, exp: `n = 3 × ${k}; x = ${2 * k} e y = 6 × ${k} = ${6 * k}.` };
        },
        6: () => {
          const n = R(2, 20); return { q: `Pela regra do rolo, 1/${n + 1} + 1/x = 1/${n}. Quanto vale x?`, a: n * (n + 1), exp: `x = ${n} × ${n + 1} = ${n * (n + 1)}. Confira: ${n}/${n * (n + 1)} + 1/${n * (n + 1)} = ${n + 1}/${n * (n + 1)} = 1/${n}.` };
        },
        7: () => {
          const k = R(2, 9), m = R(2, 12), x = k * m, t = x + m; return { q: `Um aha e ${k == 2 ? 'a sua metade' : 'o seu 1/' + k}, juntos, dão <b>${t}</b>. Qual é o aha?`, a: x, exp: `Chute ${k}: ${k} + 1 = ${k + 1}. ${t} ÷ ${k + 1} = ${m}. aha = ${k} × ${m} = ${x}.` };
        },
        8: () => {
          const t = R(0, 2), g = R(2, 20), p = R(5, 40), q = R(5, 50);
          if (t == 0) return { q: `Com <b>${g} hekats</b> e pesu <b>${p}</b>, quantos pães saem?`, a: g * p, exp: `${g} × ${p} = ${g * p}.` };
          if (t == 1) return { q: `<b>${g * p}</b> pães de pesu ${p} gastam quantos hekats?`, a: g, exp: `${g * p} ÷ ${p} = ${g}.` };
          return { q: `Troque <b>${g * p}</b> pães de pesu ${p} por pães de pesu ${q}. Quantos pães?`, a: g * q, exp: `${g * p} ÷ ${p} = ${g} hekats; ${g} × ${q} = ${g * q}.` };
        },
        9: () => {
          const n = R(3, 6), a = R(1, 10), d = R(1, 8), T = n * a + d * n * (n - 1) / 2;
          return { q: `Repartir <b>${T}</b> pães entre ${n} pessoas em PA de razão ${d}. Quanto recebe quem recebe menos?`, a: a, exp: `${n}a + ${d} × ${n * (n - 1) / 2} = ${T}; ${n}a = ${n * a}; a = ${a}.` };
        },
        10: () => {
          const t = R(0, 3), a = R(2, 12), b = R(2, 12), z = R(1, a);
          if (t == 0) return { q: `Área de um campo triangular de base ${a} khet e altura ${b} khet, em setat.`, a: a * b / 2, exp: `${a} × ${b} ÷ 2 = ${F(a * b / 2)}.` };
          if (t == 1) return { q: `Área de um trapézio de lados ${a} e ${z} khet e altura ${b} khet, em setat.`, a: (a + z) / 2 * b, exp: `(${a} + ${z}) ÷ 2 × ${b} = ${F((a + z) / 2 * b)}.` };
          if (t == 2) { const d = 9 * R(1, 4); return { q: `Pela regra do escriba, qual a área de um círculo de diâmetro ${d}?`, a: (d * 8 / 9) ** 2, exp: `${d} − ${d / 9} = ${d * 8 / 9}; ${d * 8 / 9}² = ${(d * 8 / 9) ** 2}.` }; }
          const p = R(2, 20); return { q: `Quantos dedos tem ${p} palmos?`, a: 4 * p, exp: `${p} × 4 = ${4 * p}.` };
        },
        11: () => {
          if (R(0, 1)) { const h = 7 * R(10, 40), s = P([4, 5, 5.5, 6, 7]), m = h / 7 * s; return { q: `Pirâmide de base <b>${F(2 * m)}</b> côvados e altura <b>${h}</b>. Qual o seked, em palmos?`, a: s, tol: 0.01, exp: `Meia base ${F(m)}; ${F(m)} ÷ ${h} × 7 = ${F(s)}.` }; }
          const s = P([4, 5, 5.5, 7]), m = 7 * R(5, 30) / 7 * s * 2 / 2, h = m * 7 / s; return { q: `Seked ${F(s)} palmos e meia base de ${F(m)} côvados. Qual a altura?`, a: h, tol: 0.05, exp: `a = ${F(m)} × 7 ÷ ${F(s)} = ${F(h)}.` };
        },
        12: () => {
          if (R(0, 1)) { const a = R(2, 10), t = R(0, a), h = 3 * R(1, 5); return { q: `Tronco de pirâmide: base ${a}, topo ${t}, altura ${h}. Volume?`, a: h / 3 * (a * a + a * t + t * t), exp: `${h} ÷ 3 × (${a * a} + ${a * t} + ${t * t}) = ${h / 3} × ${a * a + a * t + t * t} = ${h / 3 * (a * a + a * t + t * t)}.` }; }
          const d = 9 * R(1, 2), h = R(2, 12); return { q: `Celeiro de diâmetro ${d} e altura ${h}, pela regra do escriba. Volume em côvados cúbicos?`, a: (d * 8 / 9) ** 2 * h, exp: `(${d * 8 / 9})² = ${(d * 8 / 9) ** 2}; × ${h} = ${(d * 8 / 9) ** 2 * h}.` };
        },
        13: () => {
          const t = R(0, 1);
          if (t == 0) { const n = 4 * R(2, 100); return { q: `Sem ano bissexto, quantos dias o calendário egípcio atrasa em <b>${n}</b> anos?`, a: n / 4, exp: `${n} × ¼ = ${n / 4}.` }; }
          const h = P([10, 10.5, 11, 12, 13, 13.5, 14]); return { q: `Uma noite tem ${F(h, 1)} horas das nossas. Quantos minutos dura cada uma das 12 horas egípcias dessa noite?`, a: h * 60 / 12, tol: 0.01, exp: `${F(h, 1)} × 60 ÷ 12 = ${F(h * 5, 1)} min.` };
        },
      },
    },
    civ2: {
      T: ['Contar até 60 nas mãos', 'A base 60', 'Horas, minutos e graus', 'O siclo, a mina e o talento', 'A tábua de inversos', 'Os juros', 'A raiz de 2', 'Achar a raiz pela média', 'A Plimpton 322', 'O quadrado e o lado', 'O círculo', 'Os canais', 'Os astrônomos'],
      G: {
        1: () => {
          const n = R(13, 59), d = Math.floor(n / 12), f = n % 12;
          return R(0, 1) ? { q: `Contando nas falanges, quantos dedos da outra mão estão levantados quando se chega a <b>${n}</b>?`, a: d, exp: `${n} = ${d} × 12 + ${f}. São ${d} dedos levantados.` }
            : { q: `Contando nas falanges, quantas falanges o polegar já marcou na volta atual quando se chega a <b>${n}</b>?`, a: f, exp: `${n} = ${d} × 12 + ${f}. Faltam as ${f} falanges da volta atual.` };
        },
        2: () => {
          if (R(0, 1)) { const a = R(1, 59), b = R(0, 59), c = R(0, 59); return { q: `Quanto vale <b>${a},${b},${c}</b> em base 60?`, a: a * 3600 + b * 60 + c, exp: `${a} × 3.600 + ${b} × 60 + ${c} = ${a * 3600 + b * 60 + c}.` }; }
          const n = R(61, 3599), a = Math.floor(n / 60), b = n % 60; return { q: `Escreva <b>${n}</b> em base 60 como "a,b". Quanto vale <b>a</b>?`, a: a, exp: `${n} ÷ 60 = ${a}, resto ${b}: ${a},${b}.` };
        },
        3: () => {
          if (R(0, 1)) { const h = R(1, 9), m = R(1, 59); return { q: `Quantos minutos tem <b>${h} h ${m} min</b>?`, a: h * 60 + m, exp: `${h} × 60 + ${m} = ${h * 60 + m}.` }; }
          const g = R(1, 89), d = P([0.25, 0.5, 0.75, 0.1, 0.2, 0.4]); return { q: `Quantos minutos de arco há na parte decimal de <b>${F(g + d, 2)}°</b>?`, a: d * 60, tol: 0.01, exp: `${F(d, 2)} × 60 = ${F(d * 60, 1)}'. Então ${F(g + d, 2)}° = ${g}° ${F(d * 60, 1)}'.` };
        },
        4: () => {
          if (R(0, 1)) { const t = R(0, 1), m = R(1, 59), s = R(0, 59); return { q: `Quantos siclos há em ${t} talento, ${m} minas e ${s} siclos?`, a: t * 3600 + m * 60 + s, exp: `${t} × 3.600 + ${m} × 60 + ${s} = ${t * 3600 + m * 60 + s}.` }; }
          const s = R(10, 600); return { q: `Com 1 siclo ≈ 8,4 g, quantos gramas pesam <b>${s} siclos</b>?`, a: +(s * 8.4).toFixed(1), tol: 0.1, exp: `${s} × 8,4 = ${F(s * 8.4, 1)} g.` };
        },
        5: () => {
          const n = P([2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 30]), a = R(2, 60);
          return R(0, 1) ? { q: `Na tábua, 1/${n} = 0;x em base 60. Quanto vale <b>x</b>?`, a: 60 / n, exp: `60 ÷ ${n} = ${60 / n}: 1/${n} = 0;${60 / n}.` }
            : { q: `Divida ${a} por ${n} multiplicando pelo inverso. Quanto dá (em decimal)?`, a: a / n, tol: 0.01, exp: `${a} × 1/${n} = ${a} × ${60 / n}/60 = ${F(a / n, 3)}.` };
        },
        6: () => {
          const v = R(1, 10), t = P([10, 20, 25, 50]), n = R(2, 6);
          return R(0, 1) ? { q: `${v} mina(s) a ${t}% ao ano, juros simples, por ${n} anos. Quanto no fim (em minas)?`, a: v * (1 + t / 100 * n), tol: 0.01, exp: `${v} × (1 + ${t / 100} × ${n}) = ${F(v * (1 + t / 100 * n), 3)}.` }
            : { q: `${v} mina(s) a ${t}% ao ano, juros compostos, por ${n} anos. Quanto no fim (em minas)?`, a: +(v * (1 + t / 100) ** n).toFixed(3), tol: 0.01, exp: `${v} × ${F(1 + t / 100, 2)}<sup>${n}</sup> = ${F(v * (1 + t / 100) ** n, 3)}.` };
        },
        7: () => {
          const l = R(2, 60); return { q: `Pela tábua (√2 ≈ 1,414213), quanto mede a diagonal de um quadrado de lado <b>${l}</b>? (3 casas)`, a: +(l * 1.414213).toFixed(3), tol: 0.002, exp: `${l} × 1,414213 = ${F(l * 1.414213, 3)}.` };
        },
        8: () => {
          const N = R(2, 50), x = Math.max(1, Math.round(Math.sqrt(N))), y = (x + N / x) / 2;
          return { q: `Ache √${N} pelo método das médias partindo do lado ${x}. Qual é o lado depois de <b>um passo</b>? (4 casas)`, a: +y.toFixed(4), tol: 0.0002, exp: `(${x} + ${N} ÷ ${x}) ÷ 2 = (${x} + ${F(N / x, 4)}) ÷ 2 = ${F(y, 4)}.` };
        },
        9: () => {
          const k = R(1, 12), t = P([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29]]), i = R(0, 2), L = t.map(v => v * k);
          const q = i == 2 ? `Os catetos medem ${L[0]} e ${L[1]}. Quanto mede a diagonal?` : `A diagonal mede ${L[2]} e um cateto mede ${L[1 - i]}. Quanto mede o outro?`;
          return { q, a: L[i], exp: i == 2 ? `√(${L[0]}² + ${L[1]}²) = √${L[0] ** 2 + L[1] ** 2} = ${L[2]}.` : `√(${L[2]}² − ${L[1 - i]}²) = √${L[2] ** 2 - L[1 - i] ** 2} = ${L[i]}.` };
        },
        10: () => {
          const x = R(1, 15), b = 2 * R(1, 8), C = x * x + b * x;
          return { q: `Um quadrado de lado x mais ${b} lados somam ${C}: x² + ${b}x = ${C}. Complete o quadrado. Quanto vale x?`, a: x, exp: `Canto: (${b / 2})² = ${b * b / 4}. ${C} + ${b * b / 4} = ${C + b * b / 4} = ${x + b / 2}². x = ${x + b / 2} − ${b / 2} = ${x}.` };
        },
        11: () => {
          const C = 3 * R(2, 40);
          return R(0, 1) ? { q: `Pela regra do escriba (π = 3), qual é o diâmetro de um círculo de volta <b>${C}</b>?`, a: C / 3, exp: `${C} ÷ 3 = ${C / 3}.` }
            : { q: `Pela regra do escriba, qual é a área de um círculo de volta <b>${C}</b> (C² ÷ 12)?`, a: C * C / 12, exp: `${C}² ÷ 12 = ${C * C} ÷ 12 = ${C * C / 12}.` };
        },
        12: () => {
          const c = 10 * R(2, 20), l = R(1, 4), p = R(1, 3), t = P([1, 2, 3]), w = P([5, 10, 20]), V = c * l * p;
          return R(0, 1) ? { q: `Um canal de ${c} m × ${l} m × ${p} m. Quantos m³ de terra saem?`, a: V, exp: `${c} × ${l} × ${p} = ${V} m³.` }
            : { q: `Saem ${V} m³; cada trabalhador tira ${t} m³ por dia. Com ${w} trabalhadores, quantos dias?`, a: V / t / w, tol: 0.01, exp: `${V} ÷ ${t} = ${F(V / t, 2)} homens-dia; ÷ ${w} = ${F(V / t / w, 2)} dias.` };
        },
        13: () => {
          if (R(0, 1)) { const a = P([0.1, 0.15, 0.2, 0.25]), b = P([0.05, 0.1, 0.12]), d = 10 * R(2, 9); return { q: `A velocidade cai em linha reta de ${F(a, 2)} para ${F(b, 2)} grau por dia em ${d} dias. Quantos graus Júpiter anda?`, a: (a + b) / 2 * d, tol: 0.01, exp: `(${F(a, 2)} + ${F(b, 2)}) ÷ 2 × ${d} = ${F((a + b) / 2 * d, 2)} graus.` }; }
          const s = R(1, 5); return { q: `Um saros tem cerca de 6.585 dias. Quantos dias têm <b>${s}</b> saros?`, a: 6585 * s, tol: s, exp: `${s} × 6.585 = ${6585 * s} dias (≈ ${F(6585 * s / 365.25, 1)} anos).` };
        },
      },
    },
    civ3: {
      T: ['As cordas dos altares', 'O dobro da área', 'Do quadrado ao círculo', 'Pingala e as sílabas', 'A escada de Pingala', 'Os algarismos brâmanes', 'A posição e o zero', 'Os mercadores de Bakhshali', 'Aryabhata: π e senos', 'Somas de quadrados e cubos', 'O zero e os negativos', 'A equação do 2º grau', 'O quadrilátero inscrito'],
      G: {
        1: () => {
          const t = P([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]]), k = R(1, 4), [a, b, c] = t.map(x => x * k);
          return R(0, 1) ? { q: `Um triângulo com canto reto tem lados <b>${a}</b> e <b>${b}</b> junto do canto. Quanto mede o lado maior?`, a: c, exp: `${a}² + ${b}² = ${a * a} + ${b * b} = ${c * c} = ${c}².` }
            : { q: `Quantas partes tem a corda que faz o triângulo <b>${a}, ${b}, ${c}</b>?`, a: a + b + c, exp: `${a} + ${b} + ${c} = ${a + b + c}.` };
        },
        2: () => {
          const s = R(2, 12);
          return R(0, 1) ? { q: `Um altar quadrado tem lado <b>${s} m</b>. Qual a área do quadrado feito sobre a diagonal, em m²?`, a: 2 * s * s, exp: `Área do altar: ${s * s} m². Sobre a diagonal, o dobro: ${2 * s * s} m².` }
            : { q: `Um quadrado tem lado <b>${s}</b>. Quanto mede a diagonal? (use √2 ≈ 1,414; duas casas)`, a: s * 1.414, tol: 0.02, exp: `${s} × 1,414 = ${F(s * 1.414, 3)}.` };
        },
        3: () => {
          const a = 2 * R(1, 10), h = a / 2, d = a * Math.SQRT2 / 2, r = h + (d - h) / 3;
          return R(0, 1) ? { q: `Pela regra da corda, qual o raio do círculo para um quadrado de lado <b>${a}</b>? (duas casas)`, a: r, tol: 0.02, exp: `Meio lado ${h}; meia diagonal ${F(d, 3)}; sobra ${F(d - h, 3)}; raio = ${h} + ${F((d - h) / 3, 3)} = ${F(r, 3)}.` }
            : (() => { const D = 15 * R(1, 6); return { q: `Pela regra de 13/15, qual o lado do quadrado com a área do círculo de diâmetro <b>${D}</b>?`, a: 13 * D / 15, exp: `13/15 × ${D} = ${13 * D / 15}.` }; })();
        },
        4: () => {
          const n = R(2, 5), m = R(0, 2 ** n - 1); let s = ''; for (let i = 0; i < n; i++) s += ((m >> i) & 1) ? 'L' : 'G';
          return R(0, 1) ? { q: `Quantos ritmos tem um verso de <b>${n}</b> sílabas?`, a: 2 ** n, exp: `2 multiplicado ${n} vezes: ${2 ** n}.` }
            : { q: `Na lista de Pingala, em que posição fica o ritmo <b>${s}</b>? (a 1ª sílaba vale 1, a 2ª vale 2, a 3ª vale 4...)`, a: m + 1, exp: `Soma dos valores das sílabas L: ${m}; mais 1: ${m + 1}ª.` };
        },
        5: () => {
          const C = (n, k) => { let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return Math.round(r); };
          if (R(0, 1)) { const n = R(4, 8), k = R(1, n - 1); return { q: `Quantos versos de <b>${n}</b> sílabas têm exatamente <b>${k}</b> ${k == 1 ? 'leve' : 'leves'}?`, a: C(n, k), exp: `Linha ${n} da escada, posição ${k}: ${C(n, k)}.` }; }
          const f = [1, 2]; for (let i = 2; i < 12; i++) f.push(f[i - 1] + f[i - 2]); const t = R(3, 10);
          return { q: `Quantos ritmos (leve = 1 tempo, pesada = 2) cabem em <b>${t}</b> tempos?`, a: f[t - 1], exp: `1, 2, 3, 5, 8, ...: cada número é a soma dos dois anteriores. ${t} tempos: ${f[t - 1]}.` };
        },
        6: () => {
          const n = R(101, 9999), d = String(n).split('').filter(x => x != '0').length;
          return { q: `Quantos sinais brâmanes são usados para escrever <b>${n.toLocaleString('pt-BR')}</b>? (um sinal por casa que não é zero)`, a: d, exp: `Casas diferentes de zero em ${n}: ${d}.` };
        },
        7: () => {
          const d = [R(1, 9), R(0, 9), R(0, 9), R(0, 9)], i = R(0, 3), n = +d.join(''), v = d[i] * 10 ** (3 - i);
          return { q: `Em <b>${n.toLocaleString('pt-BR')}</b>, quanto vale o algarismo da casa ${['dos milhares', 'das centenas', 'das dezenas', 'das unidades'][i]}?`, a: v, exp: `${d[i]} × ${(10 ** (3 - i)).toLocaleString('pt-BR')} = ${v}.` };
        },
        8: () => {
          if (R(0, 1)) { const a = R(1, 6), d = R(1, 4), n = R(3, 7), T = n * a + d * n * (n - 1) / 2; return { q: `Um mercador anda ${a} léguas no 1º dia e ${d} a mais a cada dia. Quanto andou em <b>${n}</b> dias?`, a: T, exp: `Some ${Array.from({ length: n }, (_, k) => a + d * k).join(' + ')} = ${T}.` }; }
          const a = R(3, 12), r = R(1, 2 * a - 1), N = a * a + r, x1 = a + r / (2 * a);
          return { q: `Pela 1ª correção de Bakhshali, quanto dá a raiz de <b>${N}</b>? (comece com ${a}; três casas)`, a: x1, tol: 0.002, exp: `${a} + ${r} ÷ ${2 * a} = ${F(x1, 4)}.` };
        },
        9: () => {
          const DF = [225, 224, 222, 219, 215, 210, 205, 199, 191, 183, 174, 164, 154, 143, 131, 119, 106, 93, 79, 65, 51, 37, 22, 7];
          if (R(0, 1)) { const k = R(2, 6), s = DF.slice(0, k).reduce((a, b) => a + b, 0); return { q: `Some as <b>${k}</b> primeiras diferenças da tabela de Aryabhata (225, 224, 222, 219, 215, 210...).`, a: s, exp: `${DF.slice(0, k).join(' + ')} = ${s}.` }; }
          const D = R(2, 50); return { q: `Com o π de Aryabhata (3,1416), qual o comprimento de um círculo de diâmetro <b>${D}</b>? (duas casas)`, a: D * 3.1416, tol: 0.01, exp: `${D} × 3,1416 = ${F(D * 3.1416, 4)}.` };
        },
        10: () => {
          const n = R(3, 12);
          return P([0, 1, 2]) == 0 ? { q: `Quanto dá 1 + 2 + ... + <b>${n}</b>?`, a: n * (n + 1) / 2, exp: `${n} × ${n + 1} ÷ 2 = ${n * (n + 1) / 2}.` }
            : R(0, 1) ? { q: `Quantos tijolos tem uma pilha de <b>${n}</b> camadas quadradas (1, 4, 9, ...)?`, a: n * (n + 1) * (2 * n + 1) / 6, exp: `${n} × ${n + 1} × ${2 * n + 1} ÷ 6 = ${n * (n + 1) * (2 * n + 1) / 6}.` }
              : { q: `Quanto dá 1 + 8 + 27 + ... até <b>${n}</b>³?`, a: (n * (n + 1) / 2) ** 2, exp: `(1 + ... + ${n})² = ${n * (n + 1) / 2}² = ${(n * (n + 1) / 2) ** 2}.` };
        },
        11: () => {
          if (R(0, 1)) { const a = R(-15, 15), b = R(-15, 15); return { q: `Quanto é <b>(${a}) + (${b})</b>?`, a: a + b, exp: `${a} + (${b}) = ${a + b}.` }; }
          const a = R(-9, 9), b = R(-9, 9); return { q: `Quanto é <b>(${a}) × (${b})</b>?`, a: a * b, exp: `Sinais: ${(a < 0) == (b < 0) ? 'iguais dão bem' : 'diferentes dão dívida'}. ${a} × ${b} = ${a * b}.` };
        },
        12: () => {
          const x = R(1, 12), b = R(1, 10), a = P([1, 1, 2, 3]), c = a * x * x + b * x;
          return { q: `Resolva <b>${a == 1 ? "" : a}x² + ${b == 1 ? "" : b}x = ${c}</b> pela regra de Brahmagupta.`, a: x, exp: `√(4 × ${a} × ${c} + ${b}²) = √${4 * a * c + b * b} = ${2 * a * x + b}; (${2 * a * x + b} − ${b}) ÷ ${2 * a} = ${x}.` };
        },
        13: () => {
          if (R(0, 1)) { const a = R(2, 12), b = R(2, 12); return { q: `Pela regra de Brahmagupta, qual a área do retângulo de lados <b>${a}</b> e <b>${b}</b>?`, a: a * b, exp: `s = ${a + b}; (s − ${a})(s − ${b})(s − ${a})(s − ${b}) = ${b * a * b * a}; √ = ${a * b}.` }; }
          const t = P([[3, 4, 5], [5, 5, 6], [13, 14, 15], [5, 12, 13], [6, 8, 10]]), s = (t[0] + t[1] + t[2]) / 2, A = Math.sqrt(s * (s - t[0]) * (s - t[1]) * (s - t[2]));
          return { q: `Pela fórmula de Heron, qual a área do triângulo <b>${t.join(', ')}</b>?`, a: A, exp: `s = ${s}; ${s} × ${s - t[0]} × ${s - t[1]} × ${s - t[2]} = ${A * A}; √ = ${A}.` };
        },
      },
    },
    civ4: {
      T: ['As varetas de contar', 'Vermelho e preto: os negativos', 'O quadrado Lo Shu', 'O livro em tiras de bambu', 'O gougu', 'Áreas de campos e frações', 'Trocas de grãos e proporções', 'Excesso e falta', 'Sistemas na tábua de varetas', 'O bambu quebrado', 'A ilha distante de Liu Hui', 'π e a fração 355/113', 'Os soldados de Sunzi'],
      G: {
        1: () => {
          const nv = d => d == 0 ? 0 : (d >= 6 ? d - 4 : d);
          if (R(0, 1)) { const n = R(10, 9999), t = String(n).split('').reduce((a, d) => a + nv(+d), 0); return { q: `Quantas varetas são usadas para escrever <b>${n.toLocaleString('pt-BR')}</b> na tábua?`, a: t, exp: `De 1 a 5, uma vareta por unidade; de 6 a 9, uma vareta de 5 mais as que faltam. ${String(n).split('').map(d => d + ': ' + nv(+d)).join('; ')}. Total: ${t}.` }; }
          const m = R(1, 9), c = R(0, 9), d = R(0, 9), u = R(1, 9), n = m * 1000 + c * 100 + d * 10 + u;
          return { q: `Na tábua, da esquerda para a direita: milhares = ${m}, centenas = ${c || 'casa vazia'}, dezenas = ${d || 'casa vazia'}, unidades = ${u}. Que número é?`, a: n, exp: `${m} × 1.000 + ${c} × 100 + ${d} × 10 + ${u} = ${n.toLocaleString('pt-BR')}.` };
        },
        2: () => {
          const a = R(-15, 15), b = R(-15, 15), op = R(0, 1), r = op ? a + b : a - b, s = v => v < 0 ? `(${v})` : v;
          return { q: `Calcule <b>${s(a)} ${op ? '+' : '−'} ${s(b)}</b> (vermelho = positivo, preto = negativo).`, a: r, exp: op ? `Junte as varetas: os pares de vermelha e preta somem. Resultado: ${r}.` : `Tirar ${s(b)} é o mesmo que somar ${s(-b)}: ${s(a)} + ${s(-b)} = ${r}.` };
        },
        3: () => {
          const k = R(0, 12), m = R(1, 5);
          return R(0, 1) ? { q: `Somando <b>${k}</b> a todas as casas do Lo Shu, quanto passa a dar cada linha?`, a: 15 + 3 * k, exp: `Cada linha tem 3 casas: 15 + 3 × ${k} = ${15 + 3 * k}.` }
            : { q: `Multiplicando todas as casas do Lo Shu por <b>${m}</b> e depois somando <b>${k}</b>, quanto vale o número do meio?`, a: 5 * m + k, exp: `O meio é 5: 5 × ${m} + ${k} = ${5 * m + k}.` };
        },
        4: () => {
          const b = R(2, 9), d = R(2, 9), a = R(1, b - 1), c = R(1, d - 1), N = a * d + c * b, D = b * d;
          if (R(0, 1)) return { q: `Calcule <b>${a}/${b} + ${c}/${d}</b> e dê o resultado em decimal (duas casas).`, a: N / D, tol: 0.011, exp: `${a}/${b} = ${a * d}/${D} e ${c}/${d} = ${c * b}/${D}. Soma: ${N}/${D} ≈ ${F(N / D, 3)}.` };
          const dm = R(2, 30); return { q: `Com π = 3, como no livro de bambu, qual o comprimento de um círculo de diâmetro <b>${dm}</b>?`, a: 3 * dm, exp: `3 × ${dm} = ${3 * dm}.` };
        },
        5: () => {
          const t = P([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29]]), k = R(1, 4), [a, b, c] = t.map(x => x * k);
          if (R(0, 1)) return { q: `Um gougu tem gou <b>${a}</b> e gu <b>${b}</b>. Quanto mede a xian?`, a: c, exp: `${a}² + ${b}² = ${a * a} + ${b * b} = ${c * c}; xian = ${c}.` };
          const m = R(2, 8), h = R(1, m - 1), x = (m * m - h * h) / (2 * h);
          return { q: `Um lago quadrado tem lado <b>${2 * m}</b> chi; o junco do meio passa <b>${h}</b> chi acima da água e, puxado até a margem, encosta na superfície. Qual a profundidade? (duas casas)`, a: x, tol: 0.011, exp: `x² + ${m}² = (x + ${h})², então ${2 * h}x = ${m * m} − ${h * h} = ${m * m - h * h} e x = ${F(x, 3)}.` };
        },
        6: () => {
          if (R(0, 1)) { const w = R(4, 40), h = R(4, 40); return { q: `Um campo tem <b>${w}</b> por <b>${h}</b> bu. Quantos mu? (1 mu = 240 bu²; duas casas)`, a: w * h / 240, tol: 0.011, exp: `${w} × ${h} = ${w * h} bu²; ${w * h} ÷ 240 = ${F(w * h / 240, 3)} mu.` }; }
          const g = R(2, 15); let p = R(1, 9), q = R(p + 1, 13); while ((() => { let x = p, y = q; while (y) [x, y] = [y, x % y]; return x; })() != 1) { p = R(1, 9); q = R(p + 1, 13); }
          return { q: `Tirando o menor do maior até ficarem iguais, ${p * g}/${q * g} fica igual a que número no fim?`, a: g, exp: `O número que sobra é o MDC: ${g}. Então ${p * g}/${q * g} = ${p}/${q}.` };
        },
        7: () => {
          const N = ['painço', 'descascado', 'bem limpo', 'fino'], T = [50, 30, 27, 24], i = R(0, 3); let j = R(0, 3); while (j == i) j = R(0, 3); const q = 10 * R(1, 10), r = q * T[j] / T[i];
          return { q: `${q} sheng de <b>${N[i]}</b> (taxa ${T[i]}) dão quantos sheng de <b>${N[j]}</b> (taxa ${T[j]})? (duas casas)`, a: r, tol: 0.011, exp: `${q} × ${T[j]} ÷ ${T[i]} = ${q * T[j]} ÷ ${T[i]} = ${F(r, 3)}.` };
        },
        8: () => {
          const n = R(3, 15), a = R(5, 12), b = R(2, a - 1), P0 = n * R(b, a) + R(-2, 2), Pz = Math.min(n * a - 1, Math.max(n * b + 1, P0)), e = n * a - Pz, f = Pz - n * b, pede = R(0, 1);
          return { q: `Se cada um dá <b>${a}</b>, sobram <b>${e}</b>; se cada um dá <b>${b}</b>, faltam <b>${f}</b>. ${pede ? 'Qual o preço?' : 'Quantas pessoas?'}`, a: pede ? Pz : n, exp: `Pessoas: (${e} + ${f}) ÷ (${a} − ${b}) = ${n}. Preço: ${n} × ${a} − ${e} = ${Pz}.` };
        },
        9: () => {
          const x = R(1, 9), y = R(1, 9), a = R(1, 4), b = R(1, 4), c = R(1, 4), d = R(1, 4); if (a * d == b * c) return { q: `Resolva x + y = ${x + y} e x − y = ${x - y}. Quanto vale x?`, a: x, exp: `Somando as duas: 2x = ${2 * x}, x = ${x}.` };
          const pede = R(0, 1);
          return { q: `${a} feixes bons e ${b} médios rendem <b>${a * x + b * y}</b> dou; ${c} bons e ${d} médios rendem <b>${c * x + d * y}</b> dou. Quanto rende um feixe ${pede ? 'bom' : 'médio'}?`, a: pede ? x : y, exp: `Multiplicando e tirando uma coluna da outra: bom = ${x}, médio = ${y}. Confira: ${a} × ${x} + ${b} × ${y} = ${a * x + b * y}.` };
        },
        10: () => {
          const a = R(5, 30), d = R(1, a - 1), x = (a * a - d * d) / (2 * a);
          return { q: `Um bambu de <b>${a}</b> chi quebra e a ponta toca o chão a <b>${d}</b> chi do pé. A que altura quebrou? (duas casas)`, a: x, tol: 0.011, exp: `x² + ${d}² = (${a} − x)², então ${2 * a}x = ${a * a} − ${d * d} = ${a * a - d * d} e x = ${F(x, 3)}.` };
        },
        11: () => {
          const h = R(2, 6), d = 10 * R(5, 50), r1 = R(3, 20), df = P([1, 2, 4, 5]), r2 = r1 + df, H = h * d / df + h, D = r1 * d / df, pede = R(0, 1);
          return { q: `Estacas de <b>${h} m</b>, a <b>${d} m</b> uma da outra; recuos de <b>${r1} m</b> e <b>${r2} m</b>. ${pede ? 'Qual a altura do morro?' : 'Qual a distância da estaca da frente ao morro?'} (duas casas)`, a: pede ? H : D, tol: 0.011, exp: `Diferença dos recuos: ${df}. Altura = ${h} × ${d} ÷ ${df} + ${h} = ${F(H, 2)}. Distância = ${r1} × ${d} ÷ ${df} = ${F(D, 2)}.` };
        },
        12: () => {
          const dm = R(2, 50), pp = P([[3, '3'], [22 / 7, '22/7'], [355 / 113, '355/113']]);
          if (R(0, 1)) { const k = R(1, 6), n = 6 * 2 ** k; return { q: `Liu Hui começa no hexágono e dobra os lados <b>${k}</b> vez(es). Com quantos lados fica o polígono?`, a: n, exp: `6 × 2${k > 1 ? ' × 2'.repeat(k - 1) : ''} = ${n}.` }; }
          return { q: `Com π = <b>${pp[1]}</b>, qual o comprimento de um círculo de diâmetro <b>${dm}</b>? (duas casas)`, a: pp[0] * dm, tol: 0.011, exp: `${pp[1]} × ${dm} ≈ ${F(pp[0] * dm, 3)}.` };
        },
        13: () => {
          const n = R(1, 104), r = [n % 3, n % 5, n % 7];
          if (R(0, 1)) return { q: `Qual o menor número que deixa resto <b>${r[0]}</b> na divisão por 3, <b>${r[1]}</b> por 5 e <b>${r[2]}</b> por 7?`, a: n, exp: `Regra de Sunzi: ${r[0]} × 70 + ${r[1]} × 21 + ${r[2]} × 15 = ${70 * r[0] + 21 * r[1] + 15 * r[2]}; tirando 105 quantas vezes der: ${n}.` };
          const m = P([3, 4, 5, 6, 7, 8, 9, 11]), N2 = R(20, 300); return { q: `${N2} soldados em filas de <b>${m}</b>: quantos sobram?`, a: N2 % m, exp: `${N2} = ${Math.floor(N2 / m)} × ${m} + ${N2 % m}.` };
        },
      },
    },
    civ5: {
      T: ['Números escritos com letras', 'Tales e a sombra', 'Números triangulares e quadrados', 'O teorema de Pitágoras', 'A música das razões', 'A crise da raiz de 2', 'Aquiles e a tartaruga', 'Os três problemas impossíveis', 'Os cinco sólidos de Platão', 'Eudoxo e a exaustão', 'Euclides e as poucas regras', 'Os primos e o MDC'],
      G: {
        1: () => {
          const J = [['', 'Α', 'Β', 'Γ', 'Δ', 'Ε', 'Ϛ', 'Ζ', 'Η', 'Θ'], ['', 'Ι', 'Κ', 'Λ', 'Μ', 'Ν', 'Ξ', 'Ο', 'Π', 'Ϟ'], ['', 'Ρ', 'Σ', 'Τ', 'Υ', 'Φ', 'Χ', 'Ψ', 'Ω', 'Ϡ']];
          const c = R(0, 9), d = R(0, 9), u = R(1, 9), n = c * 100 + d * 10 + u, w = J[2][c] + J[1][d] + J[0][u];
          if (R(0, 1)) return { q: `No sistema jônico (Α = 1, Ι = 10, Ρ = 100...), as letras <b>${w}</b> valem quanto? Use a tabela do livro.`, a: n, exp: `${[c * 100, d * 10, u].filter(x => x).join(' + ')} = ${n}.` };
          const at = v => { let k = 0; for (const p of [100, 10, 1]) { let q = Math.floor(v / p); v %= p; if (q >= 5) { k++; q -= 5; } k += q; } return k; };
          return { q: `Quantos símbolos o sistema ático usa para escrever <b>${n}</b>? (50 e 500 têm sinal próprio)`, a: at(n), exp: `Cada casa: algarismo até 4 = tantos sinais; de 5 a 9 = 1 sinal de cinco + o que passa de 5. Total: ${at(n)}.` };
        },
        2: () => {
          const v = P([1, 1.5, 2]), sv = R(4, 30) / 10, sp = R(20, 200), h = v * sp / sv;
          return { q: `Uma vara de <b>${F(v, 1)} m</b> faz sombra de <b>${F(sv, 1)} m</b>. Na mesma hora, a sombra total de uma torre mede <b>${sp} m</b>. Qual a altura da torre? (uma casa)`, a: h, tol: 0.06, exp: `Razão: ${F(v, 1)} ÷ ${F(sv, 1)}. Altura = ${sp} × ${F(v, 1)} ÷ ${F(sv, 1)} ≈ ${F(h, 1)} m.` };
        },
        3: () => {
          const n = R(3, 40), t = R(0, 2);
          if (t == 0) return { q: `Quanto é o <b>${n}º</b> número triangular (1 + 2 + ... + ${n})?`, a: n * (n + 1) / 2, exp: `${n} × ${n + 1} ÷ 2 = ${n * (n + 1) / 2}.` };
          if (t == 1) return { q: `Some os <b>${n}</b> primeiros ímpares (1 + 3 + 5 + ...).`, a: n * n, exp: `A soma dos ${n} primeiros ímpares é ${n}² = ${n * n}.` };
          return { q: `Somando o ${n}º triangular com o ${n - 1}º, que número aparece?`, a: n * n, exp: `${n * (n + 1) / 2} + ${(n - 1) * n / 2} = ${n * n} = ${n}².` };
        },
        4: () => {
          const t = P([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29]]), k = R(1, 5), [a, b, c] = t.map(x => x * k);
          if (R(0, 1)) return { q: `Os catetos medem <b>${a}</b> e <b>${b}</b>. Quanto mede a hipotenusa?`, a: c, exp: `${a}² + ${b}² = ${a * a} + ${b * b} = ${c * c}; hipotenusa = ${c}.` };
          const o = 2 * R(1, 15) + 1; return { q: `Pela receita dos pitagóricos, com o ímpar <b>${o}</b>, qual é a hipotenusa? ((${o}² + 1) ÷ 2)`, a: (o * o + 1) / 2, exp: `(${o * o} + 1) ÷ 2 = ${(o * o + 1) / 2}. O outro cateto é ${(o * o - 1) / 2}.` };
        },
        5: () => {
          const L = 12 * R(3, 10), r = P([[1, 2, 'oitava'], [2, 3, 'quinta'], [3, 4, 'quarta'], [8, 9, 'tom']]);
          return { q: `Uma corda mede <b>${L} cm</b>. Que comprimento deve vibrar para dar a <b>${r[2]}</b> acima (fração ${r[0]}/${r[1]})?`, a: L * r[0] / r[1], tol: 0.01, exp: `${L} × ${r[0]} ÷ ${r[1]} = ${F(L * r[0] / r[1], 2)} cm.` };
        },
        6: () => {
          let l = 1, g = 1; const k = R(2, 6); for (let i = 0; i < k; i++) [l, g] = [l + g, 2 * l + g];
          if (R(0, 1)) return { q: `Na sequência do lado e da diagonal (1 e 1; 2 e 3; 5 e 7...), o lado vale <b>${l}</b>. Quanto vale a diagonal?`, a: g, exp: `Cada passo: lado novo = lado + diagonal; diagonal nova = 2 × lado + diagonal. Com lado ${l}, a diagonal é ${g}; ${g}² − 2 × ${l}² = ${g * g - 2 * l * l}.` };
          const d = R(2, 60), n = Math.round(d * Math.SQRT2); return { q: `Com denominador <b>${d}</b>, qual numerador deixa a fração mais perto de √2 ≈ 1,4142?`, a: n, exp: `${d} × 1,4142 ≈ ${F(d * Math.SQRT2, 2)}; o inteiro mais perto é ${n}. (${n}/${d})² = ${F(n * n / (d * d), 4)}, que não é 2.` };
        },
        7: () => {
          const v = 10 * R(1, 20), k = R(2, 10), e = v * k / (k - 1);
          return { q: `A tartaruga sai <b>${v} m</b> na frente, e Aquiles é <b>${k}</b> vezes mais rápido. A quantos metros da largada de Aquiles ele a alcança? (duas casas)`, a: e, tol: 0.011, exp: `${v} + ${v}/${k} + ... = ${v} ÷ (1 − 1/${k}) = ${F(e, 3)} m.` };
        },
        8: () => {
          if (R(0, 1)) { const s = R(2, 9); return { q: `Um cubo tem lado <b>${s}</b>. Dobrando o lado, o volume fica quantas vezes maior?`, a: 8, exp: `(${2 * s})³ = ${8 * s ** 3} e ${s}³ = ${s ** 3}: 8 vezes. Dobrar o lado não dobra o volume.` }; }
          const r = 2 * R(1, 10); return { q: `Na lúnula de Hipócrates, o círculo grande tem raio <b>${r}</b>. Qual a área da lúnula (= triângulo AOC)?`, a: r * r / 2, exp: `Triângulo AOC: ${r} × ${r} ÷ 2 = ${r * r / 2}.` };
        },
        9: () => {
          const S = P([['tetraedro', 4, 6, 4], ['cubo', 8, 12, 6], ['octaedro', 6, 12, 8], ['dodecaedro', 20, 30, 12], ['icosaedro', 12, 30, 20]]), t = R(0, 1);
          return t ? { q: `O <b>${S[0]}</b> tem ${S[1]} vértices e ${S[3]} faces. Quantas arestas? (V − A + F = 2)`, a: S[2], exp: `${S[1]} − A + ${S[3]} = 2, então A = ${S[2]}.` }
            : { q: `O <b>${S[0]}</b> tem ${S[2]} arestas e ${S[3]} faces. Quantos vértices?`, a: S[1], exp: `V − ${S[2]} + ${S[3]} = 2, então V = ${S[1]}.` };
        },
        10: () => {
          if (R(0, 1)) { const a = R(2, 9), b = R(2, 9); return { q: `Dois círculos têm diâmetros ${a} e ${b * a}. A área do maior é quantas vezes a do menor?`, a: b * b, exp: `Diâmetros na razão ${b}: áreas na razão ${b}² = ${b * b}.` }; }
          const l = R(2, 10), h = 3 * R(1, 6); return { q: `Uma pirâmide de base quadrada de lado <b>${l}</b> e altura <b>${h}</b> tem que volume?`, a: l * l * h / 3, exp: `Prisma: ${l} × ${l} × ${h} = ${l * l * h}; pirâmide = 1/3 disso = ${l * l * h / 3}.` };
        },
        11: () => {
          if (R(0, 1)) { const a = R(20, 120), b = R(20, 150 - a); return { q: `Um triângulo tem ângulos de <b>${a}°</b> e <b>${b}°</b>. Quanto mede o terceiro?`, a: 180 - a - b, exp: `180 − ${a} − ${b} = ${180 - a - b}°.` }; }
          const n = R(5, 12); return { q: `Quanto dá a soma dos ângulos internos de um polígono de <b>${n}</b> lados?`, a: (n - 2) * 180, exp: `Ele se divide em ${n - 2} triângulos: ${n - 2} × 180° = ${(n - 2) * 180}°.` };
        },
        12: () => {
          const g = R(2, 15); let p = R(1, 12), q = R(1, 12); while ((() => { let x = p, y = q; while (y) [x, y] = [y, x % y]; return x; })() != 1) { p = R(1, 12); q = R(1, 12); }
          if (R(0, 1)) return { q: `Qual o MDC de <b>${p * g}</b> e <b>${q * g}</b>? (tire o menor do maior até ficarem iguais)`, a: g, exp: `Tirando o menor do maior, as barras ficam iguais em ${g}. MDC = ${g}.` };
          const k = R(2, 5), Ps = [2, 3, 5, 7, 11].slice(0, k), N = Ps.reduce((a, b) => a * b, 1) + 1;
          return { q: `Calcule <b>${Ps.join(' × ')} + 1</b>.`, a: N, exp: `${Ps.join(' × ')} = ${N - 1}; mais 1 dá ${N}. Dividido por ${Ps.join(', ')} sobra sempre 1.` };
        },
      },
    },
    civ6: {
      T: ['O crivo de Eratóstenes', 'O π de Arquimedes', 'A coroa e a densidade', 'A alavanca', 'O contador de areia', 'A área da parábola', 'A esfera e o cilindro', 'Apolônio e as cônicas', 'Hiparco e as cordas', 'O mecanismo de Anticítera', 'Heron: área e raízes', 'Ptolomeu e o Almagesto', 'Diofanto e o enigma', 'Hipátia'],
      G: {
        1: () => {
          const N = P([30, 50, 100, 150, 200]), pr = []; for (let n = 2; n <= N; n++) { let ok = true; for (const p of pr) if (n % p == 0) { ok = false; break; } if (ok) pr.push(n); }
          if (R(0, 1)) return { q: `No crivo até <b>${N}</b>, qual é o maior primo cujos múltiplos ainda é preciso riscar? (o quadrado dele não passa de ${N})`, a: pr.filter(p => p * p <= N).pop(), exp: `${pr.filter(p => p * p <= N).pop()}² = ${pr.filter(p => p * p <= N).pop() ** 2} ≤ ${N}; o primo seguinte ao quadrado já passa de ${N}.` };
          return { q: `Quantos números primos há de 1 até <b>${N}</b>?`, a: pr.length, exp: `Depois de riscar os múltiplos, sobram ${pr.length} primos: ${pr.slice(0, 8).join(', ')}...` };
        },
        2: () => {
          const d = 7 * R(1, 20); if (R(0, 1)) return { q: `Com π ≈ 22/7, quanto mede a volta de um círculo de diâmetro <b>${d}</b>?`, a: 22 * d / 7, exp: `${d} × 22 ÷ 7 = ${22 * d / 7}.` };
          const n = P([6, 12, 24, 48, 96]), p = n * Math.sin(Math.PI / n); return { q: `Um polígono de <b>${n}</b> lados está dentro de um círculo de diâmetro 1. Qual o perímetro? (quatro casas)`, a: p, tol: 0.0002, exp: `Perímetro = ${n} × sen(180°/${n}) ≈ ${F(p, 4)}, um pouco menos que π.` };
        },
        3: () => {
          const m = 100 * R(2, 20), v = R(20, 120);
          if (R(0, 1)) return { q: `Um objeto de <b>${m} g</b> tem volume de <b>${v} cm³</b>. Qual a densidade, em g/cm³? (duas casas)`, a: m / v, tol: 0.006, exp: `${m} ÷ ${v} ≈ ${F(m / v, 2)} g/cm³. O ouro tem 19,3.` };
          return { q: `Qual o volume, em cm³, de <b>${m} g</b> de ouro puro (19,3 g/cm³)? (uma casa)`, a: m / 19.3, tol: 0.06, exp: `${m} ÷ 19,3 ≈ ${F(m / 19.3, 1)} cm³.` };
        },
        4: () => {
          const p1 = R(2, 40), d1 = R(1, 10), p2 = P([1, 2, 4, 5, 10].filter(x => (p1 * d1) % x == 0));
          return { q: `Na alavanca, <b>${p1} kg</b> estão a <b>${d1} m</b> do apoio. A que distância deve ficar um peso de <b>${p2} kg</b> do outro lado para equilibrar?`, a: p1 * d1 / p2, exp: `${p1} × ${d1} = ${p1 * d1}; ${p1 * d1} ÷ ${p2} = ${p1 * d1 / p2} m.` };
        },
        5: () => {
          const a = R(2, 9), b = R(2, 9), e1 = R(2, 12), e2 = R(2, 12);
          if (R(0, 1)) return { q: `Quanto é 10<sup>${e1}</sup> × 10<sup>${e2}</sup>? Responda só o expoente.`, a: e1 + e2, exp: `Multiplicar potências de 10 é somar os expoentes: ${e1} + ${e2} = ${e1 + e2}.` };
          return { q: `Um balde tem ${a} × 10<sup>${e1}</sup> grãos. Quantos grãos têm ${b} × 10<sup>${e2}</sup> baldes? Responda o expoente de 10 depois de escrever o número como (algo entre 1 e 10) × 10<sup>n</sup>.`, a: e1 + e2 + (a * b >= 10 ? 1 : 0), exp: `${a} × ${b} = ${a * b}; ${a * b} × 10^${e1 + e2} = ${F(a * b / (a * b >= 10 ? 10 : 1), 1)} × 10^${e1 + e2 + (a * b >= 10 ? 1 : 0)}.` };
        },
        6: () => {
          const b = R(2, 20), h = 3 * R(1, 10);
          if (R(0, 1)) return { q: `Um arco de parábola tem largura <b>${b}</b> e altura <b>${h}</b>. Qual a área dentro do arco?`, a: 2 * b * h / 3, tol: 0.01, exp: `Triângulo: ${b} × ${h} ÷ 2 = ${b * h / 2}. Parábola = 4/3 disso = ${F(2 * b * h / 3, 2)}.` };
          const k = R(1, 6); let s = 1, t = 1; for (let i = 0; i < k; i++) { t /= 4; s += t; } return { q: `Na soma de Arquimedes 1 + 1/4 + 1/16 + ..., quanto dá com <b>${k + 1}</b> parcelas? (quatro casas)`, a: s, tol: 0.0002, exp: `Soma ≈ ${F(s, 4)}; com infinitas parcelas chega a 4/3 ≈ 1,3333.` };
        },
        7: () => {
          const r = R(1, 10), t = R(0, 2), Vc = Math.PI * r * r * 2 * r;
          if (t == 0) return { q: `Uma esfera tem raio <b>${r}</b>. Qual o volume? (π ≈ 3,14; uma casa)`, a: 4 / 3 * 3.14 * r ** 3, tol: 0.06, exp: `4/3 × 3,14 × ${r}³ = ${F(4 / 3 * 3.14 * r ** 3, 1)}.` };
          if (t == 1) return { q: `O cilindro que abraça uma esfera tem volume <b>${F(Vc * 3.14 / Math.PI, 1)}</b>. Qual o volume da esfera? (uma casa)`, a: Vc * 3.14 / Math.PI * 2 / 3, tol: 0.06, exp: `Esfera = 2/3 do cilindro = ${F(Vc * 3.14 / Math.PI * 2 / 3, 1)}.` };
          return { q: `Qual a superfície de uma esfera de raio <b>${r}</b>? (π ≈ 3,14; uma casa)`, a: 4 * 3.14 * r * r, tol: 0.06, exp: `4 × 3,14 × ${r}² = ${F(4 * 3.14 * r * r, 1)}.` };
        },
        8: () => {
          const [c, b, a] = P([[3, 4, 5], [5, 12, 13], [8, 15, 17], [6, 8, 10], [9, 12, 15]]);
          if (R(0, 1)) return { q: `Uma elipse tem largura <b>${2 * a}</b> e altura <b>${2 * b}</b>. A que distância do centro ficam os pregos (focos)?`, a: c, exp: `a = ${a}, b = ${b}; c² = ${a}² − ${b}² = ${c * c}; c = ${c}.` };
          return { q: `Os pregos estão a <b>${c}</b> do centro e o barbante (d1 + d2) mede <b>${2 * a}</b>. Qual a altura da elipse?`, a: 2 * b, exp: `a = ${a}; b² = ${a}² − ${c}² = ${b * b}; b = ${b}; altura = ${2 * b}.` };
        },
        9: () => {
          const A = P([30, 60, 90, 120, 180]), r = P([60, 10, 30]), cr = 2 * r * Math.sin(A * Math.PI / 360);
          return { q: `Qual a corda de um ângulo de <b>${A}°</b> num círculo de raio <b>${r}</b>? (duas casas)`, a: cr, tol: 0.011, exp: `Corda = 2 × raio × sen(metade do ângulo) = 2 × ${r} × sen ${A / 2}° ≈ ${F(cr, 2)}.` };
        },
        10: () => {
          const a = R(10, 80), b = R(6, 60); let x = a, y = b; while (y) [x, y] = [y, x % y]; const m = a * b / x;
          if (R(0, 1)) return { q: `Uma roda de <b>${a}</b> dentes gira uma de <b>${b}</b>. Uma volta da grande dá quantas voltas da pequena? (duas casas)`, a: a / b, tol: 0.006, exp: `${a} ÷ ${b} ≈ ${F(a / b, 2)} voltas.` };
          return { q: `Rodas de <b>${a}</b> e <b>${b}</b> dentes: depois de quantos dentes as marcas voltam juntas?`, a: m, exp: `MMC(${a}, ${b}) = ${a} × ${b} ÷ ${x} = ${m}.` };
        },
        11: () => {
          const T = P([[13, 14, 15], [5, 5, 6], [5, 5, 8], [6, 8, 10], [10, 13, 13], [9, 10, 17], [7, 15, 20], [3, 4, 5]]), k = R(1, 3), [a, b, c] = T.map(v => v * k), s = (a + b + c) / 2;
          if (R(0, 1)) return { q: `Pela fórmula de Heron, qual a área do triângulo de lados <b>${a}, ${b} e ${c}</b>?`, a: Math.sqrt(s * (s - a) * (s - b) * (s - c)), tol: 0.01, exp: `s = ${s}; ${s} × ${s - a} × ${s - b} × ${s - c} = ${s * (s - a) * (s - b) * (s - c)}; raiz = ${F(Math.sqrt(s * (s - a) * (s - b) * (s - c)), 2)}.` };
          const n = R(5, 900), g = Math.max(1, Math.round(Math.sqrt(n))), g1 = (g + n / g) / 2; return { q: `Para achar √${n}, Heron chuta ${g}. Qual o próximo valor (média de ${g} e ${n} ÷ ${g})? (quatro casas)`, a: g1, tol: 0.0002, exp: `(${g} + ${F(n / g, 4)}) ÷ 2 ≈ ${F(g1, 4)}.` };
        },
        12: () => {
          const [a, b] = P([[3, 4], [5, 12], [6, 8], [8, 15], [7, 24]]); const c = Math.hypot(a, b);
          if (R(0, 1)) return { q: `Um retângulo de lados <b>${a}</b> e <b>${b}</b> está inscrito num círculo. Pelo teorema de Ptolomeu, diagonal × diagonal = ${a}² + ${b}². Quanto mede a diagonal?`, a: c, exp: `d × d = ${a * a} + ${b * b} = ${c * c}; d = ${c}.` };
          const A = R(1, 89); return { q: `A corda de ${A}° é 120 × sen(${A / 2}°). Quanto ela vale, num círculo de raio 60? (duas casas)`, a: 120 * Math.sin(A * Math.PI / 360), tol: 0.011, exp: `120 × sen ${A / 2}° ≈ ${F(120 * Math.sin(A * Math.PI / 360), 2)}.` };
        },
        13: () => {
          const s = 2 * R(20, 100), d = 2 * R(2, s / 2 - 2);
          if (R(0, 1)) return { q: `Dividir <b>${s}</b> em dois números cuja diferença seja <b>${d}</b>. Qual é o maior?`, a: (s + d) / 2, exp: `Menor = x, maior = x + ${d}. 2x + ${d} = ${s}; x = ${(s - d) / 2}; maior = ${(s + d) / 2}.` };
          const m = R(2, 6), x = R(3, 40); return { q: `Dividir <b>${(m + 1) * x}</b> em dois números em que o maior é <b>${m}</b> vezes o menor. Qual é o menor?`, a: x, exp: `Menor = x, maior = ${m}x. ${m + 1}x = ${(m + 1) * x}; x = ${x}.` };
        },
        14: () => {
          const n = P([2, 3, 4, 5, 6, 8, 9, 10, 12, 15, 16, 20, 30]), v = 3600 / n, a = Math.floor(v / 60), b = v % 60;
          if (R(0, 1)) return { q: `Em base 60, 1/${n} = 0;${a},${F(b, 0)}. Quanto valem os <b>sexagésimos</b> (o primeiro número depois do ;)?`, a: a, exp: `60 ÷ ${n} = ${F(60 / n, 2)}: ${a} sexagésimos${b ? ` e ${F(b, 0)} de 3.600 avos` : ''}.` };
          const x = R(1, 9), y = R(0, 59), z = R(0, 59); return { q: `Quanto vale <b>${x};${y},${z}</b> em decimal? (quatro casas)`, a: x + y / 60 + z / 3600, tol: 0.0002, exp: `${x} + ${y}/60 + ${z}/3.600 ≈ ${F(x + y / 60 + z / 3600, 4)}.` };
        },
      },
    },
    civ7: {
      T: ['Os números romanos', 'O ábaco e as pedrinhas', 'A uncia', 'Denário, sestércio e asse', 'A centésima', 'A Lei Falcídia', 'Milhas e o medidor de caminho', 'A groma e as centúrias', 'O arco de meia-volta', 'O aqueduto', 'Vitrúvio e as proporções do corpo', 'O calendário juliano'],
      G: {
        1: () => {
          const rom = n => { let s = ''; for (const [v, l] of [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']]) while (n >= v) { s += l; n -= v; } return s; };
          const n = R(4, 3999); return { q: `Que número está escrito em <b>${rom(n)}</b>?`, a: n, exp: `Separando as ordens: ${rom(n)} = ${n}.` };
        },
        2: () => {
          const a = R(100, 4999), b = R(100, 4999);
          if (R(0, 1)) return { q: `No ábaco, some <b>${a}</b> e <b>${b}</b>.`, a: a + b, exp: `Casa por casa, das unidades aos milhares, com o "vai um": ${a} + ${b} = ${a + b}.` };
          const d = R(0, 9); return { q: `No ábaco romano, quantas contas são empurradas para o meio para mostrar o algarismo <b>${d}</b> numa casa? (a conta de cima vale 5)`, a: (d >= 5 ? 1 : 0) + d % 5, exp: d >= 5 ? `${d} = 5 + ${d - 5}: a conta de cima e ${d - 5} de baixo, ${1 + d - 5} contas.` : `${d} = ${d} contas de baixo.` };
        },
        3: () => {
          const N = ['', 'uncia', 'sextans', 'quadrans', 'triens', 'quincunx', 'semis', 'septunx', 'bes', 'dodrans', 'dextans', 'deunx'];
          const a = R(1, 6), b = R(1, 11 - a);
          if (R(0, 1)) return { q: `Quantas unciae (1/12) há em <b>${N[a]}</b> + <b>${N[b]}</b>?`, a: a + b, exp: `${N[a]} = ${a}/12 e ${N[b]} = ${b}/12; ${a} + ${b} = ${a + b} unciae (${N[a + b]}).` };
          return { q: `Quantos gramas pesa <b>${N[a + b]}</b> (${a + b}/12) de uma libra de 329 g? (uma casa)`, a: 329 * (a + b) / 12, tol: 0.06, exp: `329 ÷ 12 ≈ 27,42 g por uncia; 329 × ${a + b} ÷ 12 ≈ ${F(329 * (a + b) / 12, 1)} g.` };
        },
        4: () => {
          const v = R(17, 400);
          if (R(0, 1)) return { q: `Quantos asses valem <b>${Math.floor(v / 16)} denários e ${Math.floor(v % 16 / 4)} sestércios</b>? (1 denário = 4 sestércios; 1 sestércio = 4 asses)`, a: 16 * Math.floor(v / 16) + 4 * Math.floor(v % 16 / 4), exp: `${Math.floor(v / 16)} × 16 + ${Math.floor(v % 16 / 4)} × 4 = ${16 * Math.floor(v / 16) + 4 * Math.floor(v % 16 / 4)} asses.` };
          return { q: `Troque <b>${v} asses</b> pelo menor número de moedas. Quantos denários entram?`, a: Math.floor(v / 16), exp: `1 denário = 16 asses; ${v} ÷ 16 = ${Math.floor(v / 16)}, sobram ${v % 16} asses.` };
        },
        5: () => {
          const c = 100 * R(1, 50), m = R(2, 36);
          if (R(0, 1)) return { q: `Um empréstimo de <b>${c} denários</b> paga 1% ao mês (a centésima), juros simples. Quanto se deve, ao todo, depois de <b>${m} meses</b>?`, a: c + c * m / 100, exp: `Juros por mês: ${c} ÷ 100 = ${c / 100}; em ${m} meses: ${c * m / 100}. Total: ${c + c * m / 100}.` };
          const k = R(2, 12); return { q: `Com 1% ao mês, juros sobre juros, quanto vira uma dívida de 100 depois de <b>${k} meses</b>? (duas casas)`, a: 100 * 1.01 ** k, tol: 0.006, exp: `100 × 1,01<sup>${k}</sup> ≈ ${F(100 * 1.01 ** k, 2)}.` };
        },
        6: () => {
          const h = 400 * R(2, 25), l = h * P([0.8, 0.9, 1, 1.2, 1.5]);
          if (R(0, 1)) return { q: `A herança é de <b>${h} sestércios</b>. Pela Lei Falcídia, qual o máximo que os legados podem levar, ao todo?`, a: 3 * h / 4, exp: `3/4 de ${h} = ${h} ÷ 4 × 3 = ${3 * h / 4}.` };
          return { q: `A herança é de <b>${h}</b> e os legados somam <b>${l}</b>. Com a Lei Falcídia, quanto fica para o herdeiro?`, a: h - Math.min(l, 3 * h / 4), exp: l > 3 * h / 4 ? `Os legados passam de 3/4 (${3 * h / 4}): são cortados, e o herdeiro fica com 1/4 = ${h / 4}.` : `Os legados cabem em 3/4 (${3 * h / 4}): o herdeiro fica com ${h} − ${l} = ${h - l}.` };
        },
        7: () => {
          const m = R(2, 40);
          if (R(0, 1)) return { q: `Uma milha romana tem 1.000 passos de 5 pés. Quantos pés há em <b>${m} milhas</b>?`, a: 5000 * m, exp: `1 milha = 1.000 × 5 = 5.000 pés; ${m} × 5.000 = ${5000 * m}.` };
          return { q: `No hodômetro de Vitrúvio, a roda anda 12,5 pés por volta. Quantas voltas ela dá em <b>${m} milhas</b>?`, a: 400 * m, exp: `1 milha: 5.000 ÷ 12,5 = 400 voltas; ${m} × 400 = ${400 * m}.` };
        },
        8: () => {
          const a = P([5, 10, 20]), n = R(1, 6);
          if (R(0, 1)) return { q: `Uma centúria de 20 × 20 actus tem 200 iugera. Quantos iugera têm <b>${n * n}</b> centúrias?`, a: 200 * n * n, exp: `${n * n} × 200 = ${200 * n * n} iugera.` };
          return { q: `Quantas parcelas quadradas de <b>${a} × ${a} actus</b> cabem numa centúria de 20 × 20 actus?`, a: (20 / a) ** 2, exp: `Em cada lado cabem 20 ÷ ${a} = ${20 / a}; ${20 / a} × ${20 / a} = ${(20 / a) ** 2}.` };
        },
        9: () => {
          const n = P([5, 7, 9, 11, 15, 25]), v = 2 * R(2, 12);
          if (R(0, 1)) return { q: `Um arco de meia-volta tem <b>${n}</b> aduelas iguais. Quantos graus ocupa cada uma?`, a: 180 / n, tol: 0.01, exp: `Meia-volta = 180°; 180 ÷ ${n} = ${F(180 / n, 2)}°.` };
          return { q: `Um arco de meia-volta tem vão de <b>${v} m</b>. Qual a altura do arco, do apoio ao alto da curva de dentro?`, a: v / 2, exp: `No arco de meia-volta, a altura é o raio: ${v} ÷ 2 = ${v / 2} m.` };
        },
        10: () => {
          const q = R(5, 40), k = R(10, 80);
          if (R(0, 1)) return { q: `Um canal de <b>${k} km</b> desce <b>${q} m</b>. Quantos centímetros ele desce por quilômetro? (uma casa)`, a: q * 100 / k, tol: 0.06, exp: `${q} m = ${q * 100} cm; ${q * 100} ÷ ${k} ≈ ${F(q * 100 / k, 1)} cm por km.` };
          return { q: `Um canal desce 34 cm por km. Quantos metros ele desce em <b>${k} km</b>? (duas casas)`, a: 0.34 * k, tol: 0.006, exp: `${k} × 34 = ${34 * k} cm = ${F(0.34 * k, 2)} m.` };
        },
        11: () => {
          const h = 6 * R(20, 33), fr = P([[6, 'o pé (1/6)'], [4, 'o antebraço (1/4)'], [8, 'a cabeça (1/8)'], [10, 'o rosto (1/10)']]);
          return { q: `Pela regra de Vitrúvio, quanto mede ${fr[1]} de uma pessoa de <b>${h} cm</b>? (uma casa)`, a: h / fr[0], tol: 0.06, exp: `${h} ÷ ${fr[0]} = ${F(h / fr[0], 1)} cm.` };
        },
        12: () => {
          const a = 4 * R(300, 600);
          if (R(0, 1)) { const greg = a % 100 != 0 || a % 400 == 0; return { q: `O ano <b>${a}</b> é bissexto no calendário gregoriano? Responda 1 para sim e 0 para não.`, a: greg ? 1 : 0, exp: a % 100 ? `${a} é múltiplo de 4 e não termina em 00: bissexto.` : (greg ? `${a} termina em 00, mas é múltiplo de 400: bissexto.` : `${a} termina em 00 e não é múltiplo de 400: comum.`) }; }
          const n = P([4, 8, 40, 100, 400]); return { q: `No calendário juliano, quantos dias têm <b>${n} anos</b> seguidos?`, a: 365 * n + n / 4, exp: `${n} × 365 = ${365 * n}, mais ${n / 4} dias de anos bissextos: ${365 * n + n / 4}.` };
        },
      },
    },
    civ8: {
      T: ['Pontos e barras', 'A base 20 e o zero', 'Somar com pontos e barras', 'O Tzolk’in', 'O Haab’', 'A Roda Calendárica', 'A Conta Longa', 'As datas das estelas', 'Vênus', 'A Lua e os eclipses', 'Chichén Itzá', 'O cacau'],
      G: {
        1: () => {
          const n = R(1, 19), b = Math.floor(n / 5), d = n % 5;
          if (R(0, 1)) return { q: `Quanto vale um algarismo maia com <b>${b} barra(s) e ${d} ponto(s)</b>?`, a: n, exp: `${b} × 5 + ${d} = ${n}.` };
          return { q: `Quantos <b>pontos</b> tem o algarismo maia do número <b>${n}</b>? (barra = 5, ponto = 1)`, a: d, exp: `${n} = ${b} × 5 + ${d}: ${b} barra(s) e ${d} ponto(s).` };
        },
        2: () => {
          const a = R(0, 19), b = R(0, 19), c = R(1, 19);
          if (R(0, 1)) return { q: `Quanto vale a coluna maia <b>${c} | ${a} | ${b}</b> (de cima para baixo)?`, a: 400 * c + 20 * a + b, exp: `${c} × 400 + ${a} × 20 + ${b} = ${400 * c + 20 * a + b}.` };
          const n = 400 * c + 20 * a + b; return { q: `Escrevendo <b>${n}</b> em coluna maia, qual algarismo fica na casa do meio (as vintenas)?`, a: a, exp: `${n} ÷ 400 = ${c}, sobram ${20 * a + b}; ${20 * a + b} ÷ 20 = ${a}, sobram ${b}. Coluna: ${c} | ${a} | ${b}.` };
        },
        3: () => {
          const a = R(21, 399), b = R(21, 399);
          if (R(0, 1)) return { q: `Some as colunas <b>${Math.floor(a / 20)} | ${a % 20}</b> e <b>${Math.floor(b / 20)} | ${b % 20}</b>. Dê o resultado em algarismos de hoje.`, a: a + b, exp: `${a} + ${b} = ${a + b}. Unidades: ${a % 20} + ${b % 20} = ${a % 20 + b % 20}${a % 20 + b % 20 >= 20 ? ' (sobe 1)' : ''}.` };
          const x = R(5, 19), y = R(5, 19); return { q: `Juntando ${x} e ${y} na casa das unidades, quantos pontos sobem para a casa de cima?`, a: x + y >= 20 ? 1 : 0, exp: `${x} + ${y} = ${x + y}${x + y >= 20 ? ' = 20 + ' + (x + y - 20) + ': sobe 1 ponto.' : ', menos de 20: não sobe nada.'}` };
        },
        4: () => {
          const d = R(14, 260);
          if (R(0, 1)) return { q: `Começando em 1 Imix, qual é o <b>número</b> (1 a 13) do dia <b>${d}</b> do Tzolk’in?`, a: (d - 1) % 13 + 1, exp: `${d} ÷ 13 sobra ${d % 13}${d % 13 == 0 ? ' (resto 0 = 13)' : ''}: número ${(d - 1) % 13 + 1}.` };
          const a = P([4, 6, 8, 9, 10, 12, 14, 15]), b = P([20, 18, 6, 21]); const g = (x, y) => y ? g(y, x % y) : x; return { q: `Rodas de <b>${a}</b> números e <b>${b}</b> nomes. Em quantos dias o par volta ao começo?`, a: a * b / g(a, b), exp: `MMC(${a}, ${b}) = ${a} × ${b} ÷ ${g(a, b)} = ${a * b / g(a, b)}.` };
        },
        5: () => {
          const m = R(1, 18), d = R(0, 19);
          if (R(0, 1)) return { q: `No Haab’, o mês ${m} tem os dias de 0 a 19. Que dia do ano é o dia <b>${d}</b> do mês <b>${m}</b>?`, a: (m - 1) * 20 + d + 1, exp: `${m - 1} meses × 20 = ${(m - 1) * 20}; mais ${d + 1} (o mês começa no 0) = ${(m - 1) * 20 + d + 1}.` };
          const a = 25 * R(1, 40); return { q: `O Haab’ se afasta cerca de 0,24 dia por ano das estações. Quantos dias em <b>${a} anos</b>?`, a: 0.24 * a, tol: 0.01, exp: `${a} × 0,24 = ${F(0.24 * a, 2)} dias.` };
        },
        6: () => {
          const k = R(1, 4);
          if (R(0, 1)) return { q: `Quantos dias têm <b>${k}</b> Roda(s) Calendárica(s)?`, a: 18980 * k, exp: `${k} × 18.980 = ${18980 * k}.` };
          const [a, b] = P([[260, 365], [260, 360], [584, 365], [260, 584], [20, 13], [18, 20]]); const g = (x, y) => y ? g(y, x % y) : x; return { q: `Qual o MMC de <b>${a}</b> e <b>${b}</b>?`, a: a * b / g(a, b), exp: `MDC = ${g(a, b)}; MMC = ${a} × ${b} ÷ ${g(a, b)} = ${a * b / g(a, b)}.` };
        },
        7: () => {
          const v = [R(0, 13), R(0, 19), R(0, 19), R(0, 17), R(0, 19)], U = [144000, 7200, 360, 20, 1], n = v.reduce((s, x, i) => s + x * U[i], 0);
          if (R(0, 1)) return { q: `Quantos dias são <b>${v.join('.')}</b> na Conta Longa?`, a: n, exp: v.map((x, i) => `${x} × ${U[i]}`).join(' + ') + ` = ${n}.` };
          const m = R(400, 7199); return { q: `Escrevendo <b>${m}</b> dias na Conta Longa, quantos <b>tun</b> (360 dias) entram?`, a: Math.floor(m / 360), exp: `${m} ÷ 360 = ${Math.floor(m / 360)}, sobram ${m % 360}.` };
        },
        8: () => {
          const b = R(7, 13), k = R(0, 19), n = b * 144000 + k * 7200, an = n / 365.2422, ano = Math.round(-3113 + an);
          if (R(0, 1)) return { q: `A data <b>${b}.${k}.0.0.0</b> está a quantos anos (365,2422 dias) do começo da contagem? (arredonde)`, a: Math.round(an), tol: 1, exp: `${n} ÷ 365,2422 ≈ ${F(an, 1)} anos.` };
          const d = 7200 * R(1, 20); return { q: `Quantos anos de 365,2422 dias são <b>${d}</b> dias? (uma casa)`, a: d / 365.2422, tol: 0.06, exp: `${d} ÷ 365,2422 ≈ ${F(d / 365.2422, 1)}.` };
        },
        9: () => {
          const k = R(2, 13);
          if (R(0, 1)) return { q: `Quantos dias têm <b>${5 * k}</b> ciclos de Vênus de 584 dias?`, a: 584 * 5 * k, exp: `${5 * k} × 584 = ${2920 * k} = ${8 * k} anos de 365.` };
          return { q: `Quantos anos de 365 dias são <b>${5 * k}</b> ciclos de Vênus (584 dias)?`, a: 8 * k, exp: `${5 * k} × 584 = ${2920 * k}; ÷ 365 = ${8 * k}.` };
        },
        10: () => {
          const [l, d] = P([[149, 4400], [81, 2392], [405, 11960], [12, 354], [235, 6940]]);
          if (R(0, 1)) return { q: `Se <b>${l} luas = ${d} dias</b>, quantos dias tem o mês médio? (quatro casas)`, a: d / l, tol: 0.0002, exp: `${d} ÷ ${l} ≈ ${F(d / l, 4)}.` };
          const n = R(2, 30); return { q: `Com o mês de 29,53 dias, quantos dias têm <b>${n} luas</b>? (duas casas)`, a: 29.53 * n, tol: 0.006, exp: `${n} × 29,53 = ${F(29.53 * n, 2)}.` };
        },
        11: () => {
          const e = R(2, 6), g = R(10, 99);
          if (R(0, 1)) return { q: `Uma pirâmide tem <b>${e}</b> escadas de <b>${g}</b> degraus e mais o degrau do topo. Quantos degraus ao todo?`, a: e * g + 1, exp: `${e} × ${g} + 1 = ${e * g + 1}.` };
          const t = 4 * R(10, 99) + 1; return { q: `Uma pirâmide de 4 escadas iguais tem <b>${t}</b> degraus contando o topo. Quantos degraus tem cada escada?`, a: (t - 1) / 4, exp: `(${t} − 1) ÷ 4 = ${(t - 1) / 4}.` };
        },
        12: () => {
          const t = R(0, 20), c = R(0, 6), p = R(0, 4), tot = t + 30 * c + 200 * p;
          if (R(0, 1)) return { q: `Quantas sementes de cacau custam <b>${t} tomates, ${c} coelhos e ${p} perus</b>? (tomate 1, coelho 30, peru 200)`, a: tot, exp: `${t} + ${c} × 30 + ${p} × 200 = ${tot}.` };
          const n = R(41, 2000); return { q: `<b>${n}</b> sementes agrupadas de 20 em 20: quantos grupos completos?`, a: Math.floor(n / 20), exp: `${n} ÷ 20 = ${Math.floor(n / 20)}, sobram ${n % 20}.` };
        },
      },
    },
  };
})();
