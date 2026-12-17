/* ==========================================================================
   SARAI WRAPPED 2026 — 9 Distinct Chapters · Tactile Physics & FX Engine
   ========================================================================== */

(() => {
  'use strict';

  /* ---------- DATA ---------- */
  const TRACKS = [
    {
      id: 'G9YbYu37Gk0',
      title: 'Online',
      artist: 'Aribela',
      cover: 'https://i.ytimg.com/vi/G9YbYu37Gk0/hqdefault.jpg',
      blockLabel: 'Bloque I · Inicio y Tus Favoritos',
      note: 'Presente en mi día incluso a través de una pantalla.'
    },
    {
      id: 'nONFnjR5VFI',
      title: 'WO OH OH',
      artist: 'Omar Courtz & Roa',
      cover: 'https://i.ytimg.com/vi/nONFnjR5VFI/hqdefault.jpg',
      blockLabel: 'Bloque II · Planes, Cartas y Fotos',
      note: 'Vibra nocturna directo a nuestras conversaciones.'
    },
    {
      id: 'IbE7peGTpmc',
      title: "Hecha Pa' Mí",
      artist: 'Grupo Frontera',
      cover: 'https://i.ytimg.com/vi/IbE7peGTpmc/hqdefault.jpg',
      blockLabel: 'Bloque III · Soundtrack, Puzzle y Carta',
      note: 'Suena y no hay forma de no pensar en ti.'
    }
  ];

  // 11 slides mapped cleanly to the 3 songs
  const SLIDE_TO_BLOCK = [0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2];

  const PATIO_PHOTOS = [
    'img/patio-fachada.jpeg',
    'img/patio-pollo.jpeg',
    'img/patio-mesa.jpeg',
    'img/patio-noches.jpeg'
  ];

  const COLLAGE_ITEMS = [
    {
      img: 'img/collage-sushi.jpg',
      title: 'Sushi',
      note: 'Siempre de camarones. Nunca falla.',
      rot: -3.2
    },
    {
      img: 'img/collage-flips.jpg',
      title: 'Flips',
      note: 'De cualquier sabor, todos te gustan.',
      rot: 2.6
    },
    {
      img: 'img/collage-empanadas.jpg',
      title: 'Empanadas',
      note: 'De carne o mariscos. Y si es con malta, mejor.',
      rot: -2.1
    },
    {
      img: 'img/collage-gatorade.jpg',
      title: 'Gatorade',
      note: 'Literalmente: amor eterno al Gatorade.',
      rot: 3.1
    },
    {
      img: 'img/collage-acai.jpg',
      title: 'Açai y fresa',
      note: 'Con kiwi y chocolate. Cero mantecado.',
      rot: -2.7
    },
    {
      img: 'img/collage-mani.jpg',
      title: 'Maní',
      note: 'Otro amor eterno tuyo.',
      rot: 2.2
    }
  ];

  const PLANS = [
    {
      num: '01 / 03',
      tag: 'PLAN NOCTURNO',
      title: 'Series juntos',
      text: 'El clásico "¿seguimos viendo la serie hoy?" cuando ya casi todo el mundo dormía.',
      icon: '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"></rect><line x1="7" y1="2" x2="7" y2="22"></line><line x1="17" y1="2" x2="17" y2="22"></line><line x1="2" y1="12" x2="22" y2="12"></line></svg>'
    },
    {
      num: '02 / 03',
      tag: 'CINE IMPROVISADO',
      title: 'Películas',
      text: 'Elegir una peli a última hora como excusa perfecta para quedarnos conectados.',
      icon: '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><polygon points="23 7 16 12 23 17 23 7"></polygon><rect x="1" y="5" width="15" height="14" rx="2" ry="2"></rect></svg>'
    },
    {
      num: '03 / 03',
      tag: 'REVANCHA',
      title: 'Partidas de Plato',
      text: 'Pool, Ludo y el dilema oficial de cada noche: "¿serie o Plato?".',
      icon: '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><line x1="6" y1="12" x2="10" y2="12"></line><line x1="8" y1="10" x2="8" y2="14"></line><line x1="15" y1="13" x2="15.01" y2="13"></line><line x1="18" y1="11" x2="18.01" y2="11"></line><rect x="2" y="6" width="20" height="12" rx="4"></rect></svg>'
    }
  ];

  const COLLECTIBLE_LIKES = [
    {
      code: 'CARTA 01',
      rarity: 'ICÓNICA',
      title: 'Tu pelo rojo',
      text: 'Cada vez que me cruzo con uno en la calle, volteo a ver si eres tú.'
    },
    {
      code: 'CARTA 02',
      rarity: 'INOLVIDABLE',
      title: 'Tu risa',
      text: 'Imposible escucharla sin que me cambie el ánimo al segundo.'
    },
    {
      code: 'CARTA 03',
      rarity: 'HIPNÓTICA',
      title: 'Tus ojos café',
      text: 'Ese tono café que honestamente me quita el sueño.'
    },
    {
      code: 'CARTA 04',
      rarity: 'FAVORITA',
      title: 'Tus videonotas',
      text: 'Son icónicas. Cuando mandas varias seguidas me alegras el día entero.'
    }
  ];

  const PHOTOS = [
    {
      src: 'img/foto-1-nueva.jpeg',
      stamp: 'TOP 01 // 03',
      pos: 'center 24%',
      title: 'Inolvidable',
      caption: 'PD: A pesar de lo que pasó esa noche y lo molesto que estaba yo, no te voy a mentir… cuando vi esta foto me derretí por vos.'
    },
    {
      src: 'img/foto-1.jpeg',
      stamp: 'TOP 02 // 03',
      pos: 'center 32%',
      title: 'Todas mis debilidades en una sola foto',
      caption: 'Tus ojitos bellos, tu carita y tú completamente.'
    },
    {
      src: 'img/foto-2.jpeg',
      stamp: 'TOP 03 // 03',
      pos: 'center 22%',
      title: 'Siendo tú',
      caption: 'Me gusta cuando andas de ejecutiva, pero en esta foto me gusta mucho más que destaques siendo tú.'
    }
  ];

  const LETTER_PROMPTS = [
    'Tócame para abrir',
    'No tan fácil... toca otra vez',
    'Sigue tocando, el sello es terco',
    'Un poco más de ganas, Sarai',
    'Ya empezó a agrietarse...',
    'Eso es, sigue así',
    'Vas por la mitad',
    'El sello está cediendo...',
    'Casi lo rompes por completo',
    '¿Segura que quieres leer esto?',
    'Dos toques más...',
    'Último toque...'
  ];

  /* ---------- STATE ---------- */
  const slides = Array.from(document.querySelectorAll('.slide'));
  const totalSlides = slides.length;
  let currentSlide = 0;

  // Music State — random song on entry
  let ytPlayer = null;
  let ytReady = false;
  let currentTrackIndex = Math.floor(Math.random() * TRACKS.length);
  let lastBlockIndex = null;
  let isPlaying = false;
  let userPaused = false;
  let pendingPlay = true;
  let unlockedAudio = false;

  // Interactive sections state
  let patioIndex = 0;
  let ritualIndex = 0;
  let polaroidIndex = 0;
  let packOpened = false;

  // Puzzle State
  let puzzleOrder = [];
  let selectedTilePos = null;
  let puzzleMoves = 0;
  let puzzleSolved = false;

  // Letter State
  const REQUIRED_TAPS = 12;
  let letterTaps = 0;

  /* ---------- DOM REFERENCES ---------- */
  const ambientBg = document.getElementById('ambient-bg');
  const cosmosCanvas = document.getElementById('cosmos-canvas');
  const fxCanvas = document.getElementById('fx-canvas');
  const progressTrack = document.getElementById('progress-track');
  const slideCounter = document.getElementById('slide-counter');
  const prevSlideBtn = document.getElementById('prev-slide-btn');
  const nextSlideBtn = document.getElementById('next-slide-btn');
  const slidesViewport = document.getElementById('slides-viewport');

  // Slide 1 unlock
  const slideUnlock = document.getElementById('slide-unlock');
  const unlockFill = document.getElementById('unlock-fill');
  const unlockLabel = document.getElementById('unlock-label');
  const unlockKnob = document.getElementById('unlock-knob');

  // Slide 2 origin, Slide 3 El Patio swipe deck & Slide 4 Nov Te quiero
  const originShot = document.getElementById('origin-shot');
  const originSparkBtn = document.getElementById('origin-spark-btn');
  const patioStack = document.getElementById('patio-stack');
  const patioDots = document.getElementById('patio-dots');
  const patioNextBtn = document.getElementById('patio-next-btn');
  const teQuieroCard = document.getElementById('tequiero-milestone');

  // Slide 3 collage
  const scrapbookCollage = document.getElementById('scrapbook-collage');
  const ccTitle = document.getElementById('cc-title');
  const ccNote = document.getElementById('cc-note');

  // Slide 4 Plans Deck
  const ritualDeck = document.getElementById('ritual-deck');
  const ritualCounter = document.getElementById('ritual-counter');
  const ritualPrevBtn = document.getElementById('ritual-prev-btn');
  const ritualNextBtn = document.getElementById('ritual-next-btn');

  // Slide 5 Booster Pack
  const boosterStage = document.getElementById('booster-stage');
  const boosterPack = document.getElementById('booster-pack');
  const packRipTrack = document.getElementById('pack-rip-track');
  const packRipCut = document.getElementById('pack-rip-cut');
  const packRipTab = document.getElementById('pack-rip-tab');
  const packQuickOpen = document.getElementById('pack-quick-open');
  const openedPackStage = document.getElementById('opened-pack-stage');
  const collectibleGrid = document.getElementById('collectible-grid');
  const repackBtn = document.getElementById('repack-btn');

  // Slide 6 Polaroid Stack
  const polaroidStack = document.getElementById('polaroid-stack');
  const polaroidDots = document.getElementById('polaroid-dots');
  const polaroidNextBtn = document.getElementById('polaroid-next-btn');

  // Music DOM
  const musicPillWrap = document.querySelector('.music-pill-wrap');
  const musicPill = document.getElementById('music-pill');
  const pillPlayBtn = document.getElementById('pill-play-btn');
  const pillNextBtn = document.getElementById('pill-next-btn');
  const pillDrawerBtn = document.getElementById('pill-drawer-btn');
  const pillCover = document.getElementById('pill-cover');
  const pillTrackTitle = document.getElementById('pill-track-title');
  const pillTrackArtist = document.getElementById('pill-track-artist');
  const musicDrawer = document.getElementById('music-drawer');
  const drawerList = document.getElementById('drawer-list');
  const blockChipCover = document.getElementById('block-chip-cover');
  const blockChipText = document.getElementById('block-chip-text');

  const vinylDisc = document.getElementById('vinyl-disc');
  const npCover = document.getElementById('np-cover');
  const vinylCover = document.getElementById('vinyl-cover');
  const npStatus = document.getElementById('np-status');
  const npTitle = document.getElementById('np-title');
  const npArtist = document.getElementById('np-artist');
  const npNote = document.getElementById('np-note');
  const stPlayBtn = document.getElementById('st-play-btn');
  const stPrevBtn = document.getElementById('st-prev-btn');
  const stNextBtn = document.getElementById('st-next-btn');
  const trackSelectorList = document.getElementById('track-selector-list');
  const ytFallbackNote = document.getElementById('yt-fallback-note');

  // Puzzle DOM
  const puzzleBoard = document.getElementById('puzzle-board');
  const puzzleMovesEl = document.getElementById('puzzle-moves');
  const puzzleShuffleBtn = document.getElementById('puzzle-shuffle-btn');
  const puzzleSolveBtn = document.getElementById('puzzle-solve-btn');
  const puzzleReward = document.getElementById('puzzle-reward');

  // Letter & Secret Rose Easter Egg DOM
  const envelopeStage = document.getElementById('envelope-stage');
  const envelopeTrigger = document.getElementById('envelope-trigger');
  const sealRingFill = document.getElementById('seal-ring-fill');
  const waxSeal = document.getElementById('wax-seal');
  const envelopePrompt = document.getElementById('envelope-prompt');
  const tapCounter = document.getElementById('tap-counter');
  const letterPaper = document.getElementById('letter-paper');
  const resealBtn = document.getElementById('reseal-btn');
  const fireworksBtn = document.getElementById('fireworks-btn');
  const restartBtn = document.getElementById('restart-btn');

  const roseOverlay = document.getElementById('rose-overlay');
  const roseCanvas = document.getElementById('rose-canvas');
  const roseUi = document.getElementById('rose-ui');
  const roseReplayBtn = document.getElementById('rose-replay-btn');
  const roseCloseBtn = document.getElementById('rose-close-btn');
  let fireworksClickCount = 0;

  /* ========================================================================
     1. CONFETTI & FIREWORKS FX ENGINE
     ======================================================================== */
  const FX_PALETTE = ['#cf2a49', '#9e1b32', '#dfc19a', '#f8f2ec', '#b83254', '#e8c9a0'];
  const confettiParticles = [];
  const fireworkRockets = [];
  const fireworkSparks = [];
  let fxW = window.innerWidth;
  let fxH = window.innerHeight;
  let fxCtx = null;

  function initFXCanvas() {
    if (!fxCanvas) return;
    fxCtx = fxCanvas.getContext('2d');
    if (!fxCtx) return;

    function resizeFX() {
      fxW = window.innerWidth;
      fxH = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      fxCanvas.width = Math.floor(fxW * dpr);
      fxCanvas.height = Math.floor(fxH * dpr);
      fxCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resizeFX();
    window.addEventListener('resize', resizeFX);

    function loopFX() {
      fxCtx.clearRect(0, 0, fxW, fxH);

      for (let i = confettiParticles.length - 1; i >= 0; i--) {
        const p = confettiParticles[i];
        p.vx *= 0.985;
        p.vy += p.gravity;
        p.x += p.vx + Math.sin(p.wobble) * 0.7;
        p.y += p.vy;
        p.wobble += p.wobbleSpeed;
        p.rot += p.rotSpeed;
        p.life++;

        const alpha = p.life > p.maxLife * 0.7
          ? Math.max(0, 1 - (p.life - p.maxLife * 0.7) / (p.maxLife * 0.3))
          : 1;

        fxCtx.save();
        fxCtx.translate(p.x, p.y);
        fxCtx.rotate(p.rot);
        fxCtx.scale(1, Math.cos(p.wobble));
        fxCtx.globalAlpha = alpha;
        fxCtx.fillStyle = p.color;
        fxCtx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        fxCtx.restore();

        if (p.life >= p.maxLife || p.y > fxH + 30) confettiParticles.splice(i, 1);
      }

      for (let i = fireworkRockets.length - 1; i >= 0; i--) {
        const r = fireworkRockets[i];
        r.prevX = r.x;
        r.prevY = r.y;
        r.x += r.vx;
        r.y += r.vy;
        r.vy += 0.14;

        fxCtx.beginPath();
        fxCtx.moveTo(r.prevX, r.prevY);
        fxCtx.lineTo(r.x, r.y);
        fxCtx.strokeStyle = 'rgba(223, 193, 154, 0.85)';
        fxCtx.lineWidth = 2;
        fxCtx.stroke();

        fxCtx.beginPath();
        fxCtx.arc(r.x, r.y, 2.2, 0, Math.PI * 2);
        fxCtx.fillStyle = '#f8f2ec';
        fxCtx.fill();

        if (r.vy >= 0 || r.y <= r.targetY) {
          explodeFirework(r.x, r.y, r.color);
          fireworkRockets.splice(i, 1);
        }
      }

      for (let i = fireworkSparks.length - 1; i >= 0; i--) {
        const s = fireworkSparks[i];
        s.prevX = s.x;
        s.prevY = s.y;
        s.vx *= 0.965;
        s.vy = s.vy * 0.965 + 0.055;
        s.x += s.vx;
        s.y += s.vy;
        s.life++;

        const alpha = Math.max(0, 1 - s.life / s.maxLife);
        fxCtx.beginPath();
        fxCtx.moveTo(s.prevX, s.prevY);
        fxCtx.lineTo(s.x, s.y);
        fxCtx.strokeStyle = s.color;
        fxCtx.globalAlpha = alpha;
        fxCtx.lineWidth = s.size;
        fxCtx.lineCap = 'round';
        fxCtx.stroke();
        fxCtx.globalAlpha = 1;

        if (s.life >= s.maxLife) fireworkSparks.splice(i, 1);
      }

      requestAnimationFrame(loopFX);
    }

    requestAnimationFrame(loopFX);
  }

  function fireConfetti(originX = fxW * 0.5, originY = fxH * 0.45, count = 72) {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 3.5 + Math.random() * 9.5;
      confettiParticles.push({
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 4.2,
        gravity: 0.16 + Math.random() * 0.08,
        w: 5 + Math.random() * 6,
        h: 8 + Math.random() * 6,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.22,
        wobble: Math.random() * Math.PI * 2,
        wobbleSpeed: 0.1 + Math.random() * 0.12,
        color: FX_PALETTE[Math.floor(Math.random() * FX_PALETTE.length)],
        life: 0,
        maxLife: 85 + Math.random() * 45
      });
    }
  }

  function burstSparks(x, y, count = 20) {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 1.8 + Math.random() * 4.8;
      fireworkSparks.push({
        x, y, prevX: x, prevY: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1,
        size: 1.5 + Math.random() * 1.4,
        color: FX_PALETTE[Math.floor(Math.random() * FX_PALETTE.length)],
        life: 0,
        maxLife: 24 + Math.random() * 18
      });
    }
  }

  function explodeFirework(x, y, baseColor) {
    const count = 48;
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.15;
      const speed = 2.2 + Math.random() * 5.8;
      fireworkSparks.push({
        x, y, prevX: x, prevY: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: 1.6 + Math.random() * 1.6,
        color: Math.random() > 0.35 ? baseColor : '#f8f2ec',
        life: 0,
        maxLife: 45 + Math.random() * 28
      });
    }
  }

  function launchFireworks(salvos = 4) {
    for (let i = 0; i < salvos; i++) {
      setTimeout(() => {
        const startX = fxW * (0.18 + Math.random() * 0.64);
        const targetY = fxH * (0.16 + Math.random() * 0.28);
        const vy = -Math.sqrt(2 * 0.14 * (fxH - targetY)) - 1.5;
        fireworkRockets.push({
          x: startX,
          y: fxH + 10,
          prevX: startX,
          prevY: fxH + 10,
          vx: (Math.random() - 0.5) * 2.2,
          vy,
          targetY,
          color: FX_PALETTE[Math.floor(Math.random() * FX_PALETTE.length)]
        });
      }, i * 260);
    }
  }

  /* ========================================================================
     2. COSMOS CANVAS — TWINKLING STARS & SHOOTING STARS
     ======================================================================== */
  let spawnShootingStar = null;

  function initCosmos() {
    if (!cosmosCanvas) return;
    const ctx = cosmosCanvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    const stars = [];
    const shooters = [];
    const STAR_COLORS = ['248, 242, 236', '223, 193, 154', '224, 130, 150'];

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cosmosCanvas.width = Math.floor(width * dpr);
      cosmosCanvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      stars.length = 0;
      const count = Math.min(105, Math.max(60, Math.floor((width * height) / 13000)));
      for (let i = 0; i < count; i++) {
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: Math.random() * 1.45 + 0.35,
          vx: (Math.random() - 0.5) * 0.12,
          vy: (Math.random() - 0.5) * 0.08,
          baseAlpha: Math.random() * 0.48 + 0.2,
          phase: Math.random() * Math.PI * 2,
          twinkleSpeed: Math.random() * 0.025 + 0.01,
          color: STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)]
        });
      }
    }

    spawnShootingStar = () => {
      const fromRight = Math.random() > 0.35;
      const startX = fromRight
        ? width * (0.45 + Math.random() * 0.55)
        : width * (Math.random() * 0.55);
      const startY = Math.random() * height * 0.45;
      const angle = fromRight
        ? Math.PI * (0.68 + Math.random() * 0.14)
        : Math.PI * (0.18 + Math.random() * 0.14);
      const speed = 8 + Math.random() * 6;

      shooters.push({
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        len: 85 + Math.random() * 100,
        life: 0,
        maxLife: 42 + Math.random() * 26,
        tint: Math.random() > 0.35 ? '248, 242, 236' : '223, 193, 154'
      });
    };

    let nextShooterDelay = 900;
    let lastTime = performance.now();

    function frame(now) {
      const dt = Math.min(now - lastTime, 50);
      lastTime = now;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        s.x += s.vx;
        s.y += s.vy;
        s.phase += s.twinkleSpeed;
        if (s.x < -5) s.x = width + 5;
        if (s.x > width + 5) s.x = -5;
        if (s.y < -5) s.y = height + 5;
        if (s.y > height + 5) s.y = -5;

        const alpha = s.baseAlpha + Math.sin(s.phase) * 0.22;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${s.color}, ${Math.max(0.06, alpha).toFixed(3)})`;
        ctx.fill();
      }

      nextShooterDelay -= dt;
      if (nextShooterDelay <= 0) {
        spawnShootingStar();
        nextShooterDelay = 1600 + Math.random() * 2200;
      }

      for (let i = shooters.length - 1; i >= 0; i--) {
        const sh = shooters[i];
        sh.x += sh.vx;
        sh.y += sh.vy;
        sh.life++;

        const progress = sh.life / sh.maxLife;
        const opacity = progress < 0.18
          ? progress / 0.18
          : Math.max(0, 1 - (progress - 0.18) / 0.82);

        const speedMag = Math.hypot(sh.vx, sh.vy) || 1;
        const tailX = sh.x - (sh.vx / speedMag) * sh.len;
        const tailY = sh.y - (sh.vy / speedMag) * sh.len;

        const grad = ctx.createLinearGradient(sh.x, sh.y, tailX, tailY);
        grad.addColorStop(0, `rgba(${sh.tint}, ${(opacity * 0.95).toFixed(3)})`);
        grad.addColorStop(0.35, `rgba(207, 42, 73, ${(opacity * 0.48).toFixed(3)})`);
        grad.addColorStop(1, 'rgba(207, 42, 73, 0)');

        ctx.beginPath();
        ctx.moveTo(sh.x, sh.y);
        ctx.lineTo(tailX, tailY);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.75;
        ctx.lineCap = 'round';
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(sh.x, sh.y, 2.2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 250, 245, ${(opacity * 0.98).toFixed(3)})`;
        ctx.fill();

        if (sh.life >= sh.maxLife) shooters.splice(i, 1);
      }

      requestAnimationFrame(frame);
    }

    resize();
    window.addEventListener('resize', resize);
    requestAnimationFrame(frame);
  }

  /* ========================================================================
     3. SLIDE NAVIGATION & BLOCK-SYNCED THEME/MUSIC
     ======================================================================== */
  function buildProgressSegments() {
    if (!progressTrack) return;
    progressTrack.innerHTML = '';
    for (let i = 0; i < totalSlides; i++) {
      const seg = document.createElement('button');
      seg.className = 'progress-seg';
      seg.setAttribute('aria-label', `Ir a la pantalla ${i + 1}`);
      seg.addEventListener('click', () => goToSlide(i));
      progressTrack.appendChild(seg);
    }
  }

  function goToSlide(index, isInitial = false) {
    if (index < 0 || index >= totalSlides) return;
    currentSlide = index;

    slides.forEach((slide, i) => {
      slide.classList.toggle('active', i === currentSlide);
      if (i === currentSlide) slide.scrollTop = 0;
    });

    if (progressTrack) {
      const segs = progressTrack.querySelectorAll('.progress-seg');
      segs.forEach((seg, i) => {
        seg.classList.toggle('done', i < currentSlide);
        seg.classList.toggle('active', i === currentSlide);
      });
    }

    const numStr = String(currentSlide + 1).padStart(2, '0');
    const totStr = String(totalSlides).padStart(2, '0');
    slideCounter.textContent = `${numStr}/${totStr}`;

    prevSlideBtn.disabled = currentSlide === 0;
    nextSlideBtn.disabled = currentSlide === totalSlides - 1;

    if (ambientBg) ambientBg.setAttribute('data-theme', String(currentSlide));

    if (!isInitial && typeof spawnShootingStar === 'function') {
      spawnShootingStar();
    }

    const blockIdx = SLIDE_TO_BLOCK[currentSlide];
    const blockTrack = TRACKS[blockIdx];
    if (blockChipCover && blockChipText && blockTrack) {
      blockChipCover.src = blockTrack.cover;
      blockChipText.textContent = `${blockTrack.title} · ${blockTrack.artist}`;
    }

    if (!isInitial && lastBlockIndex !== null && blockIdx !== lastBlockIndex) {
      lastBlockIndex = blockIdx;
      if (!userPaused && currentTrackIndex !== blockIdx) {
        playTrack(blockIdx, true);
      }
    } else if (lastBlockIndex === null) {
      lastBlockIndex = blockIdx;
    }

    closeMusicDrawer();
  }

  prevSlideBtn.addEventListener('click', () => goToSlide(currentSlide - 1));
  nextSlideBtn.addEventListener('click', () => goToSlide(currentSlide + 1));

  restartBtn.addEventListener('click', () => {
    resetSlideUnlock();
    goToSlide(0);
  });

  fireworksBtn.addEventListener('click', () => {
    fireworksClickCount++;
    if (fireworksClickCount >= 4) {
      fireworksClickCount = 0;
      startBinaryRoseFinale();
    } else {
      launchFireworks(5);
      fireConfetti(fxW * 0.5, fxH * 0.65, 80);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') goToSlide(currentSlide + 1);
    if (e.key === 'ArrowLeft') goToSlide(currentSlide - 1);
  });

  // Slide-level horizontal swipe (ignored on interactive widgets)
  let touchStartX = 0;
  let touchStartY = 0;
  let ignoreSlideSwipe = false;

  slidesViewport.addEventListener('touchstart', (e) => {
    ignoreSlideSwipe = Boolean(
      e.target.closest('#slide-unlock, #patio-stack, #ritual-deck, #pack-rip-track, #polaroid-stack, #puzzle-board')
    );
    touchStartX = e.changedTouches[0].clientX;
    touchStartY = e.changedTouches[0].clientY;
  }, { passive: true });

  slidesViewport.addEventListener('touchend', (e) => {
    if (ignoreSlideSwipe) return;
    const dx = e.changedTouches[0].clientX - touchStartX;
    const dy = e.changedTouches[0].clientY - touchStartY;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.45) {
      if (dx < 0) goToSlide(currentSlide + 1);
      else goToSlide(currentSlide - 1);
    }
  }, { passive: true });

  /* ========================================================================
     4. SLIDE 1 — DRAGGABLE SLIDE-TO-UNLOCK
     ======================================================================== */
  let unlockDragging = false;
  let unlockStartX = 0;
  let unlockMoved = false;

  function resetSlideUnlock() {
    unlockKnob.style.transition = 'transform 0.3s ease';
    unlockKnob.style.transform = 'translateX(0px)';
    unlockFill.style.transition = 'width 0.3s ease';
    unlockFill.style.width = '0%';
    unlockLabel.style.opacity = '1';
  }

  function completeUnlock() {
    userPaused = false;
    if (!isPlaying) playTrack(currentTrackIndex, true);
    const rect = slideUnlock.getBoundingClientRect();
    fireConfetti(rect.right - 30, rect.top + rect.height / 2, 75);
    launchFireworks(3);
    setTimeout(() => goToSlide(1), 260);
  }

  unlockKnob.addEventListener('pointerdown', (e) => {
    unlockDragging = true;
    unlockMoved = false;
    unlockStartX = e.clientX;
    unlockKnob.setPointerCapture(e.pointerId);
    unlockKnob.style.transition = 'none';
    unlockFill.style.transition = 'none';
  });

  unlockKnob.addEventListener('pointermove', (e) => {
    if (!unlockDragging) return;
    const maxDist = slideUnlock.clientWidth - unlockKnob.clientWidth - 10;
    const dx = Math.max(0, Math.min(maxDist, e.clientX - unlockStartX));
    if (dx > 8) unlockMoved = true;
    const pct = (dx / maxDist) * 100;
    unlockKnob.style.transform = `translateX(${dx}px)`;
    unlockFill.style.width = `${Math.min(100, pct + 14)}%`;
    unlockLabel.style.opacity = String(Math.max(0, 1 - pct / 55));

    if (pct >= 82) {
      unlockDragging = false;
      unlockKnob.style.transform = `translateX(${maxDist}px)`;
      unlockFill.style.width = '100%';
      completeUnlock();
    }
  });

  unlockKnob.addEventListener('pointerup', () => {
    if (!unlockDragging) return;
    unlockDragging = false;
    if (!unlockMoved) {
      const maxDist = slideUnlock.clientWidth - unlockKnob.clientWidth - 10;
      unlockKnob.style.transition = 'transform 0.35s var(--ease-out)';
      unlockFill.style.transition = 'width 0.35s var(--ease-out)';
      unlockKnob.style.transform = `translateX(${maxDist}px)`;
      unlockFill.style.width = '100%';
      unlockLabel.style.opacity = '0';
      completeUnlock();
    } else {
      resetSlideUnlock();
    }
  });

  /* ========================================================================
     5. SLIDE 2 — 29 DE AGOSTO INTERACTION
     ======================================================================== */
  if (originShot) {
    originShot.addEventListener('click', () => {
      originShot.classList.toggle('zoomed');
      const r = originShot.getBoundingClientRect();
      burstSparks(r.left + r.width / 2, r.top + r.height / 2, 20);
    });
  }

  if (originSparkBtn) {
    originSparkBtn.addEventListener('click', () => {
      const r = originSparkBtn.getBoundingClientRect();
      fireConfetti(r.left + r.width / 2, r.top, 60);
    });
  }

  /* Slide 3 — El Patio Draggable / Swipeable 4-Photo Deck */
  function renderPatioStack() {
    if (!patioStack) return;
    patioStack.innerHTML = '';
    const total = PATIO_PHOTOS.length;

    for (let offset = total - 1; offset >= 0; offset--) {
      const idx = (patioIndex + offset) % total;
      const item = PATIO_PHOTOS[idx];
      const card = document.createElement('article');
      card.className = 'patio-card';

      const scale = 1 - offset * 0.048;
      const ty = offset * 10;
      const rot = offset === 0 ? -1.5 : (offset % 2 === 1 ? 3.2 : -3.6);
      card.style.transform = `translateY(${ty}px) scale(${scale}) rotate(${rot}deg)`;
      card.style.zIndex = String(total - offset);

      card.innerHTML = `
        <div class="patio-card-img">
          <img src="${item}" alt="El Patio" />
        </div>
      `;

      if (offset === 0) {
        attachSwipePhysics(card, (dir) => {
          patioIndex = (patioIndex + (dir > 0 ? 1 : -1) + total) % total;
          renderPatioStack();
        });
      }

      patioStack.appendChild(card);
    }

    if (patioDots) {
      patioDots.innerHTML = '';
      PATIO_PHOTOS.forEach((_, idx) => {
        const dot = document.createElement('button');
        dot.className = `p-dot${idx === patioIndex ? ' active' : ''}`;
        dot.setAttribute('aria-label', `Ver foto de El Patio ${idx + 1}`);
        dot.addEventListener('click', () => {
          patioIndex = idx;
          renderPatioStack();
        });
        patioDots.appendChild(dot);
      });
    }
  }

  if (patioNextBtn) {
    patioNextBtn.addEventListener('click', () => {
      patioIndex = (patioIndex + 1) % PATIO_PHOTOS.length;
      renderPatioStack();
    });
  }

  /* Slide 4 — Nov 12 "Te quiero" Milestone Spark Trigger */
  if (teQuieroCard) {
    const popTeQuiero = () => {
      const r = teQuieroCard.getBoundingClientRect();
      fireConfetti(r.left + r.width / 2, r.top + r.height / 2, 65);
      burstSparks(r.left + r.width / 2, r.top + r.height / 2, 24);
    };
    teQuieroCard.addEventListener('click', popTeQuiero);
    teQuieroCard.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        popTeQuiero();
      }
    });
  }

  /* ========================================================================
     6. SLIDE 3 — INTERACTIVE SCRAPBOOK COLLAGE
     ======================================================================== */
  function renderCollage() {
    scrapbookCollage.innerHTML = '';
    COLLAGE_ITEMS.forEach((item, idx) => {
      const btn = document.createElement('button');
      btn.className = 'collage-tile';
      btn.style.setProperty('--rot', `${item.rot}deg`);
      btn.innerHTML = `
        <img src="${item.img}" alt="${item.title}" loading="lazy" />
        <span class="collage-tag">${item.title}</span>
      `;
      btn.addEventListener('click', () => {
        const all = scrapbookCollage.querySelectorAll('.collage-tile');
        all.forEach((t, i) => t.classList.toggle('active', i === idx));
        ccTitle.textContent = item.title;
        ccNote.textContent = item.note;
        const r = btn.getBoundingClientRect();
        burstSparks(r.left + r.width / 2, r.top + r.height / 2, 18);
      });
      scrapbookCollage.appendChild(btn);
    });
  }

  /* ========================================================================
     7. SLIDE 4 — DRAGGABLE / PUSHABLE PLANS DECK
     ======================================================================== */
  function renderRitualDeck() {
    ritualDeck.innerHTML = '';
    const total = PLANS.length;

    for (let offset = total - 1; offset >= 0; offset--) {
      const idx = (ritualIndex + offset) % total;
      const item = PLANS[idx];
      const card = document.createElement('article');
      card.className = 'deck-card';

      const scale = 1 - offset * 0.05;
      const ty = offset * 12;
      const rot = offset === 0 ? 0 : (offset % 2 === 1 ? -3.4 : 3.4);
      card.style.transform = `translateY(${ty}px) scale(${scale}) rotate(${rot}deg)`;
      card.style.zIndex = String(total - offset);

      card.innerHTML = `
        <div class="deck-card-head">
          <span class="deck-num">${item.num}</span>
          <div class="deck-icon-pill">${item.icon}</div>
        </div>
        <div>
          <h3 class="deck-card-title">${item.title}</h3>
          <p class="deck-card-text">${item.text}</p>
        </div>
        <div class="deck-card-foot">
          <span>${item.tag}</span>
          <span>EMPUJA O DESLIZA</span>
        </div>
      `;

      if (offset === 0) {
        attachSwipePhysics(card, (dir) => {
          ritualIndex = (ritualIndex + (dir > 0 ? 1 : -1) + total) % total;
          renderRitualDeck();
        });
      }

      ritualDeck.appendChild(card);
    }

    const numStr = String(ritualIndex + 1).padStart(2, '0');
    ritualCounter.textContent = `${numStr} / 0${total} · Empuja la tarjeta`;
  }

  ritualPrevBtn.addEventListener('click', () => {
    ritualIndex = (ritualIndex - 1 + PLANS.length) % PLANS.length;
    renderRitualDeck();
  });

  ritualNextBtn.addEventListener('click', () => {
    ritualIndex = (ritualIndex + 1) % PLANS.length;
    renderRitualDeck();
  });

  /* ========================================================================
     8. SLIDE 5 — COLLECTIBLE BOOSTER PACK + 3D FLIP CARDS
     ======================================================================== */
  let ripDragging = false;
  let ripStartX = 0;

  function openBoosterPack() {
    if (packOpened) return;
    packOpened = true;
    const rect = boosterPack.getBoundingClientRect();
    boosterPack.classList.add('ripping');
    fireConfetti(rect.left + rect.width / 2, rect.top + rect.height * 0.35, 95);
    launchFireworks(2);

    setTimeout(() => {
      boosterStage.hidden = true;
      openedPackStage.hidden = false;
    }, 340);
  }

  function resetBoosterPack() {
    packOpened = false;
    boosterPack.classList.remove('ripping');
    packRipTab.style.transform = 'translateX(0px)';
    packRipCut.style.width = '0%';
    openedPackStage.hidden = true;
    boosterStage.hidden = false;
    renderCollectibleCards();
  }

  packRipTab.addEventListener('pointerdown', (e) => {
    ripDragging = true;
    ripStartX = e.clientX;
    packRipTab.setPointerCapture(e.pointerId);
  });

  packRipTab.addEventListener('pointermove', (e) => {
    if (!ripDragging) return;
    const maxDist = packRipTrack.clientWidth - packRipTab.clientWidth - 8;
    const dx = Math.max(0, Math.min(maxDist, e.clientX - ripStartX));
    const pct = (dx / maxDist) * 100;
    packRipTab.style.transform = `translateX(${dx}px)`;
    packRipCut.style.width = `${pct}%`;

    if (pct >= 75) {
      ripDragging = false;
      openBoosterPack();
    }
  });

  packRipTab.addEventListener('pointerup', () => {
    if (!ripDragging) return;
    ripDragging = false;
    packRipTab.style.transform = 'translateX(0px)';
    packRipCut.style.width = '0%';
  });

  packQuickOpen.addEventListener('click', openBoosterPack);
  repackBtn.addEventListener('click', resetBoosterPack);

  function renderCollectibleCards() {
    collectibleGrid.innerHTML = '';
    COLLECTIBLE_LIKES.forEach((item) => {
      const card = document.createElement('div');
      card.className = 'flip-card';
      card.setAttribute('role', 'button');
      card.setAttribute('tabindex', '0');
      card.innerHTML = `
        <div class="flip-face flip-front">
          <div class="flip-meta">
            <span>${item.code}</span>
            <span>${item.rarity}</span>
          </div>
          <h3>${item.title}</h3>
          <span class="flip-tap-tag">Tocar para voltear</span>
        </div>
        <div class="flip-face flip-back">
          <div class="flip-meta">
            <span>${item.code}</span>
            <span>${item.title}</span>
          </div>
          <p>${item.text}</p>
        </div>
      `;

      const toggleFlip = () => {
        const nowFlipped = !card.classList.contains('flipped');
        card.classList.toggle('flipped', nowFlipped);
        if (nowFlipped) {
          const r = card.getBoundingClientRect();
          burstSparks(r.left + r.width / 2, r.top + r.height / 2, 18);
        }
      };

      card.addEventListener('click', toggleFlip);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggleFlip();
        }
      });
      collectibleGrid.appendChild(card);
    });
  }

  /* ========================================================================
     9. SLIDE 6 — DRAGGABLE POLAROID PHOTO STACK
     ======================================================================== */
  function renderPolaroidStack() {
    polaroidStack.innerHTML = '';
    const total = PHOTOS.length;

    for (let offset = total - 1; offset >= 0; offset--) {
      const idx = (polaroidIndex + offset) % total;
      const photo = PHOTOS[idx];
      const card = document.createElement('article');
      card.className = 'polaroid-card';

      const scale = 1 - offset * 0.05;
      const ty = offset * 10;
      const rot = offset === 0 ? -1.4 : (offset === 1 ? 3.5 : -4.2);
      card.style.transform = `translateY(${ty}px) scale(${scale}) rotate(${rot}deg)`;
      card.style.zIndex = String(total - offset);

      card.innerHTML = `
        <div class="polaroid-img-wrap">
          <img src="${photo.src}" alt="${photo.title}" style="object-position: ${photo.pos}" />
          <span class="polaroid-stamp">${photo.stamp}</span>
        </div>
        <div class="polaroid-caption">
          <h3>${photo.title}</h3>
          <p>${photo.caption}</p>
        </div>
      `;

      if (offset === 0) {
        attachSwipePhysics(card, (dir) => {
          polaroidIndex = (polaroidIndex + (dir > 0 ? 1 : -1) + total) % total;
          renderPolaroidStack();
        });
      }

      polaroidStack.appendChild(card);
    }

    polaroidDots.innerHTML = '';
    PHOTOS.forEach((_, idx) => {
      const dot = document.createElement('button');
      dot.className = `p-dot${idx === polaroidIndex ? ' active' : ''}`;
      dot.setAttribute('aria-label', `Ver foto ${idx + 1}`);
      dot.addEventListener('click', () => {
        polaroidIndex = idx;
        renderPolaroidStack();
      });
      polaroidDots.appendChild(dot);
    });
  }

  polaroidNextBtn.addEventListener('click', () => {
    polaroidIndex = (polaroidIndex + 1) % PHOTOS.length;
    renderPolaroidStack();
  });

  function attachSwipePhysics(el, onDismiss) {
    let dragging = false;
    let startX = 0;
    let startY = 0;
    let currX = 0;
    let currY = 0;

    el.addEventListener('pointerdown', (e) => {
      dragging = true;
      startX = e.clientX;
      startY = e.clientY;
      currX = 0;
      currY = 0;
      el.classList.add('dragging');
      el.setPointerCapture(e.pointerId);
    });

    el.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      currX = e.clientX - startX;
      currY = (e.clientY - startY) * 0.35;
      el.style.transform = `translate(${currX}px, ${currY}px) rotate(${currX * 0.06}deg)`;
    });

    const endDrag = () => {
      if (!dragging) return;
      dragging = false;
      el.classList.remove('dragging');

      if (Math.abs(currX) > 78) {
        const dir = currX > 0 ? 1 : -1;
        el.style.transition = 'transform 0.32s ease-out, opacity 0.32s ease-out';
        el.style.transform = `translate(${dir * 420}px, ${currY - 20}px) rotate(${dir * 24}deg)`;
        el.style.opacity = '0';
        setTimeout(() => onDismiss(dir), 220);
      } else {
        el.style.transition = 'transform 0.4s var(--ease-spring)';
        el.style.transform = 'translate(0px, 0px) rotate(0deg)';
      }
    };

    el.addEventListener('pointerup', endDrag);
    el.addEventListener('pointercancel', endDrag);
  }

  /* ========================================================================
     10. YOUTUBE MUSIC ENGINE (RANDOM AUTOPLAY + COVERS + BLOCK SYNC)
     ======================================================================== */
  if (window.location.protocol === 'file:') {
    ytFallbackNote.hidden = false;
  }

  function renderMusicLists() {
    drawerList.innerHTML = '';
    trackSelectorList.innerHTML = '';

    TRACKS.forEach((track, idx) => {
      const isCurrent = idx === currentTrackIndex;

      const dBtn = document.createElement('button');
      dBtn.className = `drawer-item${isCurrent ? ' active' : ''}`;
      dBtn.innerHTML = `
        <div class="drawer-item-left">
          <img class="drawer-item-cover" src="${track.cover}" alt="${track.title}" />
          <div>
            <span class="drawer-item-title">${track.title}</span>
            <span class="drawer-item-artist">${track.artist}</span>
          </div>
        </div>
        <span class="drawer-item-num">0${idx + 1}</span>
      `;
      dBtn.addEventListener('click', () => {
        userPaused = false;
        playTrack(idx, true);
        closeMusicDrawer();
      });
      drawerList.appendChild(dBtn);

      const sBtn = document.createElement('button');
      sBtn.className = `track-row${isCurrent ? ' active' : ''}`;
      sBtn.innerHTML = `
        <div class="track-row-left">
          <span class="track-idx">0${idx + 1}</span>
          <img class="track-row-cover" src="${track.cover}" alt="${track.title}" />
          <div>
            <span class="track-row-name">${track.title}</span>
            <span class="track-row-artist">${track.artist}</span>
          </div>
        </div>
        <span class="track-row-status">${isCurrent ? (isPlaying ? 'SONANDO' : 'PAUSADA') : 'ESCUCHAR'}</span>
      `;
      sBtn.addEventListener('click', () => {
        if (idx === currentTrackIndex && isPlaying) {
          togglePlay();
        } else {
          userPaused = false;
          playTrack(idx, true);
        }
      });
      trackSelectorList.appendChild(sBtn);
    });
  }

  function syncMusicUI() {
    const track = TRACKS[currentTrackIndex];
    pillCover.src = track.cover;
    pillTrackTitle.textContent = track.title;
    pillTrackArtist.textContent = track.artist;

    npCover.src = track.cover;
    vinylCover.src = track.cover;
    npTitle.textContent = track.title;
    npArtist.textContent = track.artist;
    npNote.textContent = track.note;
    npStatus.textContent = isPlaying ? 'EN REPRODUCCIÓN' : 'PAUSADA';

    musicPill.classList.toggle('playing', isPlaying);
    pillPlayBtn.classList.toggle('is-playing', isPlaying);
    stPlayBtn.classList.toggle('is-playing', isPlaying);
    vinylDisc.classList.toggle('spinning', isPlaying);

    renderMusicLists();
  }

  function playTrack(idx, autoPlay = true) {
    currentTrackIndex = (idx + TRACKS.length) % TRACKS.length;
    const track = TRACKS[currentTrackIndex];

    if (ytReady && ytPlayer && typeof ytPlayer.loadVideoById === 'function') {
      if (autoPlay) {
        ytPlayer.unMute();
        ytPlayer.loadVideoById(track.id);
        ytPlayer.playVideo();
        isPlaying = true;
      } else {
        ytPlayer.cueVideoById(track.id);
        isPlaying = false;
      }
    } else if (autoPlay) {
      pendingPlay = true;
    }

    syncMusicUI();
  }

  function togglePlay() {
    if (!ytReady || !ytPlayer) {
      pendingPlay = true;
      return;
    }
    if (isPlaying) {
      userPaused = true;
      ytPlayer.pauseVideo();
      isPlaying = false;
    } else {
      userPaused = false;
      ytPlayer.unMute();
      ytPlayer.playVideo();
      isPlaying = true;
    }
    syncMusicUI();
  }

  function unlockAudioOnGesture() {
    if (unlockedAudio) return;
    unlockedAudio = true;
    if (!userPaused && ytReady && ytPlayer) {
      ytPlayer.unMute();
      if (!isPlaying) ytPlayer.playVideo();
    }
    document.removeEventListener('pointerdown', unlockAudioOnGesture);
    document.removeEventListener('touchstart', unlockAudioOnGesture);
    document.removeEventListener('keydown', unlockAudioOnGesture);
  }
  document.addEventListener('pointerdown', unlockAudioOnGesture, { passive: true });
  document.addEventListener('touchstart', unlockAudioOnGesture, { passive: true });
  document.addEventListener('keydown', unlockAudioOnGesture, { passive: true });

  function closeMusicDrawer() {
    musicDrawer.hidden = true;
    musicPillWrap.classList.remove('open');
  }

  pillPlayBtn.addEventListener('click', (e) => { e.stopPropagation(); togglePlay(); });
  pillNextBtn.addEventListener('click', (e) => { e.stopPropagation(); userPaused = false; playTrack(currentTrackIndex + 1, true); });
  pillDrawerBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const willOpen = musicDrawer.hidden;
    musicDrawer.hidden = !willOpen;
    musicPillWrap.classList.toggle('open', willOpen);
  });
  document.addEventListener('click', (e) => {
    if (!musicPillWrap.contains(e.target)) closeMusicDrawer();
  });

  stPlayBtn.addEventListener('click', togglePlay);
  stPrevBtn.addEventListener('click', () => { userPaused = false; playTrack(currentTrackIndex - 1, true); });
  stNextBtn.addEventListener('click', () => { userPaused = false; playTrack(currentTrackIndex + 1, true); });

  window.onYouTubeIframeAPIReady = () => {
    ytPlayer = new YT.Player('yt-player', {
      height: '1',
      width: '1',
      videoId: TRACKS[currentTrackIndex].id,
      playerVars: {
        autoplay: 1,
        controls: 0,
        playsinline: 1,
        rel: 0,
        modestbranding: 1
      },
      events: {
        onReady: () => {
          ytReady = true;
          if (pendingPlay && !userPaused) {
            pendingPlay = false;
            ytPlayer.unMute();
            ytPlayer.playVideo();
          }
        },
        onStateChange: (event) => {
          if (event.data === YT.PlayerState.PLAYING) {
            isPlaying = true;
            syncMusicUI();
          } else if (event.data === YT.PlayerState.PAUSED) {
            isPlaying = false;
            syncMusicUI();
          } else if (event.data === YT.PlayerState.ENDED) {
            playTrack(currentTrackIndex + 1, true);
          }
        },
        onError: () => {
          isPlaying = false;
          ytFallbackNote.hidden = false;
          syncMusicUI();
        }
      }
    });
  };

  /* ========================================================================
     11. PUZZLE 3x3 + CONFETTI/FIREWORKS
     ======================================================================== */
  function initPuzzle() {
    puzzleOrder = [0, 1, 2, 3, 4, 5, 6, 7, 8];
    do {
      for (let i = puzzleOrder.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [puzzleOrder[i], puzzleOrder[j]] = [puzzleOrder[j], puzzleOrder[i]];
      }
    } while (isPuzzleOrderSolved(puzzleOrder));

    selectedTilePos = null;
    puzzleMoves = 0;
    puzzleSolved = false;
    puzzleMovesEl.textContent = '0';
    puzzleReward.hidden = true;
    puzzleBoard.classList.remove('solved');
    renderPuzzle();
  }

  function isPuzzleOrderSolved(arr) {
    return arr.every((val, idx) => val === idx);
  }

  function renderPuzzle() {
    puzzleBoard.innerHTML = '';
    puzzleOrder.forEach((pieceId, boardPos) => {
      const tile = document.createElement('button');
      tile.className = 'puzzle-tile';
      if (selectedTilePos === boardPos) tile.classList.add('selected');
      const col = pieceId % 3;
      const row = Math.floor(pieceId / 3);
      tile.style.backgroundPosition = `${col * 50}% ${row * 50}%`;
      tile.setAttribute('aria-label', `Pieza ${boardPos + 1}`);
      tile.addEventListener('click', () => handleTileTap(boardPos));
      puzzleBoard.appendChild(tile);
    });
  }

  function celebratePuzzleWin() {
    const r = puzzleBoard.getBoundingClientRect();
    fireConfetti(r.left + r.width / 2, r.top + r.height / 2, 90);
    launchFireworks(3);
  }

  function handleTileTap(boardPos) {
    if (puzzleSolved) return;
    if (selectedTilePos === null) {
      selectedTilePos = boardPos;
      renderPuzzle();
      return;
    }
    if (selectedTilePos === boardPos) {
      selectedTilePos = null;
      renderPuzzle();
      return;
    }

    [puzzleOrder[selectedTilePos], puzzleOrder[boardPos]] = [
      puzzleOrder[boardPos],
      puzzleOrder[selectedTilePos]
    ];
    selectedTilePos = null;
    puzzleMoves++;
    puzzleMovesEl.textContent = String(puzzleMoves);

    if (isPuzzleOrderSolved(puzzleOrder)) {
      puzzleSolved = true;
      puzzleBoard.classList.add('solved');
      puzzleReward.hidden = false;
      celebratePuzzleWin();
    }
    renderPuzzle();
  }

  puzzleShuffleBtn.addEventListener('click', initPuzzle);
  puzzleSolveBtn.addEventListener('click', () => {
    puzzleOrder = [0, 1, 2, 3, 4, 5, 6, 7, 8];
    selectedTilePos = null;
    puzzleSolved = true;
    puzzleBoard.classList.add('solved');
    puzzleReward.hidden = false;
    renderPuzzle();
    celebratePuzzleWin();
  });

  /* ========================================================================
     12. INTERACTIVE WAX-SEAL LETTER ("TÓCAME" 12 TAPS + FIREWORKS)
     ======================================================================== */
  const RING_CIRCUMFERENCE = 326.7;

  function updateLetterSeal() {
    const ratio = Math.min(letterTaps / REQUIRED_TAPS, 1);
    sealRingFill.style.strokeDashoffset = String(RING_CIRCUMFERENCE * (1 - ratio));
    envelopePrompt.textContent = LETTER_PROMPTS[Math.min(letterTaps, LETTER_PROMPTS.length - 1)];
    tapCounter.textContent = `${letterTaps} / ${REQUIRED_TAPS} toques`;

    waxSeal.classList.toggle('cracked-1', letterTaps >= 4 && letterTaps < 8);
    waxSeal.classList.toggle('cracked-2', letterTaps >= 8);
  }

  envelopeTrigger.addEventListener('click', () => {
    if (letterTaps >= REQUIRED_TAPS) return;

    letterTaps++;
    updateLetterSeal();

    const r = waxSeal.getBoundingClientRect();
    burstSparks(r.left + r.width / 2, r.top + r.height / 2, 16);

    envelopeTrigger.classList.remove('shake');
    void envelopeTrigger.offsetWidth;
    envelopeTrigger.classList.add('shake');

    if (letterTaps >= REQUIRED_TAPS) {
      fireConfetti(r.left + r.width / 2, r.top + r.height / 2, 110);
      launchFireworks(5);
      setTimeout(() => {
        envelopeStage.hidden = true;
        letterPaper.hidden = false;
      }, 360);
    }
  });

  resealBtn.addEventListener('click', () => {
    letterTaps = 0;
    updateLetterSeal();
    letterPaper.hidden = true;
    envelopeStage.hidden = false;
  });

  /* ========================================================================
     13. SECRET EASTER EGG: BLACKOUT ROCKET -> EXPLOSION -> 3D BINARY ROSE
     ======================================================================== */
  let roseAnimId = null;
  let roseActive = false;

  function build3DBinaryRosePoints() {
    const pts = [];

    // 1. Layered 3D Parametric Rose Petals (Red/Crimson 1s & 0s)
    const uSteps = 18;
    const vSteps = 26;
    for (let iv = 0; iv <= vSteps; iv++) {
      const v = iv / vSteps;
      const theta = v * Math.PI * 12;
      const petalMod = 1 - 0.5 * Math.pow(1.25 * Math.pow(1 - ((3.6 * v) % 1), 2) - 0.25, 2);
      const phi = (Math.PI / 2) * Math.exp(-theta / (8 * Math.PI));

      for (let iu = 1; iu <= uSteps; iu++) {
        const u = iu / uSteps;
        // Keep dense on outer sculpting, sparser in inner core for crisp readability
        if (iu % 2 === 0 && iv % 2 === 1 && u < 0.7) continue;

        const yCurve = 1.95653 * u * u * Math.pow(1.27689 * u - 1, 2) * Math.sin(phi);
        const rPetal = petalMod * (u * Math.sin(phi) + yCurve * Math.cos(phi));

        const x = rPetal * Math.cos(theta) * 1.12;
        const z = rPetal * Math.sin(theta) * 1.12;
        const y = -petalMod * (u * Math.cos(phi) - yCurve * Math.sin(phi)) * 1.12 - 0.55;

        const shade = Math.min(1, 0.35 + u * 0.65);
        pts.push({
          tx: x, ty: y, tz: z,
          kind: 'petal',
          shade,
          bit: Math.random() > 0.5 ? '1' : '0',
          flipTimer: Math.floor(Math.random() * 90)
        });
      }
    }

    // 2. Five Green Calyx Sepals cupping the base of the bloom
    for (let s = 0; s < 5; s++) {
      const baseAngle = (s / 5) * Math.PI * 2 + 0.3;
      for (let k = 0; k < 9; k++) {
        const t = k / 8;
        const r = 0.08 + t * 0.48;
        const droop = Math.pow(t, 1.8) * 0.26;
        pts.push({
          tx: Math.cos(baseAngle) * r,
          ty: -0.02 + droop,
          tz: Math.sin(baseAngle) * r,
          kind: 'green',
          shade: 0.72 + t * 0.25,
          bit: Math.random() > 0.5 ? '1' : '0',
          flipTimer: Math.floor(Math.random() * 100)
        });
      }
    }

    // 3. Curved 3D Emerald-Green Stem
    const stemSteps = 44;
    for (let i = 0; i <= stemSteps; i++) {
      const t = i / stemSteps;
      const sx = Math.sin(t * Math.PI * 1.15) * 0.16;
      const sy = 0.04 + t * 1.72;
      const sz = Math.cos(t * Math.PI * 0.85) * 0.09 - 0.09;
      // Add slight thickness (2 parallel binary strands)
      const offsets = i % 2 === 0 ? [-0.025, 0.025] : [0];
      offsets.forEach((ox) => {
        pts.push({
          tx: sx + ox, ty: sy, tz: sz,
          kind: 'green',
          shade: 0.62 + (1 - t) * 0.32,
          bit: Math.random() > 0.5 ? '1' : '0',
          flipTimer: Math.floor(Math.random() * 110)
        });
      });
    }

    // 4. Two Sculpted 3D Emerald-Green Leaves (Right & Left)
    const leafConfigs = [
      { attachY: 0.62, side: 1, tiltZ: -0.35, yaw: 0.32, scale: 0.76 },
      { attachY: 1.05, side: -1, tiltZ: 0.32, yaw: -0.45, scale: 0.68 }
    ];

    leafConfigs.forEach((cfg) => {
      const attachX = Math.sin(((cfg.attachY - 0.04) / 1.72) * Math.PI * 1.15) * 0.16;
      const attachZ = Math.cos(((cfg.attachY - 0.04) / 1.72) * Math.PI * 0.85) * 0.09 - 0.09;

      for (let lu = 1; lu <= 10; lu++) {
        const u = lu / 10; // length along leaf
        const halfWidth = Math.sin(u * Math.PI) * 0.34 * cfg.scale;
        const vCount = Math.max(1, Math.round(halfWidth * 18));

        for (let lv = -vCount; lv <= vCount; lv++) {
          const vn = vCount === 0 ? 0 : lv / vCount;
          const localX = u * cfg.scale * cfg.side;
          const localZ = vn * halfWidth;
          const localY = Math.sin(u * Math.PI) * -0.1 + Math.abs(vn) * 0.06 + u * 0.22;

          // Rotate leaf slightly around Y (yaw)
          const rx = localX * Math.cos(cfg.yaw) - localZ * Math.sin(cfg.yaw);
          const rz = localX * Math.sin(cfg.yaw) + localZ * Math.cos(cfg.yaw);

          pts.push({
            tx: attachX + rx,
            ty: cfg.attachY + localY,
            tz: attachZ + rz,
            kind: 'green',
            shade: 0.58 + (1 - Math.abs(vn)) * 0.42,
            bit: Math.random() > 0.5 ? '1' : '0',
            flipTimer: Math.floor(Math.random() * 100)
          });
        }
      }
    });

    return pts;
  }

  function startBinaryRoseFinale() {
    if (!roseOverlay || !roseCanvas) return;
    if (roseAnimId) cancelAnimationFrame(roseAnimId);

    roseActive = true;
    roseOverlay.hidden = false;
    roseUi.classList.remove('show');
    requestAnimationFrame(() => roseOverlay.classList.add('visible'));

    const ctx = roseCanvas.getContext('2d');
    let W = window.innerWidth;
    let H = window.innerHeight;

    function resizeRose() {
      W = window.innerWidth;
      H = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      roseCanvas.width = Math.floor(W * dpr);
      roseCanvas.height = Math.floor(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resizeRose();
    window.addEventListener('resize', resizeRose);

    const startTime = performance.now();
    const ROCKET_LAUNCH_MS = 650;
    const EXPLODE_MS = 1850;
    const ROSE_START_MS = 2250;
    const ROSE_ASSEMBLE_DUR = 1650;

    const explodeX = W * 0.5;
    const explodeY = H * 0.36;

    // Trail & explosion particles
    const rocketTrail = [];
    const burstParticles = [];
    const shockwaves = [];
    let exploded = false;
    let uiShown = false;

    // 3D Rose points + interactive rotation angles
    const rosePoints = build3DBinaryRosePoints();
    rosePoints.forEach((p) => {
      const a = Math.random() * Math.PI * 2;
      const dist = 20 + Math.random() * 140;
      p.sx = Math.cos(a) * dist;
      p.sy = Math.sin(a) * dist;
      p.delay = Math.random() * 380;
    });

    let rotY = 0.2;
    let rotX = 0.24;
    let velY = 0.009;
    let draggingRose = false;
    let lastPX = 0;
    let lastPY = 0;

    const onDown = (e) => {
      draggingRose = true;
      lastPX = e.clientX;
      lastPY = e.clientY;
    };
    const onMove = (e) => {
      if (!draggingRose) return;
      const dx = e.clientX - lastPX;
      const dy = e.clientY - lastPY;
      lastPX = e.clientX;
      lastPY = e.clientY;
      rotY += dx * 0.01;
      rotX = Math.max(-0.85, Math.min(0.95, rotX + dy * 0.008));
      velY = dx * 0.0014;
    };
    const onUp = () => { draggingRose = false; };

    roseCanvas.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);

    function triggerGrandExplosion() {
      exploded = true;
      shockwaves.push({ r: 8, maxR: Math.min(W, H) * 0.48, alpha: 0.9, color: '255, 42, 78' });
      shockwaves.push({ r: 4, maxR: Math.min(W, H) * 0.34, alpha: 0.75, color: '52, 211, 153' });

      const colors = ['#ff1e42', '#ff4d6d', '#ffffff', '#dfc19a', '#22c55e', '#4ade80'];
      for (let i = 0; i < 210; i++) {
        const ring = i < 90 ? 1 : (i < 160 ? 0.65 : 1.28);
        const angle = Math.random() * Math.PI * 2;
        const speed = (2.2 + Math.random() * 6.8) * ring;
        burstParticles.push({
          x: explodeX,
          y: explodeY,
          prevX: explodeX,
          prevY: explodeY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          color: colors[Math.floor(Math.random() * colors.length)],
          isBit: Math.random() > 0.62,
          bit: Math.random() > 0.5 ? '1' : '0',
          size: 1.5 + Math.random() * 2,
          life: 0,
          maxLife: 58 + Math.random() * 44
        });
      }
    }

    function renderFrame(now) {
      if (!roseActive) {
        window.removeEventListener('resize', resizeRose);
        roseCanvas.removeEventListener('pointerdown', onDown);
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);
        return;
      }

      const elapsed = now - startTime;
      // Pure pitch-black sky with gentle persistence trail during explosion
      ctx.fillStyle = elapsed < ROSE_START_MS ? 'rgba(0, 0, 0, 0.28)' : 'rgba(0, 0, 0, 0.92)';
      ctx.fillRect(0, 0, W, H);

      // Phase 2: Solo Grand Rocket Ascent
      if (elapsed >= ROCKET_LAUNCH_MS && elapsed < EXPLODE_MS) {
        const t = (elapsed - ROCKET_LAUNCH_MS) / (EXPLODE_MS - ROCKET_LAUNCH_MS);
        const eased = 1 - Math.pow(1 - t, 2.2);
        const rx = W * 0.5 + Math.sin(t * Math.PI * 3) * 4;
        const ry = H + 12 - (H + 12 - explodeY) * eased;

        // Emit golden-crimson tail embers
        for (let k = 0; k < 3; k++) {
          rocketTrail.push({
            x: rx + (Math.random() - 0.5) * 4,
            y: ry + 4,
            vx: (Math.random() - 0.5) * 1.1,
            vy: 1.5 + Math.random() * 2.2,
            life: 0,
            maxLife: 24 + Math.random() * 16,
            color: Math.random() > 0.4 ? '#ff3355' : '#dfc19a'
          });
        }

        // Draw bright rocket head
        const glow = ctx.createRadialGradient(rx, ry, 1, rx, ry, 20);
        glow.addColorStop(0, 'rgba(255, 255, 255, 1)');
        glow.addColorStop(0.35, 'rgba(255, 45, 85, 0.85)');
        glow.addColorStop(1, 'rgba(255, 45, 85, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(rx, ry, 20, 0, Math.PI * 2);
        ctx.fill();
      }

      // Update rocket trail
      for (let i = rocketTrail.length - 1; i >= 0; i--) {
        const tr = rocketTrail[i];
        tr.x += tr.vx;
        tr.y += tr.vy;
        tr.life++;
        const a = Math.max(0, 1 - tr.life / tr.maxLife);
        ctx.fillStyle = tr.color;
        ctx.globalAlpha = a;
        ctx.beginPath();
        ctx.arc(tr.x, tr.y, 1.8 * a + 0.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
        if (tr.life >= tr.maxLife) rocketTrail.splice(i, 1);
      }

      // Phase 3: Grand Explosion
      if (elapsed >= EXPLODE_MS && !exploded) {
        triggerGrandExplosion();
      }

      // Explosion flash glow
      if (exploded && elapsed < EXPLODE_MS + 520) {
        const ft = (elapsed - EXPLODE_MS) / 520;
        const flashAlpha = (1 - ft) * 0.55;
        const flashR = Math.min(W, H) * (0.12 + ft * 0.42);
        const fGrad = ctx.createRadialGradient(explodeX, explodeY, 2, explodeX, explodeY, flashR);
        fGrad.addColorStop(0, `rgba(255, 240, 244, ${flashAlpha.toFixed(3)})`);
        fGrad.addColorStop(0.4, `rgba(255, 30, 66, ${(flashAlpha * 0.6).toFixed(3)})`);
        fGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = fGrad;
        ctx.beginPath();
        ctx.arc(explodeX, explodeY, flashR, 0, Math.PI * 2);
        ctx.fill();
      }

      // Shockwaves
      for (let i = shockwaves.length - 1; i >= 0; i--) {
        const sw = shockwaves[i];
        sw.r += (sw.maxR - sw.r) * 0.08;
        sw.alpha *= 0.93;
        ctx.beginPath();
        ctx.arc(explodeX, explodeY, sw.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${sw.color}, ${sw.alpha.toFixed(3)})`;
        ctx.lineWidth = 1.6;
        ctx.stroke();
        if (sw.alpha < 0.02) shockwaves.splice(i, 1);
      }

      // Explosion sparks & binary embers
      for (let i = burstParticles.length - 1; i >= 0; i--) {
        const bp = burstParticles[i];
        bp.prevX = bp.x;
        bp.prevY = bp.y;
        bp.vx *= 0.965;
        bp.vy = bp.vy * 0.965 + 0.048;
        bp.x += bp.vx;
        bp.y += bp.vy;
        bp.life++;

        const alpha = Math.max(0, 1 - bp.life / bp.maxLife);
        ctx.globalAlpha = alpha;
        if (bp.isBit) {
          ctx.font = '700 11px "Space Mono", monospace';
          ctx.fillStyle = bp.color;
          ctx.fillText(bp.bit, bp.x, bp.y);
        } else {
          ctx.beginPath();
          ctx.moveTo(bp.prevX, bp.prevY);
          ctx.lineTo(bp.x, bp.y);
          ctx.strokeStyle = bp.color;
          ctx.lineWidth = bp.size;
          ctx.lineCap = 'round';
          ctx.stroke();
        }
        ctx.globalAlpha = 1;
        if (bp.life >= bp.maxLife) burstParticles.splice(i, 1);
      }

      // Phase 4: 3D Rotating Binary Rose (Red Petals + Green Stem & Leaves)
      if (elapsed >= ROSE_START_MS) {
        if (!draggingRose) {
          rotY += velY;
          velY += (0.0085 - velY) * 0.04;
        }

        const roseCenterX = W * 0.5;
        const roseCenterY = H * 0.44;
        const scale = Math.min(W, H) * 0.24;
        const fov = 4.6;

        // Subtle ambient red/green aura behind the 3D rose
        const formProgress = Math.min(1, (elapsed - ROSE_START_MS) / ROSE_ASSEMBLE_DUR);
        const aura = ctx.createRadialGradient(roseCenterX, roseCenterY - scale * 0.45, 6, roseCenterX, roseCenterY - scale * 0.3, scale * 1.45);
        aura.addColorStop(0, `rgba(255, 24, 64, ${(0.18 * formProgress).toFixed(3)})`);
        aura.addColorStop(0.6, `rgba(22, 163, 74, ${(0.06 * formProgress).toFixed(3)})`);
        aura.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = aura;
        ctx.fillRect(0, 0, W, H);

        const cosY = Math.cos(rotY);
        const sinY = Math.sin(rotY);
        const cosX = Math.cos(rotX);
        const sinX = Math.sin(rotX);

        const projected = [];
        for (let i = 0; i < rosePoints.length; i++) {
          const p = rosePoints[i];
          const localT = Math.max(0, Math.min(1, (elapsed - ROSE_START_MS - p.delay) / (ROSE_ASSEMBLE_DUR - 250)));
          if (localT <= 0) continue;

          // Cubic ease out from explosion into 3D rose coordinates
          const e = 1 - Math.pow(1 - localT, 3);

          // Live binary flicker
          p.flipTimer--;
          if (p.flipTimer <= 0) {
            p.bit = p.bit === '1' ? '0' : '1';
            p.flipTimer = 55 + Math.floor(Math.random() * 140);
          }

          // 3D Rotate Y then X
          const x1 = p.tx * cosY - p.tz * sinY;
          const z1 = p.tx * sinY + p.tz * cosY;
          const y2 = p.ty * cosX - z1 * sinX;
          const z2 = p.ty * sinX + z1 * cosX;

          const persp = fov / (fov + z2 + 1.8);
          const targetSX = roseCenterX + x1 * scale * persp;
          const targetSY = roseCenterY + y2 * scale * persp;

          const startSX = explodeX + p.sx * (1 - e);
          const startSY = explodeY + p.sy * (1 - e);

          const drawX = startSX + (targetSX - startSX) * e;
          const drawY = startSY + (targetSY - startSY) * e;

          projected.push({
            x: drawX,
            y: drawY,
            z: z2,
            persp,
            e,
            kind: p.kind,
            shade: p.shade,
            bit: p.bit
          });
        }

        // Depth sort back-to-front (painter's algorithm)
        projected.sort((a, b) => b.z - a.z);

        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        for (let i = 0; i < projected.length; i++) {
          const q = projected[i];
          const depthLight = Math.max(0.28, Math.min(1.1, 0.72 - q.z * 0.28));
          const intensity = Math.min(1, q.shade * depthLight);
          const fontSize = Math.max(9, Math.round(11.5 * q.persp * (0.85 + q.e * 0.25)));
          ctx.font = `700 ${fontSize}px "Space Mono", monospace`;

          if (q.kind === 'petal') {
            const r = Math.round(165 + intensity * 90);
            const g = Math.round(14 + intensity * 68);
            const b = Math.round(38 + intensity * 72);
            ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${(0.25 + intensity * 0.75) * q.e})`;
          } else {
            const r = Math.round(18 + intensity * 56);
            const g = Math.round(125 + intensity * 118);
            const b = Math.round(48 + intensity * 68);
            ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${(0.3 + intensity * 0.7) * q.e})`;
          }

          ctx.fillText(q.bit, q.x, q.y);
        }

        if (!uiShown && elapsed >= ROSE_START_MS + 1450) {
          uiShown = true;
          roseUi.classList.add('show');
        }
      }

      roseAnimId = requestAnimationFrame(renderFrame);
    }

    roseAnimId = requestAnimationFrame(renderFrame);
  }

  function closeBinaryRoseFinale() {
    roseActive = false;
    if (roseAnimId) cancelAnimationFrame(roseAnimId);
    roseUi.classList.remove('show');
    roseOverlay.classList.remove('visible');
    setTimeout(() => {
      if (!roseActive) roseOverlay.hidden = true;
    }, 650);
  }

  if (roseCloseBtn) roseCloseBtn.addEventListener('click', closeBinaryRoseFinale);
  if (roseReplayBtn) roseReplayBtn.addEventListener('click', startBinaryRoseFinale);

  /* ---------- INIT ---------- */
  initCosmos();
  initFXCanvas();
  buildProgressSegments();
  goToSlide(0, true);
  syncMusicUI();
  renderPatioStack();
  renderCollage();
  renderRitualDeck();
  renderCollectibleCards();
  renderPolaroidStack();
  initPuzzle();
  updateLetterSeal();
})();
