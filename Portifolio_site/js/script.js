// Portfólio Ostenil Neto - JavaScript puro, sem bibliotecas

const c = (el) => document.querySelector(el);
const cs = (el) => document.querySelectorAll(el);
const poucoMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------- Tema claro / escuro ----------
// O tema inicial já foi aplicado pelo script do <head>; aqui fica só o botão.
const raiz = document.documentElement;
const temaBotao = c('.tema-botao');

function aplicarTema(tema) {
    raiz.dataset.tema = tema;
    const proximo = tema === 'escuro' ? 'claro' : 'escuro';
    const rotulo = 'Ativar tema ' + proximo;
    temaBotao.setAttribute('aria-label', rotulo);
    temaBotao.title = rotulo;
}
aplicarTema(raiz.dataset.tema || 'claro');

temaBotao.addEventListener('click', () => {
    if (simbionteAtivo) return; // espera a animação anterior terminar
    const novo = raiz.dataset.tema === 'escuro' ? 'claro' : 'escuro';
    try { localStorage.setItem('tema', novo); } catch (e) {} // lembra a escolha nas próximas visitas

    if (poucoMovimento) { aplicarTema(novo); return; }
    if (novo === 'escuro') {
        simbionte(true, () => aplicarTema(novo));   // a massa cobre a tela e o tema troca por baixo
    } else {
        aplicarTema(novo);                           // troca por baixo da tela já coberta...
        simbionte(false);                            // ...e a massa recolhe para o botão, revelando o tema claro
    }
});
// ---------- Efeito "simbionte" na troca de tema ----------
// Uma massa preta e brilhante sai do botão de tema: primeiro os tentáculos se esticam pela tela,
// se contorcendo, depois o corpo cresce atrás deles até cobrir tudo. Na volta, ele recolhe para o botão.
// Desenhado num <canvas> por cima da página, recalculado a cada quadro.
const COR_SIMBIONTE = '#05070c';
let simbionteAtivo = false;

function simbionte(cobrir, aoCobrir) {
    simbionteAtivo = true;
    const tela = document.createElement('canvas');
    tela.className = 'simbionte';
    tela.setAttribute('aria-hidden', 'true');
    document.body.appendChild(tela);

    const ctx = tela.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const L = window.innerWidth;
    const A = window.innerHeight;
    tela.width = L * dpr;
    tela.height = A * dpr;
    ctx.scale(dpr, dpr);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // origem: o centro do botão de tema
    const b = temaBotao.getBoundingClientRect();
    const ox = b.left + b.width / 2;
    const oy = b.top + b.height / 2;
    const alcance = Math.max(Math.hypot(ox, oy), Math.hypot(L - ox, oy), Math.hypot(ox, A - oy), Math.hypot(L - ox, A - oy));

    const aleatorio = (min, max) => min + Math.random() * (max - min);
    const limitar = (v) => Math.min(1, Math.max(0, v));
    const suave = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

    // tentáculos espalhados em volta do botão; alguns ganham um galho no meio do caminho
    const tentaculos = Array.from({ length: 18 }, (_, i) => ({
        angulo: (i / 18) * Math.PI * 2 + aleatorio(-0.15, 0.15),
        comprimento: alcance * aleatorio(0.55, 1.05),
        grossura: aleatorio(9, 20),
        amplitude: aleatorio(0.25, 0.6),   // quanto ele se contorce
        frequencia: aleatorio(0.012, 0.03),
        fase: aleatorio(0, Math.PI * 2),
        curva: aleatorio(-0.0015, 0.0015), // leve espiral
        atraso: aleatorio(0, 0.12),
        galho: Math.random() < 0.6 ? { em: aleatorio(0.3, 0.6), desvio: aleatorio(0.5, 1) * (Math.random() < 0.5 ? -1 : 1), tamanho: aleatorio(0.25, 0.45) } : null,
    }));
    const bordaFase = Array.from({ length: 4 }, () => aleatorio(0, Math.PI * 2));

    const DURACAO = 1500;
    const PASSO = 8;
    const inicio = performance.now();

    // pontos de um tentáculo: sai de (x, y) na direção do ângulo e vai se contorcendo
    function caminho(x, y, angulo, tamanho, t, tempo) {
        const pontos = [[x, y]];
        const n = Math.max(1, Math.floor(tamanho / PASSO));
        for (let k = 1; k <= n; k++) {
            const s = k * PASSO;
            const a = angulo + t.amplitude * Math.sin(s * t.frequencia + tempo * 4 + t.fase) * Math.min(1, s / 120) + t.curva * s;
            x += Math.cos(a) * PASSO;
            y += Math.sin(a) * PASSO;
            pontos.push([x, y]);
        }
        return pontos;
    }

    // desenha o tentáculo afinando até a ponta, com um reflexo de luz por cima (superfície molhada)
    function tracar(pontos, grossura) {
        const n = pontos.length - 1;
        for (let k = 0; k < n; k++) {
            const largura = grossura * Math.pow(1 - k / n, 0.8) + 1;
            ctx.beginPath();
            ctx.moveTo(pontos[k][0], pontos[k][1]);
            ctx.lineTo(pontos[k + 1][0], pontos[k + 1][1]);
            ctx.strokeStyle = COR_SIMBIONTE;
            ctx.lineWidth = largura;
            ctx.stroke();
        }
        ctx.beginPath();
        for (let k = 0; k < n * 0.85; k++) {
            ctx.lineTo(pontos[k][0] - 1.5, pontos[k][1] - 1.5);
        }
        ctx.strokeStyle = 'rgba(255, 255, 255, .22)';
        ctx.lineWidth = Math.max(1, grossura * 0.12);
        ctx.stroke();
    }

    function desenhar(agora) {
        const decorrido = limitar((agora - inicio) / DURACAO);
        const p = cobrir ? decorrido : 1 - decorrido;
        const tempo = agora / 1000;
        ctx.clearRect(0, 0, L, A);

        // 1) tentáculos: crescem na primeira metade
        for (const t of tentaculos) {
            const cresce = suave(limitar((p - t.atraso) / 0.55));
            if (cresce <= 0) continue;
            const pontos = caminho(ox, oy, t.angulo, t.comprimento * cresce, t, tempo);
            const grossura = t.grossura * Math.min(1, (t.comprimento * cresce) / 160);
            tracar(pontos, grossura);
            if (t.galho && pontos.length > 6) {
                const base = pontos[Math.floor(pontos.length * t.galho.em)];
                const ramo = caminho(base[0], base[1], t.angulo + t.galho.desvio, t.comprimento * t.galho.tamanho * cresce, t, tempo + 1.3);
                tracar(ramo, grossura * 0.55);
            }
        }

        // 2) corpo: cresce a partir do botão, com a borda ondulando como algo vivo
        const raio = suave(limitar((p - 0.25) / 0.75)) * alcance * 1.2;
        if (raio > 0) {
            ctx.beginPath();
            for (let i = 0; i <= 140; i++) {
                const a = (i / 140) * Math.PI * 2;
                const ondula = 1
                    + 0.08 * Math.sin(5 * a + tempo * 2.2 + bordaFase[0])
                    + 0.05 * Math.sin(9 * a - tempo * 3.1 + bordaFase[1])
                    + 0.03 * Math.sin(17 * a + tempo * 4.3 + bordaFase[2]);
                const r = raio * ondula;
                ctx.lineTo(ox + Math.cos(a) * r, oy + Math.sin(a) * r);
            }
            ctx.closePath();
            ctx.fillStyle = COR_SIMBIONTE;
            ctx.fill();
            // reflexo na borda: um brilho branco fino e um halo azulado
            ctx.save();
            ctx.strokeStyle = 'rgba(255, 255, 255, .18)';
            ctx.lineWidth = 2;
            ctx.shadowColor = 'rgba(80, 140, 255, .55)';
            ctx.shadowBlur = 18;
            ctx.stroke();
            ctx.restore();
        }

        if (decorrido < 1) {
            requestAnimationFrame(desenhar);
        } else if (cobrir) {
            // tela coberta: troca o tema por baixo e some a camada devagar
            ctx.fillStyle = COR_SIMBIONTE;
            ctx.fillRect(0, 0, L, A);
            if (aoCobrir) aoCobrir();
            tela.classList.add('simbionte--sumindo');
            setTimeout(() => { tela.remove(); simbionteAtivo = false; }, 400);
        } else {
            tela.remove();
            simbionteAtivo = false;
        }
    }
    requestAnimationFrame(desenhar);
}

