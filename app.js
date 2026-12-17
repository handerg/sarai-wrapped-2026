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
      note: 'Porque incluso a través de una pantalla lograste estar presente en cada parte de mi día.'
    },
    {
      id: 'nONFnjR5VFI',
      title: 'WO OH OH',
      artist: 'Omar Courtz & Roa',
      note: 'Tiene esa vibra nocturna que me devuelve directo a nuestras conversaciones hasta tarde.'
    },
    {
      id: 'IbE7peGTpmc',
      title: "Hecha Pa' Mí",
      artist: 'Grupo Frontera',
      note: 'Sin rodeos: la escucho y no hay forma de que no piense en ti.'
    }
  ];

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

  // Music State
  let ytPlayer = null;
  let ytReady = false;
  let currentTrackIndex = 0;
  let isPlaying = false;
  let pendingPlay = false;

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

  // Music DOM
  const musicPillWrap = document.querySelector('.music-pill-wrap');
  const musicPill = document.getElementById('music-pill');
  const pillPlayBtn = document.getElementById('pill-play-btn');
  const pillNextBtn = document.getElementById('pill-next-btn');
  const pillDrawerBtn = document.getElementById('pill-drawer-btn');
  const pillTrackTitle = document.getElementById('pill-track-title');
  const pillTrackArtist = document.getElementById('pill-track-artist');
  const musicDrawer = document.getElementById('music-drawer');
  const drawerList = document.getElementById('drawer-list');

  const vinylDisc = document.getElementById('vinyl-disc');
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

  function goToSlide(index) {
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
    playTrack(currentTrackIndex, true);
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

      // Floating drawer item
      const dBtn = document.createElement('button');
      dBtn.className = `drawer-item${isCurrent ? ' active' : ''}`;
      dBtn.innerHTML = `
        <div>
          <span class="drawer-item-title">${track.title}</span>
          <span class="drawer-item-artist">${track.artist}</span>
        </div>
        <span class="drawer-item-num">0${idx + 1}</span>
      `;
      dBtn.addEventListener('click', () => {
        playTrack(idx, true);
        closeMusicDrawer();
      });
      drawerList.appendChild(dBtn);

      // Soundtrack slide row
      const sBtn = document.createElement('button');
      sBtn.className = `track-row${isCurrent ? ' active' : ''}`;
      sBtn.innerHTML = `
        <div class="track-row-left">
          <span class="track-idx">0${idx + 1}</span>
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
          playTrack(idx, true);
        }
      });
      trackSelectorList.appendChild(sBtn);
    });
  }

  function syncMusicUI() {
    const track = TRACKS[currentTrackIndex];
    pillTrackTitle.textContent = track.title;
    pillTrackArtist.textContent = track.artist;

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
      ytPlayer.pauseVideo();
      isPlaying = false;
    } else {
      ytPlayer.playVideo();
      isPlaying = true;
    }
    syncMusicUI();
  }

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

  // YouTube IFrame API Global Callback
  window.onYouTubeIframeAPIReady = () => {
    ytPlayer = new YT.Player('yt-player', {
      height: '1',
      width: '1',
      videoId: TRACKS[0].id,
      playerVars: {
        autoplay: 0,
        controls: 0,
        playsinline: 1,
        rel: 0,
        modestbranding: 1
      },
      events: {
        onReady: () => {
          ytReady = true;
          if (pendingPlay) {
            pendingPlay = false;
            playTrack(currentTrackIndex, true);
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

  /* ---------- INIT ---------- */
  buildProgressSegments();
  goToSlide(0);
  syncMusicUI();
  selectPhoto(0);
  initPuzzle();
  renderTrivia();
  updateLetterSeal();
})();
