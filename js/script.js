/* ==========================================================================
   SCRIPT — interações do portfólio (JavaScript puro, sem dependências)

   Segurança: este arquivo não usa eval, new Function nem innerHTML.
   Todo conteúdo dinâmico é inserido com textContent ou nós clonados do
   próprio HTML do site.
   ========================================================================== */

/* --------------------------------------------------------------------------
   CONFIGURAÇÃO DE PERFIS PROFISSIONAIS
   Cole aqui os endereços oficiais (apenas https://). Enquanto o campo estiver
   vazio, o site mostra "Em breve" no contato e oculta o link no rodapé.
   Exemplo: linkedin: 'https://www.linkedin.com/in/seu-usuario/'
   -------------------------------------------------------------------------- */
const PERFIL = {
    linkedin: '',
    github: ''
};

(function () {
    'use strict';

    const root = document.documentElement;
    root.classList.remove('no-js');
    root.classList.add('js');

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    /* ---------- Utilitários ---------- */

    /** Aceita somente URLs https válidas. */
    function safeHttpsUrl(value) {
        if (typeof value !== 'string' || value.trim() === '') return null;
        try {
            const url = new URL(value.trim());
            return url.protocol === 'https:' ? url.href : null;
        } catch (error) {
            return null;
        }
    }

    /** Cria um link externo seguro com ícone SVG do sprite. */
    function createExternalLink(href, label, className) {
        const link = document.createElement('a');
        link.className = className;
        link.href = href;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.append(document.createTextNode(label + ' '));

        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('class', 'icon');
        svg.setAttribute('aria-hidden', 'true');
        const use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
        use.setAttribute('href', '#i-external');
        svg.append(use);
        link.append(svg);

        const hint = document.createElement('span');
        hint.className = 'visually-hidden';
        hint.textContent = '(abre em nova aba)';
        link.append(hint);
        return link;
    }

    function getFocusable(container) {
        return Array.from(container.querySelectorAll(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )).filter(function (el) { return !el.hidden && el.offsetParent !== null; });
    }

    /* ---------- Ano no rodapé ---------- */
    document.querySelectorAll('[data-year]').forEach(function (el) {
        el.textContent = String(new Date().getFullYear());
    });

    /* ---------- Links configuráveis (LinkedIn, GitHub) ---------- */
    Object.keys(PERFIL).forEach(function (network) {
        const href = safeHttpsUrl(PERFIL[network]);
        if (!href) return;

        document.querySelectorAll('[data-social="' + network + '"]').forEach(function (link) {
            link.href = href;
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
            link.classList.remove('is-pending');

            const value = link.querySelector('[data-social-value]');
            if (value) {
                const url = new URL(href);
                value.textContent = url.hostname.replace(/^www\./, '') + url.pathname.replace(/\/$/, '');
            }

            const hint = document.createElement('span');
            hint.className = 'visually-hidden';
            hint.textContent = ' (abre em nova aba)';
            link.append(hint);
        });

        document.querySelectorAll('[data-social-item="' + network + '"]').forEach(function (item) {
            item.hidden = false;
        });
    });

    /* ---------- Header: estado ao rolar ---------- */
    const header = document.querySelector('[data-header]');
    if (header) {
        const onScroll = function () {
            header.classList.toggle('is-scrolled', window.scrollY > 8);
        };
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
    }

    /* ---------- Menu mobile ---------- */
    const menuToggle = document.querySelector('[data-menu-toggle]');
    const menu = document.querySelector('[data-menu]');
    const desktopQuery = window.matchMedia('(min-width: 64em)');

    function setMenu(open, options) {
        if (!menuToggle || !menu) return;
        menuToggle.setAttribute('aria-expanded', String(open));
        menu.classList.toggle('is-open', open);
        document.body.classList.toggle('is-locked', open);
        menuToggle.querySelector('.menu-toggle__label').textContent = open ? 'Fechar' : 'Menu';

        // Fora do desktop, o menu fechado não deve receber foco
        if (!desktopQuery.matches) {
            menu.inert = !open;
        }

        if (open) {
            const first = menu.querySelector('a');
            if (first) first.focus();
        } else if (options && options.returnFocus) {
            menuToggle.focus();
        }
    }

    if (menuToggle && menu) {
        menu.inert = !desktopQuery.matches;

        menuToggle.addEventListener('click', function () {
            setMenu(menuToggle.getAttribute('aria-expanded') !== 'true');
        });

        menu.addEventListener('click', function (event) {
            if (event.target.closest('a') && !desktopQuery.matches) setMenu(false);
        });

        document.addEventListener('keydown', function (event) {
            if (event.key === 'Escape' && menu.classList.contains('is-open')) {
                setMenu(false, { returnFocus: true });
            }
            // Mantém o foco dentro do menu aberto
            if (event.key === 'Tab' && menu.classList.contains('is-open')) {
                const items = [menuToggle].concat(getFocusable(menu));
                const first = items[0];
                const last = items[items.length - 1];
                if (event.shiftKey && document.activeElement === first) {
                    event.preventDefault();
                    last.focus();
                } else if (!event.shiftKey && document.activeElement === last) {
                    event.preventDefault();
                    first.focus();
                }
            }
        });

        desktopQuery.addEventListener('change', function (event) {
            if (event.matches) {
                setMenu(false);
                menu.inert = false;
            } else {
                menu.inert = true;
            }
        });
    }

    /* ---------- Destaque da seção ativa no menu ---------- */
    const navLinks = Array.from(document.querySelectorAll('.site-nav__link'));
    const sectionMap = new Map();
    navLinks.forEach(function (link) {
        const id = link.getAttribute('href').slice(1);
        const section = document.getElementById(id);
        if (section) sectionMap.set(section, link);
    });
    // A seção SofTeam faz parte de "Experiência" no menu
    const softeam = document.getElementById('softeam');
    const expLink = navLinks.find(function (l) { return l.getAttribute('href') === '#experiencia'; });
    if (softeam && expLink) sectionMap.set(softeam, expLink);
    // A galeria fica após "Formação"
    const galeria = document.getElementById('galeria');
    const formLink = navLinks.find(function (l) { return l.getAttribute('href') === '#formacao'; });
    if (galeria && formLink) sectionMap.set(galeria, formLink);

    if ('IntersectionObserver' in window && sectionMap.size) {
        const navObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                navLinks.forEach(function (l) { l.removeAttribute('aria-current'); });
                const active = sectionMap.get(entry.target);
                if (active) active.setAttribute('aria-current', 'true');
            });
        }, { rootMargin: '-45% 0px -50% 0px' });
        sectionMap.forEach(function (_link, section) { navObserver.observe(section); });
    }

    /* ---------- Imagens: placeholders elegantes enquanto não houver arquivo ---------- */
    function markLoaded(img) {
        img.classList.add('is-loaded');
        const media = img.closest('.media');
        if (media) media.classList.remove('is-missing');
        const trigger = img.closest('.gallery__trigger');
        if (trigger) {
            trigger.disabled = false;
            trigger.setAttribute('aria-label', 'Ampliar imagem: ' + img.alt);
        }
    }

    function markMissing(img) {
        const media = img.closest('.media');
        if (media) media.classList.add('is-missing');
    }

    document.querySelectorAll('.media img').forEach(function (img) {
        if (img.complete) {
            if (img.naturalWidth > 0) markLoaded(img);
            else if (img.getAttribute('src')) markMissing(img);
        }
        img.addEventListener('load', function () { markLoaded(img); });
        img.addEventListener('error', function () { markMissing(img); });
    });

    /* ---------- Animações discretas de entrada ---------- */
    const revealItems = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window && !prefersReducedMotion.matches) {
        const revealObserver = new IntersectionObserver(function (entries, observer) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
        revealItems.forEach(function (el) { revealObserver.observe(el); });
    } else {
        revealItems.forEach(function (el) { el.classList.add('is-visible'); });
    }

    /* ---------- Diálogos: utilitário de abertura e fechamento ---------- */
    function openDialog(dialog) {
        if (typeof dialog.showModal === 'function') {
            dialog.showModal();
        } else {
            dialog.setAttribute('open', '');
        }
        document.body.classList.add('is-locked');
    }

    function closeDialog(dialog) {
        if (typeof dialog.close === 'function') {
            dialog.close();
        } else {
            dialog.removeAttribute('open');
            dialog.dispatchEvent(new Event('close'));
        }
    }

    function closeOnBackdrop(dialog) {
        dialog.addEventListener('click', function (event) {
            if (event.target === dialog) closeDialog(dialog);
        });
    }

    /* ---------- Galeria com visualização ampliada ---------- */
    const lightbox = document.querySelector('[data-lightbox]');
    if (lightbox) {
        const lbImg = lightbox.querySelector('[data-lightbox-img]');
        const lbCaption = lightbox.querySelector('[data-lightbox-caption]');
        const lbCount = lightbox.querySelector('[data-lightbox-count]');
        const lbPrev = lightbox.querySelector('[data-lightbox-prev]');
        const lbNext = lightbox.querySelector('[data-lightbox-next]');
        let items = [];
        let index = 0;
        let opener = null;

        function render() {
            const item = items[index];
            const img = item.querySelector('img');
            const caption = item.closest('.gallery__item').querySelector('.gallery__caption');
            lbImg.src = img.currentSrc || img.src;
            lbImg.alt = img.alt;
            lbCaption.textContent = caption ? caption.textContent : '';
            lbCount.textContent = (index + 1) + ' / ' + items.length;
            const single = items.length < 2;
            lbPrev.disabled = single;
            lbNext.disabled = single;
        }

        function step(direction) {
            if (items.length < 2) return;
            index = (index + direction + items.length) % items.length;
            render();
        }

        document.querySelectorAll('[data-gallery]').forEach(function (gallery) {
            gallery.addEventListener('click', function (event) {
                const trigger = event.target.closest('.gallery__trigger');
                if (!trigger || trigger.disabled) return;
                items = Array.from(gallery.querySelectorAll('.gallery__trigger:not(:disabled)'));
                index = items.indexOf(trigger);
                opener = trigger;
                render();
                openDialog(lightbox);
                lightbox.querySelector('[data-lightbox-close]').focus();
            });
        });

        lbPrev.addEventListener('click', function () { step(-1); });
        lbNext.addEventListener('click', function () { step(1); });
        lightbox.querySelector('[data-lightbox-close]').addEventListener('click', function () { closeDialog(lightbox); });
        closeOnBackdrop(lightbox);
        lightbox.querySelector('.lightbox__frame').addEventListener('click', function (event) {
            if (event.target === event.currentTarget) closeDialog(lightbox);
        });

        lightbox.addEventListener('keydown', function (event) {
            if (event.key === 'ArrowLeft') step(-1);
            if (event.key === 'ArrowRight') step(1);
        });

        lightbox.addEventListener('close', function () {
            document.body.classList.remove('is-locked');
            lbImg.removeAttribute('src');
            if (opener) opener.focus();
        });
    }

    /* ---------- Projetos: filtros por categoria ---------- */
    const projectsWrap = document.querySelector('[data-projects]');
    const filterWrap = document.querySelector('[data-filters]');
    const filterStatus = document.querySelector('[data-filter-status]');
    const cards = projectsWrap ? Array.from(projectsWrap.querySelectorAll('.project-card')) : [];
    const realCards = cards.filter(function (c) { return !c.classList.contains('project-card--slot'); });

    function updateFeatured() {
        cards.forEach(function (c) { c.classList.remove('is-featured'); });
        const firstVisible = realCards.find(function (c) { return !c.hidden; });
        const visibleCount = realCards.filter(function (c) { return !c.hidden; }).length;
        if (firstVisible && visibleCount > 2) firstVisible.classList.add('is-featured');
    }

    function applyFilter(category) {
        let count = 0;
        cards.forEach(function (card) {
            const isSlot = card.classList.contains('project-card--slot');
            const categories = (card.dataset.category || '').split(/\s+/);
            const show = isSlot ? category === 'todos' : (category === 'todos' || categories.indexOf(category) !== -1);
            card.hidden = !show;
            if (show && !isSlot) count += 1;
            if (show) card.classList.add('is-visible');
        });
        updateFeatured();
        if (filterStatus) {
            filterStatus.textContent = count === 1 ? '1 projeto exibido.' : count + ' projetos exibidos.';
        }
    }

    if (filterWrap) {
        // Oculta filtros de categorias sem projetos
        filterWrap.querySelectorAll('[data-filter]').forEach(function (button) {
            const cat = button.dataset.filter;
            if (cat === 'todos') return;
            const has = realCards.some(function (c) { return (c.dataset.category || '').split(/\s+/).indexOf(cat) !== -1; });
            button.hidden = !has;
        });

        filterWrap.addEventListener('click', function (event) {
            const button = event.target.closest('[data-filter]');
            if (!button) return;
            filterWrap.querySelectorAll('[data-filter]').forEach(function (b) {
                b.setAttribute('aria-pressed', String(b === button));
            });
            applyFilter(button.dataset.filter);
        });
    }
    updateFeatured();

    /* ---------- Projetos: links configuráveis de demonstração e repositório ---------- */
    realCards.forEach(function (card) {
        const actions = card.querySelector('[data-project-actions]');
        if (!actions) return;
        const demo = safeHttpsUrl(card.dataset.demo);
        const repo = safeHttpsUrl(card.dataset.repo);
        if (demo) actions.append(createExternalLink(demo, 'Demonstração', 'project-link'));
        if (repo) actions.append(createExternalLink(repo, 'Repositório', 'project-link'));
    });

    /* ---------- Projetos: modal de detalhes com navegação ---------- */
    const modal = document.querySelector('[data-project-modal]');
    if (modal && realCards.length) {
        const mContext = modal.querySelector('[data-modal-context]');
        const mTitle = modal.querySelector('[data-modal-title]');
        const mMedia = modal.querySelector('[data-modal-media]');
        const mDesc = modal.querySelector('[data-modal-desc]');
        const mTags = modal.querySelector('[data-modal-tags]');
        const mDetails = modal.querySelector('[data-modal-details]');
        const mLinks = modal.querySelector('[data-modal-links]');
        const mCount = modal.querySelector('[data-modal-count]');
        const mPrev = modal.querySelector('[data-modal-prev]');
        const mNext = modal.querySelector('[data-modal-next]');
        let list = [];
        let current = 0;
        let opener = null;

        function textOf(card, selector) {
            const el = card.querySelector(selector);
            return el ? el.textContent.trim() : '';
        }

        function renderProject() {
            const card = list[current];

            mContext.textContent = textOf(card, '.project-card__context');
            mTitle.textContent = textOf(card, '.project-card__title');
            mDesc.textContent = textOf(card, '.project-card__desc');

            // Imagem: clona a figura do card (reaproveita placeholder e estado de carregamento)
            mMedia.replaceChildren();
            const figure = card.querySelector('.project-card__media');
            if (figure) {
                const clone = figure.cloneNode(true);
                clone.classList.remove('project-card__media');
                const img = clone.querySelector('img');
                if (img) {
                    img.removeAttribute('loading');
                    img.addEventListener('load', function () { img.classList.add('is-loaded'); clone.classList.remove('is-missing'); });
                    img.addEventListener('error', function () { clone.classList.add('is-missing'); });
                }
                mMedia.append(clone);
            }

            mTags.replaceChildren();
            card.querySelectorAll('.tags li').forEach(function (tag) {
                const li = document.createElement('li');
                li.textContent = tag.textContent;
                mTags.append(li);
            });

            mDetails.replaceChildren();
            const template = card.querySelector('template[data-project-details]');
            if (template) mDetails.append(document.importNode(template.content, true));

            mLinks.replaceChildren();
            const demo = safeHttpsUrl(card.dataset.demo);
            const repo = safeHttpsUrl(card.dataset.repo);
            if (demo) mLinks.append(createExternalLink(demo, 'Ver demonstração', 'button button--primary button--sm'));
            if (repo) mLinks.append(createExternalLink(repo, 'Ver repositório no GitHub', 'button button--ghost button--sm'));

            mCount.textContent = (current + 1) + ' de ' + list.length;
            mPrev.disabled = list.length < 2;
            mNext.disabled = list.length < 2;
            modal.querySelector('.project-modal__body').scrollTop = 0;
        }

        function stepProject(direction) {
            if (list.length < 2) return;
            current = (current + direction + list.length) % list.length;
            renderProject();
        }

        projectsWrap.addEventListener('click', function (event) {
            const button = event.target.closest('[data-project-open]');
            if (!button) return;
            const card = button.closest('.project-card');
            list = realCards.filter(function (c) { return !c.hidden; });
            current = Math.max(0, list.indexOf(card));
            opener = button;
            renderProject();
            openDialog(modal);
            modal.querySelector('[data-modal-close]').focus();
        });

        mPrev.addEventListener('click', function () { stepProject(-1); });
        mNext.addEventListener('click', function () { stepProject(1); });
        modal.querySelector('[data-modal-close]').addEventListener('click', function () { closeDialog(modal); });
        closeOnBackdrop(modal);

        modal.addEventListener('keydown', function (event) {
            if (event.target.closest('a, button') && (event.key === 'ArrowLeft' || event.key === 'ArrowRight')) {
                if (event.key === 'ArrowLeft') stepProject(-1);
                if (event.key === 'ArrowRight') stepProject(1);
            }
        });

        modal.addEventListener('close', function () {
            document.body.classList.remove('is-locked');
            if (opener) opener.focus();
        });
    }
})();
