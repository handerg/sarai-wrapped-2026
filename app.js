/* ==========================================================================
   SARAI WRAPPED 2026 — Interactive Controller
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

  // Maps each slide index (0..10) to its musical block (0, 1, or 2)
  const SLIDE_TO_BLOCK = [0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2];

  const PHOTOS = [
    {
      src: 'img/foto-3.jpeg',
      rank: '#1',
      pos: 'center 18%',
      title: 'Elegancia sin esfuerzo',
      caption: 'Ese porte, el contraste del negro con tu cabello rojo y la seguridad con la que te ves aquí. Simplemente espectacular.'
    },
    {
      src: 'img/foto-1.jpeg',
      rank: '#2',
      pos: 'center 32%',
      title: 'Todas mis debilidades en una foto',
      caption: 'Tus ojos café, ese delineado perfecto, tus lentes, el collar con la S y el tono de tu cabello. Imposible no guardarla.'
    },
    {
      src: 'img/foto-2.jpeg',
      rank: '#3',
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

  // Music State — starts on a random song automatically
  let ytPlayer = null;
  let ytReady = false;
  let currentTrackIndex = Math.floor(Math.random() * TRACKS.length);
  let lastBlockIndex = null;
  let isPlaying = false;
  let userPaused = false;
  let pendingPlay = true;
  let unlockedAudio = false;

  // Puzzle State
  let puzzleOrder = [];
  let selectedTilePos = null;
  let puzzleMoves = 0;
  let puzzleSolved = false;

  // Trivia State
  let triviaIndex = 0;
  let triviaScore = 0;
  let triviaAnswered = false;

  // Letter Minigame State
  const REQUIRED_TAPS = 12;
  let letterTaps = 0;

  /* ---------- DOM ELEMENTS ---------- */
  const progressTrack = document.getElementById('progress-track');
  const slideCounter = document.getElementById('slide-counter');
  const prevSlideBtn = document.getElementById('prev-slide-btn');
  const nextSlideBtn = document.getElementById('next-slide-btn');
  const startBtn = document.getElementById('start-btn');
  const restartBtn = document.getElementById('restart-btn');
  const gotoLetterBtn = document.getElementById('goto-letter-btn');
  const slidesViewport = document.getElementById('slides-viewport');

  // Music & Theme DOM
  const ambientBg = document.getElementById('ambient-bg');
  const cosmosCanvas = document.getElementById('cosmos-canvas');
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

  // Gallery DOM
  const photoTabs = Array.from(document.querySelectorAll('.photo-tab'));
  const galleryImg = document.getElementById('gallery-img');
  const galleryRank = document.getElementById('gallery-rank');
  const galleryTitle = document.getElementById('gallery-title');
  const galleryCaption = document.getElementById('gallery-caption');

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

  // Letter DOM
  const envelopeStage = document.getElementById('envelope-stage');
  const envelopeTrigger = document.getElementById('envelope-trigger');
  const sealRingFill = document.getElementById('seal-ring-fill');
  const waxSeal = document.getElementById('wax-seal');
  const envelopePrompt = document.getElementById('envelope-prompt');
  const tapCounter = document.getElementById('tap-counter');
  const letterPaper = document.getElementById('letter-paper');
  const resealBtn = document.getElementById('reseal-btn');

  /* ========================================================================
     1. SLIDE NAVIGATION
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
    slideCounter.textContent = `${numStr} / ${totStr}`;

    prevSlideBtn.disabled = currentSlide === 0;
    nextSlideBtn.disabled = currentSlide === totalSlides - 1;

    // Update dynamic per-slide atmospheric background
    if (ambientBg) {
      ambientBg.setAttribute('data-theme', String(currentSlide));
    }

    // Trigger a graceful shooting star on slide change
    if (!isInitial && typeof spawnShootingStar === 'function') {
      spawnShootingStar();
    }

    // Sync block song when transitioning between chapters (after initial random cover song)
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

    closeMusicDrawer();
  }

  function animateCounters() {
    const els = document.querySelectorAll('[data-count]');
    els.forEach((el) => {
      const target = parseInt(el.getAttribute('data-count'), 10);
      const duration = 1150;
      const startTime = performance.now();

      function tick(now) {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const val = Math.round(target * eased);
        el.textContent = val.toLocaleString('es-ES');
        if (progress < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }

  prevSlideBtn.addEventListener('click', () => goToSlide(currentSlide - 1));
  nextSlideBtn.addEventListener('click', () => goToSlide(currentSlide + 1));

  startBtn.addEventListener('click', () => {
    userPaused = false;
    if (!isPlaying) {
      playTrack(currentTrackIndex, true);
    }
    goToSlide(1);
  });

  restartBtn.addEventListener('click', () => goToSlide(0));
  gotoLetterBtn.addEventListener('click', () => goToSlide(9));

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') goToSlide(currentSlide + 1);
    if (e.key === 'ArrowLeft') goToSlide(currentSlide - 1);
  });

  // Touch horizontal swipe navigation
  let touchStartX = 0;
  let touchStartY = 0;
  slidesViewport.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].clientX;
    touchStartY = e.changedTouches[0].clientY;
  }, { passive: true });

  slidesViewport.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    const dy = e.changedTouches[0].clientY - touchStartY;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx < 0) goToSlide(currentSlide + 1);
      else goToSlide(currentSlide - 1);
    }
  }, { passive: true });

  /* ========================================================================
     2. YOUTUBE MUSIC CONTROLLER (3 SONGS, SWITCHABLE ANYWHERE)
     ======================================================================== */
  if (window.location.protocol === 'file:') {
    ytFallbackNote.hidden = false;
  }

  function renderMusicLists() {
    drawerList.innerHTML = '';
    trackSelectorList.innerHTML = '';

    TRACKS.forEach((track, idx) => {
      const isCurrent = idx === currentTrackIndex;

      // Floating drawer item with album cover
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

      // Soundtrack slide row with album cover & block label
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

  // Seamless first-interaction audio unlock if browser blocked unmuted autoplay
  function unlockAudioOnGesture() {
    if (unlockedAudio) return;
    unlockedAudio = true;
    if (!userPaused && ytReady && ytPlayer) {
      ytPlayer.unMute();
      if (!isPlaying) {
        ytPlayer.playVideo();
      }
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

  pillPlayBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    togglePlay();
  });

  pillNextBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    playTrack(currentTrackIndex + 1, true);
  });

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
  stPrevBtn.addEventListener('click', () => playTrack(currentTrackIndex - 1, true));
  stNextBtn.addEventListener('click', () => playTrack(currentTrackIndex + 1, true));

  // YouTube IFrame API Global Callback — attempts immediate random autoplay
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
     3. TOP 3 PHOTOS GALLERY
     ======================================================================== */
  function selectPhoto(index) {
    const p = PHOTOS[index];
    photoTabs.forEach((tab, i) => {
      const active = i === index;
      tab.classList.toggle('active', active);
      tab.setAttribute('aria-selected', String(active));
    });

    galleryImg.classList.add('fading');
    setTimeout(() => {
      galleryImg.src = p.src;
      galleryImg.style.objectPosition = p.pos;
      galleryRank.textContent = p.rank;
      galleryTitle.textContent = p.title;
      galleryCaption.textContent = p.caption;
      galleryImg.classList.remove('fading');
    }, 180);
  }

  photoTabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => selectPhoto(idx));
  });

  /* ========================================================================
     4. PUZZLE 1 — 3x3 PHOTO TILE-SWAP
     ======================================================================== */
  function initPuzzle() {
    puzzleOrder = [0, 1, 2, 3, 4, 5, 6, 7, 8];
    // Shuffle until clearly unsorted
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

    // Swap pieces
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
  });

  /* ========================================================================
     5. PUZZLE 2 — MEMORY TRIVIA
     ======================================================================== */
  function renderTrivia() {
    triviaAnswered = false;
    triviaFeedback.textContent = '';
    triviaNextBtn.hidden = true;
    triviaRetryBtn.hidden = true;

    if (triviaIndex >= TRIVIA.length) {
      triviaStep.textContent = 'COMPLETADO';
      triviaScorePill.textContent = `Resultado: ${triviaScore} / ${TRIVIA.length}`;
      triviaQuestion.textContent =
        triviaScore === TRIVIA.length
          ? 'Memoria impecable. Te sabes nuestra historia de principio a fin.'
          : 'Bastante bien. Igual lo importante no son los números, sino haberlos vivido.';
      triviaOptions.innerHTML = '';
      triviaRetryBtn.hidden = false;
      return;
    }

    const item = TRIVIA[triviaIndex];
    triviaStep.textContent = `PREGUNTA ${triviaIndex + 1} DE ${TRIVIA.length}`;
    triviaScorePill.textContent = `Aciertos: ${triviaScore}`;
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
    } else {
      btnEl.classList.add('wrong');
      allBtns[item.correct].classList.add('correct');
      triviaFeedback.textContent = item.feedbackWrong;
    }

    triviaScorePill.textContent = `Aciertos: ${triviaScore}`;
    triviaNextBtn.textContent =
      triviaIndex === TRIVIA.length - 1 ? 'Ver resultado' : 'Siguiente pregunta';
    triviaNextBtn.hidden = false;
  }

  triviaNextBtn.addEventListener('click', () => {
    triviaIndex++;
    renderTrivia();
  });

  triviaRetryBtn.addEventListener('click', () => {
    triviaIndex = 0;
    triviaScore = 0;
    renderTrivia();
  });

  /* ========================================================================
     6. INTERACTIVE LETTER MINIGAME ("TÓCAME" 12 TAPS)
     ======================================================================== */
  const RING_CIRCUMFERENCE = 326.7;

  function updateLetterSeal() {
    const ratio = Math.min(letterTaps / REQUIRED_TAPS, 1);
    const offset = RING_CIRCUMFERENCE * (1 - ratio);
    sealRingFill.style.strokeDashoffset = String(offset);

    const promptIdx = Math.min(letterTaps, LETTER_PROMPTS.length - 1);
    envelopePrompt.textContent = LETTER_PROMPTS[promptIdx];
    tapCounter.textContent = `${letterTaps} / ${REQUIRED_TAPS} toques`;

    waxSeal.classList.toggle('cracked-1', letterTaps >= 4 && letterTaps < 8);
    waxSeal.classList.toggle('cracked-2', letterTaps >= 8);
  }

  envelopeTrigger.addEventListener('click', () => {
    if (letterTaps >= REQUIRED_TAPS) return;

    letterTaps++;
    updateLetterSeal();

    // Tactile shake animation
    envelopeTrigger.classList.remove('shake');
    void envelopeTrigger.offsetWidth;
    envelopeTrigger.classList.add('shake');

    if (letterTaps >= REQUIRED_TAPS) {
      setTimeout(() => {
        envelopeStage.hidden = true;
        letterPaper.hidden = false;
      }, 320);
    }
  });

  resealBtn.addEventListener('click', () => {
    letterTaps = 0;
    updateLetterSeal();
    letterPaper.hidden = true;
    envelopeStage.hidden = false;
  });

  /* ========================================================================
     7. COSMOS CANVAS — TWINKLING STARS & SHOOTING STARS (ESTRELLAS FUGACES)
     ======================================================================== */
  let spawnShootingStar = null;

  function initCosmos() {
    if (!cosmosCanvas) return;
    const ctx = cosmosCanvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    const stars = [];
    const shooters = [];

    const STAR_COLORS = [
      '247, 241, 235',
      '216, 184, 146',
      '224, 150, 165'
    ];

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      cosmosCanvas.width = Math.floor(width * dpr);
      cosmosCanvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      stars.length = 0;
      const count = Math.min(95, Math.max(55, Math.floor((width * height) / 14000)));
      for (let i = 0; i < count; i++) {
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: Math.random() * 1.35 + 0.35,
          vx: (Math.random() - 0.5) * 0.09,
          vy: (Math.random() - 0.5) * 0.06,
          baseAlpha: Math.random() * 0.45 + 0.18,
          phase: Math.random() * Math.PI * 2,
          twinkleSpeed: Math.random() * 0.02 + 0.008,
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
      const speed = 7 + Math.random() * 6;

      shooters.push({
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        len: 75 + Math.random() * 95,
        life: 0,
        maxLife: 44 + Math.random() * 28,
        tint: Math.random() > 0.35 ? '247, 241, 235' : '216, 184, 146'
      });
    };

    let nextShooterDelay = 1200;
    let lastTime = performance.now();

    function frame(now) {
      const dt = Math.min(now - lastTime, 50);
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      // Draw drifting twinkling stars
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        s.x += s.vx;
        s.y += s.vy;
        s.phase += s.twinkleSpeed;

        if (s.x < -5) s.x = width + 5;
        if (s.x > width + 5) s.x = -5;
        if (s.y < -5) s.y = height + 5;
        if (s.y > height + 5) s.y = -5;

        const alpha = s.baseAlpha + Math.sin(s.phase) * 0.2;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${s.color}, ${Math.max(0.05, alpha).toFixed(3)})`;
        ctx.fill();
      }

      // Spawn periodic shooting stars
      nextShooterDelay -= dt;
      if (nextShooterDelay <= 0) {
        spawnShootingStar();
        nextShooterDelay = 2000 + Math.random() * 2600;
      }

      // Draw & update shooting stars
      for (let i = shooters.length - 1; i >= 0; i--) {
        const sh = shooters[i];
        sh.x += sh.vx;
        sh.y += sh.vy;
        sh.life++;

        const progress = sh.life / sh.maxLife;
        const opacity = progress < 0.2
          ? progress / 0.2
          : Math.max(0, 1 - (progress - 0.2) / 0.8);

        const speedMag = Math.hypot(sh.vx, sh.vy) || 1;
        const tailX = sh.x - (sh.vx / speedMag) * sh.len;
        const tailY = sh.y - (sh.vy / speedMag) * sh.len;

        const grad = ctx.createLinearGradient(sh.x, sh.y, tailX, tailY);
        grad.addColorStop(0, `rgba(${sh.tint}, ${(opacity * 0.92).toFixed(3)})`);
        grad.addColorStop(0.35, `rgba(196, 39, 68, ${(opacity * 0.45).toFixed(3)})`);
        grad.addColorStop(1, 'rgba(196, 39, 68, 0)');

        ctx.beginPath();
        ctx.moveTo(sh.x, sh.y);
        ctx.lineTo(tailX, tailY);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.6;
        ctx.lineCap = 'round';
        ctx.stroke();

        // Crisp star head glow
        ctx.beginPath();
        ctx.arc(sh.x, sh.y, 2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 250, 245, ${(opacity * 0.95).toFixed(3)})`;
        ctx.fill();

        if (sh.life >= sh.maxLife) {
          shooters.splice(i, 1);
        }
      }

      requestAnimationFrame(frame);
    }

    resize();
    window.addEventListener('resize', resize);
    requestAnimationFrame(frame);
  }

  /* ---------- INIT ---------- */
  initCosmos();
  buildProgressSegments();
  goToSlide(0, true);
  syncMusicUI();
  selectPhoto(0);
  initPuzzle();
  renderTrivia();
  updateLetterSeal();
})();
