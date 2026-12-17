// ==================== MOBILE NAV TOGGLE ====================
(function () {
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');

  if (!navToggle || !mainNav) return;

  navToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('is-open');
    navToggle.classList.toggle('is-active', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  mainNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('is-open');
      navToggle.classList.remove('is-active');
      navToggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });
})();

// ==================== HEADER SCROLL STATE ====================
(function () {
  const header = document.getElementById('header');
  if (!header) return;

  const onScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 20);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

// ==================== ABOUT VIDEO (GOOGLE DRIVE) ====================
(function () {
  const wrapper = document.getElementById('aboutVideo');
  if (!wrapper) return;

  const playBtn = wrapper.querySelector('.about__play-btn');
  const fullscreenBtn = wrapper.querySelector('.about__fullscreen-btn');
  const videoSrc = wrapper.dataset.videoSrc;

  const loadVideo = () => {
    if (wrapper.classList.contains('is-playing')) return;
    const iframe = document.createElement('iframe');
    iframe.src = videoSrc;
    iframe.allow = 'autoplay; fullscreen';
    iframe.allowFullscreen = true;
    wrapper.appendChild(iframe);
    wrapper.classList.add('is-playing');
  };

  if (playBtn) {
    playBtn.addEventListener('click', loadVideo);
  }

  if (fullscreenBtn) {
    fullscreenBtn.addEventListener('click', () => {
      loadVideo();
      if (wrapper.requestFullscreen) {
        wrapper.requestFullscreen();
      }
    });
  }
})();

// ==================== GALERIA CAROUSEL ====================
(function () {
  const carousels = document.querySelectorAll('.galeria__carousel');
  const container = document.querySelector('#galeria .container');

  if (!carousels.length || !container) return;

  const getStep = (track) => {
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    const firstCard = track.querySelector('.galeria__card');
    const cardWidth = firstCard ? firstCard.getBoundingClientRect().width : 0;
    return cardWidth + gap;
  };

  const setupCarousel = (carousel) => {
    const track = carousel.querySelector('.galeria__track');
    const prevBtn = carousel.querySelector('.galeria__nav--prev');
    const nextBtn = carousel.querySelector('.galeria__nav--next');

    if (!track || !prevBtn || !nextBtn) return () => {};

    const sizeTrack = () => {
      const cards = track.querySelectorAll('.galeria__card');
      const isMobile = window.innerWidth <= 640;
      const viewportWidth = window.innerWidth;

      if (isMobile) {
        // no side peeks on mobile: one card at a time, aligned to the
        // standard container gutter instead of true edge-to-edge bleed
        const containerRect = container.getBoundingClientRect();
        const containerPadLeft = parseFloat(getComputedStyle(container).paddingLeft) || 0;
        const gutter = containerRect.left + containerPadLeft;
        const contentWidth = containerRect.width - containerPadLeft * 2;
        const cardWidth = contentWidth * 0.92;
        // set height explicitly instead of relying solely on the CSS
        // aspect-ratio box, which some mobile Safari versions fail to
        // resolve when the width comes from an inline style + scroll-snap
        cards.forEach((card) => {
          card.style.width = cardWidth + 'px';
          card.style.height = (cardWidth * 4 / 3) + 'px';
        });
        track.style.paddingLeft = gutter + 'px';
        track.style.paddingRight = gutter + 'px';
        // scroll-snap-align: start snaps to the padding-box edge, not the
        // visual gutter, so scroll-padding tells it where "start" really is
        track.style.scrollPaddingLeft = gutter + 'px';
        track.style.scrollPaddingRight = gutter + 'px';
        prevBtn.style.left = '12px';
        nextBtn.style.right = '12px';
      } else {
        // first card flush with the container gutter (same grid as the
        // section title), next card peeks on the right, full-bleed track
        const containerRect = container.getBoundingClientRect();
        const containerPadLeft = parseFloat(getComputedStyle(container).paddingLeft) || 0;
        const gutter = containerRect.left + containerPadLeft;
        const cardWidth = viewportWidth * 0.62;
        const sidePad = Math.max((viewportWidth - cardWidth) / 2, 0);
        const cardRightEdge = gutter + cardWidth;
        cards.forEach((card) => {
          card.style.width = cardWidth + 'px';
          card.style.height = (cardWidth * 580 / 1072) + 'px';
        });
        track.style.paddingLeft = gutter + 'px';
        track.style.paddingRight = sidePad + 'px';
        // scroll-snap-align: start snaps to the padding-box edge, not the
        // visual gutter, so scroll-padding tells it where "start" really is
        track.style.scrollPaddingLeft = gutter + 'px';
        track.style.scrollPaddingRight = sidePad + 'px';
        prevBtn.style.left = (gutter - 22) + 'px';
        nextBtn.style.right = (viewportWidth - cardRightEdge - 22) + 'px';
      }
    };

    const scrollByStep = (direction) => {
      const step = getStep(track) * direction;
      const maxScroll = track.scrollWidth - track.clientWidth;
      let target = track.scrollLeft + step;

      if (target > maxScroll - 2) {
        target = 0; // loop back to the start
      } else if (target < 0) {
        target = maxScroll; // loop to the end
      }

      track.scrollTo({ left: target, behavior: 'smooth' });
    };

    nextBtn.addEventListener('click', () => scrollByStep(1));
    prevBtn.addEventListener('click', () => scrollByStep(-1));

    return sizeTrack;
  };

  const layoutFns = Array.from(carousels).map(setupCarousel);
  const layoutAll = () => layoutFns.forEach((fn) => fn());

  window.addEventListener('resize', layoutAll);
  layoutAll();
})();

// ==================== LOCALIZACAO TABS ====================
(function () {
  const tabsWrap = document.getElementById('localizacaoTabs');
  const map = document.getElementById('localizacaoMap');
  const title = document.getElementById('localizacaoTitle');
  const ref = document.getElementById('localizacaoRef');
  const text = document.getElementById('localizacaoText');
  const mapsBtn = document.getElementById('localizacaoMapsBtn');
  const wazeBtn = document.getElementById('localizacaoWazeBtn');

  if (!tabsWrap || !map || !title || !ref || !text || !mapsBtn || !wazeBtn) return;

  const tabs = Array.from(tabsWrap.querySelectorAll('.localizacao__tab'));

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      if (tab.classList.contains('localizacao__tab--active')) return;

      tabs.forEach((t) => t.classList.toggle('localizacao__tab--active', t === tab));

      const query = tab.dataset.query;
      map.src = 'https://www.google.com/maps?q=' + query + '&output=embed';
      mapsBtn.href = 'https://www.google.com/maps/search/?api=1&query=' + query;
      wazeBtn.href = 'https://waze.com/ul?q=' + query;

      title.firstChild.textContent = tab.dataset.title;
      ref.textContent = tab.dataset.ref;
      text.textContent = tab.dataset.text;
    });
  });
})();

