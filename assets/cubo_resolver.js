// DidatiClick · Cubo Mágico na Escola: "Monte o meu cubo".
// Modelo do cubo por etiquetas (posição + normal -> cor) e resolução pelo MÉTODO DO LIVRO 1
// (margarida, cruz branca, quinas brancas, segunda camada, cruz amarela, meios amarelos, quinas amarelas).
// Cubo segurado com AMARELO EM CIMA e BRANCO EMBAIXO; no início, azul de frente e vermelho à direita.
// Eixos: x direita, y cima, z frente (os mesmos do cubo 3D em cubo.js).
(function (G) {
  const NOME = { Y: 'amarelo', W: 'branco', B: 'azul', G: 'verde', R: 'vermelho', O: 'laranja' };
  const NOME_F = { Y: 'amarela', W: 'branca', B: 'azul', G: 'verde', R: 'vermelha', O: 'laranja' };
  // cor de cada centro no início (amarelo em cima, azul de frente)
  const CENTRO0 = { '0,1,0': 'Y', '0,-1,0': 'W', '0,0,1': 'B', '0,0,-1': 'G', '1,0,0': 'R', '-1,0,0': 'O' };
  // letra de cor do cubo 3D (cubo.js usa as letras das faces do cubo montado com o branco em cima)
  const COR3D = { W: 'U', Y: 'D', G: 'F', B: 'B', R: 'R', O: 'L' };

  const k = (p, n) => p.join(',') + '|' + n.join(',');
  const POS = [];
  for (let x = -1; x <= 1; x++) for (let y = -1; y <= 1; y++) for (let z = -1; z <= 1; z++) {
    const p = [x, y, z], nz = p.filter(v => v).length;
    if (nz >= 2) POS.push(p);
  }
  const ARESTAS = POS.filter(p => p.filter(v => v).length === 2);
  const QUINAS = POS.filter(p => p.filter(v => v).length === 3);
  const normais = p => [0, 1, 2].filter(a => p[a]).map(a => { const n = [0, 0, 0]; n[a] = p[a]; return n; });

  function rot(v, e, q) {
    let [x, y, z] = v; q = ((q % 4) + 4) % 4;
    for (let i = 0; i < q; i++) { if (e === 0) [y, z] = [-z, y]; else if (e === 1) [x, z] = [z, -x]; else [x, y] = [-y, x]; }
    return [x, y, z];
  }
  const DEF = {
    R: [0, p => p[0] > .5, -1], L: [0, p => p[0] < -.5, 1], U: [1, p => p[1] > .5, -1], D: [1, p => p[1] < -.5, 1],
    F: [2, p => p[2] > .5, -1], B: [2, p => p[2] < -.5, 1], x: [0, () => true, -1], y: [1, () => true, -1], z: [2, () => true, -1],
  };
  function tokens(alg) { return ((alg || '').replace(/[’`´]/g, "'").match(/[RLUDFBxyz][2']?/g) || []); }

  class Estado {
    constructor(m) { this.m = m || new Map(); this.c = Object.assign({}, CENTRO0); }
    static montado() {
      const e = new Estado();
      for (const p of POS) for (const n of normais(p)) e.m.set(k(p, n), CENTRO0[n.join(',')]);
      return e;
    }
    copia() { const e = new Estado(new Map(this.m)); e.c = Object.assign({}, this.c); return e; }
    cor(p, n) { return this.m.get(k(p, n)); }
    centro(n) { return this.c[n.join(',')]; }
    gira(t) {
      const [e, f, q0] = DEF[t[0]]; let q = q0; if (t.endsWith('2')) q *= 2; else if (t.endsWith("'")) q = -q;
      const m2 = new Map();
      for (const [key, cor] of this.m) {
        const [ps, ns] = key.split('|'), p = ps.split(',').map(Number), n = ns.split(',').map(Number);
        if (f(p)) m2.set(k(rot(p, e, q), rot(n, e, q)), cor); else m2.set(key, cor);
      }
      this.m = m2;
      if ('xyz'.includes(t[0])) { const c2 = {}; for (const ks in this.c) c2[rot(ks.split(',').map(Number), e, q).join(',')] = this.c[ks]; this.c = c2; }
      return this;
    }
    aplica(alg) { tokens(alg).forEach(t => this.gira(t)); return this; }
    // peça (aresta ou quina) com essas cores: posição e cor por normal
    acha(cores) {
      const alvo = [...cores].sort().join('');
      for (const p of (cores.length === 2 ? ARESTAS : QUINAS)) {
        const st = normais(p).map(n => [n, this.cor(p, n)]);
        if (st.map(s => s[1]).sort().join('') === alvo) return { p, st, onde: c => st.find(s => s[1] === c)[0] };
      }
      return null;
    }
    resolvido() {
      for (const p of POS) for (const n of normais(p)) if (this.cor(p, n) !== this.centro(n)) return false;
      return true;
    }
  }

  const eq = (a, b) => a[0] === b[0] && a[1] === b[1] && a[2] === b[2];
  const UP = [0, 1, 0], DOWN = [0, -1, 0], FR = [0, 0, 1], RI = [1, 0, 0], LE = [-1, 0, 0], BA = [0, 0, -1];
  // giros do cubo inteiro (y) que levam a posição p (x, z) para a frente-direita ou para a frente
  const QUARTOS = ['', 'y', 'y2', "y'"];
  function yPara(p, alvo) {           // qual y leva o ponto p (só x e z importam) até alvo
    for (const t of QUARTOS) { const r = t ? rot(p, 1, t === 'y' ? -1 : t === 'y2' ? -2 : 1) : p; if (r[0] === alvo[0] && r[2] === alvo[2]) return t; }
    return null;
  }
  function uPara(p, alvo) {           // qual U leva p até alvo (camada de cima)
    for (const t of ['', 'U', 'U2', "U'"]) { const r = t ? rot(p, 1, t === 'U' ? -1 : t === 'U2' ? -2 : 1) : p; if (r[0] === alvo[0] && r[2] === alvo[2]) return t; }
    return null;
  }

  function resolve(inicial) {
    const e = inicial.copia(), passos = [];
    let etapa = '';
    const faz = (alg, titulo, texto) => {
      const ts = tokens(alg); if (!ts.length) return;
      e.aplica(alg); passos.push({ etapa, titulo, texto, movs: ts });
    };
    const branco = 'W', amar = 'Y';
    const ehPetala = p => { const v = e.cor(p, UP); return v === branco; };
    const PET = [[0, 1, 1], [1, 1, 0], [0, 1, -1], [-1, 1, 0]];
    const petalas = () => PET.filter(ehPetala).length;
    const protege = (slot, nomeSlot) => {     // gira U até o meio de cima 'slot' não ser pétala
      let u = '';
      for (const t of ['', 'U', 'U2', "U'"]) { const s = e.copia().aplica(t); if (s.cor(slot, UP) !== branco) { u = t; break; } }
      if (u) faz(u, 'Proteja a margarida', `O meio de cima da ${nomeSlot} já é uma pétala. Gire ${u.replace("'", '’')} para deixar esse lugar livre antes de girar a face.`);
    };
    const nomeAresta = (cs) => 'o meio ' + cs.map(c => NOME[c]).join(' e ');
    let guarda = 0;

    // ---------------------------------------------------------- 0. APROVEITAR A CRUZ QUE JÁ EXISTE
    etapa = 'Cruz branca';
    const CRUZ = [[0, -1, 1], [1, -1, 0], [0, -1, -1], [-1, -1, 0]];
    const cruzCertos = s => CRUZ.filter(p => normais(p).every(n => s.cor(p, n) === s.centro(n)));
    {
      let best = ['', cruzCertos(e).length];
      for (const t of ['D', 'D2', "D'"]) { const c = cruzCertos(e.copia().aplica(t)).length; if (c > best[1]) best = [t, c]; }
      if (best[0]) faz(best[0], 'Alinhe a camada de baixo', `${best[1] === 4 ? 'A cruz branca já está pronta' : 'Parte da cruz branca já está pronta'}, só falta girar a camada de baixo. Gire só a camada de baixo (${best[0].replace("'", '’')}): ${best[1] === 4 ? 'os 4 meios brancos' : best[1] === 1 ? '1 meio branco' : best[1] + ' meios brancos'} passam a combinar com os centros.`);
    }
    guarda = 0;
    while (cruzCertos(e).length > 0 && cruzCertos(e).length < 4 && guarda++ < 4) {
      const certos = cruzCertos(e);
      const falta = CRUZ.find(p => !certos.includes(p));
      const y = yPara(falta, [0, -1, 1]);
      const cor = e.centro([falta[0], 0, falta[2]]);
      if (y) faz(y, 'Gire o cubo inteiro', `${certos.length === 1 ? 'Um meio da cruz branca já está certo' : certos.length + ' meios da cruz branca já estão certos'}: vamos aproveitá-los. Gire o cubo inteiro, com o amarelo em cima, até o centro ${NOME[cor]} ficar de frente.`);
      const seq = encaixaCruz(e, cor);
      if (!seq) break;
      faz(seq, `Encaixe o meio branco e ${NOME[cor]}`, `Faça ${seq.replace(/'/g, '’')}: o meio branco e ${NOME[cor]} entra na cruz, embaixo do centro ${NOME[cor]}, e os meios que já estavam certos continuam no lugar.`);
    }

    // ---------------------------------------------------------- 1. MARGARIDA
    etapa = 'Margarida';
    const cruzPronta = () => [[0, -1, 1], [1, -1, 0], [0, -1, -1], [-1, -1, 0]].every(p => normais(p).every(n => e.cor(p, n) === e.centro(n)));
    const pulaCruz = cruzPronta();
    while (!pulaCruz && petalas() < 4 && guarda++ < 40) {
      // escolhe um meio branco que não seja pétala, preferindo os mais fáceis (casos 1 e 2)
      const cand = [];
      for (const p of ARESTAS) {
        const st = normais(p).map(n => [n, e.cor(p, n)]), b = st.find(s => s[1] === branco);
        if (!b || (p[1] === 1 && eq(b[0], UP))) continue;
        const outra = st.find(s => s[1] !== branco)[1];
        const prio = p[1] === 0 ? 0 : p[1] === -1 ? 1 : 2;
        cand.push({ p, n: b[0], outra, prio });
      }
      cand.sort((a, b) => a.prio - b.prio);
      const c = cand[0], nome = nomeAresta([branco, c.outra]);
      if (c.p[1] === 0) {                       // camada do meio: casos 1 e 2
        const y = yPara(c.p, [1, 0, 1]);
        if (y) faz(y, 'Gire o cubo inteiro', `Gire o cubo inteiro, com o amarelo sempre em cima, até ${nome} ficar na frente-direita.`);
        const st = normais([1, 0, 1]).map(n => [n, e.cor([1, 0, 1], n)]), b = st.find(s => s[1] === branco);
        if (eq(b[0], FR)) {
          protege([1, 1, 0], 'direita');
          faz('R', 'Margarida · Caso 1', `${cap(nome)} está no meio, com o branco virado para a frente. Faça R: ele sobe e vira pétala.`);
        } else {
          protege([0, 1, 1], 'frente');
          faz("F'", 'Margarida · Caso 2', `${cap(nome)} está no meio, com o branco virado para a direita. Faça F’: ele sobe e vira pétala.`);
        }
      } else if (c.p[1] === -1) {               // camada de baixo: casos 3 e 4
        const y = yPara(c.p, [0, -1, 1]);
        if (y) faz(y, 'Gire o cubo inteiro', `Gire o cubo inteiro, com o amarelo sempre em cima, até ${nome} ficar na frente, embaixo.`);
        const b = normais([0, -1, 1]).find(n => e.cor([0, -1, 1], n) === branco);
        protege([0, 1, 1], 'frente');
        if (eq(b, DOWN)) {
          faz('F2', 'Margarida · Caso 3', `${cap(nome)} está embaixo, com o branco virado para baixo. Faça F2: ele sobe inteiro e vira pétala.`);
        } else {
          faz("F'", 'Margarida · Caso 4', `${cap(nome)} está embaixo, com o branco virado para a frente. Faça F’: ele vai para a frente-direita, e vira o Caso 1.`);
          protege([1, 1, 0], 'direita');
          faz('R', 'Margarida · Caso 1', 'Agora faça R: ele sobe e vira pétala.');
        }
      } else {                                  // em cima, deitado: caso 5
        const y = yPara(c.p, [0, 1, 1]);
        if (y) faz(y, 'Gire o cubo inteiro', `Gire o cubo inteiro, com o amarelo sempre em cima, até ${nome} ficar na frente, em cima.`);
        faz('F', 'Margarida · Caso 5', `${cap(nome)} está em cima, mas com o branco virado para a frente. Faça F: ele desce para a frente-direita, e vira o Caso 1.`);
        protege([1, 1, 0], 'direita');
        faz('R', 'Margarida · Caso 1', 'Agora faça R: ele sobe e vira pétala.');
      }
    }
    if (!pulaCruz && petalas() < 4) return { erro: 'margarida' };

    // ---------------------------------------------------------- 2. CRUZ BRANCA
    etapa = 'Cruz branca';
    for (let i = 0; i < (pulaCruz ? 0 : 4); i++) {
      // pétala ainda em cima
      const p = PET.find(ehPetala);
      const outra = normais(p).map(n => e.cor(p, n)).find(c => c !== branco);
      // centro com essa cor
      const nc = [FR, RI, BA, LE].find(n => e.centro(n) === outra);
      const y = yPara(nc, [0, 0, 1]);
      if (y) faz(y, 'Gire o cubo inteiro', `A próxima pétala tem ${NOME[outra]}. Gire o cubo inteiro, com o amarelo em cima, até o centro ${NOME[outra]} ficar de frente.`);
      const pp = PET.find(q => ehPetala(q) && normais(q).some(n => e.cor(q, n) === outra));
      const u = uPara(pp, [0, 1, 1]);
      if (u) faz(u, 'Combine a pétala', `Gire ${u.replace("'", '’')} até a pétala que tem ${NOME[outra]} ficar bem em cima do centro ${NOME[outra]}.`);
      faz('F2', 'Desça a pétala', `A cor da pétala combina com o centro da frente (${NOME[outra]} sobre ${NOME[outra]}). Faça F2: ela desce para a cruz branca.`);
    }

    // ---------------------------------------------------------- 3. QUINAS BRANCAS
    etapa = 'Primeira camada';
    const quinaOk = p => normais(p).every(n => e.cor(p, n) === e.centro(n));
    const DFR = [1, -1, 1], UFR = [1, 1, 1];
    guarda = 0;
    while (QUINAS.filter(p => p[1] === -1).some(p => !quinaOk(p)) && guarda++ < 20) {
      const cima = QUINAS.filter(p => p[1] === 1 && normais(p).some(n => e.cor(p, n) === branco));
      if (cima.length) {
        const p = cima[0], cs = normais(p).map(n => e.cor(p, n)).filter(c => c !== branco);
        const nome = 'a quina branca, ' + NOME_F[cs[0]] + ' e ' + NOME_F[cs[1]];
        // lugar: embaixo, entre os dois centros dessas cores
        const n1 = [FR, RI, BA, LE].find(n => e.centro(n) === cs[0]), n2 = [FR, RI, BA, LE].find(n => e.centro(n) === cs[1]);
        const lugar = [n1[0] + n2[0], -1, n1[2] + n2[2]];
        const y = yPara(lugar, [1, -1, 1]);
        if (y) faz(y, 'Gire o cubo inteiro', `Vamos colocar ${nome}. Gire o cubo inteiro até o lugar dela (embaixo, entre o centro ${NOME[cs[0]]} e o ${NOME[cs[1]]}) ficar na frente-direita.`);
        const q = QUINAS.find(t => t[1] === 1 && normais(t).map(n => e.cor(t, n)).sort().join('') === [branco, ...cs].sort().join(''));
        const u = uPara(q, [1, 1, 1]);
        if (u) faz(u, 'Quina em cima do lugar', `Gire ${u.replace("'", '’')} até ${nome} ficar bem em cima do lugar dela, na frente-direita.`);
        const b = normais(UFR).find(n => e.cor(UFR, n) === branco);
        const vezes = eq(b, RI) ? 1 : eq(b, UP) ? 3 : 5, lado = eq(b, RI) ? 'para a direita' : eq(b, UP) ? 'para cima' : 'para a frente';
        faz(Array(vezes).fill("R U R' U'").join(' '), `Desça a quina · branco ${lado}`,
          `O branco da quina está virado ${lado}: faça R U R’ U’ ${vezes} ${vezes === 1 ? 'vez' : 'vezes'}.`);
      } else {
        const p = QUINAS.find(t => t[1] === -1 && !quinaOk(t));
        const y = yPara(p, [1, -1, 1]);
        if (y) faz(y, 'Gire o cubo inteiro', 'Há uma quina branca presa embaixo, no lugar errado ou virada. Gire o cubo inteiro até ela ficar na frente-direita, embaixo.');
        faz("R U R' U'", 'A quina presa embaixo', 'Faça R U R’ U’ uma vez: ela sobe para a camada de cima.');
      }
    }

    // ---------------------------------------------------------- 4. SEGUNDA CAMADA
    etapa = 'Segunda camada';
    const D_ = "U R U' R' U' F' U F", E_ = "U' L' U L U F U' F'";
    const meioOk = p => normais(p).every(n => e.cor(p, n) === e.centro(n));
    const MEIOS = ARESTAS.filter(p => p[1] === 0);
    guarda = 0;
    while (MEIOS.some(p => !meioOk(p)) && guarda++ < 20) {
      const cima = ARESTAS.filter(p => p[1] === 1 && !normais(p).some(n => e.cor(p, n) === amar));
      if (cima.length) {
        const p = cima[0], topo = e.cor(p, UP), lado = normais(p).filter(n => !eq(n, UP)).map(n => e.cor(p, n))[0];
        const nc = [FR, RI, BA, LE].find(n => e.centro(n) === lado);
        const y = yPara(nc, [0, 0, 1]);
        if (y) faz(y, 'Gire o cubo inteiro', `Vamos encaixar o meio ${NOME[lado]} e ${NOME[topo]}. Gire o cubo inteiro até o centro ${NOME[lado]} ficar de frente.`);
        const q = ARESTAS.find(t => t[1] === 1 && e.cor(t, UP) === topo && normais(t).some(n => !eq(n, UP) && e.cor(t, n) === lado));
        const u = uPara(q, [0, 1, 1]);
        if (u) faz(u, 'Forme o T', `Gire ${u.replace("'", '’')} até o ${NOME[lado]} do meio ficar em cima do centro ${NOME[lado]}: forma-se um T de cabeça para baixo.`);
        if (e.centro(RI) === topo) faz(D_, 'Meio para a direita', `A cor de cima do meio (${NOME[topo]}) é a do centro da direita: faça o algoritmo da direita.`);
        else faz(E_, 'Meio para a esquerda', `A cor de cima do meio (${NOME[topo]}) é a do centro da esquerda: faça o algoritmo da esquerda.`);
      } else {
        const p = MEIOS.find(t => !meioOk(t));
        const y = yPara(p, [1, 0, 1]);
        if (y) faz(y, 'Gire o cubo inteiro', 'Há um meio preso na camada do meio, no lugar errado ou invertido. Gire o cubo inteiro até ele ficar na frente-direita.');
        faz(D_, 'Meio preso: tire de lá', 'Faça o algoritmo da direita: o meio preso sobe para a camada de cima.');
      }
    }

    // ---------------------------------------------------------- 5. CRUZ AMARELA
    etapa = 'Cruz amarela';
    const CR = "F R U R' U' F'";
    const am = p => e.cor(p, UP) === amar;
    guarda = 0;
    while (PET.filter(am).length < 4 && guarda++ < 6) {
      const n = PET.filter(am).length;
      if (n === 0) { faz(CR, 'Cruz amarela · ponto', 'Em cima só o centro é amarelo (o ponto). Faça F R U R’ U’ F’: vira um L.'); continue; }
      const [a, b] = PET.filter(am);
      const linha = a[0] === -b[0] && a[2] === -b[2];
      if (linha) {
        if (!am([1, 1, 0])) faz('U', 'Deite a linha', 'A linha amarela está em pé (da frente para trás). Gire U para deixá-la deitada, da esquerda para a direita.');
        faz(CR, 'Cruz amarela · linha', 'Com a linha deitada, faça F R U R’ U’ F’: a cruz amarela fica pronta.');
      } else {
        let u = '';
        for (const t of ['', 'U', 'U2', "U'"]) { const s = e.copia().aplica(t); if (s.cor([0, 1, -1], UP) === amar && s.cor([-1, 1, 0], UP) === amar) { u = t; break; } }
        if (u) faz(u, 'Segure o L', `Gire ${u.replace("'", '’')} até as pontas do L apontarem para trás e para a esquerda.`);
        faz(CR, 'Cruz amarela · L', 'Com o L certo, faça F R U R’ U’ F’: ele vira uma linha deitada.');
      }
    }

    // ---------------------------------------------------------- 6. MEIOS AMARELOS NO LUGAR
    etapa = 'Meios amarelos';
    const SU = "R U R' U R U2 R' U";
    const LADOS = [[0, 1, 1, FR], [1, 1, 0, RI], [0, 1, -1, BA], [-1, 1, 0, LE]];
    const combinamEm = s => LADOS.filter(([x, y, z, n]) => s.cor([x, y, z], n) === s.centro(n));
    guarda = 0;
    while (combinamEm(e).length < 4 && guarda++ < 8) {
      let melhor = null;
      for (const t of ['', 'U', 'U2', "U'"]) { const s = e.copia().aplica(t), c = combinamEm(s).length; if (!melhor || c > melhor[1]) melhor = [t, c]; }
      if (melhor[0]) faz(melhor[0], 'Combine os meios', `Gire ${melhor[0].replace("'", '’')}: assim ${melhor[1] === 4 ? 'os 4 meios amarelos combinam' : melhor[1] + ' meios amarelos combinam'} com os centros de baixo.`);
      const ok = combinamEm(e);
      if (ok.length === 4) break;
      if (ok.length === 2) {
        const n1 = ok[0][3], n2 = ok[1][3];
        if (n1[0] === -n2[0] && n1[2] === -n2[2]) {
          faz(SU, 'Meios opostos', 'Os dois meios que combinam estão em lados opostos. Faça R U R’ U R U2 R’ U uma vez e procure de novo.');
        } else {
          // giro do cubo que leva os dois para trás e direita
          let y = null;
          for (const t of QUARTOS) {
            const q = t === '' ? 0 : t === 'y' ? -1 : t === 'y2' ? -2 : 1;
            const a = rot(n1, 1, q), b = rot(n2, 1, q);
            const ehTD = v => eq(v, BA) || eq(v, RI);
            if (ehTD(a) && ehTD(b)) { y = t; break; }
          }
          if (y) faz(y, 'Gire o cubo inteiro', 'Dois meios vizinhos combinam. Gire o cubo inteiro até eles ficarem atrás e à direita.');
          faz(SU, 'Troque dois meios', 'Com os dois que combinam atrás e à direita, faça R U R’ U R U2 R’ U.');
        }
      }
    }

    // ---------------------------------------------------------- 7. QUINAS AMARELAS NO LUGAR
    etapa = 'Quinas no lugar';
    const PQ = "U R U' L' U R' U' L";
    const CIMA_Q = QUINAS.filter(p => p[1] === 1);
    const noLugar = (s, p) => normais(p).map(n => s.cor(p, n)).sort().join('') === normais(p).map(n => s.centro(n)).sort().join('');
    guarda = 0;
    while (CIMA_Q.some(p => !noLugar(e, p)) && guarda++ < 6) {
      const certa = CIMA_Q.find(p => noLugar(e, p));
      if (certa) {
        const y = yPara(certa, [1, 1, 1]);
        if (y) faz(y, 'Gire o cubo inteiro', 'Uma quina amarela já está no lugar (as cores dela são as dos três centros em volta). Gire o cubo inteiro até ela ficar na frente-direita, em cima.');
        faz(PQ, 'Ciclo de quinas', 'Faça U R U’ L’ U R’ U’ L: a quina da frente-direita fica parada e as outras três trocam de lugar em roda.');
      } else {
        faz(PQ, 'Ciclo de quinas', 'Nenhuma quina amarela está no lugar. Faça U R U’ L’ U R’ U’ L uma vez, em qualquer posição, e procure de novo.');
      }
    }

    // ---------------------------------------------------------- 8. VIRAR AS QUINAS AMARELAS
    etapa = 'Virar as quinas';
    const virada = (s, p) => s.cor(p, UP) !== amar;
    let comecou = false;
    guarda = 0;
    while (CIMA_Q.some(p => virada(e, p)) && guarda++ < 8) {
      if (!comecou) {
        const p = CIMA_Q.find(q => virada(e, q));
        const y = yPara(p, [1, 1, 1]);
        if (y) faz(y, 'Gire o cubo inteiro', 'Gire o cubo inteiro até uma quina virada (amarelo para o lado) ficar na frente-direita, em cima. Depois disso, não gire mais o cubo inteiro.');
        comecou = true;
      } else {
        let u = '';
        for (const t of ['U', 'U2', "U'"]) { const s = e.copia().aplica(t); if (virada(s, UFR)) { u = t; break; } }
        faz(u, 'Próxima quina', `Gire só a camada de cima: ${u.replace("'", '’')} traz a próxima quina virada para a frente-direita.`);
      }
      let n = 0;
      { const s = e.copia(); while (virada(s, UFR) && n < 6) { s.aplica("R' D' R D R' D' R D"); n += 2; } }
      if (n >= 6) return { erro: 'giro', passos };
      faz(Array(n).fill("R' D' R D").join(' '), `Vire a quina · ${n} vezes`, `Faça R’ D’ R D ${n} vezes, até o amarelo dessa quina ficar para cima. As camadas de baixo parecem bagunçadas: é normal.`);
    }
    let fim = '';
    for (const t of ['', 'U', 'U2', "U'"]) if (e.copia().aplica(t).resolvido()) { fim = t; break; }
    if (fim) faz(fim, 'Alinhe a camada de cima', `Gire ${fim.replace("'", '’')}: a camada de cima encaixa e o cubo está montado!`);
    if (!e.resolvido()) return { erro: 'fim', passos };
    return { passos };
  }
  // ------ busca curta para encaixar um meio da cruz na frente-embaixo sem desmanchar os que já estão certos
  let PERM = null;
  function perms() {
    if (PERM) return PERM;
    PERM = {};
    for (const t of ['U', "U'", 'U2', 'F', "F'", 'F2', 'R', "R'", 'R2', 'L', "L'", 'L2', 'B', "B'", 'B2']) {
      const e = new Estado(); for (const p of POS) for (const n of normais(p)) e.m.set(k(p, n), k(p, n));
      e.gira(t); const d = {}; for (const [key, lab] of e.m) d[lab] = key; PERM[t] = d;
    }
    return PERM;
  }
  function encaixaCruz(e, cor) {
    const P = perms(), DOWN_ = [0, -1, 0];
    // os 4 meios brancos: [chave do branco, chave da outra cor], e onde cada um precisa ficar
    const pecas = [], alvo = [];
    for (const p of ARESTAS) {
      const ns = normais(p), b = ns.find(n => e.cor(p, n) === 'W'); if (!b) continue;
      const o = ns.find(n => !eq(n, b)), c = e.cor(p, o);
      const sn = [[0, 0, 1], [1, 0, 0], [0, 0, -1], [-1, 0, 0]].find(n => e.centro(n) === c);
      const casa = [sn[0], -1, sn[2]];
      const certo = eq(p, casa) && eq(b, DOWN_);
      pecas.push([k(p, b), k(p, o)]);
      alvo.push(certo || c === cor ? [k(casa, DOWN_), k(casa, sn)] : null);
    }
    const fim = st => st.every((x, i) => !alvo[i] || (x[0] === alvo[i][0] && x[1] === alvo[i][1]));
    if (fim(pecas)) return '';
    const chave = st => st.map(x => x.join('/')).join(';');
    let fila = [[pecas, []]]; const visto = new Set([chave(pecas)]);
    for (let prof = 0; prof < 7; prof++) {
      const prox = [];
      for (const [st, seq] of fila) {
        const ult = seq.length ? seq[seq.length - 1][0] : '';
        for (const t in P) {
          if (t[0] === ult) continue;
          const n2 = st.map(x => [P[t][x[0]], P[t][x[1]]]);
          const kk = chave(n2); if (visto.has(kk)) continue; visto.add(kk);
          const s2 = seq.concat([t]);
          if (fim(n2)) return s2.join(' ');
          prox.push([n2, s2]);
        }
      }
      fila = prox;
    }
    return null;
  }
  function inv(alg) { return tokens(alg).reverse().map(t => t.endsWith('2') ? t : t.endsWith("'") ? t.slice(0, -1) : t + "'").join(' '); }
  function cap(s) { return s[0].toUpperCase() + s.slice(1); }

  // ---------------------------------------------------------- conferência do cubo pintado
  const CORES = ['Y', 'W', 'B', 'G', 'R', 'O'];
  function confere(e) {
    const cont = {}; CORES.forEach(c => cont[c] = 0);
    for (const v of e.m.values()) { if (!(v in cont)) return { ok: false, msg: 'Ainda há quadradinhos sem cor. Pinte todos os 54.' }; cont[v]++; }
    // os centros não entram em e.m: cada cor tem 8 etiquetas fora do centro
    const errosCont = CORES.filter(c => cont[c] !== 8).map(c => `${NOME[c]}: ${cont[c] + 1}`);
    if (errosCont.length) return { ok: false, msg: 'Cada cor aparece 9 vezes no cubo (contando o centro). Do jeito que está pintado: ' + errosCont.join('; ') + '. Confira as faces.' };
    const sol = Estado.montado();
    // arestas
    const idA = {}, idQ = {};
    ARESTAS.forEach((p, i) => idA[normais(p).map(n => sol.cor(p, n)).sort().join('')] = i);
    QUINAS.forEach((p, i) => idQ[normais(p).map(n => sol.cor(p, n)).sort().join('')] = i);
    const permA = [], permQ = []; let flip = 0, giro = 0;
    for (const p of ARESTAS) {
      const cs = normais(p).map(n => e.cor(p, n)), id = idA[cs.slice().sort().join('')];
      if (id === undefined) return { ok: false, msg: `Há um meio com as cores ${NOME[cs[0]]} e ${NOME[cs[1]]}. Essa peça não existe (são cores opostas ou repetidas). Confira as faces.` };
      if (permA.includes(id)) return { ok: false, msg: `O meio ${NOME[cs[0]]} e ${NOME[cs[1]]} aparece duas vezes. Confira as faces.` };
      permA.push(id);
      flip += orientaAresta(p, e);
    }
    for (const p of QUINAS) {
      const cs = normais(p).map(n => e.cor(p, n)), id = idQ[cs.slice().sort().join('')];
      if (id === undefined) return { ok: false, msg: `Há uma quina com as cores ${cs.map(c => NOME[c]).join(', ')}. Essa peça não existe. Confira as faces.` };
      if (permQ.includes(id)) return { ok: false, msg: `A quina ${cs.map(c => NOME[c]).join(', ')} aparece duas vezes. Confira as faces.` };
      // ordem das cores no sentido horário tem de bater com a peça de verdade
      if (!mesmoSentido(ordemHoraria(p, e), ordemHoraria(QUINAS[id], sol))) return { ok: false, msg: `A quina ${cs.map(c => NOME[c]).join(', ')} está com as cores em ordem impossível (como se as etiquetas tivessem sido trocadas). Confira as faces.` };
      permQ.push(id);
      giro += orientaQuina(p, e);
    }
    if (flip % 2) return { ok: false, msg: 'Do jeito que está pintado, um meio estaria virado sozinho, o que não acontece num cubo de verdade. Provavelmente um quadradinho foi pintado errado. Confira as faces.' };
    if (giro % 3) return { ok: false, msg: 'Do jeito que está pintado, uma quina estaria girada sozinha, o que não acontece num cubo de verdade. Provavelmente um quadradinho foi pintado errado. Confira as faces.' };
    if (paridade(permA) !== paridade(permQ)) return { ok: false, msg: 'Do jeito que está pintado, só duas peças estariam trocadas de lugar, o que não acontece num cubo de verdade. Provavelmente dois quadradinhos foram pintados trocados. Confira as faces.' };
    return { ok: true };
  }
  function orientaAresta(p, s) {
    const ns = normais(p), cs = ns.map(n => s.cor(p, n));
    const prim = ns.find(n => n[1]) || ns.find(n => n[2]);
    const cp = cs.find(c => c === 'Y' || c === 'W') || cs.find(c => c === 'B' || c === 'G');
    return s.cor(p, prim) === cp ? 0 : 1;
  }
  function ordemHoraria(p, s) {      // cores da quina começando pela normal vertical, em sentido fixo
    const ny = [0, p[1], 0], nx = [p[0], 0, 0], nz = [0, 0, p[2]];
    const tri = p[0] * p[1] * p[2];  // decide o sentido
    const ord = tri > 0 ? [ny, nx, nz] : [ny, nz, nx];
    return ord.map(n => s.cor(p, n));
  }
  function mesmoSentido(a, b) { for (let i = 0; i < 3; i++) if (a.every((c, j) => c === b[(j + i) % 3])) return true; return false; }
  function orientaQuina(p, s) { const o = ordemHoraria(p, s); return o.findIndex(c => c === 'Y' || c === 'W'); }
  function paridade(perm) {
    const v = perm.slice(); let t = 0;
    for (let i = 0; i < v.length; i++) while (v[i] !== i) { const j = v[i]; [v[i], v[j]] = [v[j], v[i]]; t++; }
    return t % 2;
  }

  // ---------------------------------------------------------- grade da pintura -> estado
  // Cada face é lida com o amarelo em cima (laterais), ou como na planificação (cima e baixo).
  // grade[f][linha][coluna]; f em U F R B L D (U = amarela, F = azul, R = vermelha, B = verde, L = laranja, D = branca).
  const GRADE = {
    U: (r, c) => [[c - 1, 1, r - 1], UP], F: (r, c) => [[c - 1, 1 - r, 1], FR], R: (r, c) => [[1, 1 - r, 1 - c], RI],
    B: (r, c) => [[1 - c, 1 - r, -1], BA], L: (r, c) => [[-1, 1 - r, c - 1], LE], D: (r, c) => [[c - 1, -1, 1 - r], DOWN],
  };
  function daGrade(grade) {
    const e = new Estado();
    for (const f in GRADE) for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
      if (r === 1 && c === 1) continue;
      const [p, n] = GRADE[f](r, c); e.m.set(k(p, n), grade[f][r][c]);
    }
    return e;
  }
  function paraGrade(e) {
    const g = {};
    for (const f in GRADE) { g[f] = [0, 1, 2].map(r => [0, 1, 2].map(c => { const [p, n] = GRADE[f](r, c); return r === 1 && c === 1 ? e.centro(n) : e.cor(p, n); })); }
    return g;
  }
  // monta as peças do cubo 3D (cubo.js) a partir do estado
  function para3D(e, cubo3d) {
    cubo3d.reset();
    for (const pc of cubo3d.pecas) {
      const p = pc.p, x2 = [p[0], -p[1], -p[2]];       // o cubo 3D começa com o branco em cima: o modelo daqui é o mesmo cubo virado (x2)
      pc.st.forEach(s => {
        const n = [s.n[0], -s.n[1], -s.n[2]];
        const cor = p.filter(v => v).length === 1 ? e.centro(n) : e.cor(x2, n);
        s.f = COR3D[cor] || 'X';
      });
    }
    cubo3d.aplica('x2');
  }

  G.CuboResolver = { Estado, resolve, confere, daGrade, paraGrade, para3D, tokens, NOME, COR3D, CORES, GRADE };
})(typeof window !== 'undefined' ? window : globalThis);