// sem escolha salva, acompanha quando a pessoa muda o tema do sistema
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    let salvo = null;
    try { salvo = localStorage.getItem('tema'); } catch (erro) {}
    if (!salvo) aplicarTema(e.matches ? 'escuro' : 'claro');
});

// ---------- Cabeçalho: ganha fundo branco ao rolar ----------
const topo = c('#topo');
const voltarTopo = c('.voltar-topo');
function atualizarTopo() {
    topo.classList.toggle('topo--rolado', window.scrollY > 40);
    voltarTopo.classList.toggle('visivel', window.scrollY > 600); // botão flutuante aparece depois de rolar
}
window.addEventListener('scroll', atualizarTopo, { passive: true });
atualizarTopo();

// ---------- Menu do celular (hambúrguer) ----------
const menu = c('#menu');
const menuBotao = c('.menu-botao');

function fecharMenu() {
    menu.classList.remove('aberto');
    menuBotao.setAttribute('aria-expanded', 'false');
    menuBotao.setAttribute('aria-label', 'Abrir menu');
}

menuBotao.addEventListener('click', () => {
    const abrir = !menu.classList.contains('aberto');
    menu.classList.toggle('aberto', abrir);
    menuBotao.setAttribute('aria-expanded', abrir);
    menuBotao.setAttribute('aria-label', abrir ? 'Fechar menu' : 'Abrir menu');
    if (abrir) topo.classList.add('topo--rolado'); // fundo branco para o menu aberto ficar legível
    else atualizarTopo();
});
menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    fecharMenu();
    atualizarTopo();
}));

// ---------- Item do menu ativo conforme a seção visível ----------
const links = menu.querySelectorAll('a');
const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
            links.forEach((link) => {
                link.classList.toggle('ativo', link.getAttribute('href') === '#' + entrada.target.id);
            });
        }
    });
}, { rootMargin: '-45% 0px -50% 0px' }); // conta como "visível" a seção que está no meio da tela
cs('main section[id]').forEach((secao) => observador.observe(secao));

// ---------- Texto digitando no topo ----------
const digitando = c('.digitando');
const frases = digitando.dataset.frases.split('|');

if (!poucoMovimento) {
    let frase = 0;
    let letra = frases[0].length;
    let apagando = true;

    function digitar() {
        const atual = frases[frase];
        letra += apagando ? -1 : 1;
        digitando.textContent = atual.slice(0, letra);

        let espera = apagando ? 40 : 85;
        if (!apagando && letra === atual.length) { // terminou de escrever: pausa e começa a apagar
            apagando = true;
            espera = 1600;
        } else if (apagando && letra === 0) {      // terminou de apagar: vai para a próxima frase
            apagando = false;
            frase = (frase + 1) % frases.length;
            espera = 300;
        }
        setTimeout(digitar, espera);
    }
    setTimeout(digitar, 1800); // a primeira frase já começa escrita
}

// ---------- Rede de partículas no fundo do topo ----------
const hero = c('.hero');
const canvas = c('.hero__particulas');
const ctx = canvas.getContext('2d');
const mouse = { x: null, y: null };
let particulas = [];
let animando = false;
let heroVisivel = true;

function criarParticulas() {
    const escala = window.devicePixelRatio || 1;
    const largura = hero.clientWidth;
    const altura = hero.clientHeight;
    canvas.width = largura * escala;          // canvas nítido em telas de alta densidade
    canvas.height = altura * escala;
    ctx.setTransform(escala, 0, 0, escala, 0, 0);

    const quantidade = Math.min(110, Math.round((largura * altura) / 11000)); // menos pontos em telas pequenas
    particulas = Array.from({ length: quantidade }, () => ({
        x: Math.random() * largura,
        y: Math.random() * altura,
        vx: (Math.random() - .5) * .45,
        vy: (Math.random() - .5) * .45,
        raio: Math.random() * 1.8 + .6
    }));
}

function desenharParticulas() {
    const largura = hero.clientWidth;
    const altura = hero.clientHeight;
    const distancia = 130;                    // até onde dois pontos se ligam
    ctx.clearRect(0, 0, largura, altura);

    particulas.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > largura) p.vx *= -1;   // "quica" nas bordas
        if (p.y < 0 || p.y > altura) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.raio, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(150, 210, 255, .95)';
        ctx.fill();

        // linhas entre pontos próximos: quanto mais perto, mais forte
        for (let j = i + 1; j < particulas.length; j++) {
            const q = particulas[j];
            const d = Math.hypot(p.x - q.x, p.y - q.y);
            if (d < distancia) {
                ctx.strokeStyle = `rgba(90, 170, 255, ${.7 * (1 - d / distancia)})`;
                ctx.lineWidth = 2; // 2px: as linhas aparecem melhor no fundo escuro (vale também para as ligações com o mouse)
                ctx.beginPath();
                ctx.moveTo(p.x, p.y);
                ctx.lineTo(q.x, q.y);
                ctx.stroke();
            }
        }

        // ligação com o mouse
        if (mouse.x !== null) {
            const d = Math.hypot(p.x - mouse.x, p.y - mouse.y);
            if (d < distancia * 1.4) {
                ctx.strokeStyle = `rgba(51, 209, 255, ${.8 * (1 - d / (distancia * 1.4))})`;
                ctx.beginPath();
                ctx.moveTo(p.x, p.y);
                ctx.lineTo(mouse.x, mouse.y);
                ctx.stroke();
            }
        }
    });
}

