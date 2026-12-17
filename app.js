/* ==========================================================================
   SARAI WRAPPED 2026 — Tactile Physics, Confetti, Fireworks & Music Engine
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
      blockLabel: 'Bloque I · Inicio y Números',
      note: 'Porque incluso a través de una pantalla lograste estar presente en cada parte de mi día.'
    },
    {
      id: 'nONFnjR5VFI',
      title: 'WO OH OH',
      artist: 'Omar Courtz & Roa',
      cover: 'https://i.ytimg.com/vi/nONFnjR5VFI/hqdefault.jpg',
      blockLabel: 'Bloque II · Rituales y Galería',
      note: 'Tiene esa vibra nocturna que me devuelve directo a nuestras conversaciones hasta tarde.'
    },
    {
      id: 'IbE7peGTpmc',
      title: "Hecha Pa' Mí",
      artist: 'Grupo Frontera',
      cover: 'https://i.ytimg.com/vi/IbE7peGTpmc/hqdefault.jpg',
      blockLabel: 'Bloque III · Puzzles y Carta',
      note: 'Sin rodeos: la escucho y no hay forma de que no piense en ti.'
    }
  ];

  const SLIDE_TO_BLOCK = [0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2];

  const RITUALS = [
    {
      num: '01 / 04',
      tag: 'PLAN NOCTURNO',
      title: 'Series y películas',
      text: 'Desde ese clásico "¿seguimos viendo la serie hoy?" hasta elegir película de madrugada solo para quedarnos un rato más conectados.',
      icon: '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"></rect><line x1="7" y1="2" x2="7" y2="22"></line><line x1="17" y1="2" x2="17" y2="22"></line><line x1="2" y1="12" x2="22" y2="12"></line></svg>'
    },
    {
      num: '02 / 04',
      tag: 'RIVALIDAD OFICIAL',
      title: 'Partidas de Plato',
      text: 'Pool, Ludo y el eterno dilema de las 9 PM: "¿serie o Plato?". Siempre terminaba siendo la mejor excusa para picarnos y reír.',
      icon: '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><line x1="6" y1="12" x2="10" y2="12"></line><line x1="8" y1="10" x2="8" y2="14"></line><line x1="15" y1="13" x2="15.01" y2="13"></line><line x1="18" y1="11" x2="18.01" y2="11"></line><rect x="2" y="6" width="20" height="12" rx="4"></rect></svg>'
    },
    {
      num: '03 / 04',
      tag: 'ICÓNICAS',
      title: '185 videonotas',
      text: 'Más que mensajes, se volvieron mi parte favorita del día. Cuando llegan varias seguidas contándome tu rutina me cambian el ánimo al segundo.',
      icon: '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><polygon points="23 7 16 12 23 17 23 7"></polygon><rect x="1" y="5" width="15" height="14" rx="2" ry="2"></rect></svg>'
    },
    {
      num: '04 / 04',
      tag: 'HORA PICO',
      title: 'Noches de 9 a 11',
      text: 'Justo cuando el ruido del día bajaba era cuando más hablábamos. Casi dos mil mensajes por hora en ese tramo.',
      icon: '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>'
    }
  ];

  const COLLECTIBLE_LIKES = [
    {
      code: 'CARTA 01',
      rarity: 'ICÓNICA',
      title: 'Tu pelo rojo',
      text: 'Siempre que me cruzo en la calle con un cabello así, volteo automáticamente a ver si eres tú.'
    },
    {
      code: 'CARTA 02',
      rarity: 'INOLVIDABLE',
      title: 'Tu risa',
      text: 'Tiene algo genuino y contagioso. Es imposible escucharte reír sin que a mí también se me escape una sonrisa.'
    },
    {
      code: 'CARTA 03',
      rarity: 'HIPNÓTICA',
      title: 'Tus ojos café',
      text: 'Ese café profundo tuyo, honestamente, me quita el sueño. Hay miradas que se quedan y la tuya es una.'
    },
    {
      code: 'CARTA 04',
      rarity: 'FAVORITA',
      title: 'Tus videonotas',
      text: 'Son completamente icónicas. Ver varias seguidas tuyas contándome cualquier historia me alegra el día entero.'
    }
  ];

  const PHOTOS = [
    {
      src: 'img/foto-3.jpeg',
      stamp: 'TOP 01 // 03',
      pos: 'center 18%',
      title: 'Elegancia sin esfuerzo',
      caption: 'Ese porte, el contraste del negro con tu cabello rojo y la seguridad con la que te ves aquí. Simplemente espectacular.'
    },
    {
      src: 'img/foto-1.jpeg',
      stamp: 'TOP 02 // 03',
      pos: 'center 32%',
      title: 'Todas mis debilidades juntas',
      caption: 'Tus ojos café, ese delineado perfecto, tus lentes, el collar con la S y el tono de tu cabello. Imposible no guardarla.'
    },
    {
      src: 'img/foto-2.jpeg',
      stamp: 'TOP 03 // 03',
      pos: 'center 22%',
      title: 'Tu versión más natural',
      caption: 'Esa sonrisa sutil y esa mirada cercana con la que te ves increíble incluso en un día cualquiera de trabajo.'
    }
  ];

  const TRIVIA = [
    {
      question: '¿Cuál fue nuestro mes récord en mensajes?',
      options: [
        'Septiembre (cuando empezamos)',
        'Octubre (noches de Plato)',
        'Noviembre (9,370 mensajes)'
      ],
      correct: 2,
      feedbackCorrect: 'Exacto. En noviembre rompimos todos los récords, incluyendo 2,929 mensajes en una sola semana.',
      feedbackWrong: 'Casi. Fue noviembre, con 9,370 mensajes en total y 2,929 en una sola semana.'
    },
    {
      question: '¿Cuántas videonotas icónicas me enviaste en estos meses?',
      options: [
        '42 videonotas',
        '185 videonotas',
        '95 videonotas'
      ],
      correct: 1,
      feedbackCorrect: 'Correcto: 185 videonotas. Y cada vez que llegaban varias seguidas, me alegrabas el día.',
      feedbackWrong: 'Fueron nada menos que 185 videonotas, y todas valieron oro.'
    },
    {
      question: 'Cuando llegaba la noche, ¿cuál era nuestro clásico dilema?',
      options: [
        '¿Serie, película o partida de Plato?',
        '¿Salir a correr a las 10 PM?',
        '¿Dormir temprano a las 8 PM?'
      ],
      correct: 0,
      feedbackCorrect: 'Obvio. Entre series, películas y partidas de Pool o Ludo en Plato siempre encontrábamos plan.',
      feedbackWrong: 'Nuestro clásico siempre fue elegir entre ver serie, película o echarnos unas partidas en Plato.'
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
  let statsAnimated = false;
  let finalFireworksFired = false;

  // Music State — starts randomly
  let ytPlayer = null;
  let ytReady = false;
  let currentTrackIndex = Math.floor(Math.random() * TRACKS.length);
  let lastBlockIndex = null;
  let isPlaying = false;
  let userPaused = false;
  let pendingPlay = true;
  let unlockedAudio = false;

  // Interactive decks state
  let ritualIndex = 0;
  let polaroidIndex = 0;
  let packOpened = false;

  // Puzzle State
  let puzzleOrder = [];
  let selectedTilePos = null;
  let puzzleMoves = 0;
  let puzzleSolved = false;

  // Trivia State
  let triviaIndex = 0;
  let triviaScore = 0;
  let triviaAnswered = false;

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

  // Slide 2 celebrate
  const celebrateNumbersBtn = document.getElementById('celebrate-numbers-btn');

  // Slide 4 Ritual Deck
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

  // Trivia DOM
  const triviaStep = document.getElementById('trivia-step');
  const triviaScorePill = document.getElementById('trivia-score-pill');
  const triviaQuestion = document.getElementById('trivia-question');
  const triviaOptions = document.getElementById('trivia-options');
  const triviaFeedback = document.getElementById('trivia-feedback');
  const triviaNextBtn = document.getElementById('trivia-next-btn');
  const triviaRetryBtn = document.getElementById('trivia-retry-btn');

  // Letter & Final DOM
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
  const gotoLetterBtn = document.getElementById('goto-letter-btn');

  /* ========================================================================
     1. CONFETTI & FIREWORKS FX ENGINE (#fx-canvas)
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

      // Update & draw 3D tumbling confetti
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

        if (p.life >= p.maxLife || p.y > fxH + 30) {
          confettiParticles.splice(i, 1);
        }
      }

      // Update & draw firework rockets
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

      // Update & draw firework sparks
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

        if (s.life >= s.maxLife) {
          fireworkSparks.splice(i, 1);
        }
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

  function burstSparks(x, y, count = 22) {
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

    const segs = progressTrack.querySelectorAll('.progress-seg');
    segs.forEach((seg, i) => {
      seg.classList.toggle('done', i < currentSlide);
      seg.classList.toggle('active', i === currentSlide);
    });

    const numStr = String(currentSlide + 1).padStart(2, '0');
    const totStr = String(totalSlides).padStart(2, '0');
    slideCounter.textContent = `${numStr}/${totStr}`;

    prevSlideBtn.disabled = currentSlide === 0;
    nextSlideBtn.disabled = currentSlide === totalSlides - 1;

    if (ambientBg) ambientBg.setAttribute('data-theme', String(currentSlide));

    if (!isInitial && typeof spawnShootingStar === 'function') {
      spawnShootingStar();
    }

    // Sync block music & chip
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

    if (currentSlide === 1 && !statsAnimated) {
      statsAnimated = true;
      animateCounters();
    }

    if (currentSlide === 10 && !finalFireworksFired) {
      finalFireworksFired = true;
      launchFireworks(4);
    }

    closeMusicDrawer();
  }

  function animateCounters() {
    document.querySelectorAll('[data-count]').forEach((el) => {
      const target = parseInt(el.getAttribute('data-count'), 10);
      const duration = 1100;
      const startTime = performance.now();
      function tick(now) {
        const p = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased).toLocaleString('es-ES');
        if (p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }

  prevSlideBtn.addEventListener('click', () => goToSlide(currentSlide - 1));
  nextSlideBtn.addEventListener('click', () => goToSlide(currentSlide + 1));
  restartBtn.addEventListener('click', () => {
    resetSlideUnlock();
    goToSlide(0);
  });
  gotoLetterBtn.addEventListener('click', () => goToSlide(9));

  celebrateNumbersBtn.addEventListener('click', () => {
    const rect = celebrateNumbersBtn.getBoundingClientRect();
    fireConfetti(rect.left + rect.width / 2, rect.top, 65);
    launchFireworks(3);
  });

  fireworksBtn.addEventListener('click', () => {
    launchFireworks(5);
    fireConfetti(fxW * 0.5, fxH * 0.65, 80);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') goToSlide(currentSlide + 1);
    if (e.key === 'ArrowLeft') goToSlide(currentSlide - 1);
  });

  // Slide-level horizontal swipe (ignored when interacting with draggable controls)
  let touchStartX = 0;
  let touchStartY = 0;
  let ignoreSlideSwipe = false;

  slidesViewport.addEventListener('touchstart', (e) => {
    const target = e.target;
    ignoreSlideSwipe = Boolean(
      target.closest('#slide-unlock, #ritual-deck, #pack-rip-track, #polaroid-stack, #puzzle-board')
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
      // Single click fallback smoothly slides and unlocks!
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
     5. SLIDE 4 — DRAGGABLE / PUSHABLE RITUAL CARD DECK
     ======================================================================== */
  function renderRitualDeck() {
    ritualDeck.innerHTML = '';
    const total = RITUALS.length;

    // Render back-to-front so top card is last in DOM
    for (let offset = total - 1; offset >= 0; offset--) {
      const idx = (ritualIndex + offset) % total;
      const item = RITUALS[idx];
      const card = document.createElement('article');
      card.className = 'deck-card';

      const scale = 1 - offset * 0.045;
      const ty = offset * 12;
      const rot = offset === 0 ? 0 : (offset % 2 === 1 ? -3.2 : 3.2);
      card.style.transform = `translateY(${ty}px) scale(${scale}) rotate(${rot}deg)`;
      card.style.opacity = offset > 2 ? '0.45' : '1';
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
          <span>ARRASTRA O EMPUJA</span>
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
    ritualCounter.textContent = `${numStr} / 0${total} · Arrastra la tarjeta`;
  }

  ritualPrevBtn.addEventListener('click', () => {
    ritualIndex = (ritualIndex - 1 + RITUALS.length) % RITUALS.length;
    renderRitualDeck();
  });

  ritualNextBtn.addEventListener('click', () => {
    ritualIndex = (ritualIndex + 1) % RITUALS.length;
    renderRitualDeck();
  });

  /* ========================================================================
     6. SLIDE 5 — COLLECTIBLE BOOSTER PACK (RIP-TO-OPEN + 3D FLIP CARDS)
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
          <span class="flip-tap-tag">Tocar para revelar</span>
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
     7. SLIDE 6 — DRAGGABLE POLAROID PHOTO STACK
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

  /* Shared Drag & Flick Physics for Stacked Cards / Polaroids */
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
      const rot = currX * 0.06;
      el.style.transform = `translate(${currX}px, ${currY}px) rotate(${rot}deg)`;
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
     8. YOUTUBE MUSIC ENGINE (RANDOM AUTOPLAY + COVERS + BLOCK SYNC)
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
            <span class="track-row-block">${track.blockLabel}</span>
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
     9. PUZZLE 3x3 + CONFETTI/FIREWORKS REWARD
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
     10. MINI TRIVIA + CONFETTI ON CORRECT ANSWERS
     ======================================================================== */
  function renderTrivia() {
    triviaAnswered = false;
    triviaFeedback.textContent = '';
    triviaNextBtn.hidden = true;
    triviaRetryBtn.hidden = true;

    if (triviaIndex >= TRIVIA.length) {
      triviaStep.textContent = 'COMPLETADO';
      triviaScorePill.textContent = `RESULTADO: ${triviaScore} / ${TRIVIA.length}`;
      triviaQuestion.textContent =
        triviaScore === TRIVIA.length
          ? 'Memoria impecable. Te sabes nuestra historia de principio a fin.'
          : 'Bastante bien. Igual lo importante no son los números, sino haberlos vivido.';
      triviaOptions.innerHTML = '';
      triviaRetryBtn.hidden = false;
      if (triviaScore === TRIVIA.length) launchFireworks(4);
      return;
    }

    const item = TRIVIA[triviaIndex];
    triviaStep.textContent = `PREGUNTA ${triviaIndex + 1} DE ${TRIVIA.length}`;
    triviaScorePill.textContent = `ACIERTOS: ${triviaScore}`;
    triviaQuestion.textContent = item.question;
    triviaOptions.innerHTML = '';

    item.options.forEach((optText, idx) => {
      const btn = document.createElement('button');
      btn.className = 'trivia-opt';
      btn.textContent = optText;
      btn.addEventListener('click', () => handleTriviaAnswer(idx, btn));
      triviaOptions.appendChild(btn);
    });
  }

  function handleTriviaAnswer(selectedIdx, btnEl) {
    if (triviaAnswered) return;
    triviaAnswered = true;

    const item = TRIVIA[triviaIndex];
    const allBtns = Array.from(triviaOptions.querySelectorAll('.trivia-opt'));
    allBtns.forEach((b) => (b.disabled = true));

    if (selectedIdx === item.correct) {
      triviaScore++;
      btnEl.classList.add('correct');
      triviaFeedback.textContent = item.feedbackCorrect;
      const r = btnEl.getBoundingClientRect();
      fireConfetti(r.left + r.width / 2, r.top, 55);
    } else {
      btnEl.classList.add('wrong');
      allBtns[item.correct].classList.add('correct');
      triviaFeedback.textContent = item.feedbackWrong;
    }

    triviaScorePill.textContent = `ACIERTOS: ${triviaScore}`;
    triviaNextBtn.textContent =
      triviaIndex === TRIVIA.length - 1 ? 'Ver resultado' : 'Siguiente pregunta';
    triviaNextBtn.hidden = false;
  }

  triviaNextBtn.addEventListener('click', () => { triviaIndex++; renderTrivia(); });
  triviaRetryBtn.addEventListener('click', () => { triviaIndex = 0; triviaScore = 0; renderTrivia(); });

  /* ========================================================================
     11. INTERACTIVE WAX-SEAL LETTER ("TÓCAME" 12 TAPS + FIREWORKS)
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

  /* ---------- INIT ---------- */
  initCosmos();
  initFXCanvas();
  buildProgressSegments();
  goToSlide(0, true);
  syncMusicUI();
  renderRitualDeck();
  renderCollectibleCards();
  renderPolaroidStack();
  initPuzzle();
  renderTrivia();
  updateLetterSeal();
})();
