// S11 · Consumo: simulações e dados dos desafios
const NV = '#0E2354', LJ = '#F7821F', AZ = '#2457D6', VD = '#15803D', VM = '#D7263D', CZ = '#6B7280', RX = '#7A4BB5', TQ = '#0E9AA7';
// M1: quando o conforto vira obrigação
SW.camisa = function (el) {
  cena(el, [{ id: 'n', r: 'têm o aparelho', a: 0, b: 29, v: 6 }], s => {
    let g = ''; for (let i = 0; i < 30; i++) { const x = 20 + (i % 10) * 35.5, y = 40 + Math.floor(i / 10) * 40, h = i < s.n; g += gente(x, y, i == 29 ? VM : h ? AZ : '#C9D2E6', .72); if (h) g += R(x + 7, y - 20, 6, 10, NV, { r: 1.5 }); }
    const f = s.n / 29, m = s.n < 4 ? 0 : s.n < 14 ? 1 : s.n < 24 ? 2 : 3, L = ['O aviso vai no mural', 'O aviso vai no mural e no grupo', 'O aviso vai no grupo; o mural atrasa', 'O aviso só vai no grupo'];
    g += R(20, 140, 320, 14, '#EEF1F7', { r: 7 }) + R(20, 140, Math.max(6, 320 * f * f), 14, VM, { r: 7 }) + T(180, 170, 'o que o aluno de vermelho perde por não ter', { fs: 11, c: CZ });
    return { f: [360, 176, g], n: `<b>${L[m]}.</b> ` + ['Quem tem é exceção: é luxo ou curiosidade.', 'Ter ajuda. Não ter ainda não atrapalha.', 'Quem não tem já pergunta aos outros o que houve.', 'Ninguém o expulsou, e ele ficou de fora. O aparelho não mudou: mudaram os outros.'][m] }; });
};
// M2: preço e prestígio
SW.abacaxi = function (el) {
  const ab = (x, y, e) => `<g transform="translate(${x} ${y}) scale(${e})"><path d="M0 -26 L-12 -40 L-4 -36 L0 -50 L4 -36 L12 -40 Z" fill="${VD}"/><ellipse cy="-8" rx="13" ry="19" fill="${LJ}" stroke="${NV}"/></g>`;
  cena(el, [{ id: 'p', r: 'preço', a: 1, b: 100, v: 90 }], s => {
    const n = Math.max(1, Math.round(100 * Math.pow(1 - (s.p - 1) / 100, 2.2))), pr = Math.round(100 * (1 - n / 100) * Math.min(1, s.p / 40)); let g = '';
    for (let i = 0; i < 100; i++) { const x = 16 + (i % 20) * 17.2, y = 24 + Math.floor(i / 20) * 24; g += i < n ? ab(x, y - 4, .4) : R(x - 5, y - 16, 10, 13, '#E3E8F2', { r: 2 }); }
    g += T(14, 142, 'prestígio', { fs: 11.5, a: 'start' }) + R(78, 131, 260, 14, '#EEF1F7', { r: 7 }) + R(78, 131, Math.max(6, 2.6 * pr), 14, RX, { r: 7 });
    return { f: [360, 152, g], n: `<b>${n}</b> ${n > 1 ? 'famílias põem' : 'família põe'} o abacaxi na mesa. ` + (n <= 5 ? 'Todos comentam a festa. Vale até alugar um.' : n < 40 ? 'Ainda impressiona, mas os mais ricos já procuram outra fruta.' : n < 85 ? 'Virou sobremesa de domingo. O sinal se gastou.' : 'Ninguém repara. Agora, enfim, alguém o come.') }; });
};
// M3: o roupão de Diderot
SW.roupao = function (el) {
  const I = [['roupão', 0, 'presente'], ['cadeira', 60], ['mesa', 140], ['gravuras', 90], ['cortina', 70], ['espelho', 160], ['relógio', 180]];
  cena(el, [{ id: 'n', bt: 'Trocar o que destoa', on: s => { s.k = s.k === undefined ? 0 : Math.min(6, s.k + 1); } }, { id: 'r', bt: 'Voltar ao roupão velho', c: 'alt', on: s => { s.k = undefined; } }], s => {
    const k = s.k === undefined ? -1 : s.k; let g = '', tot = 0; I.forEach((q, i) => { const x = 8 + (i % 4) * 88, y = 6 + Math.floor(i / 4) * 58, nv = i <= k, pr = i == k + 1 && k >= 0; if (nv) tot += q[1]; g += R(x, y, 80, 48, nv ? '#FDE7D3' : '#EEF1F7', { r: 8, s: nv ? LJ : pr ? VM : '#C9D2E6' }) + T(x + 40, y + 21, q[0], { fs: 12 }) + T(x + 40, y + 38, nv ? (q[2] || q[1] + ' moedas') : pr ? 'destoa!' : k < 0 ? 'velho amigo' : 'velho', { fs: 11, c: nv ? LJ : pr ? VM : CZ }); });
    g += T(312, 88, 'gasto', { fs: 11, c: CZ }) + T(312, 108, fmt(tot), { fs: 18, c: NV });
    return { f: [360, 122, g], n: k < 0 ? 'Tudo é velho, e tudo combina. Ninguém sente falta de nada. Toque para aceitar o presente.' : k == 0 ? 'O roupão foi de graça. Agora olhe para a <b>cadeira</b>.' : k < 6 ? `A última troca: <b>${I[k][0]}</b>. Ficou lindo. Só ${I[k + 1][0] == 'gravuras' ? 'as gravuras' : /cadeira|mesa|cortina/.test(I[k + 1][0]) ? 'a ' + I[k + 1][0] : 'o ' + I[k + 1][0]} agora parece pobre.` : `O presente grátis custou <b>${fmt(tot)} moedas</b>. Tudo combina de novo, como no começo.` }; });
};
// M4: parcelas
SW.carne = function (el) {
  cena(el, [{ id: 'j', r: 'juros por mês', a: 0, b: 12, v: 4, st: .5, fmt: v => fmt(v) + '%' }, { id: 'n', r: 'parcelas', a: 1, b: 24, v: 12 }], s => {
    const i = s.j / 100, p = i ? 1200 * i / (1 - Math.pow(1 + i, -s.n)) : 1200 / s.n, t = p * s.n, k = 330 / Math.max(t, 2400), a = 1200 * k; let g = R(15, 24, a, 40, AZ, { r: 4 }) + T(15 + a / 2, 49, 'a TV: 1.200', { fs: 12, c: '#fff' }) + R(15 + a, 24, Math.max(0, t * k - a), 40, LJ, { r: 4 });
    if (t > 1201) g += T(15 + a + (t * k - a) / 2, 82, 'o tempo: ' + fmt(Math.round(t - 1200)), { fs: 12, c: LJ, a: t * k > 290 ? 'middle' : 'start' }); g += T(15, 15, `${s.n} × ${fmt(Math.round(p))} = ${fmt(Math.round(t))} reais`, { fs: 13, a: 'start' });
    return { f: [360, 92, g], n: `Paga-se <b>${Math.round((t / 1200 - 1) * 100)}%</b> a mais. ` + (!s.j ? 'Sem juros de verdade, o total não muda. Confira se o preço à vista não teria desconto.' : s.n > 15 ? 'A parcela ficou pequena, e o total cresceu. A parcela pequena é a isca.' : 'Aumente o número de parcelas: a prestação cai e o total sobe.') }; });
};
// M5: a vida da lâmpada
SW.lampada = function (el) {
  cena(el, [{ id: 'l', r: 'vida da lâmpada', a: 500, b: 2500, v: 2000, st: 100, fmt: v => fmt(v) + ' h' }, { id: 'm', r: 'multa por durar mais de 1.000 h', op: ['sem cartel', 'com cartel'] }], s => {
    const n = Math.round(10000 * 1000 / s.l), lz = Math.round(100 - (s.l - 500) / 2000 * 30); let g = ''; const q = Math.round(n / 500); for (let i = 0; i < 40; i++) g += `<circle cx="${20 + (i % 20) * 16.8}" cy="${20 + Math.floor(i / 20) * 24}" r="7" fill="${i < q ? '#FFD35C' : '#EEF1F7'}" stroke="${i < q ? NV : '#C9D2E6'}"/>`;
    g += T(180, 70, 'cada bolinha: 500 lâmpadas vendidas por ano', { fs: 11, c: CZ }) + T(14, 98, 'luz por energia', { fs: 11.5, a: 'start' }) + R(112, 87, 226, 14, '#EEF1F7', { r: 7 }) + R(112, 87, 2.26 * lz, 14, VD, { r: 7 });
    return { f: [360, 108, g], n: `Vendem-se <b>${fmt(n)}</b> lâmpadas por ano. ` + (s.m && s.l > 1000 ? `Durou ${fmt(s.l - 1000)} horas além do acordo: <b>multa</b> para a fábrica.` : s.m ? 'Dentro do acordo. A cidade volta à loja com mais frequência.' : s.l >= 2000 ? 'Dura muito e brilha um pouco menos com a mesma energia.' : 'Brilha mais e morre antes. Quem ganhou com a troca?') }; });
};
// M6: água por uso
SW.armario = function (el) {
  cena(el, [{ id: 'n', r: 'calças por ano', a: 1, b: 12, v: 4 }, { id: 'u', r: 'usos de cada uma', a: 5, b: 200, v: 20, st: 5 }], s => {
    const L = 7500 / s.u, tot = 7500 * s.n; let g = ''; for (let i = 0; i < 12; i++) g += `<path d="M${14 + i * 28} 10 h18 l3 34 h-8 l-4 -22 l-4 22 h-8 Z" fill="${i < s.n ? AZ : '#E3E8F2'}"/>`;
    g += T(14, 76, 'água por uso', { fs: 11.5, a: 'start' }) + R(100, 64, 240, 16, '#EEF1F7', { r: 8 }) + R(100, 64, Math.max(6, 240 * Math.min(1, L / 1500)), 16, TQ, { r: 8 }) + T(180, 104, `${fmt(Math.round(L))} litros a cada vez que se veste`, { fs: 12.5 });
    return { f: [360, 112, g], n: `No ano, <b>${fmt(tot)} litros</b>: o que uma pessoa bebe em ${fmt(Math.round(tot / 730))} anos. ` + (s.u >= 100 ? 'Usar muito dilui a água da fabricação.' : 'Dobre os usos: a água de cada vez cai pela metade.') + ' Comprar menos baixa o total.' }; });
};
// M7: a conta de William Fox
SW.acucar = function (el) {
  cena(el, [{ id: 'f', r: 'famílias', a: 1000, b: 60000, v: 5000, st: 1000 }, { id: 'm', r: 'meses sem açúcar', a: 1, b: 24, v: 12 }], s => {
    const p = Math.round(s.f * s.m / 21), k = Math.round(s.f / 1000); let g = ''; for (let i = 0; i < 60; i++) { const x = 14 + (i % 20) * 17, y = 10 + Math.floor(i / 20) * 24, on = i < k; g += `<path d="M${x} ${y} h11 q0 12 -5.5 12 q-5.5 0 -5.5 -12 Z M${x + 11} ${y + 2} q5 1 0 6" fill="${on ? '#8B5A2B' : '#EEF1F7'}" stroke="${on ? NV : '#C9D2E6'}" stroke-width=".8"/>`; }
    g += T(180, 94, 'cada xícara: mil famílias', { fs: 11, c: CZ });
    return { f: [360, 102, g], n: `Pela conta do panfleto, seriam poupadas <b>${fmt(p)}</b> pessoas. ` + (s.f >= 38000 ? 'Fox dizia que 38 mil famílias bastariam para parar o tráfico às ilhas.' : 'Fox pedia 38 mil famílias. Chegue lá.') + ' Um número simples fez cada xícara parecer uma escolha.' }; });
};
// M8: abrir caixas
SW.caixas = function (el) {
  const abre = (s, n) => { s.k = s.k || 0; if (s.ok) return; for (let i = 0; i < n; i++) { s.k++; if (Math.random() < 1 / 72) { s.ok = 1; break; } } };
  cena(el, [{ id: 'a', bt: 'Abrir uma', on: s => abre(s, 1) }, { id: 'd', bt: 'Abrir dez', on: s => abre(s, 10) }, { id: 'r', bt: 'Recomeçar', c: 'alt', on: s => { s.k = 0; s.ok = 0; } }], s => {
    const k = s.k || 0, v = Math.min(k, 90); let g = ''; for (let i = 0; i < 90; i++) { const x = 12 + (i % 18) * 19, y = 6 + Math.floor(i / 18) * 19, r = s.ok && i == v - 1; g += R(x, y, 15, 15, r ? VM : i < v ? '#FDE7D3' : '#EEF3FF', { r: 3, s: r ? VM : i < v ? LJ : '#C9D2E6' }); if (r) g += T(x + 7.5, y + 12, '!', { fs: 11, c: '#fff' }); }
    g += T(180, 122, `${fmt(k)} ${k == 1 ? 'caixa' : 'caixas'} · ${fmt(k * 100)} reais`, { fs: 14 });
    const ch = Math.round((1 - Math.pow(71 / 72, k)) * 100);
    return { f: [360, 130, g], n: !k ? 'A rara está em uma de cada 72. Quantas você acha que vai abrir?' : s.ok ? `<b>Saiu a rara</b>, na caixa ${k}. De cada 100 pessoas, ${ch} já a teriam nessa altura. Valeu?` : `Ainda não. A próxima caixa tem a mesma chance da primeira: <b>1 em 72</b>. ` + (k >= 72 ? 'Passou de 72, e nada garante que venha.' : 'O que faria você parar?') }; });
};
// dados dos desafios
const CAC = ['sobreviver', 'participar', 'desejar'];
const CAQ = [['“Tomar a vacina.”', 0, 'protege a vida'], ['“Conseguir o uniforme para poder entrar na escola.”', 1, 'sem ele, a pessoa fica do lado de fora'], ['“Trocar os fones bons por outros da cor da moda.”', 2, 'os antigos funcionam'], ['“Ter água limpa em casa.”', 0, 'sem ela, o corpo adoece'], ['“Ter telefone para ser chamado para a vaga.”', 1, 'a empresa só avisa por ele'], ['“Comprar a segunda jaqueta igual, em outra cor.”', 2, 'a primeira já aquece'], ['“Comer três vezes ao dia.”', 0, 'é o corpo que pede'], ['“Tirar documento com foto.”', 1, 'sem ele, portas se fecham']];
const REC = ['uso', 'mostrar que pode', 'pertencer ao grupo'];
const REQ = [['“Comprou uma pá para o quintal.”', 0, 'precisava cavar'], ['“Alugou um carro esportivo só para as fotos da formatura.”', 1, 'o carro foi para ser visto'], ['“Toda a turma mandou fazer o mesmo casaco.”', 2, 'ele diz quem é do grupo'], ['“Deixou a etiqueta da grife do lado de fora.”', 1, 'o recado é a marca'], ['“Trocou a lente do óculos porque enxergava mal.”', 0, 'resolveu um problema'], ['“Pintou o cabelo da cor do time, com os amigos.”', 2, 'é um sinal entre iguais'], ['“Pediu a sobremesa mais cara e nem a provou.”', 1, 'o abacaxi de hoje'], ['“Comprou bota para trabalhar na lama.”', 0, 'a bota serve ao trabalho']];
const EMC = ['a coisa anterior', 'a loja', 'os outros'];
const EMQ = [['“Pintou a sala, e o tapete pareceu velho.”', 0, 'a parede nova quebrou o conjunto'], ['“Restam 3 peças. Outras 40 pessoas estão vendo.”', 1, 'a pressa foi fabricada'], ['“Todos do time compraram a mesma chuteira.”', 2, 'destoar custava caro'], ['“O celular novo pediu um relógio que conversasse com ele.”', 0, 'uma peça puxou a outra'], ['“Leve 3, pague 2.”', 1, 'a oferta vendeu o que ninguém procurava'], ['“A prima perguntou: vai com essa roupa de novo?”', 2, 'a vergonha empurrou'], ['“Depois da mesa de jantar, vieram as louças.”', 0, 'a mesa pediu companhia'], ['“O carrinho abandonado mandou mensagem com desconto.”', 1, 'a loja foi atrás']];
const OBC = ['quebra', 'moda', 'incompatibilidade'];
const OBQ = [['“A tampa de plástico rachou, e não vendem só a tampa.”', 0, 'uma peça condenou o resto'], ['“O casaco está inteiro, mas ninguém mais usa ombro largo.”', 1, 'mudou o olhar, e não o casaco'], ['“O fone é ótimo, mas o celular novo não tem a entrada.”', 2, 'os dois não se encaixam mais'], ['“A bateria soldada morreu.”', 0, 'a peça gasta não se troca'], ['“O aparelho funciona, mas parece coisa de velho.”', 1, 'envelheceu na opinião dos outros'], ['“O programa não abre mais no tablet antigo.”', 2, 'o sistema foi embora sem ele'], ['“O tecido furou na quinta lavagem.”', 0, 'foi feito para durar pouco'], ['“Trocaram a decoração porque o bege passou.”', 1, 'era só a cor da vez']];
const AGC = ['boicote', 'preferência', 'regra'];
const AGQ = [['“A turma combinou não usar o aplicativo por um dia, pedindo melhor pagamento aos entregadores.”', 0, 'retiraram a compra juntos, com um pedido'], ['“Ela compra ovos do vizinho, que cria galinhas soltas.”', 1, 'premia quem faz como ela acha certo'], ['“Assinaram pelo aviso obrigatório de gordura no rótulo.”', 2, 'vale para todas as marcas'], ['“Ninguém compra a camisa até o clube baixar o preço.”', 0, 'a recusa é coletiva'], ['“Escolheu o chocolate com certificado de origem.”', 1, 'comprou de quem prova'], ['“Levaram ao vereador um projeto sobre sacolas.”', 2, 'muda a lei da cidade'], ['“Cancelaram as assinaturas no mesmo dia.”', 0, 'a empresa sentiu a falta'], ['“Só contrata a costureira do bairro.”', 1, 'o dinheiro vai para quem ela escolhe']];
const IDC = ['consumo conspícuo', 'efeito Diderot', 'obsolescência', 'externalidade'];
const IDQ = [['“Estacionou o carro novo bem na porta do restaurante.”', 0, 'o lugar foi escolhido para os olhos dos outros'], ['“Comprou o sofá e, no mês seguinte, trocou a estante, que destoava.”', 1, 'uma peça quebrou o conjunto'], ['“A impressora trava ao chegar a certo número de folhas.”', 2, 'o fim foi decidido no projeto'], ['“O caminhão da loja engarrafa a rua dos moradores.”', 3, 'quem não comprou paga em tempo'], ['“Serviu o vinho com o rótulo e o preço virados para a mesa.”', 0, 'o recado vinha antes do gosto'], ['“O caderno bonito pediu canetas bonitas.”', 1, 'a compra puxou a seguinte'], ['“O modelo novo sai antes de o antigo ser pago.”', 2, 'envelhece por fora'], ['“O plástico da embalagem apareceu na praia vizinha.”', 3, 'o custo foi para longe']];
