/* ==========================================================================
   LF AUTO CENTER — INTERATIVIDADE GLOBAL COM SCROLLSPY (WEB AGENCY AI)
   ========================================================================== */

function startPageEnter() {
  document.body.classList.remove('is-navigating', 'page-enter');
  void document.body.offsetHeight;
  document.body.classList.add('page-enter');
}

let pageEnterFallback;
let pageEnterRaf1;
let pageEnterRaf2;

document.addEventListener('DOMContentLoaded', () => {
  pageEnterRaf1 = window.requestAnimationFrame(() => {
    pageEnterRaf2 = window.requestAnimationFrame(() => {
      window.clearTimeout(pageEnterFallback);
      startPageEnter();
    });
  });
  pageEnterFallback = window.setTimeout(startPageEnter, 150);
});

window.addEventListener('pageshow', (event) => {
  if (!event.persisted) return;

  window.cancelAnimationFrame(pageEnterRaf1);
  window.cancelAnimationFrame(pageEnterRaf2);
  window.clearTimeout(pageEnterFallback);
  document.body.classList.remove('is-navigating', 'page-enter');
  void document.body.offsetHeight;
  document.body.classList.add('page-enter');
});

document.addEventListener('DOMContentLoaded', () => {
  initStickyHeader();
  initMobileMenu();
  initScrollReveal();
  initCurrentYear();
  initScrollSpy();
  initHashScrollAlignment();
  initSmoothFaq();
  initSmoothBrandScroll();
  initSmoothPageTransitions();
});

/** Alinha a âncora com precisão abaixo do cabeçalho fixo após a estabilização do layout. */
function initHashScrollAlignment() {
  if (!window.location.hash) return;

  const alignTarget = () => {
    const targetId = decodeURIComponent(window.location.hash.slice(1));
    const target = document.getElementById(targetId);
    if (!target) return;

    const header = document.querySelector('.site-header');
    const headerHeight = header ? header.offsetHeight : 76;
    const targetTop = target.getBoundingClientRect().top + window.scrollY - headerHeight;

    window.scrollTo({ top: Math.max(0, targetTop), behavior: 'auto' });
  };

  window.requestAnimationFrame(() => {
    window.requestAnimationFrame(alignTarget);
  });
  window.addEventListener('load', alignTarget, { once: true });
}

/**
 * 1. Adiciona sombra e borda destacada no cabeçalho fixo ao rolar a página
 */
function initStickyHeader() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  const updateHeaderState = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 24);
  };

  updateHeaderState();
  window.addEventListener('scroll', updateHeaderState, { passive: true });
}

/**
 * 2. Controla a abertura e fechamento acessível da gaveta mobile (Hambúrguer à Esquerda)
 */
function initMobileMenu() {
  const toggleBtn = document.querySelector('.nav-toggle');
  const drawer = document.querySelector('.mobile-drawer');
  const backdrop = document.querySelector('.mobile-backdrop');
  const closeBtn = document.querySelector('.mobile-drawer__close');

  if (!toggleBtn || !drawer || !backdrop) return;

  drawer.inert = true;

  const setMenuState = (isOpen) => {
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
    toggleBtn.setAttribute(
      'aria-label',
      isOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'
    );
    drawer.classList.toggle('is-open', isOpen);
    drawer.setAttribute('aria-hidden', String(!isOpen));
    drawer.inert = !isOpen;
    backdrop.classList.toggle('is-open', isOpen);
    document.body.classList.toggle('menu-open', isOpen);

    if (isOpen && closeBtn) {
      closeBtn.focus();
    }
  };

  toggleBtn.addEventListener('click', () => {
    const currentlyOpen = toggleBtn.getAttribute('aria-expanded') === 'true';
    setMenuState(!currentlyOpen);
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      setMenuState(false);
      toggleBtn.focus();
    });
  }

  backdrop.addEventListener('click', () => {
    setMenuState(false);
    toggleBtn.focus();
  });

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenuState(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && drawer.classList.contains('is-open')) {
      setMenuState(false);
      toggleBtn.focus();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth >= 960 && drawer.classList.contains('is-open')) {
      setMenuState(false);
    }
  });
}

/**
 * 3. Revela elementos com a classe .reveal conforme entram na tela
 */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal');
  if (!revealElements.length) return;

  if (!('IntersectionObserver' in window)) {
    revealElements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px',
    }
  );

  revealElements.forEach((el) => observer.observe(el));

  window.setTimeout(() => {
    revealElements.forEach((el) => {
      const rect = el.getBoundingClientRect();
      const isInViewport = rect.bottom >= 0 && rect.top <= window.innerHeight;
      if (isInViewport) {
        el.classList.add('is-visible');
        observer.unobserve(el);
      }
    });
  }, 900);
}

/**
 * 4. ScrollSpy: Atualiza o link ativo e a barra dinâmica no menu do topo
 */