function animar() {
    if (!heroVisivel || poucoMovimento) { animando = false; return; }
    desenharParticulas();
    requestAnimationFrame(animar);
}

function iniciarAnimacao() {
    if (!animando && heroVisivel && !poucoMovimento) {
        animando = true;
        requestAnimationFrame(animar);
    }
}

criarParticulas();
if (poucoMovimento) desenharParticulas(); // sem movimento: desenha uma vez, parado
iniciarAnimacao();

// pausa a animação quando o topo sai da tela (economiza bateria e processador)
new IntersectionObserver(([entrada]) => {
    heroVisivel = entrada.isIntersecting;
    iniciarAnimacao();
}).observe(hero);

let redimensionar;
window.addEventListener('resize', () => {
    clearTimeout(redimensionar);
    redimensionar = setTimeout(() => {
        criarParticulas();
        if (poucoMovimento) desenharParticulas();
    }, 200);
});

// mouse: liga as partículas ao cursor e move o brilho do fundo
hero.addEventListener('pointermove', (e) => {
    const area = hero.getBoundingClientRect();
    mouse.x = e.clientX - area.left;
    mouse.y = e.clientY - area.top;
    hero.style.setProperty('--mx', mouse.x + 'px');
    hero.style.setProperty('--my', mouse.y + 'px');
});
hero.addEventListener('pointerleave', () => {
    mouse.x = null;
    mouse.y = null;
});

// ---------- Seções de baixo: elementos surgem ao rolar ----------
// As classes são postas pelo JS: se o JavaScript falhar, nada fica escondido.
if (!poucoMovimento) {
    const revelar = cs('.secao__titulo, .secao__descricao, .sobre__perfil, .sobre__texto, .habilidades, .projeto, .canal, .formulario');
    revelar.forEach((el) => {
        el.classList.add('revelar');
        // cards da mesma linha aparecem um depois do outro
        if (el.matches('.projeto, .canal')) {
            const irmaos = [...el.parentElement.children];
            el.style.setProperty('--atraso', (irmaos.indexOf(el) % 3) * .12 + 's');
        }
    });

    const observadorRevelar = new IntersectionObserver((entradas) => {
        entradas.forEach((entrada) => {
            if (entrada.isIntersecting) {
                entrada.target.classList.add('visivel');
                observadorRevelar.unobserve(entrada.target); // anima só na primeira vez
            }
        });
    }, { threshold: .15, rootMargin: '0px 0px -40px 0px' });
    revelar.forEach((el) => observadorRevelar.observe(el));
}

// ---------- Números do "Sobre" que contam do zero ----------
// O HTML já traz o valor final (sem JavaScript, ele aparece direto). "projetos" é contado nos cards.
cs('[data-contar]').forEach((numero) => {
    const valor = numero.dataset.contar === 'projetos' ? cs('.projeto').length : Number(numero.dataset.contar);
    const sufixo = numero.dataset.sufixo || '';
    numero.textContent = valor + sufixo;
    if (poucoMovimento) return;

    numero.textContent = '0' + sufixo;
    new IntersectionObserver(([entrada], obs) => {
        if (!entrada.isIntersecting) return;
        obs.disconnect(); // conta só na primeira vez
        const inicio = performance.now();
        const DURACAO = 1600;
        (function contar(agora) {
            const t = Math.min(1, (agora - inicio) / DURACAO);
            const facil = 1 - Math.pow(1 - t, 3); // começa rápido e desacelera no fim
            numero.textContent = Math.round(valor * facil) + sufixo;
            if (t < 1) requestAnimationFrame(contar);
        })(inicio);
    }, { threshold: .6 }).observe(numero);
});

// ---------- Efeitos do mouse (só em computador) ----------
const temMouse = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

if (temMouse && !poucoMovimento) {
    // brilho que segue o mouse dentro dos cards
    cs('.projeto, .canal, .sobre__perfil, .formulario').forEach((card) => {
        card.classList.add('brilho');
        card.addEventListener('pointermove', (e) => {
            const area = card.getBoundingClientRect();
            card.style.setProperty('--cx', (e.clientX - area.left) + 'px');
            card.style.setProperty('--cy', (e.clientY - area.top) + 'px');
        });
    });

    // cards de projeto inclinam em 3D na direção do mouse
    cs('.projeto').forEach((card) => {
        const INCLINACAO = 7; // graus, no máximo
        card.addEventListener('pointermove', (e) => {
            const area = card.getBoundingClientRect();
            const x = (e.clientX - area.left) / area.width - 0.5;  // -0.5 (esquerda) .. 0.5 (direita)
            const y = (e.clientY - area.top) / area.height - 0.5;  // -0.5 (topo) .. 0.5 (base)
            card.classList.add('inclinado');
            card.style.transform = `perspective(900px) rotateX(${(-y * INCLINACAO * 2).toFixed(2)}deg) rotateY(${(x * INCLINACAO * 2).toFixed(2)}deg) translateY(-6px)`;
        });
        card.addEventListener('pointerleave', () => {
            card.classList.remove('inclinado');
            card.style.transform = ''; // volta suave pela transição do CSS
        });
    });

    // anel que acompanha o mouse com um pequeno atraso
    const rastro = c('.rastro');
    let alvoX = 0, alvoY = 0, atualX = 0, atualY = 0;

    window.addEventListener('pointermove', (e) => {
        alvoX = e.clientX;
        alvoY = e.clientY;
        // o anel só aparece fora da área inicial (lá o efeito do mouse é a rede de partículas)
        const areaInicial = hero.getBoundingClientRect();
        const naAreaInicial = e.clientY >= areaInicial.top && e.clientY <= areaInicial.bottom;
        rastro.classList.toggle('ativo', !naAreaInicial);
        const sobreLink = e.target instanceof Element && e.target.closest('a, button, input, textarea, label');
        rastro.classList.toggle('sobre-link', !!sobreLink);
    });
    document.addEventListener('pointerleave', () => rastro.classList.remove('ativo'));

    function moverRastro() {
        atualX += (alvoX - atualX) * .18;  // anda 18% da distância por quadro: dá o efeito de "atraso"
        atualY += (alvoY - atualY) * .18;
        rastro.style.transform = `translate(${atualX}px, ${atualY}px)`;
        requestAnimationFrame(moverRastro);
    }
    requestAnimationFrame(moverRastro);

    venomTopo();
}

