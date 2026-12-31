// Fórmula 1 Racing: menu do celular, link ativo, barra ao rolar e animações de entrada
(function () {
    'use strict';

    const navbar = document.getElementById('navbar');
    const toggle = document.querySelector('.mobile-menu-toggle');
    const menu = document.getElementById('menu-principal');
    const links = document.querySelectorAll('.nav-link');

    // Menu do celular
    function fecharMenu() {
        menu.classList.remove('active');
        toggle.classList.remove('active');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Abrir menu');
        document.body.classList.remove('menu-aberto');
    }

    function abrirMenu() {
        menu.classList.add('active');
        toggle.classList.add('active');
        toggle.setAttribute('aria-expanded', 'true');
        toggle.setAttribute('aria-label', 'Fechar menu');
        document.body.classList.add('menu-aberto');
    }

    if (toggle && menu) {
        toggle.addEventListener('click', function () {
            menu.classList.contains('active') ? fecharMenu() : abrirMenu();
        });

        links.forEach(function (link) {
            link.addEventListener('click', fecharMenu);
        });

        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && menu.classList.contains('active')) {
                fecharMenu();
                toggle.focus();
            }
        });

        document.addEventListener('click', function (e) {
            if (menu.classList.contains('active') && !navbar.contains(e.target)) {
                fecharMenu();
            }
        });

        window.addEventListener('resize', function () {
            if (window.innerWidth > 768) fecharMenu();
        });
    }

    // Barra do topo mais escura depois de rolar
    function atualizarBarra() {
        navbar.classList.toggle('scrolled', window.scrollY > 40);
    }
    atualizarBarra();
    window.addEventListener('scroll', atualizarBarra, { passive: true });

    // Link do menu marca a seção que está na tela
    const secoes = document.querySelectorAll('section[id]');
    if ('IntersectionObserver' in window) {
        const observadorSecoes = new IntersectionObserver(function (entradas) {
            entradas.forEach(function (entrada) {
                if (!entrada.isIntersecting) return;
                const id = entrada.target.id;
                links.forEach(function (link) {
                    const ativo = link.getAttribute('href') === '#' + id;
                    link.classList.toggle('active', ativo);
                    if (ativo) {
                        link.setAttribute('aria-current', 'true');
                    } else {
                        link.removeAttribute('aria-current');
                    }
                });
            });
        }, { rootMargin: '-45% 0px -50% 0px' });
        secoes.forEach(function (secao) { observadorSecoes.observe(secao); });
    }

    // Cards aparecem suavemente ao rolar
    const semAnimacao = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const itens = document.querySelectorAll(
        '.section-header, .carro-card, .equipe-card, .piloto-card, .noticia-card, .pilotos-hero'
    );

    if (!semAnimacao && 'IntersectionObserver' in window) {
        document.documentElement.classList.add('js-revelar');
        const observadorItens = new IntersectionObserver(function (entradas, obs) {
            entradas.forEach(function (entrada) {
                if (entrada.isIntersecting) {
                    entrada.target.classList.add('visivel');
                    obs.unobserve(entrada.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

        itens.forEach(function (item, i) {
            item.style.setProperty('--atraso', (i % 4) * 80 + 'ms');
            observadorItens.observe(item);
        });
    }

    // Capa em 3D: conforme a página rola, a câmera avança pela cena. O carro vem para
    // perto e gira de leve, o fundo ganha velocidade e as gotas passam pela tela.
    const capa = document.querySelector('.hero-section');
    const palco = document.querySelector('.hero-palco');
    const cena = document.querySelector('.hero-cena');

    if (!semAnimacao && capa && palco && cena) {
        const camada = {};
        cena.querySelectorAll('[data-camada]').forEach(function (el) {
            camada[el.dataset.camada] = el;
        });
        const veu = palco.querySelector('.hero-overlay');
        const texto = palco.querySelector('.hero-content');
        const seta = palco.querySelector('.scroll-indicator');

        let folga = 1;      // quanto a página rola com a capa presa (px)
        let topo = 0;       // onde a capa prende (negativo se ela for mais alta que a tela)
        let distancia = 1;  // distância da câmera até a cena (px)
        let passeio = 0;    // em telas estreitas, a câmera também anda ao longo do carro (px)
        let desvio = 0;     // em telas largas, segura a asa dianteira dentro da tela (px)
        let alvo = 0;
        let atual = 0;
        let quadro = 0;
        let anterior = 0;

        // Vai de 0 a 1 enquanto p anda de inicio até fim, com chegada suave
        function trecho(p, inicio, fim) {
            const t = Math.min(Math.max((p - inicio) / (fim - inicio), 0), 1);
            return t * t * (3 - 2 * t);
        }

        // Profundidade que faz a camada aparecer com esse tamanho
        function perto(escala) {
            return distancia * (1 - 1 / escala);
        }

        function medir() {
            const largura = camada.fundo.offsetWidth;
            topo = Math.min(0, window.innerHeight - palco.offsetHeight);
            palco.style.top = topo + 'px';
            folga = capa.offsetHeight - palco.offsetHeight;
            distancia = largura * 0.9;
            passeio = Math.min((largura - palco.offsetWidth) * 0.36, largura * 0.13);
            desvio = Math.max(0, largura * 0.035 - passeio);
            cena.style.perspective = distancia + 'px';
            aoRolar();
        }

        function desenhar(p) {
            const avanco = trecho(p, 0, 1);
            const saida = trecho(p, 0.04, 0.42);
            const lado = passeio * (trecho(p, 0, 0.35) - 2 * trecho(p, 0.25, 1));
            const recuo = lado - desvio * avanco;

            const fundo = 'translate3d(' + lado * 0.8 + 'px, 0, ' + perto(1 + 0.12 * avanco) + 'px)';
            camada.fundo.style.transform = fundo;
            camada.velocidade.style.transform = fundo;
            camada.velocidade.style.opacity = 0.92 * trecho(p, 0.1, 0.75);

            camada.carro.style.transform =
                'translate3d(' + recuo + 'px, 0, ' + perto(1 + 0.2 * avanco) + 'px)' +
                ' rotateX(' + 3 * avanco + 'deg) rotateY(' + -7 * avanco + 'deg)';

            camada['gotas-longe'].style.transform =
                'translate3d(0, 0, ' + perto(0.95 + 0.75 * p) + 'px) scaleX(-1)';
            camada['gotas-longe'].style.opacity = 0.55 * trecho(p, 0.05, 0.4);
            camada['gotas-perto'].style.transform =
                'translate3d(0, 0, ' + perto(1 + 2.2 * p) + 'px)';
            camada['gotas-perto'].style.opacity = 0.8 * trecho(p, 0.08, 0.35) * (1 - trecho(p, 0.75, 1));

            veu.style.opacity = 1 - 0.8 * trecho(p, 0.1, 0.6);
            palco.style.setProperty('--fim-capa', trecho(p, 0.6, 1));

            texto.style.opacity = 1 - saida;
            texto.style.transform = 'translate3d(0, ' + -0.16 * window.innerHeight * saida + 'px, 0) scale(' + (1 + 0.12 * saida) + ')';
            texto.style.pointerEvents = saida > 0.9 ? 'none' : '';
            seta.style.opacity = 1 - trecho(p, 0, 0.12);
        }

        // O movimento persegue a rolagem com um leve atraso, para ficar fluido
        // também com a roda do mouse, e para de rodar quando chega.
        function animar(agora) {
            const dt = anterior ? Math.min(agora - anterior, 64) : 16;
            anterior = agora;
            atual += (alvo - atual) * (1 - Math.exp(-dt / 90));
            if (Math.abs(alvo - atual) < 0.0005) atual = alvo;
            desenhar(atual);
            quadro = atual === alvo ? 0 : requestAnimationFrame(animar);
            if (!quadro) anterior = 0;
        }

        function aoRolar() {
            const rolado = topo - capa.getBoundingClientRect().top;
            alvo = folga > 0 ? Math.min(Math.max(rolado / folga, 0), 1) : 0;
            if (!quadro && alvo !== atual) quadro = requestAnimationFrame(animar);
        }

        document.documentElement.classList.add('js-capa-3d');
        medir();
        atual = alvo;
        desenhar(atual);
        window.addEventListener('scroll', aoRolar, { passive: true });
        window.addEventListener('resize', function () {
            medir();
            desenhar(atual);
        });
    }
})();
