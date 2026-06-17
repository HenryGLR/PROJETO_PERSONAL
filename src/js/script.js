'use strict';

(() => {
    /* ==========================================================
       PERSONAL PERFORMANCE
       Arquivo: src/js/script.js

       Este arquivo controla:
       - Loader
       - Cabeçalho
       - Menu mobile
       - Barra de rolagem
       - Navegação ativa
       - Animações
       - Contadores
       - Área de treinos
       - Transformações
       - Depoimentos
       - Formulário do WhatsApp
       - Modal
       - Notificações
       - Botão voltar ao topo

       Calculadora, registros e gráficos ficarão em:
       src/js/ferramentas.js
       ========================================================== */

    const SITE_CONFIG = Object.freeze({
        whatsappNumber: '5511999999999',
        locale: 'pt-BR',
        testimonialAutoplayTime: 6500,
        loaderMaximumTime: 2800
    });

    const SELECTORS = Object.freeze({
        header: '#header',
        pageLoader: '#pageLoader',
        scrollProgressBar: '#scrollProgressBar',
        menuToggle: '#menuToggle',
        mobileMenu: '#mobileMenu',
        mobileMenuClose: '#mobileMenuClose',
        menuOverlay: '#menuOverlay',
        backToTop: '#backToTop',
        currentYear: '#currentYear',
        toastContainer: '#toastContainer',
        bookingForm: '#bookingForm',
        confirmationModal: '#confirmationModal',
        confirmWhatsAppLink: '#confirmWhatsAppLink'
    });

    /* ==========================================================
       DADOS DOS TREINOS
       ========================================================== */

    const WORKOUTS = Object.freeze({
        iniciante: {
            image: 'src/assets/treino-iniciante.webp',
            imageName: 'treino-iniciante.webp',
            imageAlt:
                'Treino para iniciantes acompanhado por personal trainer',

            level: 'Iniciante',
            duration: '45 minutos',
            category: 'Adaptação e fundamentos',
            title: 'Base forte',

            description:
                'Um treino completo para desenvolver coordenação, resistência e domínio dos principais movimentos.',

            goal: 'Condicionamento geral',
            frequency: '3 vezes por semana',

            exercises: [
                [
                    'Agachamento livre',
                    '3',
                    '12',
                    '60s'
                ],
                [
                    'Remada baixa',
                    '3',
                    '12',
                    '60s'
                ],
                [
                    'Supino máquina',
                    '3',
                    '12',
                    '60s'
                ],
                [
                    'Elevação pélvica',
                    '3',
                    '15',
                    '45s'
                ],
                [
                    'Desenvolvimento',
                    '3',
                    '10',
                    '60s'
                ],
                [
                    'Prancha',
                    '3',
                    '30s',
                    '45s'
                ]
            ]
        },

        intermediario: {
            image: 'src/assets/treino-intermediario.webp',
            imageName: 'treino-intermediario.webp',
            imageAlt:
                'Treino intermediário de musculação',

            level: 'Intermediário',
            duration: '55 minutos',
            category: 'Progressão e controle',
            title: 'Evolução consistente',

            description:
                'Mais volume, intensidade e controle para quem já domina os fundamentos e deseja continuar evoluindo.',

            goal: 'Força e composição corporal',
            frequency: '4 vezes por semana',

            exercises: [
                [
                    'Leg press',
                    '4',
                    '10',
                    '75s'
                ],
                [
                    'Supino reto',
                    '4',
                    '8–10',
                    '90s'
                ],
                [
                    'Puxada alta',
                    '4',
                    '10',
                    '75s'
                ],
                [
                    'Stiff com halteres',
                    '3',
                    '10',
                    '75s'
                ],
                [
                    'Elevação lateral',
                    '3',
                    '12–15',
                    '60s'
                ],
                [
                    'Prancha lateral',
                    '3',
                    '35s',
                    '45s'
                ]
            ]
        },

        avancado: {
            image: 'src/assets/treino-avancado.webp',
            imageName: 'treino-avancado.webp',
            imageAlt:
                'Treino avançado de alta intensidade',

            level: 'Avançado',
            duration: '70 minutos',
            category: 'Intensidade e performance',
            title: 'Limite elevado',

            description:
                'Estratégias avançadas de força e hipertrofia para alunos experientes, com controle de carga e recuperação.',

            goal: 'Alta performance',
            frequency: '5 vezes por semana',

            exercises: [
                [
                    'Agachamento com barra',
                    '5',
                    '5–8',
                    '120s'
                ],
                [
                    'Levantamento terra romeno',
                    '4',
                    '8',
                    '120s'
                ],
                [
                    'Barra fixa',
                    '4',
                    'Máximo técnico',
                    '90s'
                ],
                [
                    'Supino inclinado',
                    '4',
                    '6–8',
                    '100s'
                ],
                [
                    'Paralelas',
                    '4',
                    '8–12',
                    '90s'
                ],
                [
                    'Farmer walk',
                    '4',
                    '30 m',
                    '75s'
                ]
            ]
        },

        emagrecimento: {
            image: 'src/assets/treino-emagrecimento.webp',
            imageName: 'treino-emagrecimento.webp',
            imageAlt:
                'Treino dinâmico voltado ao emagrecimento',

            level: 'Todos os níveis',
            duration: '50 minutos',
            category: 'Gasto energético e resistência',
            title: 'Metabolismo ativo',

            description:
                'Combinação estratégica de exercícios resistidos e estímulos cardiovasculares para aumentar o gasto energético.',

            goal: 'Redução de gordura',
            frequency: '3–5 vezes por semana',

            exercises: [
                [
                    'Circuito funcional',
                    '4 voltas',
                    '40s por estação',
                    '30s'
                ],
                [
                    'Kettlebell swing',
                    '4',
                    '15',
                    '45s'
                ],
                [
                    'Afundo alternado',
                    '3',
                    '12 por lado',
                    '45s'
                ],
                [
                    'Remada no TRX',
                    '3',
                    '12',
                    '45s'
                ],
                [
                    'Bike ergométrica',
                    '8 tiros',
                    '30s forte',
                    '30s'
                ],
                [
                    'Abdominal bicicleta',
                    '3',
                    '30',
                    '40s'
                ]
            ]
        },

        hipertrofia: {
            image: 'src/assets/treino-hipertrofia.webp',
            imageName: 'treino-hipertrofia.webp',
            imageAlt:
                'Treino de musculação para hipertrofia',

            level: 'Intermediário',
            duration: '65 minutos',
            category: 'Volume e tensão muscular',
            title: 'Construção muscular',

            description:
                'Treino estruturado para gerar tensão mecânica, volume adequado e progressão consistente de cargas.',

            goal: 'Ganho de massa muscular',
            frequency: '4–5 vezes por semana',

            exercises: [
                [
                    'Supino inclinado',
                    '4',
                    '8–12',
                    '90s'
                ],
                [
                    'Remada articulada',
                    '4',
                    '8–12',
                    '90s'
                ],
                [
                    'Agachamento hack',
                    '4',
                    '10–12',
                    '90s'
                ],
                [
                    'Mesa flexora',
                    '3',
                    '12',
                    '75s'
                ],
                [
                    'Rosca direta',
                    '3',
                    '10–12',
                    '60s'
                ],
                [
                    'Tríceps corda',
                    '3',
                    '12–15',
                    '60s'
                ]
            ]
        },

        futevolei: {
            image: 'src/assets/treino-futevolei.webp',
            imageName: 'treino-futevolei.webp',
            imageAlt:
                'Preparação física específica para futevôlei',

            level: 'Esportivo',
            duration: '60 minutos',
            category: 'Potência e resistência na areia',
            title: 'Performance no futevôlei',

            description:
                'Sessão direcionada à potência, agilidade, estabilidade e resistência necessárias para melhorar o desempenho na areia.',

            goal: 'Performance esportiva',
            frequency: '2–3 vezes por semana',

            exercises: [
                [
                    'Saltos laterais',
                    '4',
                    '12',
                    '45s'
                ],
                [
                    'Sprint na areia',
                    '6',
                    '15 m',
                    '60s'
                ],
                [
                    'Agachamento com salto',
                    '4',
                    '8',
                    '60s'
                ],
                [
                    'Prancha com toque',
                    '3',
                    '40s',
                    '45s'
                ],
                [
                    'Deslocamento multidirecional',
                    '5',
                    '20s',
                    '40s'
                ],
                [
                    'Mobilidade de quadril',
                    '3',
                    '12 por lado',
                    '30s'
                ]
            ]
        }
    });

    /* ==========================================================
       FUNÇÕES AUXILIARES
       ========================================================== */

    const $ = (
        selector,
        context = document
    ) => context.querySelector(selector);

    const $$ = (
        selector,
        context = document
    ) => [...context.querySelectorAll(selector)];

    const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    ).matches;

    const state = {
        lastScrollY: window.scrollY,
        scrollTicking: false,

        activeModalTrigger: null,

        testimonialIndex: 0,
        testimonialTimer: null,
        testimonialPaused: false
    };

    function clamp(
        value,
        minimum,
        maximum
    ) {
        return Math.min(
            Math.max(value, minimum),
            maximum
        );
    }

    function debounce(
        callback,
        wait = 150
    ) {
        let timeoutId;

        return (...args) => {
            window.clearTimeout(timeoutId);

            timeoutId = window.setTimeout(
                () => callback(...args),
                wait
            );
        };
    }

    function getGap(element) {
        if (!element) {
            return 0;
        }

        const styles = window.getComputedStyle(element);

        const gap = parseFloat(
            styles.columnGap ||
            styles.gap ||
            '0'
        );

        return Number.isFinite(gap)
            ? gap
            : 0;
    }

    function formatNumber(value) {
        return new Intl.NumberFormat(
            SITE_CONFIG.locale,
            {
                maximumFractionDigits: 0
            }
        ).format(value);
    }

    function updateCurrentYear() {
        const currentYear = $(
            SELECTORS.currentYear
        );

        if (!currentYear) {
            return;
        }

        currentYear.textContent = String(
            new Date().getFullYear()
        );
    }

    /* ==========================================================
       LOADER
       ========================================================== */

    function initializePageLoader() {
        const loader = $(
            SELECTORS.pageLoader
        );

        if (!loader) {
            return;
        }

        let loaderHidden = false;

        const hideLoader = () => {
            if (loaderHidden) {
                return;
            }

            loaderHidden = true;

            loader.classList.add('hidden');

            window.setTimeout(
                () => {
                    loader.setAttribute(
                        'aria-hidden',
                        'true'
                    );
                },
                700
            );
        };

        if (document.readyState === 'complete') {
            window.setTimeout(
                hideLoader,
                250
            );
        } else {
            window.addEventListener(
                'load',
                () => {
                    window.setTimeout(
                        hideLoader,
                        250
                    );
                },
                {
                    once: true
                }
            );
        }

        window.setTimeout(
            hideLoader,
            SITE_CONFIG.loaderMaximumTime
        );
    }

    /* ==========================================================
       CABEÇALHO, ROLAGEM E PROGRESSO
       ========================================================== */

    function initializeScrollInterface() {
        const header = $(
            SELECTORS.header
        );

        const progressBar = $(
            SELECTORS.scrollProgressBar
        );

        const backToTop = $(
            SELECTORS.backToTop
        );

        const updateScrollInterface = () => {
            const currentScrollY = Math.max(
                window.scrollY,
                0
            );

            const documentHeight =
                document.documentElement.scrollHeight -
                window.innerHeight;

            const progress = documentHeight > 0
                ? clamp(
                    (
                        currentScrollY /
                        documentHeight
                    ) * 100,
                    0,
                    100
                )
                : 0;

            if (progressBar) {
                progressBar.style.width =
                    `${progress}%`;
            }

            if (header) {
                header.classList.toggle(
                    'scrolled',
                    currentScrollY > 20
                );

                const isMobileMenuOpen =
                    document.body.classList.contains(
                        'menu-open'
                    );

                const scrollingDown =
                    currentScrollY >
                    state.lastScrollY;

                const shouldHide =
                    scrollingDown &&
                    currentScrollY > 420 &&
                    !isMobileMenuOpen;

                header.classList.toggle(
                    'hidden',
                    shouldHide
                );
            }

            if (backToTop) {
                backToTop.classList.toggle(
                    'visible',
                    currentScrollY > 650
                );
            }

            state.lastScrollY =
                currentScrollY;

            state.scrollTicking =
                false;
        };

        const requestScrollUpdate = () => {
            if (state.scrollTicking) {
                return;
            }

            state.scrollTicking = true;

            window.requestAnimationFrame(
                updateScrollInterface
            );
        };

        window.addEventListener(
            'scroll',
            requestScrollUpdate,
            {
                passive: true
            }
        );

        window.addEventListener(
            'resize',
            requestScrollUpdate
        );

        backToTop?.addEventListener(
            'click',
            () => {
                window.scrollTo({
                    top: 0,

                    behavior:
                        prefersReducedMotion
                            ? 'auto'
                            : 'smooth'
                });
            }
        );

        updateScrollInterface();
    }

    /* ==========================================================
       MENU MOBILE
       ========================================================== */

    function initializeMobileMenu() {
        const menuToggle = $(
            SELECTORS.menuToggle
        );

        const mobileMenu = $(
            SELECTORS.mobileMenu
        );

        const closeButton = $(
            SELECTORS.mobileMenuClose
        );

        const overlay = $(
            SELECTORS.menuOverlay
        );

        if (
            !menuToggle ||
            !mobileMenu ||
            !overlay
        ) {
            return;
        }

        const setMenuState = (
            shouldOpen
        ) => {
            mobileMenu.classList.toggle(
                'open',
                shouldOpen
            );

            overlay.classList.toggle(
                'visible',
                shouldOpen
            );

            document.body.classList.toggle(
                'menu-open',
                shouldOpen
            );

            menuToggle.setAttribute(
                'aria-expanded',
                String(shouldOpen)
            );

            menuToggle.setAttribute(
                'aria-label',
                shouldOpen
                    ? 'Fechar menu'
                    : 'Abrir menu'
            );

            mobileMenu.setAttribute(
                'aria-hidden',
                String(!shouldOpen)
            );

            overlay.setAttribute(
                'aria-hidden',
                String(!shouldOpen)
            );

            if (shouldOpen) {
                window.setTimeout(
                    () => {
                        closeButton?.focus();
                    },
                    120
                );
            } else if (
                document.activeElement ===
                closeButton
            ) {
                menuToggle.focus();
            }
        };

        menuToggle.addEventListener(
            'click',
            () => {
                setMenuState(
                    !mobileMenu.classList.contains(
                        'open'
                    )
                );
            }
        );

        closeButton?.addEventListener(
            'click',
            () => {
                setMenuState(false);
            }
        );

        overlay.addEventListener(
            'click',
            () => {
                setMenuState(false);
            }
        );

        $$(
            '.mobile-menu__nav a, .mobile-menu .button',
            mobileMenu
        ).forEach((link) => {
            link.addEventListener(
                'click',
                () => {
                    setMenuState(false);
                }
            );
        });

        document.addEventListener(
            'keydown',
            (event) => {
                if (
                    event.key === 'Escape' &&
                    mobileMenu.classList.contains(
                        'open'
                    )
                ) {
                    setMenuState(false);
                }
            }
        );

        window.addEventListener(
            'resize',
            debounce(() => {
                if (
                    window.innerWidth > 980 &&
                    mobileMenu.classList.contains(
                        'open'
                    )
                ) {
                    setMenuState(false);
                }
            })
        );
    }

    /* ==========================================================
       LINKS INTERNOS
       ========================================================== */

    function initializeInternalLinks() {
        $$('a[href^="#"]').forEach(
            (link) => {
                const targetId =
                    link.getAttribute('href');

                if (
                    !targetId ||
                    targetId === '#'
                ) {
                    return;
                }

                link.addEventListener(
                    'click',
                    (event) => {
                        let target;

                        try {
                            target =
                                document.querySelector(
                                    targetId
                                );
                        } catch {
                            target = null;
                        }

                        if (!target) {
                            return;
                        }

                        event.preventDefault();

                        target.scrollIntoView({
                            behavior:
                                prefersReducedMotion
                                    ? 'auto'
                                    : 'smooth',

                            block: 'start'
                        });

                        if (
                            window.history
                                ?.replaceState
                        ) {
                            window.history.replaceState(
                                null,
                                '',
                                targetId
                            );
                        }
                    }
                );
            }
        );
    }

    /* ==========================================================
       NAVEGAÇÃO ATIVA
       ========================================================== */

    function initializeActiveNavigation() {
        const desktopLinks = $$(
            '.desktop-nav__link[href^="#"]'
        );

        if (
            !desktopLinks.length ||
            !(
                'IntersectionObserver'
                in window
            )
        ) {
            return;
        }

        const linksBySection =
            new Map();

        desktopLinks.forEach(
            (link) => {
                const sectionId =
                    link
                        .getAttribute('href')
                        ?.slice(1);

                if (sectionId) {
                    linksBySection.set(
                        sectionId,
                        link
                    );
                }
            }
        );

        const sections = [
            ...linksBySection.keys()
        ]
            .map((id) => {
                return document.getElementById(
                    id
                );
            })
            .filter(Boolean);

        const observer =
            new IntersectionObserver(
                (entries) => {
                    const visibleEntries =
                        entries
                            .filter(
                                (entry) =>
                                    entry.isIntersecting
                            )
                            .sort(
                                (a, b) =>
                                    b.intersectionRatio -
                                    a.intersectionRatio
                            );

                    if (
                        !visibleEntries.length
                    ) {
                        return;
                    }

                    const activeId =
                        visibleEntries[0]
                            .target.id;

                    desktopLinks.forEach(
                        (link) => {
                            const isActive =
                                link ===
                                linksBySection.get(
                                    activeId
                                );

                            link.classList.toggle(
                                'active',
                                isActive
                            );

                            if (isActive) {
                                link.setAttribute(
                                    'aria-current',
                                    'page'
                                );
                            } else {
                                link.removeAttribute(
                                    'aria-current'
                                );
                            }
                        }
                    );
                },
                {
                    rootMargin:
                        '-35% 0px -55% 0px',

                    threshold: [
                        0,
                        0.1,
                        0.25,
                        0.5
                    ]
                }
            );

        sections.forEach(
            (section) => {
                observer.observe(section);
            }
        );
    }

    /* ==========================================================
       ANIMAÇÕES DE ENTRADA
       ========================================================== */

    function initializeRevealAnimations() {
        const elements = $$(
            '.reveal-up, ' +
            '.reveal-left, ' +
            '.reveal-right, ' +
            '.reveal-scale'
        );

        if (!elements.length) {
            return;
        }

        elements.forEach(
            (element) => {
                const delay = Number(
                    element.dataset.delay ||
                    0
                );

                if (
                    Number.isFinite(delay) &&
                    delay > 0
                ) {
                    element.style
                        .transitionDelay =
                        `${delay}ms`;
                }
            }
        );

        if (
            prefersReducedMotion ||
            !(
                'IntersectionObserver'
                in window
            )
        ) {
            elements.forEach(
                (element) => {
                    element.classList.add(
                        'visible'
                    );
                }
            );

            return;
        }

        const observer =
            new IntersectionObserver(
                (
                    entries,
                    currentObserver
                ) => {
                    entries.forEach(
                        (entry) => {
                            if (
                                !entry.isIntersecting
                            ) {
                                return;
                            }

                            entry.target
                                .classList.add(
                                    'visible'
                                );

                            currentObserver
                                .unobserve(
                                    entry.target
                                );
                        }
                    );
                },
                {
                    threshold: 0.12,

                    rootMargin:
                        '0px 0px -45px 0px'
                }
            );

        elements.forEach(
            (element) => {
                observer.observe(element);
            }
        );
    }

    /* ==========================================================
       CONTADORES
       ========================================================== */

    function initializeCounters() {
        const counters = $$(
            '.counter[data-target]'
        );

        if (!counters.length) {
            return;
        }

        const setFinalValue = (
            counter
        ) => {
            const target = Number(
                counter.dataset.target ||
                0
            );

            const suffix =
                counter.dataset.suffix ||
                '';

            counter.textContent =
                `${formatNumber(target)}${suffix}`;

            counter.dataset.counted =
                'true';
        };

        const animateCounter = (
            counter
        ) => {
            if (
                counter.dataset.counted ===
                'true'
            ) {
                return;
            }

            const target = Number(
                counter.dataset.target ||
                0
            );

            const suffix =
                counter.dataset.suffix ||
                '';

            const duration = 1350;

            const startTime =
                performance.now();

            const update = (
                currentTime
            ) => {
                const elapsed =
                    currentTime -
                    startTime;

                const linearProgress =
                    clamp(
                        elapsed / duration,
                        0,
                        1
                    );

                const easedProgress =
                    1 -
                    Math.pow(
                        1 - linearProgress,
                        3
                    );

                const currentValue =
                    Math.round(
                        target *
                        easedProgress
                    );

                counter.textContent =
                    `${formatNumber(
                        currentValue
                    )}${suffix}`;

                if (
                    linearProgress < 1
                ) {
                    window
                        .requestAnimationFrame(
                            update
                        );
                } else {
                    setFinalValue(
                        counter
                    );
                }
            };

            window.requestAnimationFrame(
                update
            );
        };

        if (
            prefersReducedMotion ||
            !(
                'IntersectionObserver'
                in window
            )
        ) {
            counters.forEach(
                setFinalValue
            );

            return;
        }

        const observer =
            new IntersectionObserver(
                (
                    entries,
                    currentObserver
                ) => {
                    entries.forEach(
                        (entry) => {
                            if (
                                !entry.isIntersecting
                            ) {
                                return;
                            }

                            animateCounter(
                                entry.target
                            );

                            currentObserver
                                .unobserve(
                                    entry.target
                                );
                        }
                    );
                },
                {
                    threshold: 0.55
                }
            );

        counters.forEach(
            (counter) => {
                observer.observe(counter);
            }
        );
    }

    /* ==========================================================
       TRATAMENTO DAS IMAGENS
       ========================================================== */

    function initializeImageFallbacks() {
        $$('img').forEach(
            (image) => {
                const revealImage = () => {
                    image.style.opacity =
                        '1';

                    image.removeAttribute(
                        'aria-hidden'
                    );
                };

                const hideBrokenImage = () => {
                    image.style.opacity =
                        '0';

                    image.setAttribute(
                        'aria-hidden',
                        'true'
                    );
                };

                if (image.complete) {
                    if (
                        image.naturalWidth >
                        0
                    ) {
                        revealImage();
                    } else {
                        hideBrokenImage();
                    }
                }

                image.addEventListener(
                    'load',
                    revealImage
                );

                image.addEventListener(
                    'error',
                    hideBrokenImage
                );
            }
        );
    }

    /* ==========================================================
       ÁREA DE TREINOS
       ========================================================== */

    function initializeWorkouts() {
        const filters = $$(
            '.workout-filter[data-filter]'
        );

        const display = $(
            '#workoutDisplay'
        );

        const elements = {
            image:
                $('#workoutImage'),

            imageName:
                $('#workoutImageName'),

            level:
                $('#workoutLevel'),

            duration:
                $('#workoutDuration'),

            category:
                $('#workoutCategory'),

            title:
                $('#workoutTitle'),

            description:
                $('#workoutDescription'),

            goal:
                $('#workoutGoal'),

            frequency:
                $('#workoutFrequency'),

            exerciseCount:
                $('#workoutExerciseCount'),

            tableBody:
                $('#workoutTableBody')
        };

        if (
            !filters.length ||
            !display ||
            !elements.tableBody
        ) {
            return;
        }

        const renderWorkout = (
            workoutKey,
            shouldFocus = false
        ) => {
            const workout =
                WORKOUTS[workoutKey];

            if (!workout) {
                return;
            }

            filters.forEach(
                (filter) => {
                    const isActive =
                        filter.dataset.filter ===
                        workoutKey;

                    filter.classList.toggle(
                        'active',
                        isActive
                    );

                    filter.setAttribute(
                        'aria-selected',
                        String(isActive)
                    );

                    filter.tabIndex =
                        isActive
                            ? 0
                            : -1;
                }
            );

            display.setAttribute(
                'aria-busy',
                'true'
            );

            display.style.opacity =
                '0.72';

            window.setTimeout(
                () => {
                    if (elements.image) {
                        elements.image
                            .style.opacity =
                            '0';

                        elements.image.src =
                            workout.image;

                        elements.image.alt =
                            workout.imageAlt;

                        if (
                            elements.image
                                .complete &&
                            elements.image
                                .naturalWidth > 0
                        ) {
                            elements.image
                                .style.opacity =
                                '1';
                        }
                    }

                    if (
                        elements.imageName
                    ) {
                        elements.imageName
                            .textContent =
                            workout.imageName;
                    }

                    if (elements.level) {
                        elements.level
                            .textContent =
                            workout.level;
                    }

                    if (elements.duration) {
                        elements.duration
                            .textContent =
                            workout.duration;
                    }

                    if (elements.category) {
                        elements.category
                            .textContent =
                            workout.category;
                    }

                    if (elements.title) {
                        elements.title
                            .textContent =
                            workout.title;
                    }

                    if (
                        elements.description
                    ) {
                        elements.description
                            .textContent =
                            workout.description;
                    }

                    if (elements.goal) {
                        elements.goal
                            .textContent =
                            workout.goal;
                    }

                    if (elements.frequency) {
                        elements.frequency
                            .textContent =
                            workout.frequency;
                    }

                    if (
                        elements.exerciseCount
                    ) {
                        elements.exerciseCount
                            .textContent =
                            `${workout.exercises.length} exercícios`;
                    }

                    elements.tableBody
                        .innerHTML =
                        workout.exercises
                            .map(
                                (
                                    [
                                        name,
                                        sets,
                                        repetitions,
                                        rest
                                    ],
                                    index
                                ) => `
                                    <tr>
                                        <td>
                                            <span class="workout-table__number">
                                                ${String(
                                                    index + 1
                                                ).padStart(
                                                    2,
                                                    '0'
                                                )}
                                            </span>

                                            ${name}
                                        </td>

                                        <td>
                                            ${sets}
                                        </td>

                                        <td>
                                            ${repetitions}
                                        </td>

                                        <td>
                                            ${rest}
                                        </td>
                                    </tr>
                                `
                            )
                            .join('');

                    display.style.opacity =
                        '1';

                    display.setAttribute(
                        'aria-busy',
                        'false'
                    );

                    if (shouldFocus) {
                        elements.title
                            ?.setAttribute(
                                'tabindex',
                                '-1'
                            );

                        elements.title
                            ?.focus({
                                preventScroll:
                                    true
                            });
                    }
                },
                prefersReducedMotion
                    ? 0
                    : 150
            );
        };

        filters.forEach(
            (
                filter,
                index
            ) => {
                filter.addEventListener(
                    'click',
                    () => {
                        renderWorkout(
                            filter.dataset
                                .filter ||
                            'iniciante'
                        );
                    }
                );

                filter.addEventListener(
                    'keydown',
                    (event) => {
                        const validKeys = [
                            'ArrowLeft',
                            'ArrowRight',
                            'Home',
                            'End'
                        ];

                        if (
                            !validKeys.includes(
                                event.key
                            )
                        ) {
                            return;
                        }

                        event.preventDefault();

                        let nextIndex =
                            index;

                        if (
                            event.key ===
                            'ArrowRight'
                        ) {
                            nextIndex =
                                (
                                    index + 1
                                ) %
                                filters.length;
                        }

                        if (
                            event.key ===
                            'ArrowLeft'
                        ) {
                            nextIndex =
                                (
                                    index -
                                    1 +
                                    filters.length
                                ) %
                                filters.length;
                        }

                        if (
                            event.key ===
                            'Home'
                        ) {
                            nextIndex = 0;
                        }

                        if (
                            event.key ===
                            'End'
                        ) {
                            nextIndex =
                                filters.length -
                                1;
                        }

                        filters[nextIndex]
                            .focus();

                        renderWorkout(
                            filters[
                                nextIndex
                            ].dataset.filter ||
                            'iniciante'
                        );
                    }
                );
            }
        );

        elements.image
            ?.addEventListener(
                'load',
                () => {
                    elements.image
                        .style.opacity =
                        '1';
                }
            );

        renderWorkout('iniciante');
    }

    /* ==========================================================
       CARROSSEL DE TRANSFORMAÇÕES
       ========================================================== */

    function initializeTransformationsCarousel() {
        const slider = $(
            '#transformationsSlider'
        );

        const previousButton = $(
            '#transformationsPrev'
        );

        const nextButton = $(
            '#transformationsNext'
        );

        if (
            !slider ||
            !previousButton ||
            !nextButton
        ) {
            return;
        }

        const getStep = () => {
            const card = $(
                '.transformation-card',
                slider
            );

            return card
                ? (
                    card
                        .getBoundingClientRect()
                        .width +
                    getGap(slider)
                )
                : 0;
        };

        const updateButtons = () => {
            const maximumScroll =
                slider.scrollWidth -
                slider.clientWidth;

            const tolerance = 4;

            previousButton.disabled =
                slider.scrollLeft <=
                tolerance;

            nextButton.disabled =
                slider.scrollLeft >=
                maximumScroll -
                tolerance;
        };

        const move = (
            direction
        ) => {
            slider.scrollBy({
                left:
                    getStep() *
                    direction,

                behavior:
                    prefersReducedMotion
                        ? 'auto'
                        : 'smooth'
            });
        };

        previousButton.addEventListener(
            'click',
            () => {
                move(-1);
            }
        );

        nextButton.addEventListener(
            'click',
            () => {
                move(1);
            }
        );

        slider.addEventListener(
            'scroll',
            updateButtons,
            {
                passive: true
            }
        );

        slider.addEventListener(
            'keydown',
            (event) => {
                if (
                    event.key ===
                    'ArrowLeft'
                ) {
                    event.preventDefault();
                    move(-1);
                }

                if (
                    event.key ===
                    'ArrowRight'
                ) {
                    event.preventDefault();
                    move(1);
                }
            }
        );

        window.addEventListener(
            'resize',
            debounce(
                updateButtons
            )
        );

        updateButtons();
    }

    /* ==========================================================
       CARROSSEL DE DEPOIMENTOS
       ========================================================== */

    function initializeTestimonialsCarousel() {
        const viewport = $(
            '#testimonialsViewport'
        );

        const track = $(
            '#testimonialsTrack'
        );

        const cards = track
            ? $$(
                '.testimonial-card',
                track
            )
            : [];

        const dotsContainer = $(
            '#testimonialsDots'
        );

        const previousButton = $(
            '#testimonialsPrev'
        );

        const nextButton = $(
            '#testimonialsNext'
        );

        if (
            !viewport ||
            !track ||
            !cards.length ||
            !dotsContainer ||
            !previousButton ||
            !nextButton
        ) {
            return;
        }

        const getVisibleCount = () => {
            if (
                window.innerWidth <=
                720
            ) {
                return 1;
            }

            if (
                window.innerWidth <=
                980
            ) {
                return 2;
            }

            return 3;
        };

        const getMaximumIndex = () => {
            return Math.max(
                0,
                cards.length -
                getVisibleCount()
            );
        };

        const getCardStep = () => {
            return (
                cards[0]
                    .getBoundingClientRect()
                    .width +
                getGap(track)
            );
        };

        const updateCarousel = () => {
            const maximumIndex =
                getMaximumIndex();

            state.testimonialIndex =
                clamp(
                    state.testimonialIndex,
                    0,
                    maximumIndex
                );

            const offset =
                state.testimonialIndex *
                getCardStep();

            track.style.transform =
                `translate3d(-${offset}px, 0, 0)`;

            $$(
                '.testimonials__dots button',
                dotsContainer
            ).forEach(
                (
                    dot,
                    index
                ) => {
                    const isActive =
                        index ===
                        state.testimonialIndex;

                    dot.classList.toggle(
                        'active',
                        isActive
                    );

                    dot.setAttribute(
                        'aria-current',
                        String(isActive)
                    );
                }
            );

            previousButton.disabled =
                maximumIndex === 0;

            nextButton.disabled =
                maximumIndex === 0;
        };

        const restartAutoplay = () => {
            window.clearInterval(
                state.testimonialTimer
            );

            if (
                prefersReducedMotion ||
                state.testimonialPaused
            ) {
                return;
            }

            state.testimonialTimer =
                window.setInterval(
                    () => {
                        const maximumIndex =
                            getMaximumIndex();

                        const nextIndex =
                            state.testimonialIndex >=
                            maximumIndex
                                ? 0
                                : state
                                    .testimonialIndex +
                                  1;

                        goToTestimonial(
                            nextIndex,
                            false
                        );
                    },
                    SITE_CONFIG
                        .testimonialAutoplayTime
                );
        };

        const goToTestimonial = (
            index,
            restartTimer = true
        ) => {
            const maximumIndex =
                getMaximumIndex();

            if (index < 0) {
                state.testimonialIndex =
                    maximumIndex;
            } else if (
                index > maximumIndex
            ) {
                state.testimonialIndex =
                    0;
            } else {
                state.testimonialIndex =
                    index;
            }

            updateCarousel();

            if (restartTimer) {
                restartAutoplay();
            }
        };

        const createDots = () => {
            const maximumIndex =
                getMaximumIndex();

            dotsContainer.innerHTML =
                '';

            for (
                let index = 0;
                index <= maximumIndex;
                index += 1
            ) {
                const dot =
                    document.createElement(
                        'button'
                    );

                dot.type = 'button';

                dot.setAttribute(
                    'aria-label',
                    `Mostrar grupo de depoimentos ${index + 1}`
                );

                dot.addEventListener(
                    'click',
                    () => {
                        goToTestimonial(
                            index,
                            true
                        );
                    }
                );

                dotsContainer.appendChild(
                    dot
                );
            }
        };

        previousButton.addEventListener(
            'click',
            () => {
                goToTestimonial(
                    state
                        .testimonialIndex -
                    1,
                    true
                );
            }
        );

        nextButton.addEventListener(
            'click',
            () => {
                goToTestimonial(
                    state
                        .testimonialIndex +
                    1,
                    true
                );
            }
        );

        let touchStartX = 0;

        viewport.addEventListener(
            'touchstart',
            (event) => {
                touchStartX =
                    event.changedTouches[0]
                        ?.clientX ||
                    0;
            },
            {
                passive: true
            }
        );

        viewport.addEventListener(
            'touchend',
            (event) => {
                const touchEndX =
                    event.changedTouches[0]
                        ?.clientX ||
                    0;

                const movement =
                    touchEndX -
                    touchStartX;

                if (
                    Math.abs(movement) <
                    50
                ) {
                    return;
                }

                goToTestimonial(
                    state
                        .testimonialIndex +
                    (
                        movement < 0
                            ? 1
                            : -1
                    ),
                    true
                );
            },
            {
                passive: true
            }
        );

        const pauseAutoplay = () => {
            state.testimonialPaused =
                true;

            window.clearInterval(
                state.testimonialTimer
            );
        };

        const resumeAutoplay = () => {
            state.testimonialPaused =
                false;

            restartAutoplay();
        };

        viewport.addEventListener(
            'mouseenter',
            pauseAutoplay
        );

        viewport.addEventListener(
            'mouseleave',
            resumeAutoplay
        );

        viewport.addEventListener(
            'focusin',
            pauseAutoplay
        );

        viewport.addEventListener(
            'focusout',
            resumeAutoplay
        );

        document.addEventListener(
            'visibilitychange',
            () => {
                if (document.hidden) {
                    pauseAutoplay();
                } else {
                    resumeAutoplay();
                }
            }
        );

        window.addEventListener(
            'resize',
            debounce(() => {
                createDots();
                updateCarousel();
            })
        );

        createDots();
        updateCarousel();
        restartAutoplay();
    }

    /* ==========================================================
       NOTIFICAÇÕES
       ========================================================== */

    function showToast({
        title,
        message,
        type = 'success',
        duration = 4200
    }) {
        const container = $(
            SELECTORS.toastContainer
        );

        if (!container) {
            return;
        }

        const toast =
            document.createElement(
                'article'
            );

        toast.className =
            `toast toast--${type}`;

        toast.setAttribute(
            'role',
            type === 'error'
                ? 'alert'
                : 'status'
        );

        const iconPath =
            type === 'error'
                ? `
                    <path
                        d="M12 8v5m0 3h.01"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                    />

                    <circle
                        cx="12"
                        cy="12"
                        r="9"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="1.8"
                    />
                `
                : `
                    <path
                        d="m7 12 3 3 7-7"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                    />

                    <circle
                        cx="12"
                        cy="12"
                        r="9"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="1.8"
                    />
                `;

        toast.innerHTML = `
            <span
                class="toast__icon"
                aria-hidden="true"
            >
                <svg viewBox="0 0 24 24">
                    ${iconPath}
                </svg>
            </span>

            <span class="toast__content">
                <strong>
                    ${title}
                </strong>

                <span>
                    ${message}
                </span>
            </span>
        `;

        container.appendChild(toast);

        const removeToast = () => {
            if (!toast.isConnected) {
                return;
            }

            toast.classList.add(
                'removing'
            );

            window.setTimeout(
                () => {
                    toast.remove();
                },
                350
            );
        };

        window.setTimeout(
            removeToast,
            duration
        );
    }

    /* ==========================================================
       MODAL
       ========================================================== */

    function initializeModal() {
        const modal = $(
            SELECTORS.confirmationModal
        );

        if (!modal) {
            return;
        }

        const closeButtons = $$(
            '[data-close-modal]',
            modal
        );

        const openModal = (
            trigger =
                document.activeElement
        ) => {
            state.activeModalTrigger =
                trigger;

            modal.classList.add(
                'open'
            );

            modal.setAttribute(
                'aria-hidden',
                'false'
            );

            document.body
                .classList.add(
                    'modal-open'
                );

            window.setTimeout(
                () => {
                    $(
                        '.modal__close',
                        modal
                    )?.focus();
                },
                100
            );
        };

        const closeModal = () => {
            if (
                !modal.classList.contains(
                    'open'
                )
            ) {
                return;
            }

            modal.classList.remove(
                'open'
            );

            modal.setAttribute(
                'aria-hidden',
                'true'
            );

            document.body
                .classList.remove(
                    'modal-open'
                );

            if (
                state.activeModalTrigger
                instanceof HTMLElement
            ) {
                state.activeModalTrigger
                    .focus({
                        preventScroll:
                            true
                    });
            }
        };

        closeButtons.forEach(
            (button) => {
                button.addEventListener(
                    'click',
                    closeModal
                );
            }
        );

        document.addEventListener(
            'keydown',
            (event) => {
                if (
                    event.key ===
                        'Escape' &&
                    modal.classList.contains(
                        'open'
                    )
                ) {
                    closeModal();
                }
            }
        );

        document.addEventListener(
            'open-booking-confirmation',
            (event) => {
                openModal(
                    event.detail
                        ?.trigger
                );
            }
        );

        document.addEventListener(
            'close-booking-confirmation',
            closeModal
        );
    }

    /* ==========================================================
       FORMULÁRIO DE AGENDAMENTO
       ========================================================== */

    function initializeBookingForm() {
        const form = $(
            SELECTORS.bookingForm
        );

        if (!form) {
            return;
        }

        const fields = {
            name:
                $('#bookingName', form),

            phone:
                $('#bookingPhone', form),

            goal:
                $('#bookingGoal', form),

            schedule:
                $('#bookingSchedule', form),

            message:
                $('#bookingMessage', form),

            consent:
                $('#bookingConsent', form)
        };

        const confirmationLink = $(
            SELECTORS
                .confirmWhatsAppLink
        );

        if (
            !fields.name ||
            !fields.phone ||
            !fields.goal ||
            !fields.schedule ||
            !fields.consent
        ) {
            return;
        }

        const getPhoneDigits = () => {
            return fields.phone
                .value
                .replace(/\D/g, '');
        };

        const formatPhone = (
            value
        ) => {
            const digits = value
                .replace(/\D/g, '')
                .slice(0, 11);

            if (
                digits.length <= 2
            ) {
                return digits;
            }

            if (
                digits.length <= 6
            ) {
                return (
                    `(${digits.slice(
                        0,
                        2
                    )}) ` +
                    digits.slice(2)
                );
            }

            if (
                digits.length <= 10
            ) {
                return (
                    `(${digits.slice(
                        0,
                        2
                    )}) ` +
                    `${digits.slice(
                        2,
                        6
                    )}-` +
                    digits.slice(6)
                );
            }

            return (
                `(${digits.slice(
                    0,
                    2
                )}) ` +
                `${digits.slice(
                    2,
                    7
                )}-` +
                digits.slice(7)
            );
        };

        const clearFieldError = (
            field
        ) => {
            field.removeAttribute(
                'aria-invalid'
            );

            const wrapper =
                field.closest(
                    '.form-field'
                );

            wrapper?.classList.remove(
                'error'
            );

            const error =
                wrapper?.querySelector(
                    '.field-error'
                );

            if (error) {
                error.textContent = '';
            }

            if (
                field ===
                fields.consent
            ) {
                field
                    .closest(
                        '.checkbox-field'
                    )
                    ?.classList.remove(
                        'error'
                    );
            }
        };

        const setFieldError = (
            field,
            message
        ) => {
            field.setAttribute(
                'aria-invalid',
                'true'
            );

            const wrapper =
                field.closest(
                    '.form-field'
                );

            wrapper?.classList.add(
                'error'
            );

            const error =
                wrapper?.querySelector(
                    '.field-error'
                );

            if (error) {
                error.textContent =
                    message;
            }

            if (
                field ===
                fields.consent
            ) {
                field
                    .closest(
                        '.checkbox-field'
                    )
                    ?.classList.add(
                        'error'
                    );
            }
        };

        const validateForm = () => {
            let firstInvalidField =
                null;

            Object
                .values(fields)
                .forEach((field) => {
                    if (
                        field instanceof
                        HTMLElement
                    ) {
                        clearFieldError(
                            field
                        );
                    }
                });

            if (
                fields.name
                    .value
                    .trim()
                    .length < 3
            ) {
                setFieldError(
                    fields.name,
                    'Digite seu nome completo.'
                );

                firstInvalidField ||=
                    fields.name;
            }

            const phoneDigits =
                getPhoneDigits();

            if (
                phoneDigits.length < 10 ||
                phoneDigits.length > 11
            ) {
                setFieldError(
                    fields.phone,
                    'Digite um número de WhatsApp válido.'
                );

                firstInvalidField ||=
                    fields.phone;
            }

            if (
                !fields.goal.value
            ) {
                setFieldError(
                    fields.goal,
                    'Selecione seu principal objetivo.'
                );

                firstInvalidField ||=
                    fields.goal;
            }

            if (
                !fields.schedule.value
            ) {
                setFieldError(
                    fields.schedule,
                    'Selecione o melhor período.'
                );

                firstInvalidField ||=
                    fields.schedule;
            }

            if (
                !fields.consent.checked
            ) {
                setFieldError(
                    fields.consent,
                    'É necessário autorizar o envio dos dados.'
                );

                firstInvalidField ||=
                    fields.consent;
            }

            if (firstInvalidField) {
                firstInvalidField.focus();

                showToast({
                    type: 'error',

                    title:
                        'Revise os dados',

                    message:
                        'Preencha corretamente os campos obrigatórios.'
                });

                return false;
            }

            return true;
        };

        const createWhatsAppMessage =
            () => {
                const optionalMessage =
                    fields.message
                        ?.value
                        .trim();

                const lines = [
                    'Olá! Vim pelo site Personal Performance e gostaria de agendar uma avaliação.',
                    '',
                    `Nome: ${fields.name.value.trim()}`,
                    `WhatsApp: ${fields.phone.value.trim()}`,
                    `Objetivo: ${fields.goal.value}`,
                    `Melhor período: ${fields.schedule.value}`
                ];

                if (optionalMessage) {
                    lines.push(
                        '',
                        `Mais informações: ${optionalMessage}`
                    );
                }

                return lines.join('\n');
            };

        fields.phone.addEventListener(
            'input',
            () => {
                fields.phone.value =
                    formatPhone(
                        fields.phone
                            .value
                    );

                clearFieldError(
                    fields.phone
                );
            }
        );

        [
            fields.name,
            fields.goal,
            fields.schedule,
            fields.message
        ].forEach((field) => {
            field?.addEventListener(
                'input',
                () => {
                    clearFieldError(
                        field
                    );
                }
            );

            field?.addEventListener(
                'change',
                () => {
                    clearFieldError(
                        field
                    );
                }
            );
        });

        fields.consent.addEventListener(
            'change',
            () => {
                clearFieldError(
                    fields.consent
                );
            }
        );

        form.addEventListener(
            'submit',
            (event) => {
                event.preventDefault();

                if (!validateForm()) {
                    return;
                }

                const whatsappUrl =
                    `https://wa.me/${SITE_CONFIG.whatsappNumber}` +
                    `?text=${encodeURIComponent(
                        createWhatsAppMessage()
                    )}`;

                if (confirmationLink) {
                    confirmationLink.href =
                        whatsappUrl;

                    document.dispatchEvent(
                        new CustomEvent(
                            'open-booking-confirmation',
                            {
                                detail: {
                                    trigger:
                                        event.submitter ||
                                        form
                                }
                            }
                        )
                    );
                } else {
                    window.open(
                        whatsappUrl,
                        '_blank',
                        'noopener,noreferrer'
                    );
                }
            }
        );

        confirmationLink
            ?.addEventListener(
                'click',
                () => {
                    window.setTimeout(
                        () => {
                            form.reset();

                            Object
                                .values(fields)
                                .forEach(
                                    (field) => {
                                        if (
                                            field instanceof
                                            HTMLElement
                                        ) {
                                            clearFieldError(
                                                field
                                            );
                                        }
                                    }
                                );

                            document
                                .dispatchEvent(
                                    new CustomEvent(
                                        'close-booking-confirmation'
                                    )
                                );

                            showToast({
                                title:
                                    'Mensagem preparada',

                                message:
                                    'Finalize o envio diretamente pelo WhatsApp.'
                            });
                        },
                        100
                    );
                }
            );
    }

    /* ==========================================================
       ATUALIZAÇÃO DOS LINKS DO WHATSAPP
       ========================================================== */

    function updateWhatsAppLinks() {
        $$(
            'a[href*="wa.me/"]'
        ).forEach((link) => {
            const rawHref =
                link.getAttribute(
                    'href'
                );

            if (!rawHref) {
                return;
            }

            try {
                const url =
                    new URL(
                        rawHref,
                        window.location.href
                    );

                const text =
                    url.searchParams.get(
                        'text'
                    );

                const updatedUrl =
                    new URL(
                        `https://wa.me/${SITE_CONFIG.whatsappNumber}`
                    );

                if (text) {
                    updatedUrl
                        .searchParams
                        .set(
                            'text',
                            text
                        );
                }

                link.href =
                    updatedUrl.toString();
            } catch {
                /*
                 * Mantém o endereço original
                 * se o link estiver inválido.
                 */
            }
        });
    }

    /* ==========================================================
       INICIALIZAÇÃO
       ========================================================== */

    function initializeApplication() {
        updateCurrentYear();
        updateWhatsAppLinks();

        initializePageLoader();
        initializeScrollInterface();
        initializeMobileMenu();
        initializeInternalLinks();
        initializeActiveNavigation();
        initializeRevealAnimations();
        initializeCounters();
        initializeImageFallbacks();
        initializeWorkouts();
        initializeTransformationsCarousel();
        initializeTestimonialsCarousel();
        initializeModal();
        initializeBookingForm();
    }

    if (
        document.readyState ===
        'loading'
    ) {
        document.addEventListener(
            'DOMContentLoaded',
            initializeApplication,
            {
                once: true
            }
        );
    } else {
        initializeApplication();
    }
})();