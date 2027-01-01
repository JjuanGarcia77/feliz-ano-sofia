
(() => {
  'use strict';

  const envelope = document.getElementById('envelope');
  const envFlap = document.getElementById('envFlap');
  const letter = document.getElementById('letter');
  const seal = document.getElementById('seal');
  const scene = document.getElementById('scene');
  const burstLayer = document.getElementById('burstLayer');
  const topNote = document.getElementById('topNote');
  const closeLetter = document.getElementById('closeLetter');

  let isOpen = false;
  let isAnimating = false;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  
  function lotusSVG(size, variant) {
    const palettes = [
      { a: '#ffe6ea', b: '#f0b9c6', c: '#d98596', d: '#fff6f7', leaf: '#9fc2a8' },
      { a: '#fde3e7', b: '#efc1cd', c: '#de95a7', d: '#fff8f9', leaf: '#a8c9ad' },
      { a: '#fbecee', b: '#ecccd5', c: '#dca3b3', d: '#fffafa', leaf: '#95b89f' }
    ];
    const p = palettes[variant % palettes.length];
    const id = 'l' + Math.random().toString(36).slice(2, 8);
    return `
      <svg viewBox="0 0 100 80" xmlns="http://www.w3.org/2000/svg" width="${size}" height="${Math.round(size * 0.8)}" aria-hidden="true">
        <defs>
          <linearGradient id="${id}a" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="${p.a}"/><stop offset="100%" stop-color="${p.b}"/>
          </linearGradient>
          <linearGradient id="${id}b" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="${p.b}"/><stop offset="100%" stop-color="${p.c}"/>
          </linearGradient>
          <linearGradient id="${id}c" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="${p.d}"/><stop offset="100%" stop-color="${p.a}"/>
          </linearGradient>
        </defs>
        <g>
          <ellipse cx="24" cy="46" rx="11" ry="26" fill="url(#${id}b)" transform="rotate(-40 24 64)" opacity="0.85"/>
          <ellipse cx="76" cy="46" rx="11" ry="26" fill="url(#${id}b)" transform="rotate(40 76 64)" opacity="0.85"/>
          <ellipse cx="36" cy="40" rx="11" ry="28" fill="url(#${id}a)" transform="rotate(-20 36 64)"/>
          <ellipse cx="64" cy="40" rx="11" ry="28" fill="url(#${id}a)" transform="rotate(20 64 64)"/>
          <ellipse cx="45" cy="36" rx="10" ry="30" fill="url(#${id}c)" transform="rotate(-8 45 64)"/>
          <ellipse cx="55" cy="36" rx="10" ry="30" fill="url(#${id}c)" transform="rotate(8 55 64)"/>
          <ellipse cx="50" cy="33" rx="10" ry="31" fill="url(#${id}c)"/>
          <ellipse cx="50" cy="40" rx="5" ry="16" fill="#fff8f9" opacity="0.75"/>
          <path d="M25 66 Q50 58 75 66 Q50 74 25 66 Z" fill="${p.leaf}" opacity="0.55"/>
          <circle cx="50" cy="52" r="3.2" fill="#f6dea2" opacity="0.95"/>
        </g>
      </svg>`;
  }

  function lotusHeartSVG(size) {

    const id = 'h' + Math.random().toString(36).slice(2, 8);
    return `
      <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" aria-hidden="true">
        <defs>
          <linearGradient id="${id}g" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#ff8fa0"/>
            <stop offset="100%" stop-color="#d84a62"/>
          </linearGradient>
          <linearGradient id="${id}p" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#fff2f4"/>
            <stop offset="100%" stop-color="#f0b8c6"/>
          </linearGradient>
        </defs>
        
        <path d="M32 56s-18-10.4-24.5-20.9C4 29.7 5.6 23 10.2 18.4 15.3 13.3 23.8 13.8 28.6 19c1.4 1.5 2.5 3.2 3.4 5 0.9-1.8 2-3.5 3.4-5 4.8-5.2 13.3-5.7 18.4-.6 4.6 4.6 6.2 11.3 2.7 16.7C50 45.6 32 56 32 56z" fill="url(#${id}g)"/>
        <path d="M32 52s-15-8.8-20.5-17.6c-2.8-4.4-1.5-9.4 2.2-13.1 4.1-4.1 10.9-3.7 14.8.5 1.3 1.4 2.4 3.1 3.5 5.1 1.1-2 2.2-3.7 3.5-5.1 3.9-4.2 10.7-4.6 14.8-.5 3.7 3.7 5 8.7 2.2 13.1C47 43.2 32 52 32 52z" fill="none" stroke="rgba(255,255,255,0.35)" stroke-width="1"/>
        
        <g transform="translate(32,34) scale(0.42) translate(-50,-45)">
          <ellipse cx="28" cy="46" rx="10" ry="22" fill="url(#${id}p)" transform="rotate(-35 28 60)" opacity="0.95"/>
          <ellipse cx="72" cy="46" rx="10" ry="22" fill="url(#${id}p)" transform="rotate(35 72 60)" opacity="0.95"/>
          <ellipse cx="40" cy="40" rx="10" ry="24" fill="#ffeef1" transform="rotate(-15 40 60)"/>
          <ellipse cx="60" cy="40" rx="10" ry="24" fill="#ffeef1" transform="rotate(15 60 60)"/>
          <ellipse cx="50" cy="37" rx="9" ry="26" fill="#fff7f8"/>
          <circle cx="50" cy="54" r="3" fill="#f7de9a"/>
        </g>
      </svg>`;
  }

  
  function createFloatingLotuses() {
    const configs = [
      { size: 86, left: '-1%', top: '6%',  dur: 7000, delay: 0,    rot: -10, v: 0 },
      { size: 58, left: '76%', top: '5%',  dur: 7600, delay: 600,  rot: 14,  v: 1 },
      { size: 44, left: '84%', top: '42%', dur: 6400, delay: 300,  rot: 8,   v: 2 },
      { size: 70, left: '-2%', top: '68%', dur: 7800, delay: 1000, rot: -6,  v: 1 },
      { size: 52, left: '74%', top: '78%', dur: 7200, delay: 500,  rot: 16,  v: 0 },
      { size: 40, left: '12%', top: '86%', dur: 6000, delay: 1400, rot: -16, v: 2 },
      { size: 36, left: '46%', top: '2%',  dur: 6800, delay: 200,  rot: 5,   v: 1 },
      { size: 48, left: '86%', top: '18%', dur: 6600, delay: 1800, rot: 20,  v: 0 }
    ];

    configs.forEach((c) => {
      const el = document.createElement('div');
      el.className = 'floating-lotus';
      el.style.width = c.size + 'px';
      el.style.height = Math.round(c.size * 0.8) + 'px';
      el.style.left = c.left;
      el.style.top = c.top;
      el.dataset.rot = c.rot;
      el.dataset.dur = c.dur;
      el.dataset.delay = c.delay;
      el.innerHTML = lotusSVG(c.size, c.v);
      scene.appendChild(el);
    });
  }

  function animateFloatingLotuses() {
    const items = document.querySelectorAll('.floating-lotus');
    items.forEach((el) => {
      const baseRot = parseFloat(el.dataset.rot) || 0;
      const dur = parseFloat(el.dataset.dur) || 7000;
      const delay = parseFloat(el.dataset.delay) || 0;
      const dx = 8 + Math.random() * 12;
      const dy = 10 + Math.random() * 16;

      anime.set(el, { opacity: 0, scale: 0.6, translateY: 20, rotate: baseRot - 6 });
      anime({
        targets: el,
        opacity: [0, 0.78],
        scale: [0.6, 1],
        translateY: [20, 0],
        rotate: [baseRot - 6, baseRot],
        duration: 1400,
        delay: delay,
        easing: 'easeOutElastic(1, .7)',
        complete: () => {

          anime({
            targets: el,
            translateX: [
              { value: dx, duration: dur, easing: 'easeInOutSine' },
              { value: -dx * 0.6, duration: dur * 0.9, easing: 'easeInOutSine' },
              { value: 0, duration: dur * 0.8, easing: 'easeInOutSine' }
            ],
            translateY: [
              { value: -dy, duration: dur * 0.9, easing: 'easeInOutSine' },
              { value: dy * 0.5, duration: dur, easing: 'easeInOutSine' },
              { value: 0, duration: dur * 0.85, easing: 'easeInOutSine' }
            ],
            rotate: [
              { value: baseRot + 6, duration: dur, easing: 'easeInOutSine' },
              { value: baseRot - 6, duration: dur, easing: 'easeInOutSine' },
              { value: baseRot, duration: dur * 0.8, easing: 'easeInOutSine' }
            ],
            loop: true
          });
        }
      });
    });
  }

  
  function burstLotusHearts() {
    const rect = envelope.getBoundingClientRect();
    const originX = rect.left + rect.width / 2;
    const originY = rect.top + rect.height * 0.35;
    const count = window.innerWidth < 480 ? 14 : 20;
    const items = [];

    for (let i = 0; i < count; i++) {
      const el = document.createElement('div');
      el.className = 'burst-item';
      const size = 28 + Math.random() * 26;
      el.style.width = size + 'px';
      el.style.height = size + 'px';
      el.style.left = (originX - size / 2) + 'px';
      el.style.top = (originY - size / 2) + 'px';
      el.innerHTML = lotusHeartSVG(size);
      burstLayer.appendChild(el);
      items.push(el);
    }

    items.forEach((el, i) => {
      const angle = (-Math.PI / 2) + (Math.random() - 0.5) * (Math.PI * 1.2);
      const distance = 90 + Math.random() * (window.innerWidth < 480 ? 120 : 200);
      const tx = Math.cos(angle) * distance;
      const ty = Math.sin(angle) * distance - (40 + Math.random() * 60);
      const rot = (Math.random() - 0.5) * 80;
      const delay = Math.random() * 250;

      anime.timeline({
        complete: () => el.remove()
      })
      .add({
        targets: el,
        translateX: tx * 0.7,
        translateY: ty * 0.7,
        scale: [0.2, 1],
        opacity: [0, 1],
        rotate: rot * 0.4,
        duration: 700,
        delay: delay,
        easing: 'easeOutCubic'
      })
      .add({
        targets: el,
        translateX: tx + (Math.random() - 0.5) * 60,
        translateY: ty + 120 + Math.random() * 140,
        rotate: rot,
        opacity: [1, 0],
        scale: [1, 0.75],
        duration: 2200 + Math.random() * 800,
        easing: 'easeInQuad'
      });
    });

    spawnGlow(originX, originY);
  }

  function spawnGlow(x, y) {
    const g = document.createElement('div');
    g.style.position = 'fixed';
    g.style.left = (x - 60) + 'px';
    g.style.top = (y - 60) + 'px';
    g.style.width = '120px';
    g.style.height = '120px';
    g.style.borderRadius = '50%';
    g.style.background = 'radial-gradient(circle, rgba(255,210,220,0.9) 0%, rgba(255,180,195,0.4) 35%, rgba(255,180,195,0) 70%)';
    g.style.pointerEvents = 'none';
    g.style.zIndex = '55';
    burstLayer.appendChild(g);
    anime({
      targets: g,
      scale: [0.3, 2.4],
      opacity: [0.9, 0],
      duration: 1200,
      easing: 'easeOutQuad',
      complete: () => g.remove()
    });
  }

  
  function getLiftDistance() {
    const w = window.innerWidth;
    // bajar mucho la carta (valores negativos = baja en vez de subir)
    if (w < 420) return -105;
    if (w < 700) return -85;
    return -70;
  }

  function getEnvelopeShift() {
    const w = window.innerWidth;
    if (w < 420) return 180;
    if (w < 700) return 200;
    return 210;
  }

  function getClosedLetterHeight() {
    const w = window.innerWidth;
    if (w < 420) return 220;
    if (w < 700) return 255;
    if (w < 1000) return 275;
    return 295;
  }

  function openEnvelope() {
    if (isOpen || isAnimating) return;
    isAnimating = true;
    isOpen = true;
    envelope.classList.add('is-open');
    envelope.setAttribute('aria-expanded', 'true');
    topNote.textContent = 'Para ti, con mucho cariño';

    const lift = getLiftDistance();

    letter.style.zIndex = '6';
    envFlap.style.zIndex = '9';

    const tl = anime.timeline({
      easing: 'easeOutQuad',
      complete: () => {

        envFlap.style.zIndex = '2';
        letter.style.zIndex = '10';
        isAnimating = false;

        const targetH = Math.min(letter.querySelector('.letter-inner').scrollHeight + 8, window.innerHeight * 0.72);
        anime({
          targets: letter,
          height: [letter.offsetHeight, targetH],
          duration: 500,
          easing: 'easeOutQuad',
          complete: () => {
            letter.style.height = 'auto';
            letter.style.maxHeight = '80vh';
            letter.style.overflowY = 'auto';
          }
        });
      }
    });

    tl.add({
      targets: seal,
      scale: [1, 1.15, 0],
      opacity: [1, 1, 0],
      duration: 450,
      easing: 'easeInBack'
    })

    .add({
      targets: envFlap,
      rotateX: [0, 180],
      duration: 800,
      easing: 'easeInOutCubic'
    }, '-=150')

    .add({
      targets: letter,
      translateY: [0, -lift],
      duration: 1000,
      easing: 'easeOutCubic',
      begin: () => {

        setTimeout(() => { letter.style.zIndex = '10'; }, 350);
      }
    }, '-=350')

    .add({
      targets: letter,
      translateY: -lift,
      duration: 420,
      easing: 'easeOutQuad'
    });

    setTimeout(() => {
      burstLotusHearts();
      setTimeout(burstLotusHearts, 350);
    }, 550);

    // baja un poco el sobre para que la carta quede centrada al frente
    anime({
      targets: envelope,
      translateY: [0, getEnvelopeShift()],
      duration: 900,
      easing: 'easeOutCubic'
    });

    anime({
      targets: '.env-left',
      translateX: [0, -10],
      rotate: [0, -2],
      duration: 900,
      delay: 450,
      easing: 'easeOutQuad'
    });
    anime({
      targets: '.env-right',
      translateX: [0, 10],
      rotate: [0, 2],
      duration: 900,
      delay: 450,
      easing: 'easeOutQuad'
    });

    anime({
      targets: ['.env-bottom', '.env-left', '.env-right', '.env-back'],
      opacity: [1, 0.92],
      duration: 800,
      delay: 500,
      easing: 'easeOutQuad'
    });
  }

  function closeEnvelope() {
    if (!isOpen || isAnimating) return;
    isAnimating = true;
    isOpen = false;
    envelope.classList.remove('is-open');
    envelope.setAttribute('aria-expanded', 'false');
    topNote.textContent = 'Toca la carta para abrirla';

    const currentH = letter.offsetHeight;
    letter.style.height = currentH + 'px';
    letter.style.maxHeight = '';
    letter.style.overflowY = '';
    letter.style.zIndex = '6';
    envFlap.style.zIndex = '9';

    const tl = anime.timeline({
      easing: 'easeInOutQuad',
      complete: () => {
        envFlap.style.zIndex = '7';
        letter.style.zIndex = '4';
        isAnimating = false;
      }
    });

    tl.add({
      targets: letter,
      translateY: 0,
      height: getClosedLetterHeight(),
      duration: 800,
      easing: 'easeInOutCubic'
    })
    .add({
      targets: envFlap,
      rotateX: [180, 0],
      duration: 700,
      easing: 'easeInOutCubic'
    }, '-=300')
    .add({
      targets: seal,
      scale: [0, 1],
      opacity: [0, 1],
      duration: 450,
      easing: 'easeOutBack'
    }, '-=250');

    anime({
      targets: '.env-left',
      translateX: 0,
      rotate: 0,
      duration: 700,
      easing: 'easeInOutQuad'
    });
    anime({
      targets: '.env-right',
      translateX: 0,
      rotate: 0,
      duration: 700,
      easing: 'easeInOutQuad'
    });
    anime({
      targets: ['.env-bottom', '.env-left', '.env-right', '.env-back'],
      opacity: 1,
      duration: 600,
      easing: 'easeOutQuad'
    });

    anime({
      targets: envelope,
      translateY: 0,
      duration: 700,
      easing: 'easeOutCubic'
    });
  }

  function toggleEnvelope() {
    if (isOpen) closeEnvelope();
    else openEnvelope();
  }

  
  function idleSealPulse() {
    anime({
      targets: seal,
      scale: [1, 1.06, 1],
      duration: 1800,
      easing: 'easeInOutSine',
      loop: true
    });
  }

  function introAnimation() {
    anime.set('.envelope-stage', { opacity: 0, translateY: 30, scale: 0.96 });
    anime.set('.top-note', { opacity: 0, translateY: -10 });
    anime.set('.bottom-hint', { opacity: 0 });

    const tl = anime.timeline({ easing: 'easeOutQuad' });
    tl.add({
      targets: '.bg-orb',
      opacity: [0, 1],
      scale: [0.85, 1],
      duration: 1200,
      delay: anime.stagger(120)
    })
    .add({
      targets: '.top-note',
      opacity: [0, 1],
      translateY: [-10, 0],
      duration: 700
    }, '-=800')
    .add({
      targets: '.envelope-stage',
      opacity: [0, 1],
      translateY: [30, 0],
      scale: [0.96, 1],
      duration: 1000,
      easing: 'easeOutCubic'
    }, '-=500')
    .add({
      targets: '.bottom-hint',
      opacity: [0, 1],
      duration: 600
    }, '-=300');

    return tl.finished;
  }

  
  function spawnClickHeart(x, y) {
    const el = document.createElement('div');
    el.className = 'burst-item';
    const size = 20 + Math.random() * 18;
    el.style.width = size + 'px';
    el.style.height = size + 'px';
    el.style.left = (x - size / 2) + 'px';
    el.style.top = (y - size / 2) + 'px';
    el.innerHTML = lotusHeartSVG(size);
    burstLayer.appendChild(el);

    const tx = (Math.random() - 0.5) * 100;
    const ty = -60 - Math.random() * 100;
    anime.timeline({ complete: () => el.remove() })
      .add({
        targets: el,
        scale: [0.2, 1],
        opacity: [0, 1],
        duration: 250,
        easing: 'easeOutBack'
      })
      .add({
        targets: el,
        translateX: tx,
        translateY: ty,
        opacity: [1, 0],
        rotate: (Math.random() - 0.5) * 50,
        duration: 1400,
        easing: 'easeOutQuad'
      });
  }

  
  function bindEvents() {
    envelope.addEventListener('click', (e) => {
      if (!isOpen) {
        openEnvelope();
        return;
      }
      if (e.target.closest('#closeLetter')) {
        closeEnvelope();
      }
    });

    envelope.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleEnvelope();
      }
    });

    if (closeLetter) {
      closeLetter.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        closeEnvelope();
      });
    }

    document.addEventListener('click', (e) => {
      if (envelope.contains(e.target)) return;
      if (!isOpen) return;
      spawnClickHeart(e.clientX, e.clientY);
    });

    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (isOpen && !isAnimating) {
          const lift = getLiftDistance();
          anime.set(letter, { translateY: -lift });
          anime.set(envelope, { translateY: getEnvelopeShift() });
          letter.style.maxHeight = '80vh';
        } else if (!isOpen && !isAnimating) {
          anime.set(letter, { height: getClosedLetterHeight(), translateY: 0 });
          anime.set(envelope, { translateY: 0 });
        }
      }, 150);
    });
  }

  
  function init() {
    createFloatingLotuses();

    if (prefersReduced) {

      document.querySelectorAll('.envelope-stage, .top-note, .bottom-hint, .bg-orb').forEach(el => {
        el.style.opacity = '1';
        el.style.transform = 'none';
      });
      document.querySelectorAll('.floating-lotus').forEach(el => { el.style.opacity = '0.75'; });
      bindEvents();
      return;
    }

    introAnimation().then(() => {
      animateFloatingLotuses();
      idleSealPulse();
    });

    bindEvents();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();