// ---------- Botão "voltar ao topo" com efeito Venom ----------
// Quando o mouse chega perto, o botão estica tentáculos na direção dele; bem perto, cinco fios
// grudam no cursor e esticam como cordas elásticas (física de Verlet). Longe demais, ou no clique,
// os fios arrebentam, voltam para o botão e soltam gotas. Desenhado num <canvas> por baixo do botão;
// a animação só roda enquanto há algo para mostrar.
function venomTopo() {
    const tela = document.createElement('canvas');
    tela.className = 'venom-fios';
    tela.setAttribute('aria-hidden', 'true');
    document.body.appendChild(tela);
    const ctx = tela.getContext('2d');

    const SENTIR = 170;  // a partir desta distância (da borda do botão) os tentáculos começam a sair
    const AGARRAR = 45;  // perto assim, os fios grudam no cursor
    const ROMPER = 320;  // e arrebentam quando o cursor se afasta além disto
    const PONTOS = 14;   // pontos de cada fio
    const PEGADA = [[0, 2], [0, 18], [10, 22], [13, 14], [5, 9]]; // onde cada fio gruda na setinha do mouse

    const mouse = { x: -999, y: -999, dentro: false };
    let fios = [];
    let gotas = [];
    let alcance = 0;      // 0..1: quanto os tentáculos estão esticados
    let rodando = false;

    function ajustar() {
        const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
        tela.width = innerWidth * dpr;
        tela.height = innerHeight * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    ajustar();
    window.addEventListener('resize', ajustar);

    const centro = () => {
        const r = voltarTopo.getBoundingClientRect();
        return { x: r.left + r.width / 2, y: r.top + r.height / 2, raio: r.width / 2 };
    };
    const suave = (v) => { v = Math.min(1, Math.max(0, v)); return v * v * (3 - 2 * v); };
    const escuro = () => document.documentElement.dataset.tema === 'escuro';

    function iniciar() {
        if (!rodando) { rodando = true; requestAnimationFrame(quadro); }
    }

    window.addEventListener('pointermove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
        mouse.dentro = true;
        if (voltarTopo.classList.contains('visivel')) iniciar();
    });
    document.addEventListener('pointerleave', () => { mouse.dentro = false; soltar(0.8); });
    voltarTopo.addEventListener('click', () => soltar(1));

    // gruda: cada fio sai de um ponto da borda virado para o mouse e vai até a setinha
    function agarrar(b) {
        const base = Math.atan2(mouse.y - b.y, mouse.x - b.x);
        fios = PEGADA.map((pega, i) => {
            const angulo = base + (i - 2) * 0.42 + (Math.random() - 0.5) * 0.15;
            const ax = b.x + Math.cos(angulo) * b.raio * 0.8;
            const ay = b.y + Math.sin(angulo) * b.raio * 0.8;
            const pontos = Array.from({ length: PONTOS }, (_, k) => {
                const t = k / (PONTOS - 1);
                const x = ax + (mouse.x + pega[0] - ax) * t;
                const y = ay + (mouse.y + pega[1] - ay) * t;
                return { x, y, px: x, py: y };
            });
            return { angulo, pega, pontos, preso: true, resto: Math.hypot(mouse.x - ax, mouse.y - ay) / (PONTOS - 1), grossura: 5 + Math.random() * 2.5 };
        });
    }

    // arrebenta: os fios soltam do cursor, encolhem de volta e pingam gotas
    function soltar(forca) {
        for (const f of fios) {
            if (!f.preso) continue;
            f.preso = false;
            for (const t of [0.55, 0.85]) {
                const p = f.pontos[Math.floor(t * (PONTOS - 1))];
                gotas.push({ x: p.x, y: p.y, vx: (p.x - p.px) * 0.5 + (Math.random() - 0.5) * 2 * forca, vy: (p.y - p.py) * 0.5 - Math.random() * 2 * forca, raio: 2 + Math.random() * 2.5, vida: 1 });
            }
        }
    }

    function moverFios(b, mx, my) {
        for (const f of fios) {
            const pts = f.pontos;
            // a ponta presa ao botão acompanha o botão
            pts[0].x = b.x + Math.cos(f.angulo) * b.raio * 0.8;
            pts[0].y = b.y + Math.sin(f.angulo) * b.raio * 0.8;
            if (f.preso) {
                const fim = pts[PONTOS - 1];
                fim.x = mx + f.pega[0];
                fim.y = my + f.pega[1];
                const d = Math.hypot(fim.x - pts[0].x, fim.y - pts[0].y);
                f.resto += ((d / (PONTOS - 1)) * 1.14 - f.resto) * 0.2; // folga de 14%: o fio fica meio caído
            } else {
                f.resto *= 0.84; // solto, encolhe de volta para o botão
            }
            // Verlet: cada ponto guarda a posição anterior; a diferença é a velocidade
            const ultimo = f.preso ? PONTOS - 1 : PONTOS;
            for (let k = 1; k < ultimo; k++) {
                const p = pts[k];
                const vx = (p.x - p.px) * 0.975;
                const vy = (p.y - p.py) * 0.975;
                p.px = p.x; p.py = p.y;
                p.x += vx;
                p.y += vy + 0.2;
            }
            // restrições: vizinhos voltam para a distância de descanso
            for (let it = 0; it < 12; it++) {
                for (let k = 0; k < PONTOS - 1; k++) {
                    const a = pts[k], c2 = pts[k + 1];
                    const dx = c2.x - a.x, dy = c2.y - a.y;
                    const d = Math.hypot(dx, dy) || 0.001;
                    const dif = (d - f.resto) / d;
                    const prendeA = k === 0;
                    const prendeC = f.preso && k + 1 === PONTOS - 1;
                    if (prendeA && prendeC) continue;
                    if (prendeA) { c2.x -= dx * dif; c2.y -= dy * dif; }
                    else if (prendeC) { a.x += dx * dif; a.y += dy * dif; }
                    else { a.x += dx * dif * 0.5; a.y += dy * dif * 0.5; c2.x -= dx * dif * 0.5; c2.y -= dy * dif * 0.5; }
                }
            }
        }
        fios = fios.filter((f) => f.preso || f.resto > 0.3);
    }

    // traço que afina da base até a ponta, com um reflexo fino por cima (aspecto molhado)
    function tracar(pontos, base, ponta, cor, brilho) {
        const n = pontos.length - 1;
        if (escuro()) { // no tema escuro, um contorno azulado para o preto não sumir no fundo
            ctx.strokeStyle = 'rgba(70, 140, 255, .45)';
            for (let k = 0; k < n; k++) {
                ctx.lineWidth = base + (ponta - base) * suave(k / n) + 3;
                ctx.beginPath();
                ctx.moveTo(pontos[k].x, pontos[k].y);
                ctx.lineTo(pontos[k + 1].x, pontos[k + 1].y);
                ctx.stroke();
            }
        }
        ctx.strokeStyle = cor;
        for (let k = 0; k < n; k++) {
            ctx.lineWidth = base + (ponta - base) * suave(k / n);
            ctx.beginPath();
            ctx.moveTo(pontos[k].x, pontos[k].y);
            ctx.lineTo(pontos[k + 1].x, pontos[k + 1].y);
            ctx.stroke();
        }
        ctx.strokeStyle = brilho;
        ctx.lineWidth = Math.max(0.8, base * 0.18);
        ctx.beginPath();
        for (let k = 0; k < n * 0.8; k++) ctx.lineTo(pontos[k].x - base * 0.2, pontos[k].y - base * 0.2);
        ctx.stroke();
    }

    function quadro(agora) {
        const tempo = agora / 1000;
        ctx.clearRect(0, 0, innerWidth, innerHeight);
        const visivel = voltarTopo.classList.contains('visivel');
        const b = centro();
        const distancia = Math.hypot(mouse.x - b.x, mouse.y - b.y) - b.raio; // da borda do botão até o mouse
        const algumPreso = fios.some((f) => f.preso);

        if (!visivel || !mouse.dentro) soltar(0.8);
        else if (algumPreso && distancia > ROMPER) soltar(1);
        else if (!algumPreso && fios.length === 0 && distancia < AGARRAR) agarrar(b);

        const cor = escuro() ? '#05070c' : '#0a0a0d';
        const brilho = escuro() ? 'rgba(120, 170, 255, .45)' : 'rgba(255, 255, 255, .35)';
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        // tentáculos tateando o ar antes de grudar
        const querAlcance = visivel && mouse.dentro && !fios.some((f) => f.preso) ? suave((SENTIR - distancia) / (SENTIR - AGARRAR)) : 0;
        alcance += (querAlcance - alcance) * 0.15;
        if (alcance > 0.01) {
            const angulo = Math.atan2(mouse.y - b.y, mouse.x - b.x);
            [[0, 0.8, 1], [-0.55, 0.45, 0.7], [0.6, 0.4, 0.65]].forEach(([desvio, tamanho, grossura], i) => {
                const comp = Math.max(0, distancia) * tamanho * alcance;
                const sx = b.x + Math.cos(angulo + desvio) * b.raio * 0.8;
                const sy = b.y + Math.sin(angulo + desvio) * b.raio * 0.8;
                const pontos = [];
                for (let k = 0; k <= 12; k++) {
                    const t = k / 12;
                    const a = angulo + desvio * (1 - t) + Math.sin(t * 5 + tempo * 6 + i * 2) * 0.35 * t;
                    const ult = pontos[k - 1] || { x: sx, y: sy };
                    pontos.push(k === 0 ? { x: sx, y: sy } : { x: ult.x + Math.cos(a) * comp / 12, y: ult.y + Math.sin(a) * comp / 12 });
                }
                tracar(pontos, (9 * alcance + 2) * grossura, 1.6, cor, brilho);
            });
        }

        // fios grudados (ou voltando)
        moverFios(b, mouse.x, mouse.y);
        for (let i = 0; i < fios.length; i++) {
            const f = fios[i];
            const corda = Math.hypot(f.pontos[PONTOS - 1].x - f.pontos[0].x, f.pontos[PONTOS - 1].y - f.pontos[0].y);
            const esticado = corda / Math.max(1, f.resto * (PONTOS - 1));
            const fino = Math.min(1, Math.max(0.45, 1 / Math.sqrt(Math.max(1, esticado * 1.6))));
            // membrana: uma película entre um fio e o vizinho, perto da base
            if (i > 0) {
                const g = fios[i - 1];
                const ate = Math.floor(PONTOS * 0.35);
                ctx.fillStyle = escuro() ? 'rgba(5, 7, 12, .5)' : 'rgba(10, 10, 13, .45)';
                ctx.beginPath();
                for (let k = 0; k <= ate; k++) ctx.lineTo(f.pontos[k].x, f.pontos[k].y);
                for (let k = ate; k >= 0; k--) ctx.lineTo(g.pontos[k].x, g.pontos[k].y);
                ctx.fill();
            }
            tracar(f.pontos, f.grossura * fino, 2 * fino, cor, brilho);
            if (f.preso) { // gotinha onde o fio gruda na setinha
                const fim = f.pontos[PONTOS - 1];
                ctx.fillStyle = cor;
                ctx.beginPath();
                ctx.arc(fim.x, fim.y, 2.6, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        // gotas que se soltam ao arrebentar
        for (const g of gotas) {
            g.vy += 0.35; g.x += g.vx; g.y += g.vy; g.vida -= 0.025;
            ctx.globalAlpha = Math.max(0, g.vida);
            ctx.fillStyle = cor;
            ctx.beginPath();
            ctx.ellipse(g.x, g.y, g.raio, g.raio * 1.25, 0, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.globalAlpha = 1;
        gotas = gotas.filter((g) => g.vida > 0 && g.y < innerHeight + 20);

        // o botão se inclina de leve na direção do mouse
        const perto = visivel && mouse.dentro && distancia < SENTIR;
        const puxa = perto ? Math.min(1, (SENTIR - distancia) / SENTIR) : 0;
        const ang = Math.atan2(mouse.y - b.y, mouse.x - b.x);
        voltarTopo.style.translate = puxa ? `${(Math.cos(ang) * 5 * puxa).toFixed(1)}px ${(Math.sin(ang) * 4 * puxa).toFixed(1)}px` : '';

        // continua enquanto houver algo na tela ou o mouse estiver perto
        if (alcance > 0.01 || fios.length || gotas.length || perto) requestAnimationFrame(quadro);
        else { rodando = false; ctx.clearRect(0, 0, innerWidth, innerHeight); }
    }
}

// ---------- Tecnologias em bolhas: arrastar e jogar (mouse e toque) ----------
// Cada tag vira uma bolha com gravidade que bate nas outras e nas paredes da caixa.
// Por trás do texto fica uma camada de círculos com o filtro "gosma" (SVG), que funde as bolhas próximas.
// No celular, a gravidade segue a inclinação do aparelho (giroscópio).
const bolhasCaixa = c('.bolhas-caixa');
if (bolhasCaixa && !poucoMovimento) bolhasFisica(bolhasCaixa);

function bolhasFisica(caixa) {
    const itens = [...caixa.querySelectorAll('.bolhas li')];
    caixa.classList.add('bolhas-caixa--fisica');

    // filtro gosma: borra e depois "corta" a transparência, colando as bordas próximas
    document.body.insertAdjacentHTML('beforeend',
        '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="filtro-gosma">' +
        '<feGaussianBlur in="SourceGraphic" stdDeviation="7"/>' +
        '<feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -9"/></filter></svg>');
    const gosma = document.createElement('div');
    gosma.className = 'bolhas__gosma';
    gosma.setAttribute('aria-hidden', 'true');
    caixa.prepend(gosma);

    const bolhas = itens.map((el) => {
        const fundo = document.createElement('span');
        gosma.appendChild(fundo);
        return { el, fundo, x: 0, y: 0, vx: 0, vy: 0, r: 30, dentro: false, preso: null, ajuste: null };
    });

    const GRAVIDADE = 0.35, LIMITE = 40;
    const limitar = (v, min, max) => Math.max(min, Math.min(max, v));
    let L = 0, A = 0;
    let gx = 0, gy = 1;          // direção da gravidade (o giroscópio muda)
    let rodando = false, parado = 0, comecou = false, visivel = false;

    function medir() {
        L = caixa.clientWidth;
        A = caixa.clientHeight;
        bolhas.forEach((b) => {
            b.el.style.width = b.el.style.height = '';
            b.r = Math.max(28, b.el.offsetWidth / 2 + 12);   // o tamanho vem do texto
            const d = b.r * 2 + 'px';
            b.el.style.width = b.el.style.height = d;
            b.fundo.style.width = b.fundo.style.height = d;
            b.x = limitar(b.x, b.r, Math.max(b.r, L - b.r));
            if (b.dentro) b.y = limitar(b.y, b.r, Math.max(b.r, A - b.r));
        });
    }

    function desenhar() {
        for (const b of bolhas) {
            const t = `translate(${(b.x - b.r).toFixed(1)}px, ${(b.y - b.r).toFixed(1)}px)`;
            b.el.style.transform = t;
            b.fundo.style.transform = t;
        }
    }

    function passo() {
        // movimento
        for (const b of bolhas) {
            if (b.preso) {                       // segue o ponteiro; a velocidade é o quanto andou
                b.vx = b.preso.x - b.x;
                b.vy = b.preso.y - b.y;
                b.x = b.preso.x;
                b.y = b.preso.y;
                continue;
            }
            b.vx = limitar((b.vx + gx * GRAVIDADE) * 0.995, -LIMITE, LIMITE);
            b.vy = limitar((b.vy + gy * GRAVIDADE) * 0.995, -LIMITE, LIMITE);
            b.x += b.vx;
            b.y += b.vy;
        }
        // colisões (algumas passadas deixam a pilha estável)
        for (let k = 0; k < 3; k++) {
            for (let i = 0; i < bolhas.length; i++) {
                for (let j = i + 1; j < bolhas.length; j++) {
                    const a = bolhas[i], b = bolhas[j];
                    const dx = b.x - a.x, dy = b.y - a.y;
                    const min = a.r + b.r - 4;           // -4: encostam um pouco, a gosma junta
                    const d2 = dx * dx + dy * dy;
                    if (d2 >= min * min || d2 === 0) continue;
                    const pa = a.preso ? 0 : 1, pb = b.preso ? 0 : 1;   // a bolha segurada não é empurrada
                    if (pa + pb === 0) continue;
                    const d = Math.sqrt(d2), nx = dx / d, ny = dy / d, sobra = min - d;
                    a.x -= nx * sobra * pa / (pa + pb);
                    a.y -= ny * sobra * pa / (pa + pb);
                    b.x += nx * sobra * pb / (pa + pb);
                    b.y += ny * sobra * pb / (pa + pb);
                    if (k === 0) {                       // troca de impulso (choque pouco elástico)
                        const rv = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
                        if (rv < 0) {
                            const imp = -1.3 * rv / (pa + pb);
                            a.vx -= imp * nx * pa; a.vy -= imp * ny * pa;
                            b.vx += imp * nx * pb; b.vy += imp * ny * pb;
                            if (rv < -7) vibrar(10);             // batida forte: um "toc" no celular
                        }
                    }
                }
            }
            // paredes
            for (const b of bolhas) {
                if (b.preso) continue;
                if (b.x < b.r) { b.x = b.r; if (b.vx < 0) b.vx *= -0.45; }
                if (b.x > L - b.r) { b.x = L - b.r; if (b.vx > 0) b.vx *= -0.45; }
                if (b.y > A - b.r) { b.y = A - b.r; if (b.vy > 0) b.vy *= -0.35; b.vx *= 0.97; }
                if (b.dentro && b.y < b.r) { b.y = b.r; if (b.vy < 0) b.vy *= -0.45; }
                if (!b.dentro && b.y >= b.r) b.dentro = true;   // entrou pela parte de cima
            }
        }
    }

    function quadro() {
        passo();
        desenhar();
        // dorme quando tudo parou (e acorda com toque, giroscópio ou resize)
        const energia = bolhas.reduce((s, b) => s + b.vx * b.vx + b.vy * b.vy, 0);
        const segurando = bolhas.some((b) => b.preso);
        parado = (energia < 0.02 * bolhas.length && !segurando) ? parado + 1 : 0;
        if (visivel && parado < 60) requestAnimationFrame(quadro);
        else rodando = false;
    }
    function acordar() {
        parado = 0;
        if (!rodando && visivel && comecou) { rodando = true; requestAnimationFrame(quadro); }
    }

    // as bolhas começam acima da caixa e caem quando ela aparece na tela
    medir();
    bolhas.forEach((b, i) => {
        b.x = b.r + Math.random() * Math.max(1, L - 2 * b.r);
        b.y = -b.r - i * 26;
    });
    desenhar();
    new IntersectionObserver(([e]) => {
        visivel = e.isIntersecting;
        if (visivel) { comecou = true; acordar(); }
    }, { threshold: 0.35 }).observe(caixa);
    new ResizeObserver(() => { medir(); desenhar(); acordar(); }).observe(caixa);

    // arrastar e jogar: Pointer Events tratam mouse e dedo do mesmo jeito
    bolhas.forEach((b) => {
        b.el.addEventListener('pointerdown', (e) => {
            e.preventDefault();
            try { b.el.setPointerCapture(e.pointerId); } catch (erro) {}
            const r = caixa.getBoundingClientRect();
            b.ajuste = { x: b.x - (e.clientX - r.left), y: b.y - (e.clientY - r.top) };
            b.preso = { x: b.x, y: b.y };
            b.dentro = true;
            b.el.classList.add('pega');
            pedirGiroscopio();
            acordar();
        });
        b.el.addEventListener('pointermove', (e) => {
            if (!b.preso) return;
            const r = caixa.getBoundingClientRect();
            b.preso.x = limitar(e.clientX - r.left + b.ajuste.x, b.r, L - b.r);
            b.preso.y = limitar(e.clientY - r.top + b.ajuste.y, b.r, A - b.r);
        });
        const soltar = () => {
            if (!b.preso) return;
            b.preso = null;                       // sai com a velocidade do último movimento: é o "arremesso"
            b.el.classList.remove('pega');
            acordar();
        };
        b.el.addEventListener('pointerup', soltar);
        b.el.addEventListener('pointercancel', soltar);
    });

    // giroscópio (só em telas de toque). No iPhone precisa de permissão, pedida no primeiro toque numa bolha.
    const celular = window.matchMedia('(pointer: coarse)').matches;
    const Orientacao = window.DeviceOrientationEvent;
    let giroLigado = false;
    function ouvirGiro() {
        if (giroLigado) return;
        giroLigado = true;
        window.addEventListener('deviceorientation', (e) => {
            if (e.beta == null || e.gamma == null) return;
            const x = limitar(e.gamma / 45, -1, 1);   // inclinação para os lados
            const y = limitar(e.beta / 45, -1, 1);    // inclinação para frente e para trás
            const ang = ((screen.orientation && screen.orientation.angle) || 0) * Math.PI / 180;   // tela deitada
            const nx = x * Math.cos(ang) + y * Math.sin(ang);
            const ny = -x * Math.sin(ang) + y * Math.cos(ang);
            if (Math.abs(nx - gx) + Math.abs(ny - gy) > 0.04) { gx = nx; gy = ny; acordar(); }
        });
    }
    // chacoalhar o celular espalha as bolhas (sensor de movimento)
    const Movimento = window.DeviceMotionEvent;
    let movLigado = false, ultimo = null, ultimaSacudida = 0;
    function ouvirMovimento() {
        if (movLigado) return;
        movLigado = true;
        window.addEventListener('devicemotion', (e) => {
            const a = e.accelerationIncludingGravity;
            if (!a || a.x == null) return;
            if (ultimo) {
                const tranco = Math.abs(a.x - ultimo.x) + Math.abs(a.y - ultimo.y) + Math.abs(a.z - ultimo.z);
                const agora = performance.now();
                if (tranco > 28 && visivel && comecou && agora - ultimaSacudida > 700) {
                    ultimaSacudida = agora;
                    chacoalhar();
                }
            }
            ultimo = { x: a.x, y: a.y, z: a.z };
        });
    }
    function chacoalhar() {
        for (const b of bolhas) {
            if (b.preso) continue;
            b.vx += (Math.random() - 0.5) * 26;
            b.vy -= 8 + Math.random() * 12;
        }
        vibrar(35);
        acordar();
    }

    // No iPhone os dois sensores pedem permissão, e só dentro de um toque (o primeiro numa bolha)
    function pedirGiroscopio() {
        if (!celular) return;
        if (Orientacao && !giroLigado && typeof Orientacao.requestPermission === 'function') {
            Orientacao.requestPermission().then((s) => { if (s === 'granted') ouvirGiro(); }).catch(() => {});
        }
        if (Movimento && !movLigado && typeof Movimento.requestPermission === 'function') {
            Movimento.requestPermission().then((s) => { if (s === 'granted') ouvirMovimento(); }).catch(() => {});
        }
    }
    // Android: sem permissão
    if (celular && Orientacao && typeof Orientacao.requestPermission !== 'function') ouvirGiro();
    if (celular && Movimento && typeof Movimento.requestPermission !== 'function') ouvirMovimento();
}

// Vibração curta (só onde existe, como no Android; o iPhone ignora). Limitada para não virar zumbido.
let ultimaVibracao = 0;
function vibrar(ms) {
    const agora = performance.now();
    if (!navigator.vibrate || agora - ultimaVibracao < 120) return;
    if (navigator.userActivation && !navigator.userActivation.hasBeenActive) return;   // antes do primeiro toque o navegador bloqueia
    ultimaVibracao = agora;
    try { navigator.vibrate(ms); } catch (e) {}
}

// ---------- Respingo de simbionte no clique ou toque ----------
// Usa o evento "click" (e não pointerdown) para não respingar quando o dedo só está rolando a página.
if (!poucoMovimento) respingos();

function respingos() {
    const tela = document.createElement('canvas');
    tela.className = 'respingos';
    tela.setAttribute('aria-hidden', 'true');
    document.body.appendChild(tela);
    const ctx = tela.getContext('2d');
    const capa = document.createElement('canvas');   // desenha tudo aqui e cola de uma vez (o contorno azul pega o conjunto)
    const cc = capa.getContext('2d');
    let dpr = 1, manchas = [], gotas = [], rodando = false;

    function ajustar() {
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        for (const cv of [tela, capa]) { cv.width = innerWidth * dpr; cv.height = innerHeight * dpr; }
    }
    ajustar();
    window.addEventListener('resize', ajustar);

    const IGNORAR = 'a, button, input, textarea, select, label, summary, dialog, [role="button"], .bolhas-caixa, .menu, .hero__nome';
    document.addEventListener('click', (e) => {
        if (e.detail === 0) return;                         // "clique" vindo do teclado
        if (!(e.target instanceof Element) || e.target.closest(IGNORAR)) return;
        if (String(window.getSelection()).length) return;   // estava selecionando texto
        respingar(e.clientX, e.clientY);
        if (e.pointerType === 'touch') vibrar(15);
    });

    function respingar(x, y) {
        manchas.push({ x, y, r: 15 + Math.random() * 8, t: 0 });
        const n = 12 + Math.floor(Math.random() * 6);
        for (let i = 0; i < n; i++) {                       // gotas que voam
            const a = Math.random() * Math.PI * 2, v = 4 + Math.random() * 9;
            gotas.push({ x, y, px: x, py: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 2, r: 3 + Math.random() * 5, vida: 1, escorre: false });
        }
        for (let i = 0; i < 3; i++) {                       // pingos que escorrem da mancha
            const gx = x + (Math.random() - 0.5) * 24;
            gotas.push({ x: gx, y: y + 3, px: gx, py: y + 3, vx: 0, vy: 0.5 + Math.random() * 0.7, r: 3.5 + Math.random() * 2.5, vida: 1, escorre: true });
        }
        if (!rodando) { rodando = true; requestAnimationFrame(quadro); }
    }

    function quadro() {
        cc.setTransform(dpr, 0, 0, dpr, 0, 0);
        cc.clearRect(0, 0, innerWidth, innerHeight);
        cc.fillStyle = cc.strokeStyle = COR_SIMBIONTE;
        cc.lineCap = 'round';

        // mancha central: estoura rápido e vai sendo "absorvida"
        manchas = manchas.filter((m) => (m.t += 1 / 80) < 1);
        for (const m of manchas) {
            const cresce = Math.min(1, m.t * 8);
            const some = m.t > 0.55 ? 1 - (m.t - 0.55) / 0.45 : 1;
            cc.beginPath();
            cc.arc(m.x, m.y, m.r * (1 - Math.pow(1 - cresce, 3)) * some, 0, Math.PI * 2);
            cc.fill();
        }
        // gotas: voam com rastro, encolhem; as que escorrem descem devagar com um fio até a mancha
        gotas = gotas.filter((g) => g.vida > 0.02);
        for (const g of gotas) {
            if (g.escorre) {
                g.y += g.vy;
                g.vy *= 0.985;
                g.vida -= 0.011;
                cc.lineWidth = g.r * 1.2 * g.vida;
                cc.beginPath(); cc.moveTo(g.px, g.py); cc.lineTo(g.x, g.y); cc.stroke();
                cc.beginPath(); cc.arc(g.x, g.y, g.r * g.vida, 0, Math.PI * 2); cc.fill();
            } else {
                g.vy += 0.35;
                g.vx *= 0.96; g.vy *= 0.97;
                g.x += g.vx; g.y += g.vy;
                g.px += (g.x - g.px) * 0.45;              // o rastro encurta atrás da gota
                g.py += (g.y - g.py) * 0.45;
                g.vida -= 0.022;
                cc.lineWidth = g.r * 2 * Math.sqrt(g.vida);
                cc.beginPath(); cc.moveTo(g.px, g.py); cc.lineTo(g.x, g.y); cc.stroke();
            }
        }

        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, tela.width, tela.height);
        const escuro = raiz.dataset.tema === 'escuro';
        ctx.shadowColor = escuro ? 'rgba(80, 160, 255, .95)' : 'rgba(0, 0, 0, .25)';   // no escuro, contorno azul
        ctx.shadowBlur = (escuro ? 9 : 5) * dpr;
        ctx.drawImage(capa, 0, 0);

        if (manchas.length || gotas.length) requestAnimationFrame(quadro);
        else { rodando = false; ctx.clearRect(0, 0, tela.width, tela.height); }
    }
}

// ---------- Nome que embaralha (toque ou passar o mouse) ----------
// As letras viram caracteres de terminal e voltam ao lugar da esquerda para a direita.
const heroNome = c('.hero__nome');
if (heroNome && !poucoMovimento) embaralharNome(heroNome);

function embaralharNome(el) {
    const original = el.textContent;
    const MAIUSCULAS = 'ABCDEFGHKLNPRSTUVXYZ0123456789#$%&<>';   // sem M e W, que são largas
    const MINUSCULAS = 'abcdeghknopqrsuvxyz0123456789<>/=+*';
    const DURACAO = 700;
    const sortear = (lista) => lista[Math.floor(Math.random() * lista.length)];
    let ativo = false;
    el.setAttribute('aria-label', original);   // leitor de tela sempre lê o nome certo

    function rodar() {
        if (ativo) return;
        ativo = true;
        const inicio = performance.now();
        (function quadro(agora) {
            const p = Math.min(1, (agora - inicio) / DURACAO);
            const prontas = Math.floor(p * original.length);   // quantas letras já voltaram
            el.textContent = [...original].map((ch, i) =>
                (i < prontas || ch === ' ') ? ch : sortear(ch === ch.toUpperCase() ? MAIUSCULAS : MINUSCULAS)
            ).join('');
            if (p < 1) requestAnimationFrame(quadro);
            else { el.textContent = original; ativo = false; }
        })(inicio);
    }

    el.addEventListener('click', rodar);                                        // toque ou clique
    el.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') rodar(); });   // mouse por cima
}

// ---------- Ampliar os prints dos projetos ----------
const ampliar = c('#ampliar');
const ampliarImg = ampliar.querySelector('img');
const ampliarLegenda = ampliar.querySelector('.ampliar__legenda');

cs('.projeto__imagem').forEach((botao) => {
    botao.addEventListener('click', () => {
        const img = botao.querySelector('img');
        ampliarImg.src = img.src;
        ampliarImg.alt = img.alt;
        ampliarLegenda.textContent = botao.dataset.legenda || '';
        ampliar.showModal(); // <dialog> nativo: o Esc já fecha
    });
});
ampliar.querySelector('.ampliar__fechar').addEventListener('click', () => ampliar.close());
ampliar.addEventListener('click', (e) => {
    if (e.target === ampliar) ampliar.close(); // clique fora da imagem fecha
});

// ---------- Formulário de contato ----------
const formulario = c('.formulario');
const aviso = c('.formulario__aviso');

function mostrarAviso(texto, tipo) {
    aviso.textContent = texto;
    aviso.className = 'formulario__aviso ' + tipo;
}

formulario.addEventListener('submit', async (e) => {
    e.preventDefault();

    // validação usando as regras do próprio HTML (required, minlength, type=email)
    let valido = true;
    formulario.querySelectorAll('input[required], textarea[required]').forEach((campo) => {
        const ok = campo.checkValidity();
        campo.classList.toggle('invalido', !ok);
        if (!ok) valido = false;
    });
    if (!valido) {
        mostrarAviso('Confira os campos destacados: nome (mínimo 3 letras), e-mail válido e mensagem (mínimo 10 letras).', 'erro');
        return;
    }

    const botao = formulario.querySelector('button[type=submit]');
    botao.disabled = true;
    botao.classList.remove('venom-ok', 'venom-erro');
    botao.classList.add('venom-derretendo'); // o botão derrete numa gosma enquanto envia
    botao.setAttribute('aria-busy', 'true');
    const comecou = performance.now();
    mostrarAviso('Enviando...', '');
    let deuCerto = false;

    const erroGenerico = 'Não foi possível enviar agora. Fale comigo pelo WhatsApp ou pelo e-mail ao lado.';
    try {
        // contato/enviar.php sempre responde JSON: {ok: true} ou {ok: false, erro: "..."}
        const resposta = await fetch(formulario.action, {
            method: 'POST',
            body: new FormData(formulario)
        });
        const json = await resposta.json();

        if (resposta.ok && json.ok) {
            deuCerto = true;
            formulario.reset();
            mostrarAviso('Mensagem enviada! Obrigado pelo contato, respondo em breve.', 'sucesso');
        } else {
            mostrarAviso(json.erro || erroGenerico, 'erro'); // mensagem que veio do servidor
        }
    } catch (erro) {
        // servidor fora do ar, sem PHP (ex.: página aberta direto do arquivo) ou resposta que não é JSON
        mostrarAviso(erroGenerico, 'erro');
    } finally {
        // a gosma fica pelo menos 1,4s na tela, mesmo que o servidor responda antes
        await new Promise((pronto) => setTimeout(pronto, Math.max(0, 1400 - (performance.now() - comecou))));
        botao.classList.remove('venom-derretendo');
        botao.classList.add(deuCerto ? 'venom-ok' : 'venom-erro'); // ✓ de sucesso ou tremida de erro
        botao.removeAttribute('aria-busy');
        setTimeout(() => botao.classList.remove('venom-ok', 'venom-erro'), 2200);
        botao.disabled = false;
    }
});