function initScrollSpy() {
  const navLinks = document.querySelectorAll('.desktop-nav__link');
  const sections = document.querySelectorAll('section[id]');

  if (!navLinks.length || !sections.length) return;

  const sectionToNavTarget = {
    'inicio': '#inicio',
    'servicos': '#servicos',
    'antes-depois': '#servicos',
    'avaliacoes': '#avaliacoes'
  };

  const observerOptions = {
    root: null,
    rootMargin: '-28% 0px -60% 0px',
    threshold: 0
  };

  const spyObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const id = entry.target.getAttribute('id');
      const targetHref = sectionToNavTarget[id];
      if (!targetHref) return;

      navLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === targetHref);
      });
    });
  }, observerOptions);

  sections.forEach((section) => spyObserver.observe(section));
}

/** Rola ao topo ao ativar a marca na página inicial, sem recarregá-la. */
function initSmoothBrandScroll() {
  const isHomePage = window.location.pathname === '/' || /\/index\.html$/.test(window.location.pathname);
  if (!isHomePage) return;

  document.querySelectorAll('.brand-link, .footer-logo-link').forEach((link) => {
    link.addEventListener('click', (event) => {
      const target = new URL(link.href, window.location.href);
      if (target.origin !== window.location.origin || !/\/(?:index\.html)?$/.test(target.pathname)) return;

      event.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (window.location.hash) history.replaceState(null, '', window.location.pathname + window.location.search);
    });
  });
}

/** Anima a chegada e a saída do conteúdo em navegações internas entre páginas. */
function initSmoothPageTransitions() {
  document.addEventListener('click', (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    const link = event.target instanceof Element ? event.target.closest('a[href]') : null;
    if (!link || link.hasAttribute('download') || (link.target && link.target.toLowerCase() !== '_self')) return;

    const target = new URL(link.href, window.location.href);
    if (!['http:', 'https:', 'file:'].includes(target.protocol) || target.origin !== window.location.origin) return;

    const pageName = (pathname) => {
      const normalized = pathname.replace(/\\/g, '/').replace(/\/$/, '');
      const basename = normalized.slice(normalized.lastIndexOf('/') + 1);
      return !basename || basename === '.' ? 'index.html' : basename.toLowerCase();
    };
    const currentPage = pageName(window.location.pathname);
    const targetPage = pageName(target.pathname);
    if (targetPage === currentPage) return;
    if (!targetPage.endsWith('.html')) return;

    event.preventDefault();
    document.body.classList.remove('page-enter');
    document.body.classList.add('is-navigating');
    window.setTimeout(() => {
      window.location.href = link.href;
    }, 155);
  });
}

/**
 * 5. Atualiza automaticamente o ano no rodapé
 */
function initCurrentYear() {
  const yearTargets = document.querySelectorAll('[data-current-year]');
  const currentYear = String(new Date().getFullYear());

  yearTargets.forEach((el) => {
    el.textContent = currentYear;
  });
}

/**
 * 6. Anima abertura e fechamento suave dos itens do FAQ
 */
function initSmoothFaq() {
  const faqItems = document.querySelectorAll('.faq-item');
  if (!faqItems.length) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  faqItems.forEach((details) => {
    const summary = details.querySelector('summary');
    const content = details.querySelector('.faq-item__answer');
    if (!summary || !content) return;

    let animation = null;
    let contentAnimation = null;
    let isClosing = false;
    let isExpanding = false;

    summary.addEventListener('click', (event) => {
      event.preventDefault();
      if (prefersReducedMotion) {
        details.open = !details.open;
        return;
      }

      details.style.overflow = 'hidden';

      if (isClosing || !details.open) {
        details.style.height = `${details.offsetHeight}px`;
        details.open = true;
        const endHeight = `${details.scrollHeight}px`;
        window.requestAnimationFrame(() => {
          isExpanding = true;
          const startHeight = `${details.offsetHeight}px`;

          if (animation) animation.cancel();
          if (contentAnimation) contentAnimation.cancel();
          animation = details.animate(
            { height: [startHeight, endHeight] },
            { duration: 280, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
          );
          contentAnimation = content.animate(
            {
              opacity: [0, 1],
              transform: ['translateY(-6px)', 'translateY(0)'],
            },
            { duration: 240, easing: 'ease-out' }
          );

          animation.onfinish = () => {
            details.style.height = '';
            details.style.overflow = '';
            isExpanding = false;
            animation = null;
            contentAnimation = null;
          };
          animation.oncancel = () => {
            isExpanding = false;
          };
        });
      } else if (isExpanding || details.open) {
        isClosing = true;
        const startHeight = `${details.offsetHeight}px`;
        const endHeight = `${summary.offsetHeight}px`;

        if (animation) animation.cancel();
        if (contentAnimation) contentAnimation.cancel();
        animation = details.animate(
          { height: [startHeight, endHeight] },
          { duration: 240, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
        );
        contentAnimation = content.animate(
          {
            opacity: [1, 0],
            transform: ['translateY(0)', 'translateY(-4px)'],
          },
          { duration: 200, easing: 'ease-in' }
        );

        animation.onfinish = () => {
          details.open = false;
          details.style.height = '';
          details.style.overflow = '';
          isClosing = false;
          animation = null;
          contentAnimation = null;
        };
        animation.oncancel = () => {
          isClosing = false;
        };
      }
    });
  });
}