// ==================== PLANTAS TABS ====================
(function () {
  const tabsWrap = document.getElementById('plantasTabs');
  const floorplan = document.getElementById('plantasFloorplan');
  const prevBtn = document.querySelector('.plantas__nav-btn--prev');
  const nextBtn = document.querySelector('.plantas__nav-btn:not(.plantas__nav-btn--prev)');

  if (!tabsWrap || !floorplan) return;

  const tabs = Array.from(tabsWrap.querySelectorAll('.plantas__tab'));
  let activeIndex = tabs.findIndex((tab) => tab.classList.contains('plantas__tab--active'));
  if (activeIndex === -1) activeIndex = 0;

  const setActive = (index) => {
    activeIndex = (index + tabs.length) % tabs.length;
    const tab = tabs[activeIndex];

    tabs.forEach((t) => {
      const isActive = t === tab;
      t.classList.toggle('plantas__tab--active', isActive);
      t.querySelector('img').src = isActive
        ? 'assets/icons/icon-tab-active.svg'
        : 'assets/icons/icon-tab-inactive.svg';
    });

    floorplan.src = tab.dataset.img;
    floorplan.alt = 'Planta baixa do apartamento de ' + tab.dataset.label;
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => setActive(index));
  });

  if (prevBtn) prevBtn.addEventListener('click', () => setActive(activeIndex - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => setActive(activeIndex + 1));
})();

// ==================== SIMULADOR FORM ====================
(function () {
  const form = document.getElementById('simuladorForm');
  if (!form) return;

  const WEBHOOK_URL = 'https://hook.us1.make.com/1u3h9rw44mnu8u9tt109ep5qeuybrks4';
  const WHATSAPP_NUMBER = '551926602525';

  const submitBtn = form.querySelector('.simulador__submit');
  const submitBtnLabel = submitBtn.firstChild;
  const originalLabel = submitBtnLabel.textContent;

  const phoneInput = form.telefone;
  phoneInput.addEventListener('input', () => {
    const digits = phoneInput.value.replace(/\D/g, '').slice(0, 11);

    if (digits.length <= 2) {
      phoneInput.value = digits.replace(/^(\d*)/, '($1');
    } else if (digits.length <= 6) {
      phoneInput.value = digits.replace(/^(\d{2})(\d*)/, '($1) $2');
    } else if (digits.length <= 10) {
      phoneInput.value = digits.replace(/^(\d{2})(\d{4})(\d*)/, '($1) $2-$3');
    } else {
      phoneInput.value = digits.replace(/^(\d{2})(\d{5})(\d*)/, '($1) $2-$3');
    }
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    if (submitBtn.disabled) return;

    const nome = form.nome.value.trim();
    const email = form.email.value.trim();
    const telefone = form.telefone.value.trim();

    fetch(WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nome, email, telefone, origem: 'Simulador - Bella Vida Graminha' }),
      keepalive: true,
    }).catch(() => {});

    const message = `Olá! Me chamo ${nome} e quero simular o financiamento do Bella Vida Graminha.`;
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    submitBtn.disabled = true;
    submitBtnLabel.textContent = 'Enviando...';

    setTimeout(() => {
      submitBtnLabel.textContent = 'Enviado!';

      setTimeout(() => {
        window.open(whatsappUrl, '_blank', 'noopener');
        form.reset();
        submitBtn.disabled = false;
        submitBtnLabel.textContent = originalLabel;
      }, 900);
    }, 900);
  });
})();

