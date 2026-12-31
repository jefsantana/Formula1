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

    // Capa: a foto se desmonta conforme a página rola e se monta na volta.
    // O carro 3D está em quadros transparentes (001.webp, 002.webp...), alinhados à
    // foto no primeiro quadro e desenhados em um canvas.
    const capa = document.querySelector('.hero-section');
    const palco = document.querySelector('.hero-palco');
    const cena = document.querySelector('.hero-cena');

    if (!semAnimacao && capa && palco && cena) {
        const tela = cena.querySelector('.hero-carro');
        const pincel = tela.getContext('2d');
        const foto = cena.querySelector('.hero-image');
        const fundos = cena.querySelectorAll('.hero-fundo');
        const veu = palco.querySelector('.hero-overlay');
        const texto = palco.querySelector('.hero-content');
        const seta = palco.querySelector('.scroll-indicator');

        // No celular, metade dos quadros e em tamanho menor, para economizar dados
        const celular = Math.min(window.innerWidth, window.innerHeight) <= 768;
        const pasta = cena.dataset.pasta + (celular ? 'celular/' : '');
        const total = Number(celular ? cena.dataset.quadrosCelular : cena.dataset.quadros);
        const quadros = [];     // só entram aqui os que já carregaram

        // Parte do quadro que o carro desmontado ocupa, de 0 a 1
        const CARRO = { largura: 0.99, altura: 0.84, centroY: 0.494 };

        let folga = 1;          // quanto a página rola com a capa presa (px)
        let topo = 0;           // onde a capa prende (negativo se ela for mais alta que a tela)
        let recuo = 1;          // escala do carro desmontado, para caber na tela
        let descida = 0;        // ajuste vertical do carro desmontado (px)
        let alvo = 0;
        let atual = 0;
        let pedido = 0;
        let anterior = 0;
        let desenhado = '';
        let fundosProntos = 0;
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

        // Entre dois quadros, mistura um no outro para o movimento não dar saltos.
        // 'lighter' soma as duas partes, o que mistura também a transparência.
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
            if (mistura < 0.01) mistura = 0;
            const chave = a + '/' + b + '/' + mistura.toFixed(2);
            if (chave === desenhado) return;
            desenhado = chave;

            if (tela.width !== quadros[a].naturalWidth) {
                tela.width = quadros[a].naturalWidth;
                tela.height = quadros[a].naturalHeight;
            }
            pincel.globalCompositeOperation = 'source-over';
            pincel.clearRect(0, 0, tela.width, tela.height);
            pincel.globalAlpha = 1 - mistura;
            pincel.drawImage(quadros[a], 0, 0);
            if (mistura) {
                pincel.globalCompositeOperation = 'lighter';
                pincel.globalAlpha = mistura;
                pincel.drawImage(quadros[b], 0, 0);
            }
        }

        function desenhar(p, parado) {
            const pronto = quadros[0] && fundosProntos === fundos.length;
            const abertura = Math.min(Math.max((p - 0.05) / 0.83, 0), 1);
            const posicao = abertura * (total - 1);
            const afasta = trecho(abertura, 0.05, 0.75);
            const saida = trecho(p, 0.02, 0.24);

            // Com a página parada, fica em um quadro inteiro, mais nítido
            desenharCarro(parado ? Math.round(posicao) : posicao);
            tela.style.visibility = pronto ? 'visible' : '';
            tela.style.transform = 'translate3d(0, ' + descida * afasta + 'px, 0) scale(' + (1 + (recuo - 1) * afasta) + ')';

            // A foto só sai de cena quando o carro 3D já pode aparecer no lugar dela
            foto.style.opacity = pronto ? 1 - trecho(p, 0.03, 0.13) : 1;
            fundos[1].style.opacity = trecho(abertura, 0.04, 0.55);

            veu.style.opacity = 1 - trecho(p, 0.04, 0.34);
            palco.style.setProperty('--fim-capa', trecho(p, 0.85, 1));

            texto.style.opacity = 1 - saida;
            texto.style.transform = 'translate3d(0, ' + -0.16 * window.innerHeight * saida + 'px, 0)';
            texto.style.pointerEvents = saida > 0.9 ? 'none' : '';
            seta.style.opacity = 1 - trecho(p, 0, 0.1);
        }

        function medir() {
            const largura = palco.offsetWidth;
            const altura = palco.offsetHeight;
            topo = Math.min(0, window.innerHeight - altura);
            palco.style.top = topo + 'px';
            folga = capa.offsetHeight - altura;

            // O canvas ocupa o mesmo retângulo que a foto com object-fit: cover
            const w = Math.max(largura, altura * 1.5);
            const h = w / 1.5;
            tela.style.width = w + 'px';
            tela.style.height = h + 'px';

            // Desmontado, o carro cabe inteiro na parte visível, abaixo do menu
            const menu = navbar ? navbar.offsetHeight : 0;
            const util = window.innerHeight - menu;
            recuo = Math.min(1, largura / (w * CARRO.largura), 0.97 * util / (h * CARRO.altura));
            const meio = altura - window.innerHeight + menu + util / 2;
            descida = meio - altura / 2 - (CARRO.centroY - 0.5) * h * recuo;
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

        function redesenhar() {
            if (!pedido) desenhar(atual, atual === alvo);
        }

        // Primeiro poucos quadros espalhados, para o efeito já responder, e depois
        // os do meio.
        function carregar() {
            if (carregando || folga <= 0) return;
            carregando = true;

            ['fundo.webp', 'fundo-desfocado.webp'].forEach(function (nome, i) {
                const img = new Image();
                img.onload = function () {
                    fundos[i].style.backgroundImage = 'url("' + img.src + '")';
                    fundosProntos++;
                    redesenhar();
                };
                img.src = cena.dataset.pasta + nome;
            });

            const fila = [0, total - 1];
            [8, 4, 2, 1].forEach(function (salto) {
                for (let i = 0; i < total; i += salto) {
                    if (fila.indexOf(i) < 0) fila.push(i);
                }
            });

            function proximo() {
                if (!fila.length) return;
                const i = fila.shift();
                const img = new Image();
                img.onload = function () {
                    quadros[i] = img;
                    redesenhar();
                    proximo();
                };
                img.onerror = proximo;
                img.src = pasta + String(i + 1).padStart(3, '0') + '.webp';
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
