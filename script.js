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
})();