// ==================== LIGHTBOX ====================
(function () {
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const closeBtn = document.getElementById('lightboxClose');
  const prevBtn = document.getElementById('lightboxPrev');
  const nextBtn = document.getElementById('lightboxNext');

  if (!lightbox || !lightboxImg) return;

  let group = [];
  let index = 0;

  const getCaption = (card) => {
    const badge = card.querySelector('.galeria__card-badge');
    if (!badge) return '';
    const parts = Array.from(badge.children)
      .filter((el) => !el.classList.contains('galeria__card-badge-divider'))
      .map((el) => el.textContent.trim());
    return parts.join(' · ');
  };

  const show = () => {
    const card = group[index];
    const img = card.querySelector('img');
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightboxCaption.textContent = getCaption(card);
  };

  const open = (card) => {
    const scope = card.closest('.galeria__track') || document;
    group = Array.from(scope.querySelectorAll('.galeria__card'));
    index = group.indexOf(card);
    if (index === -1) {
      group = [card];
      index = 0;
    }

    show();
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const close = () => {
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  const step = (direction) => {
    if (!group.length) return;
    index = (index + direction + group.length) % group.length;
    show();
  };

  document.querySelectorAll('.galeria__card').forEach((card) => {
    card.addEventListener('click', (event) => {
      if (event.target.closest('a, button')) return;
      open(card);
    });

    const expandBtn = card.querySelector('.galeria__card-expand');
    if (expandBtn) {
      expandBtn.addEventListener('click', (event) => {
        event.stopPropagation();
        open(card);
      });
    }
  });

  if (closeBtn) closeBtn.addEventListener('click', close);
  if (prevBtn) prevBtn.addEventListener('click', () => step(-1));
  if (nextBtn) nextBtn.addEventListener('click', () => step(1));

  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) close();
  });

  document.addEventListener('keydown', (event) => {
    if (!lightbox.classList.contains('is-open')) return;
    if (event.key === 'Escape') close();
    if (event.key === 'ArrowLeft') step(-1);
    if (event.key === 'ArrowRight') step(1);
  });
})();

