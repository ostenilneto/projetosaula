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
    const novo = raiz.dataset.tema === 'escuro' ? 'claro' : 'escuro';
    aplicarTema(novo);
    try { localStorage.setItem('tema', novo); } catch (e) {} // lembra a escolha nas próximas visitas
});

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
                ctx.strokeStyle = `rgba(90, 170, 255, ${.5 * (1 - d / distancia)})`;
                ctx.lineWidth = 1;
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
                ctx.strokeStyle = `rgba(51, 209, 255, ${.6 * (1 - d / (distancia * 1.4))})`;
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
    mostrarAviso('Enviando...', '');

    const erroGenerico = 'Não foi possível enviar agora. Fale comigo pelo WhatsApp ou pelo e-mail ao lado.';
    try {
        // contato/enviar.php sempre responde JSON: {ok: true} ou {ok: false, erro: "..."}
        const resposta = await fetch(formulario.action, {
            method: 'POST',
            body: new FormData(formulario)
        });
        const json = await resposta.json();

        if (resposta.ok && json.ok) {
            formulario.reset();
            mostrarAviso('Mensagem enviada! Obrigado pelo contato, respondo em breve.', 'sucesso');
        } else {
            mostrarAviso(json.erro || erroGenerico, 'erro'); // mensagem que veio do servidor
        }
    } catch (erro) {
        // servidor fora do ar, sem PHP (ex.: página aberta direto do arquivo) ou resposta que não é JSON
        mostrarAviso(erroGenerico, 'erro');
    } finally {
        botao.disabled = false;
    }
});
