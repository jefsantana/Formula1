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

    // Capa: o carro desmonta conforme a página rola e se monta na volta. São quadros
    // numerados (001.webp, 002.webp...) desenhados em um canvas.
    // Para trocar por um vídeo melhor, gere os quadros com o ffmpeg:
    //   ffmpeg -i video.mp4 -vf "select='between(n,24,92)'" -fps_mode passthrough
    //          -c:v libwebp -quality 74 assets/desmonte/%03d.webp
    // e ajuste data-quadros no index.html e --largura-maxima no styles.css.
    const capa = document.querySelector('.hero-section');
    const palco = document.querySelector('.hero-palco');
    const quadro = document.querySelector('.hero-quadro');

    if (!semAnimacao && capa && palco && quadro) {
        const tela = quadro.querySelector('canvas');
        const pincel = tela.getContext('2d');
        const veu = palco.querySelector('.hero-overlay');
        const texto = palco.querySelector('.hero-content');
        const seta = palco.querySelector('.scroll-indicator');
        const total = Number(quadro.dataset.quadros);
        const quadros = [];     // só entram aqui os que já carregaram

        let folga = 1;          // quanto a página rola com a capa presa (px)
        let topo = 0;           // onde a capa prende (negativo se ela for mais alta que a tela)
        let escalaInicial = 1;
        let alvo = 0;
        let atual = 0;
        let pedido = 0;
        let anterior = 0;
        let desenhado = '';
        let carregando = false;

        // Vai de 0 a 1 enquanto p anda de inicio até fim, com chegada suave
        function trecho(p, inicio, fim) {
            const t = Math.min(Math.max((p - inicio) / (fim - inicio), 0), 1);
            return t * t * (3 - 2 * t);
        }

        function maisProximo(i) {
            for (let d = 0; d < total; d++) {
                if (quadros[i - d]) return i - d;
                if (quadros[i + d]) return i + d;
            }
            return -1;
        }

        // Entre dois quadros, mistura um no outro para o movimento não dar saltos
        function desenharCarro(posicao) {
            const base = Math.floor(posicao);
            let a = maisProximo(base);
            if (a < 0) return;
            let b = a;
            let mistura = 0;
            if (a <= base) {
                b = base + 1;
                while (b < total && !quadros[b]) b++;
                if (b < total && b - a <= 2) mistura = (posicao - a) / (b - a);
            }
            const chave = a + '/' + b + '/' + mistura.toFixed(2);
            if (chave === desenhado) return;
            desenhado = chave;

            if (tela.width !== quadros[a].naturalWidth) {
                tela.width = quadros[a].naturalWidth;
                tela.height = quadros[a].naturalHeight;
            }
            pincel.globalAlpha = 1;
            pincel.drawImage(quadros[a], 0, 0);
            if (mistura > 0.01) {
                pincel.globalAlpha = mistura;
                pincel.drawImage(quadros[b], 0, 0);
            }
            quadro.classList.add('desenhado');
        }

        function desenhar(p, parado) {
            const abertura = Math.min(Math.max((p - 0.08) / 0.82, 0), 1);
            const posicao = abertura * (total - 1);
            const saida = trecho(p, 0.03, 0.3);

            // Com a página parada, fica em um quadro inteiro, mais nítido
            desenharCarro(parado ? Math.round(posicao) : posicao);
            quadro.style.transform = 'scale(' + (escalaInicial + (1.03 - escalaInicial) * abertura) + ')';

            veu.style.opacity = 1 - trecho(p, 0.06, 0.36);
            palco.style.setProperty('--fim-capa', trecho(p, 0.8, 1));

            texto.style.opacity = 1 - saida;
            texto.style.transform = 'translate3d(0, ' + -0.16 * window.innerHeight * saida + 'px, 0)';
            texto.style.pointerEvents = saida > 0.9 ? 'none' : '';
            seta.style.opacity = 1 - trecho(p, 0, 0.1);
        }

        function medir() {
            topo = Math.min(0, window.innerHeight - palco.offsetHeight);
            palco.style.top = topo + 'px';
            folga = capa.offsetHeight - palco.offsetHeight;
            escalaInicial = Number(getComputedStyle(quadro).getPropertyValue('--escala-inicial')) || 1;
            aoRolar();
        }

        // O movimento persegue a rolagem com um leve atraso, para ficar fluido
        // também com a roda do mouse, e para de rodar quando chega.
        function animar(agora) {
            const dt = anterior ? Math.min(agora - anterior, 64) : 16;
            anterior = agora;
            atual += (alvo - atual) * (1 - Math.exp(-dt / 90));
            if (Math.abs(alvo - atual) < 0.0005) atual = alvo;
            desenhar(atual, atual === alvo);
            pedido = atual === alvo ? 0 : requestAnimationFrame(animar);
            if (!pedido) anterior = 0;
        }

        function aoRolar() {
            const rolado = topo - capa.getBoundingClientRect().top;
            alvo = folga > 0 ? Math.min(Math.max(rolado / folga, 0), 1) : 0;
            if (!pedido && alvo !== atual) pedido = requestAnimationFrame(animar);
        }

        // Primeiro poucos quadros espalhados, para o efeito já responder, e depois os
        // do meio. Em telas pequenas, metade dos quadros basta e economiza dados.
        function carregar() {
            if (carregando || folga <= 0) return;
            carregando = true;
            const passo = window.innerWidth <= 768 ? 2 : 1;
            const fila = [];
            [8, 4, 2, 1].forEach(function (salto) {
                if (salto < passo) return;
                for (let i = 0; i < total; i += salto) {
                    if (fila.indexOf(i) < 0) fila.push(i);
                }
            });
            if (fila.indexOf(total - 1) < 0) fila.splice(1, 0, total - 1);

            function proximo() {
                if (!fila.length) return;
                const i = fila.shift();
                const img = new Image();
                img.onload = function () {
                    quadros[i] = img;
                    if (!pedido) desenhar(atual, atual === alvo);
                    proximo();
                };
                img.onerror = proximo;
                img.src = quadro.dataset.pasta + String(i + 1).padStart(3, '0') + '.webp';
            }
            for (let n = 0; n < 6; n++) proximo();
        }

        medir();
        atual = alvo;
        desenhar(atual, true);
        carregar();
        window.addEventListener('scroll', aoRolar, { passive: true });
        window.addEventListener('resize', function () {
            medir();
            desenhar(atual, atual === alvo);
            carregar();
        });
    }
})();