/* ==================== VISTA 360 ==================== */
(function () {
  const section = document.getElementById('vista-360');
  if (!section || typeof pannellum === 'undefined') return;

  const camadas = Array.from(section.querySelectorAll('.vista360__camada'));
  const botoes = Array.from(section.querySelectorAll('#vista360Andares button'));
  const nomeEl = document.getElementById('vista360Andar');
  const loadingEl = document.getElementById('vista360Loading');
  const railEl = document.getElementById('vista360Andares');
  const pano = document.getElementById('vista360Pano');

  const HFOV = window.innerWidth <= 768 ? 70 : 100;
  const GIRO = 0.65; // graus por segundo
  let viewer = null;
  let ativa = 0;
  let ocupado = false;
  let atual = null;
  let desejado = null;
  let girando = true;
  let giroTimer = null;

  const pararGiro = () => {
    clearTimeout(giroTimer);
    try { viewer && viewer.stopAutoRotate(); } catch (e) { /* sem viewer */ }
  };

  const girarDepois = (ms) => {
    clearTimeout(giroTimer);
    giroTimer = setTimeout(() => {
      if (girando && viewer && !ocupado && !(atual && atual.dataset.yaw)) {
        try { viewer.startAutoRotate(GIRO); } catch (e) { /* sem viewer */ }
      }
    }, ms || 0);
  };

  function marcar(btn) {
    botoes.forEach((b) => b.classList.toggle('is-active', b === btn));
    nomeEl.textContent = btn.dataset.label;
    nomeEl.classList.remove('is-entrando');
    void nomeEl.offsetWidth;
    nomeEl.classList.add('is-entrando');
    const top = btn.offsetTop - (railEl.clientHeight - btn.offsetHeight) / 2;
    railEl.scrollTo({ top: top, behavior: 'smooth' });
  }

  function carregar(btn) {
    ocupado = true;
    pararGiro();

    const antigo = viewer;
    const idx = antigo ? 1 - ativa : 0;
    const alvo = camadas[idx];
    // andares com data-yaw abrem sempre apontados para o horizonte definido
    const fixo = btn.dataset.yaw !== undefined;
    const yaw = fixo ? parseFloat(btn.dataset.yaw) : (antigo ? antigo.getYaw() : 0);
    const pitch = fixo ? -12 : (antigo ? antigo.getPitch() : 0);
    const hfov = antigo ? antigo.getHfov() : HFOV;
    alvo.classList.remove('is-visivel');
    alvo.replaceChildren();

    let pronto = false;
    const novo = pannellum.viewer(alvo, {
      type: 'multires',
      multiRes: {
        basePath: btn.dataset.src,
        path: '/%l/%s%y_%x',
        extension: 'jpg?v=2',
        tileResolution: 512,
        maxLevel: 3,
        cubeResolution: 2048,
      },
      preview: btn.dataset.src + '/preview.jpg?v=2',
      autoLoad: true,
      showControls: false,
      compass: false,
      mouseZoom: !fixo,
      draggable: !fixo,
      disableKeyboardCtrl: fixo,
      yaw: yaw,
      pitch: pitch,
      hfov: fixo ? HFOV : hfov,
      minHfov: fixo ? HFOV : 30,
      maxHfov: fixo ? HFOV : 125,
      friction: 0.12,
    });

    const terminar = (ok) => {
      if (pronto) return;
      pronto = true;
      ocupado = false;
      if (ok) {
        viewer = novo;
        ativa = idx;
        atual = btn;
        section.classList.toggle('is-travado', btn.dataset.yaw !== undefined);
        alvo.classList.add('is-visivel');
        camadas[1 - idx].classList.remove('is-visivel');
        loadingEl.classList.add('is-oculto');
        marcar(btn);
        setTimeout(() => {
          if (viewer === novo) {
            try { antigo && antigo.destroy(); } catch (e) { /* já destruído */ }
            camadas[1 - idx].replaceChildren();
          }
        }, 900);
        girarDepois(400);
      } else {
        try { novo.destroy(); } catch (e) { /* já destruído */ }
        loadingEl.classList.add('is-oculto');
      }
      // se escolheram outro andar enquanto carregava, segue para ele
      if (ok && desejado && desejado !== btn) setTimeout(() => carregar(desejado), 50);
    };

    novo.on('load', () => terminar(true));
    // em multires o 'load' pode disparar antes do listener: confere o estado
    const checa = setInterval(() => {
      if (pronto) { clearInterval(checa); return; }
      try { if (novo.isLoaded()) { clearInterval(checa); terminar(true); } } catch (e) { /* ainda montando */ }
    }, 100);
    novo.on('error', () => terminar(false));
    setTimeout(() => terminar(false), 30000);
  }

  botoes.forEach((btn) => {
    btn.addEventListener('click', () => {
      desejado = btn;
      if (ocupado || btn === atual) return;
      carregar(btn);
    });
  });

  pano.addEventListener('pointerdown', pararGiro);
  pano.addEventListener('pointerup', () => girarDepois(2500));
  pano.addEventListener('pointercancel', () => girarDepois(2500));
  pano.addEventListener('wheel', () => { pararGiro(); girarDepois(2500); }, { passive: true });

  section.querySelector('.vista360__controles').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b || !viewer) return;
    const acao = b.dataset.acao;
    if (acao === 'mais' || acao === 'menos') {
      const d = acao === 'mais' ? -12 : 12;
      viewer.setHfov(Math.max(30, Math.min(125, viewer.getHfov() + d)), 300);
    } else if (acao === 'centro') {
      pararGiro();
      viewer.setYaw(atual && atual.dataset.yaw ? parseFloat(atual.dataset.yaw) : 0, 500); viewer.setPitch(atual && atual.dataset.yaw ? -12 : 0, 500); viewer.setHfov(HFOV, 500);
      girarDepois(700);
    } else if (acao === 'giro') {
      girando = !girando;
      section.classList.toggle('is-pausado', !girando);
      b.setAttribute('aria-label', girando ? 'Pausar rotação' : 'Ativar rotação');
      if (girando) girarDepois(0); else pararGiro();
    }
  });

  const iniciar = () => {
    const inicial = botoes.find((b) => b.classList.contains('is-active')) || botoes[botoes.length - 1];
    desejado = inicial;
    carregar(inicial);
  };

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { io.disconnect(); iniciar(); }
    }, { rootMargin: '300px 0px' });
    io.observe(section);
  } else {
    iniciar();
  }
})();
