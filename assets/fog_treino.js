// Contagem Regressiva (foguetes da OBAFOG): geradores de exercícios sorteados (fog/treino.html?l=<livro>&m=<módulo>).
const FOG_LIV = (() => {
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const P = a => a[Math.floor(Math.random() * a.length)];
  const F = (v, d = 2) => (Math.round(v * 10 ** d) / 10 ** d).toString().replace('.', ',');
  const LIV = {
    fog6: {
      T: ['A história do foguete químico', 'Ácido, base e gás', 'Quanto gás sai da reação', 'O motor de vinagre', 'O lançamento oblíquo', 'Testes e Diário de Falhas', 'Propelente sólido: ler e calcular', 'O dia do lançamento'],
      G: {
        1: () => {
          const t = R(0, 2);
          if (t == 0) { const M = R(40, 70), m = R(2, 6), u = R(2, 6); return { q: `Um skatista de <b>${M} kg</b>, parado, joga uma bola de <b>${m} kg</b> a <b>${u} m/s</b>. Com que velocidade ele recua, em m/s?`, a: +(m * u / M).toFixed(3), tol: 0.01, exp: `${m} × ${u} = ${m * u}; ${m * u} ÷ ${M} ≈ ${F(m * u / M, 3)} m/s.` }; }
          if (t == 1) { const M = P([0.1, 0.2, 0.25, 0.4, 0.5]), m = P([0.3, 0.5, 0.6, 1]), u = R(10, 25); return { q: `Um foguete que fica com <b>${F(M)} kg</b> joga <b>${F(m)} kg</b> de líquido para trás, de uma vez, a <b>${u} m/s</b>. Sem ar e sem gravidade, com que velocidade ele sai, em m/s?`, a: +(m * u / M).toFixed(2), tol: 0.1, exp: `${F(m)} × ${u} = ${F(m * u)} kg·m/s; ${F(m * u)} ÷ ${F(M)} = ${F(m * u / M)} m/s.` }; }
          const d = R(20, 90) + 10, t2 = P([2, 2.5, 4, 5]); return { q: `Um foguete andou <b>${d} m</b> em <b>${F(t2, 1)} s</b>. Qual a velocidade média, em m/s?`, a: +(d / t2).toFixed(2), tol: 0.05, exp: `${d} ÷ ${F(t2, 1)} = ${F(d / t2)} m/s.` };
        },
        2: () => {
          const t = R(0, 2);
          if (t == 0) { const v = R(1, 10) * 100; return { q: `Quantos gramas de ácido acético há em <b>${v} mL</b> de vinagre a 4%?`, a: v / 100 * 4, exp: `${v / 100} × 4 = ${v / 100 * 4} g.` }; }
          if (t == 1) { const a = R(2, 15) * 2; return { q: `Quantos gramas de bicarbonato reagem com <b>${a} g</b> de ácido acético? (60 g de ácido para 84 g de bicarbonato)`, a: +(a * 84 / 60).toFixed(2), tol: 0.05, exp: `${a} × 84 ÷ 60 = ${a * 84} ÷ 60 = ${F(a * 84 / 60)} g.` }; }
          const a = R(2, 15) * 3; return { q: `Quantos gramas de gás carbônico saem de <b>${a} g</b> de ácido acético? (60 g de ácido dão 44 g de gás)`, a: +(a * 44 / 60).toFixed(2), tol: 0.05, exp: `${a} × 44 ÷ 60 = ${a * 44} ÷ 60 = ${F(a * 44 / 60)} g.` };
        },
        3: () => {
          const t = R(0, 2);
          if (t == 0) { const g = R(3, 30); return { q: `<b>${g} g</b> de ácido acético são quantos mols? (60 g por mol; 3 casas)`, a: +(g / 60).toFixed(3), tol: 0.002, exp: `${g} ÷ 60 ≈ ${F(g / 60, 3)} mol.` }; }
          if (t == 1) { const n = P([0.1, 0.2, 0.25, 0.3, 0.4, 0.5]); return { q: `Quantos litros ocupam <b>${F(n)} mol</b> de gás na temperatura ambiente? (24,5 L por mol)`, a: +(n * 24.5).toFixed(3), tol: 0.02, exp: `${F(n)} × 24,5 = ${F(n * 24.5, 3)} L.` }; }
          const vol = P([1.5, 2, 2.5, 3]), vin = R(2, 6) * 100; const livre = vol - vin / 1000, G = vin * 0.04 / 60 * 24.5, p = 14.7 * G / livre;
          return { q: `Garrafa de <b>${F(vol, 1)} L</b> com <b>${vin} mL</b> de vinagre e bicarbonato de sobra. Qual a pressão máxima no manômetro, em psi? (inteiro)`, a: Math.round(p), tol: 1, exp: `Ácido: ${F(vin * 0.04, 1)} g → ${F(vin * 0.04 / 60, 3)} mol → × 24,5 = ${F(G, 2)} L. Espaço: ${F(livre, 2)} L. ${F(G, 2)} ÷ ${F(livre, 2)} × 14,7 ≈ ${Math.round(p)} psi.` };
        },
        4: () => {
          const t = R(0, 1);
          if (t == 0) { const m = R(14, 22) * 10, x = R(18, 24), p = R(1, 6) * 10, xp = R(34, 40); const cg = (m * x + p * xp) / (m + p); return { q: `Foguete vazio de <b>${m} g</b> com equilíbrio a <b>${x} cm</b> do bocal; peso de <b>${p} g</b> a <b>${xp} cm</b>. Onde fica o novo equilíbrio, em cm?`, a: +cg.toFixed(2), tol: 0.1, exp: `(${m} × ${x} + ${p} × ${xp}) ÷ ${m + p} = ${m * x + p * xp} ÷ ${m + p} ≈ ${F(cg)} cm.` }; }
          const c = R(15, 25) * 10, b = R(2, 6) * 10, v = R(3, 6) * 100; return { q: `Foguete vazio de <b>${c} g</b>, <b>${b} g</b> de bicarbonato e <b>${v} mL</b> de vinagre (≈ ${v} g). Qual a massa na base, em gramas?`, a: c + b + v, exp: `${c} + ${b} + ${v} = ${c + b + v} g.` };
        },
        5: () => {
          const t = R(0, 2);
          if (t == 0) { const v = R(15, 40); return { q: `Um foguete sai a <b>${v} m/s</b> a 45°. Qual a velocidade horizontal, em m/s? (cos 45° ≈ 0,707)`, a: +(v * 0.707).toFixed(2), tol: 0.05, exp: `${v} × 0,707 = ${F(v * 0.707)} m/s.` }; }
          if (t == 1) { const v = R(15, 40); return { q: `Sem ar, a 45°, qual o alcance de um foguete que sai a <b>${v} m/s</b>? (g = 9,8; 1 casa)`, a: +(v * v / 9.8).toFixed(1), tol: 0.2, exp: `${v} × ${v} = ${v * v}; ${v * v} ÷ 9,8 ≈ ${F(v * v / 9.8, 1)} m.` }; }
          const vy = R(10, 30); return { q: `A velocidade vertical é <b>${vy} m/s</b>. Sem ar, quanto tempo o foguete leva para subir, em segundos? (g = 9,8)`, a: +(vy / 9.8).toFixed(2), tol: 0.02, exp: `${vy} ÷ 9,8 ≈ ${F(vy / 9.8)} s.` };
        },
        6: () => {
          const t = R(0, 2), n = R(3, 5), base = R(50, 70), v = Array.from({ length: n }, () => base + R(-4, 4)), s = v.reduce((a, b) => a + b, 0);
          if (t == 0) return { q: `Testes de <b>${v.join(', ')} m</b>. Qual a média, em metros?`, a: +(s / n).toFixed(2), tol: 0.05, exp: `${v.join(' + ')} = ${s}; ${s} ÷ ${n} = ${F(s / n)} m.` };
          if (t == 1) return { q: `Testes de <b>${v.join(', ')} m</b>. Qual a amplitude (maior − menor), em metros?`, a: Math.max(...v) - Math.min(...v), exp: `${Math.max(...v)} − ${Math.min(...v)} = ${Math.max(...v) - Math.min(...v)} m.` };
          const sim = base + R(4, 10); return { q: `O simulador previa <b>${sim} m</b> e a média dos testes foi <b>${base} m</b>. Quantos por cento abaixo do simulador? (inteiro)`, a: Math.round(100 * (sim - base) / sim), tol: 1, exp: `${sim} − ${base} = ${sim - base}; ${sim - base} ÷ ${sim} ≈ ${F((sim - base) / sim, 3)} ≈ ${Math.round(100 * (sim - base) / sim)}%.` };
        },
        7: () => {
          const t = R(0, 2);
          if (t == 0) { const pc = P([65, 35]); return { q: `O propelente do Modelo 5 tem 22 g. Quanto é <b>${pc}%</b> disso, em gramas?`, a: +(22 * pc / 100).toFixed(2), tol: 0.05, exp: `0,${pc} × 22 = ${F(22 * pc / 100, 1)} g.` }; }
          if (t == 1) { const f = R(10, 50), s = P([0.2, 0.3, 0.4, 0.5, 0.8]); return { q: `Um motor empurra com força média de <b>${f} N</b> durante <b>${F(s, 1)} s</b>. Qual o impulso, em N·s?`, a: +(f * s).toFixed(2), tol: 0.05, exp: `${f} × ${F(s, 1)} = ${F(f * s)} N·s.` }; }
          const I = R(5, 20), m = P([0.1, 0.15, 0.2, 0.25]); return { q: `Impulso de <b>${I} N·s</b> num foguete de <b>${F(m)} kg</b>. Sem ar e sem gravidade na queima, qual a velocidade, em m/s?`, a: +(I / m).toFixed(2), tol: 0.1, exp: `${I} ÷ ${F(m)} = ${F(I / m)} m/s.` };
        },
        8: () => {
          const t = R(0, 1);
          if (t == 0) { const d = R(500, 1200) / 10 + 0.01 * R(1, 9); return { q: `O alcance deu <b>${F(d, 2)} m</b>. Que número vai para a ficha?`, a: Math.ceil(d), exp: `Sempre o inteiro seguinte: ${Math.ceil(d)} m.` }; }
          const fr = R(40, 110), la = R(3, 25), al = Math.sqrt(fr * fr + la * la); return { q: `O foguete parou <b>${fr} m</b> para a frente e <b>${la} m</b> para o lado. Que número vai para a ficha?`, a: Math.ceil(Math.round(al * 100) / 100), exp: `${fr}² + ${la}² = ${fr * fr} + ${la * la} = ${fr * fr + la * la}; raiz ≈ ${F(al)} m; na ficha, ${Math.ceil(Math.round(al * 100) / 100)} m.` };
        },
      },
    },
    fog4: {
      T: ['A história dos foguetes de estágios', 'Por que dois estágios?', 'O encaixe que se solta', 'Massa e equilíbrio', 'O momento da separação', 'Testes e Diário de Falhas', 'A versão 2', 'O dia do lançamento'],
      G: {
        1: () => {
          const t = R(0, 2);
          if (t == 0) { const m = R(1, 11), s = R(1, 59); return { q: `Escreva <b>${m} min ${s} s</b> em segundos.`, a: 60 * m + s, exp: `${m} × 60 + ${s} = ${60 * m + s} s.` }; }
          if (t == 1) { const s = R(130, 700); return { q: `<b>${s} s</b> são quantos minutos inteiros? (responda os minutos)`, a: Math.floor(s / 60), exp: `${s} = ${Math.floor(s / 60)} × 60 + ${s % 60}: ${Math.floor(s / 60)} min ${s % 60} s.` }; }
          const tot = R(20, 90) * 10, c = Math.round(tot * R(70, 92) / 100 / 10) * 10; return { q: `Um foguete tem <b>${tot} kg</b>, dos quais <b>${c} kg</b> são combustível. Que porcentagem é combustível? (arredonde para inteiro)`, a: Math.round(100 * c / tot), tol: 1, exp: `${c} ÷ ${tot} ≈ ${F(c / tot, 3)} ≈ ${Math.round(100 * c / tot)}%.` };
        },
        2: () => {
          const t = R(0, 2), LN = [[2, 0.69], [3, 1.10], [4, 1.39], [5, 1.61], [10, 2.30]];
          if (t == 0) { const [r, l] = P(LN), v = P([2, 2.5, 3, 3.5]); return { q: `Velocidade do gás <b>${F(v, 1)} km/s</b>, razão de massas <b>${r}</b> (ln ${r} = ${F(l)}). Qual o ganho de velocidade, em km/s?`, a: +(v * l).toFixed(3), tol: 0.02, exp: `${F(v, 1)} × ${F(l)} = ${F(v * l, 3)} km/s.` }; }
          if (t == 1) { const v = R(2, 6) * 2, c = v * R(2, 9); return { q: `Massa cheia <b>${c} kg</b>, massa vazia <b>${v} kg</b>. Qual a razão de massas?`, a: c / v, exp: `${c} ÷ ${v} = ${c / v}.` }; }
          const a = R(30, 50), b = a + R(15, 35); return { q: `Um foguete foi a <b>${a} m</b> inteiro e a <b>${b} m</b> em dois estágios. Quantos por cento melhorou? (inteiro)`, a: Math.round(100 * (b - a) / a), tol: 1, exp: `${b} − ${a} = ${b - a}; ${b - a} ÷ ${a} ≈ ${F((b - a) / a, 3)} ≈ ${Math.round(100 * (b - a) / a)}%.` };
        },
        3: () => {
          const t = R(0, 2);
          if (t == 0) { const g = P([1, 1.5, 2, 2.5, 3]); return { q: `Quantos litros de gás soltam <b>${F(g, 1)} g</b> de bicarbonato? (1 g solta 0,29 L)`, a: +(g * 0.29).toFixed(3), tol: 0.01, exp: `${F(g, 1)} × 0,29 = ${F(g * 0.29, 3)} L.` }; }
          if (t == 1) { const v = P([0.2, 0.3, 0.4, 0.6]), k = P([2, 3, 4]); return { q: `Um gás ocupa <b>${F(v * k, 1)} L</b> e é espremido em <b>${F(v, 1)} L</b>, na mesma temperatura. A pressão fica quantas vezes maior?`, a: k, exp: `${F(v * k, 1)} ÷ ${F(v, 1)} = ${k} vezes (lei de Boyle).` }; }
          const atm = P([1.5, 2, 2.5, 3]); return { q: `Quantos psi são <b>${F(atm, 1)} atmosferas</b>? (1 atm ≈ 14,7 psi)`, a: +(atm * 14.7).toFixed(2), tol: 0.1, exp: `${F(atm, 1)} × 14,7 = ${F(atm * 14.7, 2)} psi.` };
        },
        4: () => {
          const t = R(0, 2);
          if (t == 0) { const m1 = R(2, 4) * 100, x1 = R(8, 14), m2 = R(1, 3) * 100, x2 = R(28, 40); const cg = (m1 * x1 + m2 * x2) / (m1 + m2); return { q: `Duas peças: <b>${m1} g a ${x1} cm</b> e <b>${m2} g a ${x2} cm</b> da ponta. Onde fica o CG, em cm?`, a: +cg.toFixed(2), tol: 0.1, exp: `(${m1} × ${x1} + ${m2} × ${x2}) ÷ ${m1 + m2} = ${m1 * x1 + m2 * x2} ÷ ${m1 + m2} ≈ ${F(cg, 2)} cm.` }; }
          if (t == 1) { const cg = R(18, 30), d = P([6.5, 8, 10]), cp = cg + d * P([0.8, 1, 1.2, 1.5]); return { q: `CP a <b>${F(cp, 1)} cm</b>, CG a <b>${cg} cm</b>, diâmetro <b>${F(d, 1)} cm</b>. Quanto dá (CP − CG) ÷ diâmetro?`, a: +((cp - cg) / d).toFixed(3), tol: 0.02, exp: `(${F(cp, 1)} − ${cg}) ÷ ${F(d, 1)} = ${F((cp - cg) / d, 2)}.` }; }
          const B = R(6, 10), b = R(2, 5), h = R(3, 7); return { q: `Uma aleta é um trapézio de bases <b>${B} cm</b> e <b>${b} cm</b> e altura <b>${h} cm</b>. Qual a área, em cm²?`, a: (B + b) * h / 2, exp: `(${B} + ${b}) × ${h} ÷ 2 = ${(B + b) * h / 2} cm².` };
        },
        5: () => {
          const t = R(0, 2);
          if (t == 0) { const v = R(10, 30); return { q: `Escreva <b>${v} m/s</b> em km/h.`, a: +(v * 3.6).toFixed(2), tol: 0.1, exp: `${v} × 3,6 = ${F(v * 3.6, 1)} km/h.` }; }
          if (t == 1) { const a = R(500, 800) / 10, b = R(250, 350) / 10; return { q: `O 2º estágio pousou a <b>${F(a, 1)} m</b> e o 1º a <b>${F(b, 1)} m</b>. Qual a distância entre os dois?`, a: +(a - b).toFixed(2), tol: 0.05, exp: `${F(a, 1)} − ${F(b, 1)} = ${F(a - b, 1)} m.` }; }
          const d = R(600, 800) / 10, tt = R(330, 420) / 100; return { q: `O voo durou <b>${F(tt, 2)} s</b> e o alcance foi <b>${F(d, 1)} m</b>. Qual a velocidade média na horizontal, em m/s?`, a: +(d / tt).toFixed(2), tol: 0.1, exp: `${F(d, 1)} ÷ ${F(tt, 2)} ≈ ${F(d / tt, 1)} m/s.` };
        },
        6: () => {
          const t = R(0, 1), v = [R(60, 75), R(60, 75), R(60, 75), R(60, 75)];
          if (t == 0) { const s = v.reduce((a, b) => a + b, 0); return { q: `Alcances: <b>${v.join(', ')} m</b>. Qual a média?`, a: s / 4, tol: 0.01, exp: `${v.join(' + ')} = ${s}; ${s} ÷ 4 = ${F(s / 4)} m.` }; }
          return { q: `Alcances: <b>${v.join(', ')} m</b>. Qual a amplitude?`, a: Math.max(...v) - Math.min(...v), exp: `${Math.max(...v)} − ${Math.min(...v)} = ${Math.max(...v) - Math.min(...v)} m.` };
        },
        7: () => {
          const t = R(0, 1);
          if (t == 0) { const a = P([10, 15, 20, 25]), b = P([10, 20]); const tot = ((1 + a / 100) * (1 + b / 100) - 1) * 100; return { q: `Um foguete melhora <b>${a}%</b> e depois mais <b>${b}%</b>. Quantos por cento ao todo?`, a: +tot.toFixed(1), tol: 0.06, exp: `${F(1 + a / 100)} × ${F(1 + b / 100)} = ${F(1 + tot / 100, 3)}: ${F(tot, 1)}%.` }; }
          const v = R(60, 92); return { q: `O foguete foi a <b>${v} m</b>. Quantos por cento faltam para 100 m, em relação a ${v}? (inteiro)`, a: Math.round(100 * (100 - v) / v), tol: 1, exp: `${100 - v} ÷ ${v} ≈ ${F((100 - v) / v, 3)} ≈ ${Math.round(100 * (100 - v) / v)}%.` };
        },
        8: () => {
          const t = R(0, 1);
          if (t == 0) { const tr = P([[30, 40, 50], [60, 80, 100], [24, 32, 40], [48, 64, 80], [36, 48, 60], [72, 96, 120]]); const s = R(0, 1); const a = s ? tr[0] : tr[1], b = s ? tr[1] : tr[0]; return { q: `O 2º estágio caiu <b>${a} m</b> para a frente e <b>${b} m</b> para o lado. Qual o alcance?`, a: tr[2], exp: `${a}² + ${b}² = ${a * a} + ${b * b} = ${tr[2] * tr[2]}; raiz: ${tr[2]} m.` }; }
          const v = R(600, 1100) / 10; return { q: `O alcance deu <b>${F(v, 1)} m</b>. Que número vai para a ficha?`, a: Math.ceil(v - 1e-9), exp: `Arredonda-se para o inteiro seguinte: ${Math.ceil(v - 1e-9)} m.` };
        },
      },
    },
    fog7: {
      T: ['Nível 1: o céu de todo dia', 'Nível 2: a Lua, as estrelas e a luz', 'Nível 3: estações, eclipses e órbitas', 'Nível 4: gravidade e Universo', 'Astronáutica em todos os níveis', 'Simulados'],
      G: {
        1: () => {
          const t = R(0, 3);
          if (t == 0) { const d = R(2, 5); return { q: `Quantas horas têm <b>${d} dias</b>?`, a: 24 * d, exp: `Cada dia tem 24 horas: ${d} × 24 = ${24 * d} horas.` }; }
          if (t == 1) { const s = R(2, 6); return { q: `Quantos dias têm <b>${s} semanas</b>?`, a: 7 * s, exp: `Cada semana tem 7 dias: ${s} × 7 = ${7 * s} dias.` }; }
          if (t == 2) { const n = R(5, 7), p = R(17, 19); return { q: `O Sol nasceu às <b>${n} horas</b> e se pôs às <b>${p} horas</b>. Quantas horas de dia claro?`, a: p - n, exp: `${p} − ${n} = ${p - n} horas.` }; }
          const k = R(1, 8), N = ['Mercúrio', 'Vênus', 'Terra', 'Marte', 'Júpiter', 'Saturno', 'Urano', 'Netuno']; return { q: `Contando a partir do Sol, em que posição fica <b>${N[k - 1]}</b>?`, a: k, exp: `A ordem é Mercúrio, Vênus, Terra, Marte, Júpiter, Saturno, Urano, Netuno: ${N[k - 1]} é o ${k}º.` };
        },
        2: () => {
          const t = R(0, 3);
          if (t == 0) { const n = R(2, 9); return { q: `A luz anda 300.000 km por segundo. Quantos km ela anda em <b>${n} segundos</b>?`, a: 300000 * n, exp: `300.000 × ${n} = ${(300000 * n).toLocaleString('pt-BR')} km.` }; }
          if (t == 1) { const s = R(130, 590); return { q: `<b>${s} segundos</b> são quantos minutos inteiros (e o resto em segundos)? Responda os minutos.`, a: Math.floor(s / 60), exp: `${s} = ${Math.floor(s / 60)} × 60 + ${s % 60}: ${Math.floor(s / 60)} min e ${s % 60} s.` }; }
          if (t == 2) { const d = R(1, 25), m = P([[30, 'abril'], [31, 'maio'], [31, 'março']]); const x = d + 29 - m[0]; return x > 0 ? { q: `Teve Lua cheia em <b>${d} de ${m[1]}</b> (mês de ${m[0]} dias). A próxima vem 29 dias e meio depois. Perto de que dia do mês seguinte?`, a: x, tol: 1, exp: `${d} + 29 = ${d + 29}; ${d + 29} − ${m[0]} = ${x}. Perto do dia ${x} (ou ${x + 1}).` } : { q: `Teve Lua cheia em <b>${d} de ${m[1]}</b>. A próxima vem 29 dias depois. Em que dia?`, a: d + 29, exp: `${d} + 29 = ${d + 29}.` }; }
          const k = P([3, 6, 9, 12, 15]); const d = k * 100000; return { q: `Quantos segundos a luz leva para andar <b>${d.toLocaleString('pt-BR')} km</b>? (300.000 km por segundo)`, a: k / 3, tol: 0.05, exp: `${d.toLocaleString('pt-BR')} ÷ 300.000 = ${F(k / 3)} segundo(s).` };
        },
        3: () => {
          const t = R(0, 3);
          if (t == 0) { const k = R(2, 5), a = k * k; return { q: `Um planeta fica a <b>${a} UA</b> do Sol. Pela 3ª lei de Kepler (T × T = a × a × a), quanto dura o ano dele, em anos?`, a: k * k * k, exp: `${a} × ${a} × ${a} = ${a * a * a} e ${k * k * k} × ${k * k * k} = ${a * a * a}: T = ${k * k * k} anos.` }; }
          if (t == 1) { const k = R(2, 5), T = k * k * k; return { q: `O ano de um planeta dura <b>${T} anos</b>. A que distância do Sol ele fica, em UA?`, a: k * k, exp: `T × T = ${T * T}; que número vezes ele mesmo três vezes dá ${T * T}? ${k * k} × ${k * k} × ${k * k} = ${T * T}: a = ${k * k} UA.` }; }
          if (t == 2) { const m = R(4, 9) * 10; return { q: `Na Lua, a gravidade é 1,6 m/s². Qual o peso, em newtons, de um astronauta de <b>${m} kg</b> lá?`, a: 1.6 * m, tol: 0.1, exp: `Peso = massa × gravidade = ${m} × 1,6 = ${F(1.6 * m, 1)} N.` }; }
          const d = R(1, 14); return { q: `Teve Lua nova no dia <b>${d}</b>. Perto de que dia vem a Lua cheia, no mesmo mês?`, a: d + 15, tol: 1, exp: `Metade de 29,5 ≈ 15 dias: ${d} + 15 = ${d + 15}.` };
        },
        4: () => {
          const t = R(0, 3);
          if (t == 0) { const d = R(2, 30) * 10; return { q: `Com v = 70 × d, a que velocidade (km/s) se afasta uma galáxia a <b>${d} megaparsecs</b>?`, a: 70 * d, exp: `70 × ${d} = ${(70 * d).toLocaleString('pt-BR')} km/s.` }; }
          if (t == 1) { const d = R(2, 40) * 10, v = 70 * d; return { q: `Uma galáxia se afasta a <b>${v.toLocaleString('pt-BR')} km/s</b>. Com v = 70 × d, a quantos megaparsecs ela está?`, a: d, exp: `d = ${v.toLocaleString('pt-BR')} ÷ 70 = ${d} megaparsecs.` }; }
          if (t == 2) { const L = P([400, 500, 600]), z = P([1, 2, 3]), D = L * z / 100; return { q: `Uma linha de <b>${L} nm</b> aparece em <b>${F(L + D, 1)} nm</b>. Com que velocidade (km/s) a fonte se afasta?`, a: 3000 * z, exp: `${F(D, 1)} ÷ ${L} = 0,0${z}; 0,0${z} × 300.000 = ${(3000 * z).toLocaleString('pt-BR')} km/s.` }; }
          const k = R(2, 6); return { q: `A distância entre dois corpos fica <b>${k} vezes maior</b>. Quantas vezes menor fica a força da gravidade?`, a: k * k, exp: `A força cai com o quadrado da distância: ${k} × ${k} = ${k * k} vezes menor.` };
        },
        5: () => {
          const t = R(0, 3);
          if (t == 0) { const T = P([80, 90, 96, 120, 144, 160, 180, 240, 288, 360, 480, 720]); return { q: `Um satélite leva <b>${T} minutos</b> por volta. Quantas voltas ele dá num dia (1.440 minutos)?`, a: 1440 / T, exp: `1.440 ÷ ${T} = ${1440 / T} voltas.` }; }
          if (t == 1) { const m = R(2, 10); return { q: `A Estação Espacial anda 7,7 km por segundo. Quantos km ela anda em <b>${m} minutos</b>?`, a: 7.7 * 60 * m, tol: 1, exp: `${m} min = ${60 * m} s; ${60 * m} × 7,7 = ${F(7.7 * 60 * m, 0)} km.` }; }
          if (t == 2) { const E = [[1957, 'o Sputnik 1'], [1961, 'o voo de Gagarin'], [1969, 'a Apollo 11'], [1990, 'o Hubble'], [1993, 'o SCD-1'], [2006, 'a Missão Centenário'], [2021, 'o Amazonia-1']]; const i = R(0, 5), j = R(i + 1, 6); return { q: `Quantos anos de <b>${E[i][1]} (${E[i][0]})</b> até <b>${E[j][1]} (${E[j][0]})</b>?`, a: E[j][0] - E[i][0], exp: `${E[j][0]} − ${E[i][0]} = ${E[j][0] - E[i][0]} anos.` }; }
          const h = P([12, 24, 48]); return { q: `A volta da Terra no equador mede 40.000 km. Quantos km o chão anda em <b>${h} horas</b>?`, a: 40000 * h / 24, exp: `Em 24 h, 40.000 km. ${h} h = ${h / 24} de 24 h: ${(40000 * h / 24).toLocaleString('pt-BR')} km.` };
        },
        6: () => { const m = R(1, 5); return LIV.fog7.G[m](); },
      },
    },
    fog2: {
      T: ['Os primeiros foguetes', 'Enrolar o tubo de papel', 'Aletas e coifa', 'Medir em metros e centímetros', 'A média de três lançamentos', 'O dia do lançamento'],
      G: {
        1: () => {
          const t = R(0, 2), E = [[1957, 'o Sputnik'], [1961, 'Gagarin'], [1969, 'a Apollo 11'], [2006, 'Marcos Pontes']];
          if (t == 0) { const i = R(0, 2), j = R(i + 1, 3); return { q: `Quantos anos de <b>${E[i][1]} (${E[i][0]})</b> até <b>${E[j][1]} (${E[j][0]})</b>?`, a: E[j][0] - E[i][0], exp: `${E[j][0]} − ${E[i][0]} = ${E[j][0] - E[i][0]} anos.` }; }
          if (t == 1) { const m = R(61, 119); return { q: `<b>${m} minutos</b> são 1 hora e quantos minutos?`, a: m % 60, exp: `${m} = ${Math.floor(m / 60)} h e ${m % 60} min (1 h = 60 min).` }; }
          const e = P([5, 10, 20]), a = R(195, 202) * 10, b = a + e * R(2, 6); return { q: `Numa linha com escala, cada tracinho vale <b>${e} anos</b>. Quantos tracinhos de <b>${a}</b> até <b>${b}</b>?`, a: (b - a) / e, exp: `${b} − ${a} = ${b - a} anos; ${b - a} ÷ ${e} = ${(b - a) / e} tracinhos.` };
        },
        2: () => {
          const t = R(0, 2);
          if (t == 0) { const v = P([6, 7, 8]), n = R(2, 5); return { q: `A volta do cano mede <b>${v} cm</b>. Quantas voltas dá uma folha de <b>${v * n} cm</b>?`, a: n, exp: `${v * n} ÷ ${v} = ${n} voltas.` }; }
          if (t == 1) { const c = R(2, 30); return { q: `Quantos milímetros têm <b>${c} cm</b>?`, a: 10 * c, exp: `1 cm = 10 mm; ${c} × 10 = ${10 * c} mm.` }; }
          const e = R(4, 9), f = R(2, 4), p = P([50, 100]); return { q: `<b>${e} equipes</b> fazem <b>${f} tubos</b> cada. Um pacote tem <b>${p} folhas</b>. Quantas folhas sobram?`, a: p - e * f, exp: `${e} × ${f} = ${e * f} folhas; ${p} − ${e * f} = ${p - e * f}.` };
        },
        3: () => {
          const t = R(0, 2);
          if (t == 0) { const n = P([3, 4, 5, 6]); return { q: `Quantos graus entre <b>${n} aletas</b> iguais?`, a: 360 / n, exp: `360 ÷ ${n} = ${360 / n}°.` }; }
          if (t == 1) { const a = R(3, 8), b = R(2, 6); return { q: `Uma aleta retangular tem <b>${a} cm</b> por <b>${b} cm</b>. Qual o perímetro? (em cm)`, a: 2 * (a + b), exp: `${a} + ${b} + ${a} + ${b} = ${2 * (a + b)} cm.` }; }
          const g = P([[90, 1], [120, 2], [60, 0], [72, 0], [180, 3]]); return { q: `Um ângulo de <b>${g[0]}°</b> é:`, a: g[1], opts: ['agudo', 'reto', 'obtuso', 'raso'], exp: ['menor que 90°: agudo.', 'igual a 90°: reto.', 'entre 90° e 180°: obtuso.', 'igual a 180°: raso.'][g[1]] };
        },
        4: () => {
          const t = R(0, 2), m = R(20, 45), c = R(0, 99);
          if (t == 0) return { q: `Escreva em metros, com vírgula: <b>${m} m e ${c} cm</b>.`, a: +(m + c / 100).toFixed(2), tol: 0.001, exp: `${m},${String(c).padStart(2, '0')} m.` };
          if (t == 1) { const v = m + c / 100; return { q: `A trena mostrou <b>${F(v)} m</b>. Que número vai para a ficha da OBAFOG?`, a: c ? m + 1 : m, exp: c ? `Passou do ${m}: inteiro seguinte, ${m + 1} m.` : `Não passou do ${m}: ${m} m.` }; }
          return { q: `Quantos centímetros têm <b>${F(m + c / 100)} m</b>?`, a: 100 * m + c, exp: `${m} m = ${100 * m} cm; + ${c} = ${100 * m + c} cm.` };
        },
        5: () => {
          const t = R(0, 1), b = R(25, 40), v = [b + R(-2, 2), b + R(-2, 2), b + R(-2, 2)];
          if (t == 0) { const s = v[0] + v[1] + v[2]; return { q: `Três lançamentos: <b>${v.join(' m, ')} m</b>. Qual a média? (em m)`, a: +(s / 3).toFixed(2), tol: 0.06, exp: `${v.join(' + ')} = ${s}; ${s} ÷ 3 = ${F(s / 3)} m.` }; }
          const meta = R(28, 40), a1 = meta + R(-3, 3), a2 = meta + R(-3, 3); return { q: `Uma equipe quer média <b>${meta} m</b> em três lançamentos. Já fez <b>${a1} m</b> e <b>${a2} m</b>. Quanto precisa no terceiro? (em m)`, a: 3 * meta - a1 - a2, exp: `${meta} × 3 = ${3 * meta}; ${3 * meta} − ${a1} − ${a2} = ${3 * meta - a1 - a2} m.` };
        },
        6: () => {
          const t = R(0, 1);
          if (t == 0) { const v = [R(250, 450) / 10, R(250, 450) / 10, R(250, 450) / 10], mx = Math.max(...v); return { q: `Três lançamentos: <b>${v.map(x => F(x, 1)).join(' m, ')} m</b>. Que número do maior vai para a ficha?`, a: Math.ceil(mx), exp: `O maior é ${F(mx, 1)} m; inteiro seguinte: ${Math.ceil(mx)} m.` }; }
          const tu = R(2, 5), eq = R(4, 8), l = R(2, 3); return { q: `<b>${tu} turmas</b> com <b>${eq} equipes</b> cada; cada equipe lança <b>${l} vezes</b>. Quantos lançamentos?`, a: tu * eq * l, exp: `${tu} × ${eq} = ${tu * eq} equipes; × ${l} = ${tu * eq * l}.` };
        },
      },
    },
    fog1: {
      T: ['A história dos foguetes', 'Montar o foguete de canudo', 'Medir com passos e fita', 'Qual foi mais longe?', 'Melhorar o foguete', 'O dia do lançamento'],
      G: {
        1: () => {
          const t = R(0, 2);
          if (t == 0) { const a = P([[1961, 'Gagarin foi ao espaço'], [2006, 'Marcos Pontes foi ao espaço'], [1969, 'pessoas pisaram na Lua']]), b = R(2010, 2026); return { q: `Em <b>${a[0]}</b>, ${a[1]}. Quantos anos se passaram até <b>${b}</b>?`, a: b - a[0], exp: `${b} − ${a[0]} = ${b - a[0]} anos.` }; }
          if (t == 1) { const s = R(1, 5); return { q: `Uma semana tem 7 dias. Quantos dias têm <b>${s} semanas</b>?`, a: 7 * s, exp: `${Array(s).fill(7).join(' + ')} = ${7 * s} dias.` }; }
          const x = R(1900, 2020), y = R(1900, 2020); if (x == y) return { q: `Qual ano vem primeiro: <b>${x}</b> ou <b>${x + 5}</b>?`, a: 0, opts: [String(x), String(x + 5)], exp: `${x} é menor: veio antes.` };
          return { q: `Qual ano vem primeiro: <b>${x}</b> ou <b>${y}</b>?`, a: x < y ? 0 : 1, opts: [String(x), String(y)], exp: `O menor ano vem antes: ${Math.min(x, y)}.` };
        },
        2: () => {
          const t = R(0, 2);
          if (t == 0) { const a = R(10, 25), b = R(5, a - 1); return { q: `Um canudo tem <b>${a} cm</b> e outro tem <b>${b} cm</b>. Quantos centímetros o primeiro tem a mais?`, a: a - b, exp: `${a} − ${b} = ${a - b} cm.` }; }
          if (t == 1) { const n = R(2, 9); return { q: `Cada foguete precisa de <b>1 canudo</b> e <b>1 bolinha de massinha</b>. A turma vai fazer <b>${n}</b> foguetes. Quantos canudos e bolinhas ao todo?`, a: 2 * n, exp: `${n} canudos + ${n} bolinhas = ${2 * n} peças.` }; }
          const f = P([['Sem massinha na ponta, o foguete vira cambalhota.', 0], ['A ponta do foguete fica aberta dos dois lados.', 1], ['Pode apontar o foguete para um colega.', 1], ['A massinha deixa a frente do foguete mais pesada.', 0]]);
          return { q: `Verdadeiro ou falso: "${f[0]}"`, a: f[1], opts: ['verdadeiro', 'falso'], exp: f[1] ? 'Falso.' : 'Verdadeiro.' };
        },
        3: () => {
          const t = R(0, 2);
          if (t == 0) { const m = R(1, 9); return { q: `Quantos centímetros têm <b>${m} metros</b>?`, a: 100 * m, exp: `1 m = 100 cm, então ${m} m = ${100 * m} cm.` }; }
          if (t == 1) { const m = R(1, 10); return { q: `Um passo de criança tem <b>50 cm</b>. Quantos passos dão <b>${m} metros</b>?`, a: 2 * m, exp: `2 passos = 1 m; ${m} m = ${2 * m} passos.` }; }
          const a = R(8, 20), b = R(a + 1, 30); return { q: `A mesma distância deu <b>${a} passos</b> de uma criança e <b>${b} passos</b> de outra. Quem tem o passo maior?`, a: 0, opts: [`a dos ${a} passos`, `a dos ${b} passos`], exp: `Quem precisou de menos passos (${a}) tem o passo maior.` };
        },
        4: () => {
          const t = R(0, 2), v = [R(10, 30), R(10, 30), R(10, 30)];
          if (t == 0) return { q: `Três foguetes foram a <b>${v[0]} m</b>, <b>${v[1]} m</b> e <b>${v[2]} m</b>. Qual foi o maior alcance? (em m)`, a: Math.max(...v), exp: `O maior número: ${Math.max(...v)} m.` };
          if (t == 1) { const a = Math.max(...v), b = Math.min(...v); return { q: `O maior foi a <b>${a} m</b> e o menor a <b>${b} m</b>. Quantos metros de diferença?`, a: a - b, exp: `${a} − ${b} = ${a - b} m.` }; }
          return { q: `Quantos destes passaram de 20 m: <b>${v.join(' m, ')} m</b>?`, a: v.filter(x => x > 20).length, exp: `Os maiores que 20: ${v.filter(x => x > 20).join(', ') || 'nenhum'}.` };
        },
        5: () => {
          const t = R(0, 2);
          if (t == 0) { const a = R(12, 25), d = R(1, 8); return { q: `Antes da mudança o foguete foi a <b>${a} m</b>. Depois, a <b>${a + d} m</b>. Quantos metros a mais?`, a: d, exp: `${a + d} − ${a} = ${d} m.` }; }
          if (t == 1) return { q: 'Qual ângulo manda o foguete mais longe?', a: 1, opts: ['15°', '45°', '80°'], exp: 'O 45°, o meio-termo entre deitado e em pé.' };
          const f = P([['Para saber o que ajudou, mudamos uma coisa de cada vez.', 0], ['No Diário de Falhas, a gente esconde os erros.', 1], ['Mudar tudo de uma vez mostra o que ajudou.', 1]]);
          return { q: `Verdadeiro ou falso: "${f[0]}"`, a: f[1], opts: ['verdadeiro', 'falso'], exp: f[1] ? 'Falso.' : 'Verdadeiro.' };
        },
        6: () => {
          const t = R(0, 1);
          if (t == 0) { const a = R(5, 29), ex = R(0, 3) == 0; return ex ? { q: `O meio do canudo ficou <b>bem em cima do ${a}</b>, sem passar. Que número vai para a ficha? (em m)`, a: a, exp: `Não passou: anota-se ${a} m.` } : { q: `O meio do canudo ficou <b>entre ${a} e ${a + 1}</b> metros. Que número vai para a ficha? (em m)`, a: a + 1, exp: `Passou do ${a}: anota-se ${a + 1} m.` }; }
          const n = R(2, 3), l = R(2, 4); return { q: `A equipe tem <b>${n} crianças</b> e cada uma lança <b>${l} vezes</b>. Quantos lançamentos ao todo?`, a: n * l, exp: `${Array(n).fill(l).join(' + ')} = ${n * l}.` };
        },
      },
    },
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
