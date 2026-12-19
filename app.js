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
      note: 'Presente en mi día incluso a través de una pantalla.',
      lyrics: [
        { t: 0, text: 'Online · Aribela' },
        { t: 9, text: 'No quiero otra, otra noche sola' },
        { t: 13.5, text: 'Y en repeat la rola que me recuerda a ti' },
        { t: 18, text: 'A sesenta mil millas ahora' },
        { t: 22.5, text: 'Online 24 horas, en Discord me amanecí' },
        { t: 27, text: "24/7 online para ti, pa' ti, pa' ti" },
        { t: 32, text: '24/7 online para ti, para ti' },
        { t: 37, text: "Tu cadena 'el santo hace match con mis jeans" },
        { t: 42, text: '24/7 online para ti, para ti' },
        { t: 48, text: 'No quiero otra, otra noche sola' },
        { t: 53, text: 'Y en repeat la rola que me recuerda a ti' },
        { t: 58, text: 'Online 24 horas, en Discord me amanecí' },
        { t: 63, text: '24/7 online para ti, para ti' },
        { t: 70, text: 'Bebé, promesa pinky, tú y yo parecemos arte' },
        { t: 78, text: 'Dame de esos besos, tu dreamgirl de los 60s' },
        { t: 88, text: 'Por ti me voy sin escala hasta Japón' },
        { t: 98, text: 'No quiero otra, otra noche sola' },
        { t: 103, text: 'Y en repeat la rola que me recuerda a ti' },
        { t: 108, text: 'Online 24 horas, en Discord me amanecí' },
        { t: 114, text: '24/7 online para ti, para ti' },
        { t: 126, text: 'El corazón late down beat' },
        { t: 134, text: 'Llega la alerta en Discord like bip-bip' },
        { t: 144, text: 'No quiero otra, otra noche sola' },
        { t: 150, text: 'Y en repeat la rola que me recuerda a ti' },
        { t: 156, text: '24/7 online para ti, para ti' }
      ]
    },
    {
      id: 'nONFnjR5VFI',
      title: 'WO OH OH',
      artist: 'Omar Courtz & Roa',
      cover: 'https://i.ytimg.com/vi/nONFnjR5VFI/hqdefault.jpg',
      note: 'Vibra nocturna directo a nuestras conversaciones.',
      lyrics: [
        { t: 0, text: 'WO OH OH · Omar Courtz & Roa' },
        { t: 1.9, text: 'Pero yo estoy con ella y tú estás con él' },
        { t: 5.3, text: 'Sabiendo que yo siempre te voy a querer' },
        { t: 9.7, text: 'Si tú lo dejas, yo la dejo' },
        { t: 14.1, text: 'Yeah, si tú lo dejas, yo la dejo' },
        { t: 19.4, text: 'Mami, contigo se siente cabrón, no me pasa con cualquiera' },
        { t: 23.8, text: 'Me tienes aquí hablando con Dios, pidiéndole que pa\' mí seas' },
        { t: 28.1, text: 'Por las noches mi alma sale a buscarte' },
        { t: 31.4, text: 'Aquí estoy llamando pa\' preguntarte' },
        { t: 35.2, text: 'Y dime, ma, ¿cuándo nos vemos otra vez?' },
        { t: 41.5, text: 'Si es por mí, no te suelto jamás' },
        { t: 46.3, text: '¿Cuándo nos vemos? Dime que ya quiero' },
        { t: 51.8, text: 'Hacerte de to-oh-oh-oh, oh-oh-oh' },
        { t: 56.7, text: 'Te como de almuerzo y de cena, tú eres mi nena' },
        { t: 59.8, text: 'El mundo atrás se queda y nosotros' },
        { t: 64.6, text: 'Nadie está mirando, y mientras el mundo está girando, tú y yo' },
        { t: 69.5, text: 'Woh-oh-oh-oh, woh-oh-oh-oh' },
        { t: 75.5, text: 'Qué mucho peleamos, yo creo que ya nos amamos' },
        { t: 81.2, text: 'Tú y yo solos en mi cuarto, y el mundo no está girando' },
        { t: 86.0, text: 'Tú hueles al amor de mi vida, de esos que ya quedan pocos' },
        { t: 90.0, text: 'Mami, tú eres la elegida, estamos unidos por el hilo rojo' },
        { t: 94.1, text: 'Siento que abro el portal cuando de frente te miro a los ojos' },
        { t: 98.3, text: 'Escribiéndote canciones, Almighty con el pelo rojo' },
        { t: 102.2, text: 'Baby, tú me tienes envuelto, oh-oh' },
        { t: 105.8, text: 'Coge mi corazón, te lo presto, tú eres la fantasía de mi cuento' },
        { t: 110.2, text: 'Y yo estoy con ella, y tú estás con él' },
        { t: 113.7, text: 'Una carita de diosa, un ángel mujer' },
        { t: 118.1, text: 'Tú eres mi nena, mi nena, mi nena' },
        { t: 122.5, text: 'Como en el 2000, Baby Rasta — yo Bieber y tú Selena' },
        { t: 127.0, text: 'Aunque estés con alguien, yo soy tu fantasma' },
        { t: 136.0, text: 'Nadie está mirando, y mientras el mundo está girando, tú y yo' },
        { t: 145.0, text: 'Woh-oh-oh-oh, woh-oh-oh-oh' },
        { t: 156.0, text: 'Tú y yo solos, y el mundo no está girando' },
        { t: 170.0, text: 'Tú eres mi nena, mi nena, mi nena' }
      ]
    },
    {
      id: 'IbE7peGTpmc',
      title: "Hecha Pa' Mí",
      artist: 'Grupo Frontera',
      cover: 'https://i.ytimg.com/vi/IbE7peGTpmc/hqdefault.jpg',
      note: 'Suena y no hay forma de no pensar en ti.',
      lyrics: [
        { t: 0, text: "Hecha Pa' Mí · Grupo Frontera" },
        { t: 10.1, text: 'Quiero darle las gracias a tu mamá y a tu papá' },
        { t: 14.2, text: 'Por darle la vida al amor de mi vida' },
        { t: 17.6, text: 'Obvio que hablo de ti' },
        { t: 20.1, text: 'La que me hace feliz' },
        { t: 21.8, text: 'Puede que yo no sea perfecto, pero por ti lo intento' },
        { t: 26.5, text: 'De esos ojitos bellos quiero ser el dueño' },
        { t: 30.8, text: 'Hasta que mi tiempo se acabe' },
        { t: 33.4, text: "Mija, voy a cuidarte pa' que nada te pase" },
        { t: 37.0, text: "Porque has de saber que yo estoy hecho pa' ti" },
        { t: 41.2, text: "Has de saber que tú estás hecha pa' mí, pa' mí, pa' mí" },
        { t: 45.9, text: 'Así, a la medida, ¿dónde andabas perdida?' },
        { t: 50.1, text: 'Al amor y a ti los conocí el mismo día' },
        { t: 54.1, text: "Porque has de saber que yo estoy hecho pa' ti" },
        { t: 58.3, text: "Has de saber que tú estás hecha pa' mí, pa' mí, pa' mí" },
        { t: 63.0, text: 'Así, a la medida, ¿dónde andabas perdida?' },
        { t: 67.1, text: 'Le doy gracias a Dios porque me mandó lo que tanto pedía' },
        { t: 72.5, text: '¡Esto es Grupo Frontera!' },
        { t: 81.0, text: 'Todo de mí te pertenece' },
        { t: 85.1, text: 'Al año soy tuyo nomás doce meses' },
        { t: 89.0, text: 'Y es que tú me enloqueces' },
        { t: 91.7, text: 'Teniéndote a ti, está cabrón que me estrese' },
        { t: 95.4, text: 'Puede que yo no sea perfecto, pero por ti lo intento' },
        { t: 100.1, text: 'De esos ojitos bellos quiero ser el dueño' },
        { t: 104.4, text: 'Hasta que mi tiempo se acabe' },
        { t: 107.0, text: "Mija, voy a cuidarte pa' que nada te pase" },
        { t: 110.6, text: "Porque has de saber que yo estoy hecho pa' ti" },
        { t: 114.8, text: "Has de saber que tú estás hecha pa' mí, pa' mí, pa' mí" },
        { t: 119.5, text: 'Así, a la medida, ¿dónde andabas perdida?' },
        { t: 123.7, text: 'Al amor y a ti los conocí el mismo día' },
        { t: 128.0, text: "Porque has de saber que yo estoy hecho pa' ti" },
        { t: 132.2, text: "Has de saber que tú estás hecha pa' mí, pa' mí, pa' mí" },
        { t: 137.0, text: 'Así, a la medida, ¿dónde andabas perdida?' },
        { t: 141.2, text: 'Le doy gracias a Dios porque me mandó lo que tanto pedía' }
      ]
    }
  ];

  // 14 slides mapped cleanly to the 3 songs
  const SLIDE_TO_BLOCK = [0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 2, 2, 2, 2];

  const CHAPTER_TITLES = [
    'Portada · Navidad \'26',
    'El Comienzo · 29 Ago',
    'El Patio · 29 Oct',
    'Noviembre y Te quiero',
    'Un Café Contigo',
    'Nuestra Constelación',
    'Nuestros Planes',
    'Top 4 que me encantan',
    'Top 3 Fotos',
    'Tu Canción · WO OH OH',
    'Soundtrack',
    'Juego de Memoria',
    'Tu Arbolito de Navidad',
    'La Carta Secreta'
  ];

  const PATIO_PHOTOS = [
    'img/patio-fachada.jpeg',
    'img/patio-noches.jpeg',
    'img/patio-mesa.jpeg',
    'img/patio-pollo.jpeg'
  ];

  const CAFE_MEMORIES = [
    {
      src: 'img/cafe-mensajes.jpeg',
      stamp: '01 / 04',
      tag: 'LA INVITACIÓN',
      title: 'Tu iniciativa',
      text: 'No me esperaba para nada que tomaras la iniciativa conmigo. Te lo agradezco de verdad, porque me gustó la idea de sentir que piensas en mí.',
      isChat: true,
      pos: 'center center'
    },
    {
      src: 'img/cafe-marron.jpeg',
      stamp: '02 / 04',
      tag: 'CUANDO TE VI',
      title: 'Me derretí',
      text: 'No sabes las ganas que tenía de verte. Cuando te busqué con la mirada y te vi me derretí en serio… no sé qué causas en mí que me tienes tragado de usted. Esos abrazos tuyos son los que me llenan la batería <3',
      isChat: false,
      pos: 'center 20%'
    },
    {
      src: 'img/cafe-tazas.jpeg',
      stamp: '03 / 04',
      tag: 'LOS CAFÉS',
      title: 'El cafecito',
      text: 'Por fin se dio el cafecito, recuperamos el hogar.',
      isChat: false,
      pos: 'center 56%'
    },
    {
      src: 'img/cafe-carro.jpeg',
      stamp: '04 / 04',
      tag: 'EN EL CARRO',
      title: 'Contigo',
      text: 'Ir a tu lado en ese carro después del café fue de esos ratos sencillos que uno quisiera repetir mil veces. Es en esos momentos donde me gustaría que el carro no tuviera un acelerador y poder disfrutar un poco más el momento.',
      isChat: false,
      pos: 'center 42%'
    }
  ];

  // Sampled calligraphic S curve in normalized [-0.5..0.5] square space (preserves exact S proportions on every screen)
  const S_BEZIER_SEGS = [
    [[0.26, -0.34], [0.22, -0.46], [0.08, -0.49], [-0.05, -0.46]],
    [[-0.05, -0.46], [-0.22, -0.42], [-0.29, -0.30], [-0.27, -0.17]],
    [[-0.27, -0.17], [-0.25, -0.06], [-0.14, -0.02], [0.0, 0.0]],
    [[0.0, 0.0], [0.16, 0.03], [0.29, 0.09], [0.28, 0.22]],
    [[0.28, 0.22], [0.27, 0.37], [0.13, 0.47], [-0.04, 0.46]],
    [[-0.04, 0.46], [-0.18, 0.45], [-0.27, 0.38], [-0.28, 0.28]]
  ];

  function buildSCurveSamples(stepsPerSeg = 22) {
    const pts = [];
    S_BEZIER_SEGS.forEach((seg, sIdx) => {
      const [p0, p1, p2, p3] = seg;
      const startI = sIdx === 0 ? 0 : 1;
      for (let i = startI; i <= stepsPerSeg; i++) {
        const t = i / stepsPerSeg;
        const mt = 1 - t;
        const x = mt * mt * mt * p0[0] + 3 * mt * mt * t * p1[0] + 3 * mt * t * t * p2[0] + t * t * t * p3[0];
        const y = mt * mt * mt * p0[1] + 3 * mt * mt * t * p1[1] + 3 * mt * t * t * p2[1] + t * t * t * p3[1];
        pts.push({ x, y });
      }
    });
    return pts;
  }

  const S_CURVE_PTS = buildSCurveSamples(22);

  const CONSTELLATION_STARS = [
    { frac: 0.02, date: '29 DE AGOSTO', text: 'El día en que un simple "Hola ;)" cambió por completo mi año.' },
    { frac: 0.28, date: '29 DE OCTUBRE · EL PATIO', text: 'Los nervios más bonitos que he sentido antes de una salida.' },
    { frac: 0.50, date: '12 DE NOVIEMBRE · 10:28 PM', text: 'La noche en que ya no me pude guardar el primer "Te quiero".' },
    { frac: 0.72, date: 'UN CAFÉ CONTIGO', text: 'El día que tomaste la iniciativa y me dejaste sin palabras.' },
    { frac: 0.98, date: 'NAVIDAD 2026', text: 'Cinco estrellas en el año. Todas forman tu inicial.' }
  ];

  const PLANS = [
    {
      num: '01 / 03',
      tag: 'PLAN NOCTURNO',
      title: 'Series hasta tarde',
      text: 'Ese "¿vemos otro capítulo?" cuando ya era madrugada y ninguno quería despedirse.',
      icon: '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"></rect><line x1="7" y1="2" x2="7" y2="22"></line><line x1="17" y1="2" x2="17" y2="22"></line><line x1="2" y1="12" x2="22" y2="12"></line></svg>'
    },
    {
      num: '02 / 03',
      tag: 'CINE A DISTANCIA',
      title: 'Películas',
      text: 'Elegir cualquier película a última hora como excusa perfecta para quedarnos conectados.',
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
      text: 'Cada vez que veo un cabello rojo por la calle, volteo enseguida a ver si eres tú.'
    },
    {
      code: 'CARTA 02',
      rarity: 'INOLVIDABLE',
      title: 'Tu risa',
      text: 'Tiene ese efecto inmediato de arreglarme el día sin siquiera intentarlo.'
    },
    {
      code: 'CARTA 03',
      rarity: 'HIPNÓTICA',
      title: 'Tus ojos café',
      text: 'Ese tono café que, te lo digo en serio, me quita el sueño.'
    },
    {
      code: 'CARTA 04',
      rarity: 'ÚNICA',
      title: 'Completamente tú',
      text: 'Y a mí me volvió loco tu forma de ser… — Los Auténticos Decadentes',
      playLoco: true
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

  // Music State — Hecha Pa' Mí plays throughout; saves exact timestamp when interrupted!
  const DEFAULT_TRACK_INDEX = 2; // Hecha Pa' Mí — Grupo Frontera
  let ytPlayer = null;
  let ytReady = false;
  let currentTrackIndex = DEFAULT_TRACK_INDEX;
  let loadedVideoId = TRACKS[DEFAULT_TRACK_INDEX].id;
  let savedMainTrackTime = 0;
  let pendingSeekAfterLoad = null;
  let manualTrackSelected = false;
  let renderedLyricsTrackIdx = -1;
  let activeLyricIdx = -1;
  let hifiRafId = null;
  let isPlaying = false;
  let userPaused = false;
  let pendingPlay = true;
  let pendingStartSeconds = null;
  let unlockedAudio = false;

  // Interactive sections state
  let patioIndex = 0;
  let cafeIndex = 0;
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
  const cursorSpotlight = document.getElementById('cursor-spotlight');
  const cosmosCanvas = document.getElementById('cosmos-canvas');
  const fxCanvas = document.getElementById('fx-canvas');
  const progressTrack = document.getElementById('progress-track');
  const horizonProgressFill = document.getElementById('horizon-progress-fill');
  const brandMenuWrap = document.getElementById('brand-menu-wrap');
  const chaptersBtn = document.getElementById('chapters-btn');
  const chaptersDrawer = document.getElementById('chapters-drawer');
  const chaptersList = document.getElementById('chapters-list');
  const slideCounter = document.getElementById('slide-counter');
  const novCountVal = document.getElementById('nov-count-val');
  const prevSlideBtn = document.getElementById('prev-slide-btn');
  const nextSlideBtn = document.getElementById('next-slide-btn');
  const slidesViewport = document.getElementById('slides-viewport');

  // Slide 1 unlock
  const slideUnlock = document.getElementById('slide-unlock');
  const unlockFill = document.getElementById('unlock-fill');
  const unlockLabel = document.getElementById('unlock-label');
  const unlockKnob = document.getElementById('unlock-knob');

  // Slide 2 origin, Slide 3 El Patio swipe deck, Slide 4 Nov Te quiero, Slide 5 Café flip deck & Slide 10 WO OH OH
  const originShot = document.getElementById('origin-shot');
  const originSparkBtn = document.getElementById('origin-spark-btn');
  const patioStack = document.getElementById('patio-stack');
  const patioDots = document.getElementById('patio-dots');
  const patioNextBtn = document.getElementById('patio-next-btn');
  const teQuieroCard = document.getElementById('tequiero-milestone');
  const cafeStack = document.getElementById('cafe-stack');
  const cafeDots = document.getElementById('cafe-dots');
  const cafeFlipBtn = document.getElementById('cafe-flip-btn');
  const cafeNextBtn = document.getElementById('cafe-next-btn');
  const songDiptych = document.getElementById('song-diptych');
  const playWoohohBtn = document.getElementById('play-woohoh-btn');
  const woohohTimeCur = document.getElementById('woohoh-time-cur');
  const woohohBarFill = document.getElementById('woohoh-bar-fill');
  const woohohLyrics = document.getElementById('woohoh-lyrics');
  const woohohPrelude = document.getElementById('woohoh-prelude');
  const wLine1 = document.getElementById('w-line-1');
  const wLine2 = document.getElementById('w-line-2');
  const wLine3 = document.getElementById('w-line-3');
  const wLine4 = document.getElementById('w-line-4');

  // Slide 6 Constellation DOM
  const constellationCanvas = document.getElementById('constellation-canvas');
  const constCounter = document.getElementById('const-counter');
  const constFullOverlay = document.getElementById('const-full-overlay');
  const constFullCanvas = document.getElementById('const-full-canvas');
  const top3Burst = document.getElementById('top3-burst');
  const top3CatBurst = document.getElementById('top3-cat-burst');
  const tb1 = document.getElementById('tb-1');
  const tb2 = document.getElementById('tb-2');
  const tb3 = document.getElementById('tb-3');
  const hkArtBg = document.getElementById('hk-art-bg');
  const hkStack = document.getElementById('hk-stack');
  const hkTop = document.getElementById('hk-top');
  const hkMid = document.getElementById('hk-mid');
  const hkBot = document.getElementById('hk-bot');
  const hkEcho = document.getElementById('hk-echo');
  const smLine1 = document.getElementById('sm-line-1');
  const smLine2 = document.getElementById('sm-line-2');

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
  const vinylTonearm = document.getElementById('vinyl-tonearm');
  const soundWave = document.getElementById('sound-wave');
  const hifiBackdrop = document.getElementById('hifi-backdrop');
  const hifiScrubber = document.getElementById('hifi-scrubber');
  const hifiProgressFill = document.getElementById('hifi-progress-fill');
  const hifiCurTime = document.getElementById('hifi-cur-time');
  const hifiDurTime = document.getElementById('hifi-dur-time');
  const hifiLyricsList = document.getElementById('hifi-lyrics-list');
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

  // Intro, Memory Game & Christmas Tree DOM
  const introCurtain = document.getElementById('intro-curtain');
  const introSkipBtn = document.getElementById('intro-skip-btn');

  const memoryBoard = document.getElementById('memory-board');
  const memoryPairsEl = document.getElementById('memory-pairs');
  const memoryMovesEl = document.getElementById('memory-moves');
  const memoryWhisperEl = document.getElementById('memory-whisper');
  const memoryShuffleBtn = document.getElementById('memory-shuffle-btn');
  const memoryRevealBtn = document.getElementById('memory-reveal-btn');
  const memoryReward = document.getElementById('memory-reward');

  const treeCanvas = document.getElementById('tree-canvas');
  const treeWishCard = document.getElementById('tree-wish-card');
  const treeWishTag = document.getElementById('tree-wish-tag');
  const treeWishText = document.getElementById('tree-wish-text');
  const treeLightBtn = document.getElementById('tree-light-btn');
  const treeLightLabel = document.getElementById('tree-light-label');
  const treeResetBtn = document.getElementById('tree-reset-btn');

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
  const roseTopBar = document.getElementById('rose-top-bar');
  const roseUi = document.getElementById('rose-ui');
  const roseReplayBtn = document.getElementById('rose-replay-btn');
  const roseCloseBtn = document.getElementById('rose-close-btn');
  const fireworksBtnLabel = document.getElementById('fireworks-btn-label');
  const fireworksHint = document.getElementById('fireworks-hint');
  let fireworksClickCount = 0;

  function haptic(pattern = 14) {
    try {
      if (navigator && typeof navigator.vibrate === 'function') {
        navigator.vibrate(pattern);
      }
    } catch (_) {
      /* ignore unsupported devices */
    }
  }

  /* Interactive Ambient Spotlight + 3D Foil Tilt + Snow Wind */
  let snowWindTarget = 0;
  let snowWindCurr = 0;

  function initPointerAtmosphere() {
    let lastTrailTs = 0;
    let prevPtrX = null;
    window.addEventListener('pointermove', (e) => {
      if (cursorSpotlight) {
        cursorSpotlight.style.setProperty('--mx', `${e.clientX}px`);
        cursorSpotlight.style.setProperty('--my', `${e.clientY}px`);
      }
      if (prevPtrX !== null) {
        const dx = e.clientX - prevPtrX;
        snowWindTarget = Math.max(-2.2, Math.min(2.2, dx * 0.06));
      }
      prevPtrX = e.clientX;
      if (e.buttons > 0 && performance.now() - lastTrailTs > 45) {
        lastTrailTs = performance.now();
        burstSparks(e.clientX, e.clientY, 3);
      }
    }, { passive: true });

    if (boosterPack) {
      boosterPack.addEventListener('pointermove', (e) => {
        const r = boosterPack.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height - 0.5;
        boosterPack.style.setProperty('--tilt-x', `${(-ny * 14).toFixed(2)}deg`);
        boosterPack.style.setProperty('--tilt-y', `${(nx * 16).toFixed(2)}deg`);
      });
      boosterPack.addEventListener('pointerleave', () => {
        boosterPack.style.setProperty('--tilt-x', '0deg');
        boosterPack.style.setProperty('--tilt-y', '0deg');
      });
    }
  }

  function animateNovCount() {
    if (!novCountVal) return;
    const target = 9370;
    const dur = 1150;
    const t0 = performance.now();
    function step(now) {
      const p = Math.min(1, (now - t0) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      novCountVal.textContent = Math.round(target * eased).toLocaleString('en-US');
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function closeChaptersDrawer() {
    if (!chaptersDrawer || !brandMenuWrap) return;
    chaptersDrawer.hidden = true;
    brandMenuWrap.classList.remove('open');
  }

  function renderChaptersMenu() {
    if (!chaptersList) return;
    chaptersList.innerHTML = '';
    CHAPTER_TITLES.forEach((title, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `chapter-item${idx === currentSlide ? ' active' : ''}`;
      btn.innerHTML = `
        <span class="chapter-num">${String(idx + 1).padStart(2, '0')}</span>
        <span class="chapter-name">${title}</span>
      `;
      btn.addEventListener('click', () => {
        haptic(10);
        goToSlide(idx);
        closeChaptersDrawer();
      });
      chaptersList.appendChild(btn);
    });
  }

  if (chaptersBtn && chaptersDrawer && brandMenuWrap) {
    chaptersBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      closeMusicDrawer();
      const willOpen = chaptersDrawer.hidden;
      chaptersDrawer.hidden = !willOpen;
      brandMenuWrap.classList.toggle('open', willOpen);
      if (willOpen) renderChaptersMenu();
    });
    document.addEventListener('click', (e) => {
      if (!brandMenuWrap.contains(e.target)) closeChaptersDrawer();
    });
  }

  /* ========================================================================
     0. CINEMATIC PRESENTATION INTRO CURTAIN (UNLOCKS AUDIO ON TAP!)
     ======================================================================== */
  function initIntroCurtain() {
    if (!introCurtain) return;
    let opened = false;

    function openCurtain() {
      if (opened) return;
      opened = true;
      haptic(18);
      // Synchronously start music inside the user click/tap gesture!
      userPaused = false;
      if (ytReady && ytPlayer && typeof ytPlayer.playVideo === 'function') {
        try {
          ytPlayer.unMute();
          ytPlayer.setVolume(100);
          ytPlayer.playVideo();
          isPlaying = true;
          syncMusicUI();
        } catch (_) {
          pendingPlay = true;
        }
      } else {
        pendingPlay = true;
      }

      introCurtain.classList.add('opening');
      document.body.classList.remove('intro-locked');
      burstSparks(window.innerWidth * 0.5, window.innerHeight * 0.5, 34);
      setTimeout(() => {
        introCurtain.classList.add('done');
      }, 1050);
    }

    if (introSkipBtn) {
      introSkipBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        openCurtain();
      });
    }

    introCurtain.addEventListener('click', openCurtain);
  }

  /* ========================================================================
     1. CONFETTI & FIREWORKS FX ENGINE
     ======================================================================== */
  const FX_PALETTE = ['#e02b4d', '#a81834', '#ecd095', '#f9ebc8', '#faf5ef', '#c99b4e'];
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
    const snow = [];
    const shooters = [];
    const STAR_COLORS = ['250, 246, 239', '236, 208, 149', '166, 224, 210'];

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cosmosCanvas.width = Math.floor(width * dpr);
      cosmosCanvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      stars.length = 0;
      const count = Math.min(95, Math.max(52, Math.floor((width * height) / 14500)));
      for (let i = 0; i < count; i++) {
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: Math.random() * 1.4 + 0.35,
          vx: (Math.random() - 0.5) * 0.1,
          vy: (Math.random() - 0.5) * 0.06,
          baseAlpha: Math.random() * 0.44 + 0.18,
          phase: Math.random() * Math.PI * 2,
          twinkleSpeed: Math.random() * 0.025 + 0.01,
          color: STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)]
        });
      }

      snow.length = 0;
      const snowCount = Math.min(56, Math.max(28, Math.floor((width * height) / 24000)));
      for (let i = 0; i < snowCount; i++) {
        const depth = 0.4 + Math.random() * 0.9;
        snow.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: (0.9 + Math.random() * 1.7) * depth,
          vy: (0.28 + Math.random() * 0.52) * depth,
          vx: (Math.random() - 0.35) * 0.28,
          sway: Math.random() * Math.PI * 2,
          swaySpeed: 0.012 + Math.random() * 0.016,
          alpha: 0.16 + Math.random() * 0.42,
          gold: Math.random() > 0.78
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

      // Soft Winter Snowfall & Golden Bokeh Flakes (Interactive Wind)
      snowWindCurr += (snowWindTarget - snowWindCurr) * 0.05;
      snowWindTarget *= 0.94;
      for (let i = 0; i < snow.length; i++) {
        const fl = snow[i];
        fl.sway += fl.swaySpeed;
        fl.x += fl.vx + snowWindCurr * (fl.r * 0.45) + Math.sin(fl.sway) * 0.32;
        fl.y += fl.vy;
        if (fl.y > height + 8) {
          fl.y = -8;
          fl.x = Math.random() * width;
        }
        if (fl.x < -8) fl.x = width + 8;
        if (fl.x > width + 8) fl.x = -8;

        ctx.beginPath();
        ctx.arc(fl.x, fl.y, fl.r, 0, Math.PI * 2);
        ctx.fillStyle = fl.gold
          ? `rgba(236, 208, 149, ${fl.alpha.toFixed(3)})`
          : `rgba(246, 250, 252, ${fl.alpha.toFixed(3)})`;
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
    const prevSlide = currentSlide;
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

    if (horizonProgressFill) {
      horizonProgressFill.style.width = `${((currentSlide + 1) / totalSlides) * 100}%`;
    }

    prevSlideBtn.disabled = currentSlide === 0;
    nextSlideBtn.disabled = currentSlide === totalSlides - 1;

    if (ambientBg) ambientBg.setAttribute('data-theme', String(currentSlide));

    if (!isInitial && typeof spawnShootingStar === 'function') {
      spawnShootingStar();
      if (Math.random() > 0.55) setTimeout(spawnShootingStar, 260);
    }

    if (currentSlide === 3) {
      animateNovCount();
    }

    if (currentSlide === 5) {
      startConstellationLoop();
    } else {
      stopConstellationLoop();
    }

    if (currentSlide === 9) {
      enterWoohohSlide(false);
    } else {
      leaveWoohohSlide();
    }

    if (currentSlide === 10) {
      startHiFiSyncLoop();
    } else {
      stopHiFiSyncLoop();
    }

    if (currentSlide === 12) {
      startTreeLoop();
      if (!isInitial && !userPaused) {
        playSpecialVideo(SNOWMAN_VIDEO_ID, SNOWMAN_START_SEC);
      }
    } else {
      stopTreeLoop();
    }

    // Restore Hecha Pa' Mí FROM ITS EXACT SAVED TIMESTAMP when leaving special audio slides
    if (!isInitial && !userPaused && currentSlide !== 9 && currentSlide !== 12) {
      const leavingSpecial = (prevSlide === 7 && playingSpecialId) ||
        (prevSlide === 9 && currentSlide !== 10) ||
        (prevSlide === 10 && !manualTrackSelected) ||
        (prevSlide === 12);
      if (leavingSpecial && (!manualTrackSelected || playingSpecialId)) {
        resumeMainTrack();
      }
    }

    closeMusicDrawer();
    closeChaptersDrawer();
  }

  prevSlideBtn.addEventListener('click', () => goToSlide(currentSlide - 1));
  nextSlideBtn.addEventListener('click', () => goToSlide(currentSlide + 1));

  restartBtn.addEventListener('click', () => {
    resetSlideUnlock();
    goToSlide(0);
  });

  const FIREWORKS_HINTS = [
    'Pista: dale varias veces seguidas...',
    'Sigue dándole, hay algo más... (1/4)',
    'Un poquito más, ya casi... (2/4)',
    'Un último toque para la sorpresa... (3/4)'
  ];

  function updateFireworksHint() {
    if (fireworksHint) {
      fireworksHint.textContent = FIREWORKS_HINTS[Math.min(fireworksClickCount, FIREWORKS_HINTS.length - 1)];
    }
    if (fireworksBtnLabel) {
      fireworksBtnLabel.textContent = fireworksClickCount === 3
        ? 'Último toque...'
        : 'Fuegos artificiales';
    }
  }

  fireworksBtn.addEventListener('click', () => {
    fireworksClickCount++;
    if (fireworksClickCount >= 4) {
      fireworksClickCount = 0;
      updateFireworksHint();
      startBinaryRoseFinale();
    } else {
      updateFireworksHint();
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
      e.target.closest('#slide-unlock, #patio-stack, #cafe-stack, #constellation-canvas, #ritual-deck, #pack-rip-track, #polaroid-stack, #hifi-scrubber, #hifi-lyrics-list, #memory-board, #tree-canvas')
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
    haptic([18, 30, 28]);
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

  /* Slide 3 — El Patio Draggable & Tap-to-Zoom 4-Photo Deck (No Next Button) */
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
      const rot = offset === 0 ? -1.4 : (offset % 2 === 1 ? 3.2 : -3.4);
      card.style.transform = `translateY(${ty}px) scale(${scale}) rotate(${rot}deg)`;
      card.style.zIndex = String(total - offset);

      card.innerHTML = `
        <div class="patio-card-img">
          <img src="${item}" alt="El Patio" />
        </div>
      `;

      if (offset === 0) {
        attachSwipeOrFlipPhysics(
          card,
          () => {
            const willZoom = !card.classList.contains('zoomed');
            card.classList.toggle('zoomed', willZoom);
            card.style.transform = willZoom
              ? 'translateY(-6px) scale(1.12) rotate(0deg)'
              : 'translateY(0px) scale(1) rotate(-1.4deg)';
            const r = card.getBoundingClientRect();
            burstSparks(r.left + r.width / 2, r.top + r.height / 2, 16);
          },
          (dir) => {
            patioIndex = (patioIndex + (dir > 0 ? 1 : -1) + total) % total;
            renderPatioStack();
          }
        );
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

  /* Slide 5 — Un Café Contigo: 3D Flippable + Swipeable 4-Photo Deck */
  function attachSwipeOrFlipPhysics(el, onFlip, onDismiss) {
    let dragging = false;
    let moved = false;
    let startX = 0;
    let startY = 0;
    let currX = 0;
    let currY = 0;

    el.addEventListener('pointerdown', (e) => {
      dragging = true;
      moved = false;
      startX = e.clientX;
      startY = e.clientY;
      currX = 0;
      currY = 0;
      el.classList.add('dragging');
      el.setPointerCapture(e.pointerId);
    });

    el.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      if (Math.hypot(dx, dy) > 10) moved = true;
      if (!moved) return;
      currX = dx;
      currY = dy * 0.35;
      el.style.transform = `translate(${currX}px, ${currY}px) rotate(${currX * 0.055}deg)`;
    });

    const endDrag = () => {
      if (!dragging) return;
      dragging = false;
      el.classList.remove('dragging');

      if (!moved) {
        onFlip();
        return;
      }

      if (Math.abs(currX) > 78) {
        const dir = currX > 0 ? 1 : -1;
        el.style.transition = 'transform 0.32s ease-out, opacity 0.32s ease-out';
        el.style.transform = `translate(${dir * 420}px, ${currY - 20}px) rotate(${dir * 22}deg)`;
        el.style.opacity = '0';
        setTimeout(() => onDismiss(dir), 220);
      } else {
        el.style.transition = 'transform 0.4s var(--ease-spring)';
        el.style.transform = 'translateY(0px) scale(1) rotate(-1.2deg)';
      }
    };

    el.addEventListener('pointerup', endDrag);
    el.addEventListener('pointercancel', endDrag);
  }

  function renderCafeStack() {
    if (!cafeStack) return;
    cafeStack.innerHTML = '';
    const total = CAFE_MEMORIES.length;

    for (let offset = total - 1; offset >= 0; offset--) {
      const idx = (cafeIndex + offset) % total;
      const item = CAFE_MEMORIES[idx];
      const card = document.createElement('article');
      card.className = 'cafe-card';
      if (offset === 0) card.dataset.top = 'true';

      const scale = 1 - offset * 0.048;
      const ty = offset * 10;
      const rot = offset === 0 ? -1.2 : (offset % 2 === 1 ? 3.2 : -3.4);
      card.style.transform = `translateY(${ty}px) scale(${scale}) rotate(${rot}deg)`;
      card.style.zIndex = String(total - offset);

      card.innerHTML = `
        <div class="cafe-card-inner">
          <div class="cafe-face cafe-front">
            <div class="cafe-img-wrap${item.isChat ? ' is-chat' : ''}">
              <img src="${item.src}" alt="${item.title}" style="object-position: ${item.pos}" />
              <span class="cafe-stamp">${item.stamp}</span>
              <span class="cafe-flip-hint">
                <svg class="icon-svg sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <polyline points="23 4 23 10 17 10"></polyline>
                  <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"></path>
                </svg>
                <span>Leer detrás</span>
              </span>
            </div>
          </div>
          <div class="cafe-face cafe-back">
            <div class="cafe-back-top">
              <span>${item.stamp}</span>
              <span>${item.tag}</span>
            </div>
            <div class="cafe-back-center">
              <h3 class="cafe-back-title">${item.title}</h3>
              <p class="cafe-back-text">${item.text}</p>
            </div>
            <div class="cafe-back-foot">
              <span>Toca para ver la foto</span>
              <span>Desliza</span>
            </div>
          </div>
        </div>
      `;

      if (offset === 0) {
        attachSwipeOrFlipPhysics(
          card,
          () => {
            const nowFlipped = !card.classList.contains('flipped');
            card.classList.toggle('flipped', nowFlipped);
            const r = card.getBoundingClientRect();
            burstSparks(r.left + r.width / 2, r.top + r.height / 2, 18);
          },
          (dir) => {
            cafeIndex = (cafeIndex + (dir > 0 ? 1 : -1) + total) % total;
            renderCafeStack();
          }
        );
      }

      cafeStack.appendChild(card);
    }

    if (cafeDots) {
      cafeDots.innerHTML = '';
      CAFE_MEMORIES.forEach((_, idx) => {
        const dot = document.createElement('button');
        dot.className = `p-dot${idx === cafeIndex ? ' active' : ''}`;
        dot.setAttribute('aria-label', `Ver foto del café ${idx + 1}`);
        dot.addEventListener('click', () => {
          cafeIndex = idx;
          renderCafeStack();
        });
        cafeDots.appendChild(dot);
      });
    }
  }

  if (cafeFlipBtn) {
    cafeFlipBtn.addEventListener('click', () => {
      if (!cafeStack) return;
      const topCard = cafeStack.querySelector('.cafe-card[data-top="true"]');
      if (!topCard) return;
      topCard.classList.toggle('flipped');
      const r = topCard.getBoundingClientRect();
      burstSparks(r.left + r.width / 2, r.top + r.height / 2, 18);
    });
  }

  if (cafeNextBtn) {
    cafeNextBtn.addEventListener('click', () => {
      cafeIndex = (cafeIndex + 1) % CAFE_MEMORIES.length;
      renderCafeStack();
    });
  }

  /* Slide 10 — Tu Canción (TikTok WO OH OH + Selfie Diptych + Synced Kinetic Lyrics) */
  const WOOHOH_START_SEC = 113.2; // 01:53.2 -> "Una carita de diosa..." into 01:58.1 "Tú ere' mi nena, mi nena, mi nena"
  let woohohRafId = null;
  let woohohEnterTs = 0;
  let woohohFallbackStartTs = null;
  let woohohFired3 = false;
  let woohohFired4 = false;

  function resetWoohohLyricsUI() {
    if (!woohohLyrics) return;
    woohohLyrics.classList.remove('is-dropping', 'is-settled');
    if (woohohPrelude) woohohPrelude.classList.remove('show');
    if (songDiptych) songDiptych.classList.remove('beat-hit');
    if (woohohTimeCur) woohohTimeCur.textContent = '01:53';
    if (woohohBarFill) woohohBarFill.style.width = '0%';
    [wLine1, wLine2, wLine3, wLine4].forEach((el) => {
      if (el) el.classList.remove('show');
    });
    woohohFired3 = false;
    woohohFired4 = false;
  }

  function formatMinSec(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  }

  function applyWoohohTime(t) {
    if (!woohohLyrics) return;
    const showPrelude = t >= 113.4 && t < 117.75;
    const isDropping = t >= 117.8 && t < 124.4;
    const isSettled = t >= 124.4;

    if (woohohTimeCur && woohohBarFill) {
      const clamped = Math.max(113.2, Math.min(124.4, t));
      const pct = ((clamped - 113.2) / (124.4 - 113.2)) * 100;
      woohohTimeCur.textContent = formatMinSec(clamped);
      woohohBarFill.style.width = `${pct.toFixed(1)}%`;
    }

    if (songDiptych) {
      songDiptych.classList.toggle('beat-hit', t >= 117.9 && t < 121.8);
    }

    if (woohohPrelude) woohohPrelude.classList.toggle('show', showPrelude);
    woohohLyrics.classList.toggle('is-dropping', isDropping);
    woohohLyrics.classList.toggle('is-settled', isSettled);

    if (wLine1) wLine1.classList.toggle('show', t >= 117.85);
    if (wLine2) wLine2.classList.toggle('show', t >= 118.4);

    if (wLine3) {
      const show3 = t >= 119.2;
      wLine3.classList.toggle('show', show3);
      if (show3 && !woohohFired3) {
        woohohFired3 = true;
        haptic(16);
        if (songDiptych) {
          const r = songDiptych.getBoundingClientRect();
          burstSparks(r.left + r.width * 0.52, r.top + r.height * 0.5, 24);
        }
      }
    }

    if (wLine4) {
      const show4 = t >= 120.0;
      wLine4.classList.toggle('show', show4);
      if (show4 && !woohohFired4) {
        woohohFired4 = true;
        haptic([15, 25, 25]);
        if (songDiptych) {
          const r = songDiptych.getBoundingClientRect();
          burstSparks(r.left + r.width * 0.5, r.top + r.height * 0.55, 30);
          fireConfetti(r.left + r.width * 0.5, r.top + r.height * 0.45, 48);
        }
      }
    }
  }

  function tickWoohohLyrics(now) {
    if (currentSlide !== 9) {
      woohohRafId = null;
      return;
    }

    let syncedTime = null;
    if (
      ytReady &&
      ytPlayer &&
      currentTrackIndex === 1 &&
      typeof ytPlayer.getPlayerState === 'function' &&
      typeof ytPlayer.getCurrentTime === 'function' &&
      ytPlayer.getPlayerState() === YT.PlayerState.PLAYING
    ) {
      const ytTime = ytPlayer.getCurrentTime();
      if (ytTime >= 112.0 && ytTime <= 135.0) {
        syncedTime = ytTime;
        woohohFallbackStartTs = null;
      }
    }

    if (syncedTime === null) {
      // If user paused or YouTube hasn't started after 2.4s, run smooth visual fallback clock
      const waitElapsed = now - woohohEnterTs;
      if (userPaused || !ytReady || waitElapsed > 2400) {
        if (woohohFallbackStartTs === null) woohohFallbackStartTs = now;
        const fallbackElapsedSec = (now - woohohFallbackStartTs) / 1000;
        const startOffset = (userPaused || !ytReady) ? 115.4 : 113.4;
        syncedTime = startOffset + fallbackElapsedSec;
      }
    }

    if (syncedTime !== null) {
      applyWoohohTime(syncedTime);
    }

    woohohRafId = requestAnimationFrame(tickWoohohLyrics);
  }

  function enterWoohohSlide(forcePlay = false) {
    if (woohohRafId) cancelAnimationFrame(woohohRafId);
    resetWoohohLyricsUI();
    woohohEnterTs = performance.now();
    woohohFallbackStartTs = null;

    if (forcePlay || !userPaused) {
      saveMainTrackPosition();
      userPaused = false;
      playTrack(1, true, WOOHOH_START_SEC);
    }

    woohohRafId = requestAnimationFrame(tickWoohohLyrics);
  }

  function leaveWoohohSlide() {
    if (woohohRafId) {
      cancelAnimationFrame(woohohRafId);
      woohohRafId = null;
    }
    resetWoohohLyricsUI();
  }

  if (songDiptych) {
    const cards = Array.from(songDiptych.querySelectorAll('.diptych-card'));
    cards.forEach((card) => {
      card.addEventListener('click', () => {
        cards.forEach((c) => c.classList.toggle('is-front', c === card));
        const r = card.getBoundingClientRect();
        burstSparks(r.left + r.width / 2, r.top + r.height / 2, 16);
      });
    });
  }

  if (playWoohohBtn) {
    playWoohohBtn.addEventListener('click', () => {
      enterWoohohSlide(true);
      const r = playWoohohBtn.getBoundingClientRect();
      burstSparks(r.left + r.width / 2, r.top + r.height / 2, 22);
    });
  }

  /* ========================================================================
     6. SLIDE 6 — CONSTELACIÓN DIBUJABLE (SIEMPRE FORMA UNA "S" + 5s BLACKOUT)
     ======================================================================== */
  let constConnected = 0;
  let constDrawFrac = 0;
  let constRafId = null;
  let constBgStars = [];
  let constUserTrail = [];
  let constDrawing = false;
  let constShowcaseRunning = false;
  let constW = 500;
  let constH = 368;

  function getConstPoint(normPt, w = constW, h = constH) {
    const size = Math.min(w * 0.78, h * 0.84);
    return {
      x: w * 0.5 + normPt.x * size,
      y: h * 0.5 + normPt.y * size
    };
  }

  function getStarCurvePos(frac, w = constW, h = constH) {
    const idx = Math.min(S_CURVE_PTS.length - 1, Math.max(0, Math.round(frac * (S_CURVE_PTS.length - 1))));
    return getConstPoint(S_CURVE_PTS[idx], w, h);
  }

  function updateConstellationUI() {
    const total = CONSTELLATION_STARS.length;
    if (constCounter) {
      constCounter.textContent = `${constConnected} / ${total}`;
    }
  }

  function launchFullscreenSConstellation() {
    if (!constFullOverlay || !constFullCanvas || constShowcaseRunning) return;
    constShowcaseRunning = true;
    constFullOverlay.hidden = false;
    requestAnimationFrame(() => constFullOverlay.classList.add('visible'));

    const ctx = constFullCanvas.getContext('2d');
    const W = window.innerWidth;
    const H = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    constFullCanvas.width = Math.floor(W * dpr);
    constFullCanvas.height = Math.floor(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const skyStars = Array.from({ length: 130 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: 0.5 + Math.random() * 1.4,
      p: Math.random() * Math.PI * 2,
      sp: 0.015 + Math.random() * 0.03
    }));

    const startTs = performance.now();
    const SHOW_MS = 5000;
    let fullRaf = null;

    function frameFull(now) {
      const elapsed = now - startTs;
      const t = now * 0.001;

      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, W, H);

      // Twinkling pure night sky stars
      for (let i = 0; i < skyStars.length; i++) {
        const b = skyStars[i];
        b.p += b.sp;
        const a = 0.2 + 0.55 * (0.5 + 0.5 * Math.sin(b.p));
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(250, 245, 239, ${a.toFixed(3)})`;
        ctx.fill();
      }

      // Giant radiant S constellation centered on pure black screen
      const drawP = Math.min(1, elapsed / 1100);
      const maxI = Math.floor(drawP * (S_CURVE_PTS.length - 1));
      const grad = ctx.createLinearGradient(W * 0.3, H * 0.15, W * 0.7, H * 0.85);
      grad.addColorStop(0, '#fff7dc');
      grad.addColorStop(0.5, '#ecd095');
      grad.addColorStop(1, '#e02b4d');

      ctx.save();
      ctx.strokeStyle = grad;
      ctx.lineWidth = 3.2;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.shadowColor = 'rgba(236, 208, 149, 0.85)';
      ctx.shadowBlur = 22;
      ctx.beginPath();
      for (let i = 0; i <= maxI; i++) {
        const pt = getConstPoint(S_CURVE_PTS[i], W * 0.72, H * 0.72);
        const px = W * 0.5 + (pt.x - W * 0.36);
        const py = H * 0.5 + (pt.y - H * 0.36);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.restore();

      // Glowing 5 stars on the giant S
      CONSTELLATION_STARS.forEach((st, idx) => {
        const pt = getStarCurvePos(st.frac, W * 0.72, H * 0.72);
        const px = W * 0.5 + (pt.x - W * 0.36);
        const py = H * 0.5 + (pt.y - H * 0.36);
        const pulse = 0.85 + 0.25 * Math.sin(t * 3 + idx);
        const g = ctx.createRadialGradient(px, py, 1, px, py, 28 * pulse);
        g.addColorStop(0, 'rgba(255, 248, 224, 0.96)');
        g.addColorStop(0.5, 'rgba(236, 208, 149, 0.38)');
        g.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(px, py, 28 * pulse, 0, Math.PI * 2);
        ctx.fill();

        ctx.save();
        ctx.translate(px, py);
        drawStarShape(ctx, 0, 0, 4, 10 * pulse, 3.2);
        ctx.fillStyle = '#fff9e6';
        ctx.fill();
        ctx.restore();
      });

      if (elapsed < SHOW_MS) {
        fullRaf = requestAnimationFrame(frameFull);
      } else {
        constFullOverlay.classList.remove('visible');
        setTimeout(() => {
          constFullOverlay.hidden = true;
          constShowcaseRunning = false;
          constConnected = 0;
          constDrawFrac = 0;
          constUserTrail = [];
          updateConstellationUI();
          if (currentSlide === 5) goToSlide(6);
        }, 620);
      }
    }

    fullRaf = requestAnimationFrame(frameFull);
  }

  function connectNextStar() {
    const total = CONSTELLATION_STARS.length;
    if (constConnected >= total || constShowcaseRunning) return;
    constConnected++;
    haptic(constConnected === total ? [24, 30, 40] : 12);
    updateConstellationUI();

    if (constellationCanvas) {
      const r = constellationCanvas.getBoundingClientRect();
      const st = CONSTELLATION_STARS[constConnected - 1];
      const pt = getStarCurvePos(st.frac);
      burstSparks(r.left + (pt.x / constW) * r.width, r.top + (pt.y / constH) * r.height, constConnected === total ? 34 : 18);
    }

    if (constConnected === total) {
      setTimeout(() => {
        if (currentSlide === 5) launchFullscreenSConstellation();
      }, 420);
    }
  }

  function startConstellationLoop() {
    if (!constellationCanvas || constRafId) return;
    const ctx = constellationCanvas.getContext('2d');
    if (!ctx) return;

    function resizeConst() {
      const rect = constellationCanvas.getBoundingClientRect();
      constW = Math.max(260, rect.width || 500);
      constH = Math.max(260, rect.height || 368);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      constellationCanvas.width = Math.floor(constW * dpr);
      constellationCanvas.height = Math.floor(constH * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (constBgStars.length === 0) {
        for (let i = 0; i < 72; i++) {
          constBgStars.push({
            x: Math.random(),
            y: Math.random(),
            r: 0.5 + Math.random() * 1.15,
            p: Math.random() * Math.PI * 2,
            sp: 0.015 + Math.random() * 0.025
          });
        }
      }
    }
    resizeConst();

    function drawConst(now) {
      if (currentSlide !== 5) {
        constRafId = null;
        return;
      }

      const t = now * 0.001;
      const targetFrac = constConnected <= 0 ? 0 : CONSTELLATION_STARS[constConnected - 1].frac;
      constDrawFrac += (targetFrac - constDrawFrac) * 0.1;

      ctx.clearRect(0, 0, constW, constH);

      for (let i = 0; i < constBgStars.length; i++) {
        const b = constBgStars[i];
        b.p += b.sp;
        const a = 0.16 + 0.36 * (0.5 + 0.5 * Math.sin(b.p));
        ctx.beginPath();
        ctx.arc(b.x * constW, b.y * constH, b.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(250, 245, 239, ${a.toFixed(3)})`;
        ctx.fill();
      }

      // Faint user finger trace (fades smoothly while snapping into the S)
      if (constUserTrail.length > 1) {
        ctx.save();
        ctx.strokeStyle = 'rgba(236, 208, 149, 0.34)';
        ctx.lineWidth = 2;
        ctx.lineCap = 'round';
        ctx.beginPath();
        constUserTrail.forEach((p, i) => {
          if (i === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        });
        ctx.stroke();
        ctx.restore();
        if (!constDrawing && constUserTrail.length > 0) constUserTrail.shift();
      }

      // Smoothly flowing golden S filament (always snaps to clean S!)
      const maxIdx = Math.floor(constDrawFrac * (S_CURVE_PTS.length - 1));
      if (constConnected >= 2 && maxIdx >= 2) {
        const grad = ctx.createLinearGradient(constW * 0.3, constH * 0.1, constW * 0.7, constH * 0.9);
        grad.addColorStop(0, '#fff4d2');
        grad.addColorStop(0.55, '#ecd095');
        grad.addColorStop(1, '#e02b4d');

        ctx.save();
        ctx.strokeStyle = grad;
        ctx.lineWidth = 3;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.shadowColor = 'rgba(236, 208, 149, 0.78)';
        ctx.shadowBlur = 16;
        ctx.beginPath();
        for (let i = 0; i <= maxIdx; i++) {
          const p = getConstPoint(S_CURVE_PTS[i]);
          if (i === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.stroke();
        ctx.restore();
      }

      // 5 stars on the S
      CONSTELLATION_STARS.forEach((st, idx) => {
        const pt = getStarCurvePos(st.frac);
        const px = pt.x;
        const py = pt.y;
        const isLit = idx < constConnected;
        const isNext = idx === constConnected;

        if (isNext) {
          const pulseR = 12 + ((t * 18) % 22);
          const pulseA = Math.max(0, 0.75 - ((t * 18) % 22) / 30);
          ctx.beginPath();
          ctx.arc(px, py, pulseR, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(236, 208, 149, ${pulseA.toFixed(3)})`;
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }

        const glowR = isLit ? 22 : (isNext ? 19 : 11);
        const g = ctx.createRadialGradient(px, py, 1, px, py, glowR);
        g.addColorStop(0, isLit ? 'rgba(255, 245, 214, 0.96)' : (isNext ? 'rgba(236, 208, 149, 0.8)' : 'rgba(250, 246, 239, 0.32)'));
        g.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(px, py, glowR, 0, Math.PI * 2);
        ctx.fill();

        ctx.save();
        ctx.translate(px, py);
        drawStarShape(ctx, 0, 0, 4, isLit ? 9 : (isNext ? 7.5 : 5), isLit ? 3 : 2.2);
        ctx.fillStyle = isLit ? '#fff7e0' : (isNext ? '#ecd095' : 'rgba(250, 246, 239, 0.6)');
        ctx.fill();
        ctx.restore();
      });

      constRafId = requestAnimationFrame(drawConst);
    }

    constRafId = requestAnimationFrame(drawConst);
  }

  function stopConstellationLoop() {
    if (constRafId) {
      cancelAnimationFrame(constRafId);
      constRafId = null;
    }
  }

  function checkStarProximity(clientX, clientY) {
    if (!constellationCanvas || constConnected >= CONSTELLATION_STARS.length || constShowcaseRunning) return;
    const rect = constellationCanvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    constUserTrail.push({ x, y });
    if (constUserTrail.length > 48) constUserTrail.shift();

    const targetStar = getStarCurvePos(CONSTELLATION_STARS[constConnected].frac);
    if (Math.hypot(x - targetStar.x, y - targetStar.y) < 48) {
      connectNextStar();
    }
  }

  function initConstellation() {
    updateConstellationUI();
    if (!constellationCanvas) return;

    let tapMoved = false;
    constellationCanvas.addEventListener('pointerdown', (e) => {
      constDrawing = true;
      tapMoved = false;
      constUserTrail = [];
      constellationCanvas.setPointerCapture(e.pointerId);
      checkStarProximity(e.clientX, e.clientY);
    });

    constellationCanvas.addEventListener('pointermove', (e) => {
      if (!constDrawing) return;
      tapMoved = true;
      checkStarProximity(e.clientX, e.clientY);
    });

    const endDraw = () => {
      if (!constDrawing) return;
      constDrawing = false;
      if (!tapMoved) connectNextStar();
    };

    constellationCanvas.addEventListener('pointerup', endDraw);
    constellationCanvas.addEventListener('pointercancel', endDraw);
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
    haptic([20, 35, 30]);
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
        haptic(14);
        if (nowFlipped) {
          const r = card.getBoundingClientRect();
          burstSparks(r.left + r.width / 2, r.top + r.height / 2, 20);
          if (item.playLoco && !userPaused) {
            playSpecialVideo(LOCO_VIDEO_ID, LOCO_START_SEC);
          }
        } else if (item.playLoco && playingSpecialId === LOCO_VIDEO_ID && !userPaused) {
          resumeMainTrack();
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
          const swipedIdx = polaroidIndex;
          polaroidIndex = (polaroidIndex + (dir > 0 ? 1 : -1) + total) % total;
          renderPolaroidStack();

          const r = polaroidStack.getBoundingClientRect();
          if (swipedIdx === 0 || swipedIdx === 1) {
            if (top3CatBurst) top3CatBurst.classList.remove('active');
            if (top3Burst && tb1 && tb2 && tb3) {
              if (swipedIdx === 0) {
                tb1.textContent = 'PRECIOSA';
                tb2.textContent = 'hermosa';
                tb3.textContent = 'muak';
              } else {
                tb1.textContent = 'ODIOSA';
                tb2.textContent = 'muñequita';
                tb3.textContent = 'malgeniada';
              }
              top3Burst.classList.remove('active');
              void top3Burst.offsetWidth;
              top3Burst.classList.add('active');
              haptic([16, 24, 24]);
              fireConfetti(r.left + r.width / 2, r.top + r.height * 0.45, 58);
              setTimeout(() => top3Burst.classList.remove('active'), 2100);
            }
          } else if (swipedIdx === 2 && top3CatBurst) {
            if (top3Burst) top3Burst.classList.remove('active');
            top3CatBurst.classList.remove('active');
            void top3CatBurst.offsetWidth;
            top3CatBurst.classList.add('active');
            haptic([18, 28, 32]);
            fireConfetti(r.left + r.width / 2, r.top + r.height * 0.45, 68);
            burstSparks(r.left + r.width / 2, r.top + r.height * 0.45, 28);
            setTimeout(() => top3CatBurst.classList.remove('active'), 2400);
          }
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

  if (polaroidNextBtn) {
    polaroidNextBtn.addEventListener('click', () => {
      polaroidIndex = (polaroidIndex + 1) % PHOTOS.length;
      renderPolaroidStack();
    });
  }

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
        manualTrackSelected = true;
        userPaused = false;
        playTrack(idx, true);
        closeMusicDrawer();
      });
      drawerList.appendChild(dBtn);

      const sBtn = document.createElement('button');
      sBtn.className = `track-row${isCurrent ? ' active' : ''}`;
      sBtn.innerHTML = `
        <div class="track-row-left">
          <img class="track-row-cover" src="${track.cover}" alt="${track.title}" />
          <div style="min-width:0">
            <span class="track-row-name">${track.title}</span>
            <span class="track-row-artist">${track.artist}</span>
          </div>
        </div>
        <span class="track-row-status">${isCurrent ? (isPlaying ? 'SONANDO' : 'PAUSA') : 'PLAY'}</span>
      `;
      sBtn.addEventListener('click', () => {
        manualTrackSelected = true;
        haptic(10);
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

  // Special snippet tracks (Loco on Card 4 & Snowman on Christmas Tree)
  const LOCO_VIDEO_ID = 'fgXDHQm5eq4';
  const LOCO_START_SEC = 67.5;
  const SNOWMAN_VIDEO_ID = 'gset79KMmt0';
  const SNOWMAN_START_SEC = 35;
  const SNOWMAN_LYRICS = [
    { t: 0, l1: 'Snowman', l2: 'Sia · Navidad 2026' },
    { t: 7.4, l1: "Don't cry, snowman, not in front of me", l2: 'Sia · Snowman' },
    { t: 11.6, l1: "Who'll catch your tears if you can't catch me, darling", l2: 'Sia · Snowman' },
    { t: 16.4, l1: "If you can't catch me, darling", l2: 'Navidad contigo' },
    { t: 20.8, l1: "Don't cry, snowman, don't leave me this way", l2: 'Sia · Snowman' },
    { t: 25.2, l1: "A puddle of water can't hold me close, baby", l2: 'Sia · Snowman' },
    { t: 30.0, l1: "Can't hold me close, baby", l2: 'Navidad contigo' },
    { t: 35.2, l1: "I want you to know that I'm never leaving", l2: 'Sia · Snowman' },
    { t: 38.8, l1: "Cause I'm Mrs. Snow, 'til death we'll be freezing", l2: 'Navidad contigo' },
    { t: 42.2, l1: 'Yeah, you are my home, my home for all seasons', l2: 'Mi lugar favorito' },
    { t: 45.6, l1: "So come on, let's go…", l2: 'Feliz Navidad, Sarai' },
    { t: 49.2, l1: "Let's go below zero and hide from the sun", l2: 'Sia · Snowman' },
    { t: 52.6, l1: "I love you forever where we'll have some fun", l2: 'Para ti' },
    { t: 56.0, l1: "Yes, let's hit the North Pole and live happily", l2: 'Navidad 2026' },
    { t: 59.3, l1: "Please don't cry no tears now", l2: "It's Christmas, baby" },
    { t: 61.0, l1: "It's Christmas, baby", l2: 'My snowman and me' },
    { t: 62.8, l1: 'My snowman and me', l2: 'Feliz Navidad, Sarai' },
    { t: 69.4, l1: 'My snowman and me', l2: 'Baby' },
    { t: 82.7, l1: "Don't cry, snowman, don't you fear the sun", l2: 'Sia · Snowman' },
    { t: 86.8, l1: "Who'll carry me without legs to run, honey", l2: 'Sia · Snowman' },
    { t: 91.8, l1: 'Without legs to run, honey', l2: 'Navidad contigo' },
    { t: 96.3, l1: "Don't cry, snowman, don't you shed a tear", l2: 'Sia · Snowman' },
    { t: 100.7, l1: "Who'll hear my secrets if you don't have ears, baby", l2: 'Sia · Snowman' },
    { t: 110.5, l1: "I want you to know that I'm never leaving", l2: 'Sia · Snowman' },
    { t: 114.2, l1: "Cause I'm Mrs. Snow, 'til death we'll be freezing", l2: 'Navidad contigo' },
    { t: 117.6, l1: 'Yeah, you are my home, my home for all seasons', l2: 'Mi lugar favorito' },
    { t: 121.0, l1: "So come on, let's go…", l2: 'Feliz Navidad, Sarai' },
    { t: 124.6, l1: "Let's go below zero and hide from the sun", l2: 'Sia · Snowman' },
    { t: 128.0, l1: "I love you forever where we'll have some fun", l2: 'Para ti' },
    { t: 131.4, l1: "Yes, let's hit the North Pole and live happily", l2: 'Navidad 2026' },
    { t: 134.8, l1: "Please don't cry no tears now, it's Christmas, baby", l2: 'My snowman and me' },
    { t: 138.3, l1: 'My snowman and me', l2: 'Feliz Navidad, Sarai' }
  ];
  let playingSpecialId = null;

  function saveMainTrackPosition() {
    if (loadedVideoId === TRACKS[DEFAULT_TRACK_INDEX].id && ytReady && ytPlayer && typeof ytPlayer.getCurrentTime === 'function') {
      const t = ytPlayer.getCurrentTime();
      if (isFinite(t) && t > 1) {
        savedMainTrackTime = t;
      }
    }
  }

  function resumeMainTrack() {
    playingSpecialId = null;
    const resumeAt = savedMainTrackTime > 1 ? Math.floor(savedMainTrackTime) : 0;
    playTrack(DEFAULT_TRACK_INDEX, true, resumeAt);
  }

  function playSpecialVideo(videoId, startSeconds = 0) {
    saveMainTrackPosition();
    playingSpecialId = videoId;
    const startInt = Math.max(0, Math.floor(startSeconds));
    if (ytReady && ytPlayer && typeof ytPlayer.loadVideoById === 'function') {
      loadedVideoId = videoId;
      pendingSeekAfterLoad = startInt > 0 ? startInt : null;
      ytPlayer.unMute();
      ytPlayer.loadVideoById({ videoId, startSeconds: startInt });
      ytPlayer.playVideo();
      isPlaying = true;
      syncMusicUI();
    } else {
      pendingPlay = true;
      pendingStartSeconds = startInt;
    }
  }

  function splitLineIntoKineticLayers(text, titleLabel) {
    const words = text.trim().split(/\s+/);
    if (words.length <= 3) {
      return { top: titleLabel, mid: text, bot: words[words.length - 1] || text, echo: words[words.length - 1] || text };
    }
    const cut1 = Math.max(1, Math.floor(words.length * 0.32));
    const cut2 = Math.max(cut1 + 1, Math.floor(words.length * 0.68));
    const topStr = words.slice(0, cut1).join(' ');
    const midStr = words.slice(cut1, cut2).join(' ');
    const botStr = words.slice(cut2).join(' ');
    return { top: topStr, mid: midStr, bot: botStr, echo: botStr };
  }

  function setKineticLyricDisplay(lineText, trackTitle) {
    if (!hkStack || !hkTop || !hkMid || !hkBot || !hkEcho) return;
    const parts = splitLineIntoKineticLayers(lineText, trackTitle);
    hkStack.classList.remove('show');
    hkTop.textContent = parts.top;
    hkMid.textContent = parts.mid;
    hkBot.textContent = parts.bot;
    hkEcho.textContent = parts.echo;
    void hkStack.offsetWidth;
    hkStack.classList.add('show');
  }

  function renderHiFiLyrics(force = false) {
    if (!force && renderedLyricsTrackIdx === currentTrackIndex) return;
    renderedLyricsTrackIdx = currentTrackIndex;
    activeLyricIdx = -1;

    const track = TRACKS[currentTrackIndex];
    if (hkArtBg) hkArtBg.style.backgroundImage = `url('${track.cover}')`;
    const lines = track.lyrics || [];
    if (lines[0]) {
      setKineticLyricDisplay(lines[0].text, track.title);
    }
  }

  function formatShortTime(sec) {
    if (!isFinite(sec) || sec < 0) return '0:00';
    const s = Math.floor(sec);
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${m}:${String(r).padStart(2, '0')}`;
  }

  function tickHiFiConsole() {
    if (currentSlide !== 10) {
      hifiRafId = null;
      return;
    }

    if (ytReady && ytPlayer && typeof ytPlayer.getCurrentTime === 'function' && typeof ytPlayer.getDuration === 'function') {
      const cur = ytPlayer.getCurrentTime() || 0;
      const dur = ytPlayer.getDuration() || 0;

      if (hifiCurTime) hifiCurTime.textContent = formatShortTime(cur);
      if (hifiDurTime && dur > 0) hifiDurTime.textContent = formatShortTime(dur);
      if (hifiProgressFill && dur > 0) {
        hifiProgressFill.style.width = `${Math.min(100, (cur / dur) * 100).toFixed(2)}%`;
      }

      const track = TRACKS[currentTrackIndex];
      const lines = track.lyrics || [];
      // Slight lead offset (+1.1s) so lyrics hit right on the main vocal attack instead of trailing echoes
      const lyricClock = cur + 1.1;
      let found = 0;
      for (let i = 0; i < lines.length; i++) {
        if (lyricClock >= lines[i].t) found = i;
        else break;
      }

      if (found !== activeLyricIdx && lines.length > 0) {
        activeLyricIdx = found;
        setKineticLyricDisplay(lines[found].text, track.title);
      }
    }

    hifiRafId = requestAnimationFrame(tickHiFiConsole);
  }

  function startHiFiSyncLoop() {
    renderHiFiLyrics(false);
    if (!hifiRafId) hifiRafId = requestAnimationFrame(tickHiFiConsole);
  }

  function stopHiFiSyncLoop() {
    if (hifiRafId) {
      cancelAnimationFrame(hifiRafId);
      hifiRafId = null;
    }
  }

  if (hifiScrubber) {
    hifiScrubber.addEventListener('click', (e) => {
      if (!ytReady || !ytPlayer || typeof ytPlayer.getDuration !== 'function') return;
      const dur = ytPlayer.getDuration();
      if (!dur || dur <= 0) return;
      const rect = hifiScrubber.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      ytPlayer.seekTo(ratio * dur, true);
      if (!isPlaying) {
        userPaused = false;
        ytPlayer.unMute();
        ytPlayer.playVideo();
        isPlaying = true;
        syncMusicUI();
      }
      haptic(10);
    });
  }

  function syncMusicUI() {
    const track = TRACKS[currentTrackIndex];
    pillCover.src = track.cover;
    pillTrackTitle.textContent = track.title;
    pillTrackArtist.textContent = track.artist;

    if (blockChipCover && blockChipText) {
      blockChipCover.src = track.cover;
      blockChipText.textContent = `${track.title} · ${track.artist}`;
    }

    npCover.src = track.cover;
    vinylCover.src = track.cover;
    if (hifiBackdrop) hifiBackdrop.style.backgroundImage = `url('${track.cover}')`;
    npTitle.textContent = track.title;
    npArtist.textContent = track.artist;
    npNote.textContent = track.note;
    npStatus.textContent = isPlaying ? 'EN REPRODUCCIÓN' : 'PAUSADA';

    musicPill.classList.toggle('playing', isPlaying);
    pillPlayBtn.classList.toggle('is-playing', isPlaying);
    stPlayBtn.classList.toggle('is-playing', isPlaying);
    vinylDisc.classList.toggle('spinning', isPlaying);
    if (vinylTonearm) vinylTonearm.classList.toggle('playing', isPlaying);
    if (soundWave) soundWave.classList.toggle('playing', isPlaying);
    document.body.classList.toggle('music-playing', isPlaying);

    renderMusicLists();
    renderHiFiLyrics(false);
  }

  function playTrack(idx, autoPlay = true, startSeconds = null) {
    playingSpecialId = null;
    const targetIdx = (idx + TRACKS.length) % TRACKS.length;
    currentTrackIndex = targetIdx;
    const track = TRACKS[currentTrackIndex];
    const wasSameVideo = loadedVideoId === track.id;
    const startInt = startSeconds !== null ? Math.max(0, Math.floor(startSeconds)) : null;

    if (ytReady && ytPlayer && typeof ytPlayer.loadVideoById === 'function') {
      if (autoPlay) {
        ytPlayer.unMute();
        if (wasSameVideo && startInt !== null && typeof ytPlayer.seekTo === 'function') {
          pendingSeekAfterLoad = null;
          ytPlayer.seekTo(startInt, true);
        } else if (wasSameVideo) {
          pendingSeekAfterLoad = null;
        } else {
          loadedVideoId = track.id;
          pendingSeekAfterLoad = (startInt !== null && startInt > 0) ? startInt : null;
          ytPlayer.loadVideoById({ videoId: track.id, startSeconds: startInt || 0 });
        }
        ytPlayer.playVideo();
        isPlaying = true;
      } else {
        loadedVideoId = track.id;
        pendingSeekAfterLoad = null;
        ytPlayer.cueVideoById(track.id);
        isPlaying = false;
      }
      pendingStartSeconds = null;
    } else if (autoPlay) {
      pendingPlay = true;
      pendingStartSeconds = startInt;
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
    if (userPaused || !ytReady || !ytPlayer) return;
    if (isPlaying) {
      unlockedAudio = true;
      document.removeEventListener('pointerdown', unlockAudioOnGesture);
      document.removeEventListener('touchstart', unlockAudioOnGesture);
      document.removeEventListener('click', unlockAudioOnGesture);
      document.removeEventListener('keydown', unlockAudioOnGesture);
      return;
    }
    try {
      ytPlayer.unMute();
      ytPlayer.setVolume(100);
      ytPlayer.playVideo();
    } catch (_) {
      /* retry on next gesture */
    }
  }
  document.addEventListener('pointerdown', unlockAudioOnGesture, { passive: true });
  document.addEventListener('touchstart', unlockAudioOnGesture, { passive: true });
  document.addEventListener('click', unlockAudioOnGesture, { passive: true });
  document.addEventListener('keydown', unlockAudioOnGesture, { passive: true });

  function closeMusicDrawer() {
    musicDrawer.hidden = true;
    musicPillWrap.classList.remove('open');
  }

  pillPlayBtn.addEventListener('click', (e) => { e.stopPropagation(); togglePlay(); });
  pillNextBtn.addEventListener('click', (e) => { e.stopPropagation(); manualTrackSelected = true; userPaused = false; playTrack(currentTrackIndex + 1, true); });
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
  stPrevBtn.addEventListener('click', () => { manualTrackSelected = true; userPaused = false; playTrack(currentTrackIndex - 1, true); });
  stNextBtn.addEventListener('click', () => { manualTrackSelected = true; userPaused = false; playTrack(currentTrackIndex + 1, true); });

  let ytPlayerCreated = false;

  function createYouTubePlayer() {
    if (ytPlayerCreated || !window.YT || !window.YT.Player) return;
    ytPlayerCreated = true;
    const pVars = {
      autoplay: 0,
      controls: 0,
      playsinline: 1,
      rel: 0,
      modestbranding: 1,
      enablejsapi: 1
    };
    if (window.location.protocol === 'http:' || window.location.protocol === 'https:') {
      pVars.origin = window.location.origin;
    }
    ytPlayer = new YT.Player('yt-player', {
      height: '200',
      width: '200',
      videoId: TRACKS[currentTrackIndex].id,
      playerVars: pVars,
      events: {
        onReady: () => {
          ytReady = true;
          if (pendingPlay && !userPaused) {
            pendingPlay = false;
            const startAt = pendingStartSeconds;
            pendingStartSeconds = null;
            ytPlayer.unMute();
            ytPlayer.setVolume(100);
            if (playingSpecialId) {
              ytPlayer.loadVideoById({ videoId: playingSpecialId, startSeconds: startAt || 0 });
            } else if (startAt !== null) {
              ytPlayer.loadVideoById({ videoId: TRACKS[currentTrackIndex].id, startSeconds: startAt });
            }
            ytPlayer.playVideo();
          }
        },
        onStateChange: (event) => {
          if (event.data === YT.PlayerState.PLAYING) {
            isPlaying = true;
            if (pendingSeekAfterLoad !== null && typeof ytPlayer.getCurrentTime === 'function' && typeof ytPlayer.seekTo === 'function') {
              const targetSec = pendingSeekAfterLoad;
              pendingSeekAfterLoad = null;
              const curSec = ytPlayer.getCurrentTime() || 0;
              if (Math.abs(curSec - targetSec) > 2.5) {
                ytPlayer.seekTo(targetSec, true);
              }
            }
            syncMusicUI();
          } else if (event.data === YT.PlayerState.PAUSED) {
            isPlaying = false;
            syncMusicUI();
          } else if (event.data === YT.PlayerState.ENDED) {
            if (currentSlide === 10 || manualTrackSelected) {
              playTrack(currentTrackIndex + 1, true);
            } else {
              playTrack(DEFAULT_TRACK_INDEX, true);
            }
          }
        },
        onError: () => {
          isPlaying = false;
          if (!playingSpecialId && currentTrackIndex === DEFAULT_TRACK_INDEX) {
            // Fallback to Online if default video ever fails to embed
            playTrack(0, true);
            return;
          }
          syncMusicUI();
        }
      }
    });
  }

  window.onYouTubeIframeAPIReady = createYouTubePlayer;
  if (window.YT && window.YT.Player) {
    createYouTubePlayer();
  }

  /* ========================================================================
     11. NUEVO PUZZLE — MEMORIA DE CRISTAL (12 CARTAS 3D · 6 PARES REALES)
     ======================================================================== */
  const MEMORY_PAIRS = [
    { id: 0, img: 'img/foto-1-nueva.jpeg', label: 'Inolvidable', whisper: 'Esa foto con la que me derretí por vos.' },
    { id: 1, img: 'img/foto-1.jpeg', label: 'Tus ojitos', whisper: 'Tus ojitos café que honestamente me quitan el sueño.' },
    { id: 2, img: 'img/foto-2.jpeg', label: 'Siendo tú', whisper: 'Cuando destacas simplemente siendo tú.' },
    { id: 3, img: 'img/cafe-marron.jpeg', label: 'Un café', whisper: 'El café en el que te busqué con la mirada y me derretí.' },
    { id: 4, img: 'img/carro-blanco.jpeg', label: 'Pelirroja', whisper: 'Ese pelirrojo que siempre asocio con WO OH OH.' },
    { id: 5, img: 'img/patio-fachada.jpeg', label: 'El Patio', whisper: '29 de octubre — nuestra primera salida inolvidable.' }
  ];

  let memDeck = [];
  let memFirst = null;
  let memSecond = null;
  let memLock = false;
  let memMatched = 0;
  let memMoves = 0;

  function initMemoryGame() {
    if (!memoryBoard) return;
    memDeck = [...MEMORY_PAIRS, ...MEMORY_PAIRS].map((item, uid) => ({ ...item, uid, matched: false }));
    for (let i = memDeck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [memDeck[i], memDeck[j]] = [memDeck[j], memDeck[i]];
    }
    memFirst = null;
    memSecond = null;
    memLock = false;
    memMatched = 0;
    memMoves = 0;
    if (memoryPairsEl) memoryPairsEl.textContent = `0 / ${MEMORY_PAIRS.length}`;
    if (memoryMovesEl) memoryMovesEl.textContent = '0';
    if (memoryWhisperEl) memoryWhisperEl.textContent = 'Voltea dos cartas doradas para conectar cada momento.';
    if (memoryReward) memoryReward.hidden = true;

    memoryBoard.innerHTML = '';
    memDeck.forEach((cardData, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mem-card';
      btn.dataset.idx = String(idx);
      btn.setAttribute('aria-label', `Carta de memoria ${idx + 1}`);
      btn.innerHTML = `
        <div class="mem-inner">
          <div class="mem-face mem-back"><span class="mem-crest">S</span></div>
          <div class="mem-face mem-front"><img src="${cardData.img}" alt="${cardData.label}" /></div>
        </div>
      `;
      btn.addEventListener('click', () => handleMemoryTap(btn, cardData));
      memoryBoard.appendChild(btn);
    });
  }

  function celebrateMemoryWin() {
    if (memoryReward) memoryReward.hidden = false;
    if (memoryWhisperEl) memoryWhisperEl.textContent = 'Todos los recuerdos conectados.';
    haptic([24, 35, 40]);
    if (memoryBoard) {
      const r = memoryBoard.getBoundingClientRect();
      fireConfetti(r.left + r.width / 2, r.top + r.height / 2, 100);
    }
    launchFireworks(3);
  }

  function handleMemoryTap(cardEl, cardData) {
    if (memLock || cardEl.classList.contains('flipped') || cardEl.classList.contains('matched')) return;
    haptic(10);
    cardEl.classList.add('flipped');

    if (!memFirst) {
      memFirst = { el: cardEl, data: cardData };
      return;
    }

    memSecond = { el: cardEl, data: cardData };
    memMoves++;
    if (memoryMovesEl) memoryMovesEl.textContent = String(memMoves);

    if (memFirst.data.id === memSecond.data.id) {
      memFirst.el.classList.add('matched');
      memSecond.el.classList.add('matched');
      memMatched++;
      if (memoryPairsEl) memoryPairsEl.textContent = `${memMatched} / ${MEMORY_PAIRS.length}`;
      const r = cardEl.getBoundingClientRect();
      burstSparks(r.left + r.width / 2, r.top + r.height / 2, 22);
      haptic(18);
      memFirst = null;
      memSecond = null;
      if (memMatched === MEMORY_PAIRS.length) {
        setTimeout(celebrateMemoryWin, 320);
      }
    } else {
      memLock = true;
      setTimeout(() => {
        if (memFirst) memFirst.el.classList.remove('flipped');
        if (memSecond) memSecond.el.classList.remove('flipped');
        memFirst = null;
        memSecond = null;
        memLock = false;
      }, 720);
    }
  }

  if (memoryShuffleBtn) memoryShuffleBtn.addEventListener('click', initMemoryGame);
  if (memoryRevealBtn) {
    memoryRevealBtn.addEventListener('click', () => {
      if (!memoryBoard) return;
      memoryBoard.querySelectorAll('.mem-card').forEach((c) => {
        c.classList.add('flipped', 'matched');
      });
      memMatched = MEMORY_PAIRS.length;
      if (memoryPairsEl) memoryPairsEl.textContent = `${MEMORY_PAIRS.length} / ${MEMORY_PAIRS.length}`;
      celebrateMemoryWin();
    });
  }

  /* ========================================================================
     11B. ARBOLITO DE NAVIDAD 3D INTERACTIVO (CANVAS 60FPS + 6 DESEOS)
     ======================================================================== */
  const TREE_WISHES = [
    'Deseo 01 — Que nunca pierdas esa risa capaz de arreglarme cualquier día.',
    'Deseo 02 — Que nunca falte el próximo café juntos para seguir recuperando el hogar.',
    'Deseo 03 — Que este diciembre te regale toda la paz, luz y alegría que mereces.',
    'Deseo 04 — Más noches de series, películas y revanchas de Plato sin mirar el reloj.',
    'Deseo 05 — Seguir recibiendo tus videonotas icónicas que me alegran la jornada.',
    'Deseo 06 — Feliz Navidad, Sarai. Gracias por haber sido lo mejor de mi 2026.'
  ];

  let treeRafId = null;
  let treeLitCount = 0;
  let treeRotY = 0;
  let treeVelY = 0.008;
  let treePulse = 0;
  let treeWaveY = 2.0; // Sweeps from bottom (1.3) up to summit (-1.3) on every illuminate!
  let treeEnterTs = 0;
  let treeNeedles = [];
  let treeGarland = [];
  let treeOrnaments = [];
  let treeSnow = [];

  function buildTreeGeometry() {
    treeNeedles = [];
    treeGarland = [];
    treeOrnaments = [];
    treeSnow = [];

    // 720 rich layered pine needles in fuller tiered Christmas tree silhouette
    for (let i = 0; i < 720; i++) {
      const h = Math.pow(Math.random(), 0.72); // fuller lower tiers
      const tierMod = 0.76 + 0.28 * Math.sin(h * Math.PI * 14);
      const radius = (0.05 + h * 1.12) * tierMod * (0.48 + Math.random() * 0.52);
      const ang = Math.random() * Math.PI * 2;
      treeNeedles.push({
        x: Math.cos(ang) * radius,
        y: (h - 0.50) * 2.38,
        z: Math.sin(ang) * radius,
        size: 1.5 + Math.random() * 2.2,
        frost: Math.random() > 0.72,
        twinkle: Math.random() * Math.PI * 2
      });
    }

    // Lush spiraling champagne-gold & ruby fairy-light garland (200 bulbs)
    const gSteps = 200;
    for (let i = 0; i < gSteps; i++) {
      const t = i / gSteps;
      const ang = t * Math.PI * 13;
      const r = 0.07 + t * 1.14;
      treeGarland.push({
        x: Math.cos(ang) * r,
        y: (t - 0.50) * 2.36,
        z: Math.sin(ang) * r,
        ruby: i % 4 === 0,
        phase: i * 0.32
      });
    }

    // 6 interactive 3D glass ornaments placed artfully around the tree
    const ornamentHeights = [0.26, 0.40, 0.54, 0.66, 0.78, 0.89];
    ornamentHeights.forEach((h, idx) => {
      const ang = idx * 1.18 + 0.4;
      const r = 0.12 + h * 1.06;
      treeOrnaments.push({
        x: Math.cos(ang) * r,
        y: (h - 0.48) * 2.32,
        z: Math.sin(ang) * r,
        ruby: idx % 2 === 0
      });
    });

    for (let i = 0; i < 42; i++) {
      treeSnow.push({
        x: Math.random(),
        y: Math.random(),
        r: 0.9 + Math.random() * 1.7,
        vy: 0.0014 + Math.random() * 0.0022,
        phase: Math.random() * Math.PI * 2
      });
    }
  }

  function updateTreeUI() {
    const total = TREE_WISHES.length;
    if (treeWishTag) {
      treeWishTag.textContent = treeLitCount === total
        ? `ÁRBOL ENCENDIDO · ${total} / ${total} · FELIZ NAVIDAD`
        : `ESFERAS ENCENDIDAS · ${treeLitCount} / ${total}`;
    }
    if (treeWishText) {
      treeWishText.textContent = treeLitCount === 0
        ? 'Toca el árbol o el botón de abajo para encender tu primer deseo de Navidad.'
        : TREE_WISHES[treeLitCount - 1];
    }
    if (treeLightLabel) {
      treeLightLabel.textContent = treeLitCount >= total
        ? 'Iluminar en modo gala'
        : `Colgar esfera (${treeLitCount}/${total})`;
    }
    if (treeWishCard) {
      treeWishCard.classList.toggle('gala', treeLitCount >= total);
    }
  }

  function lightNextOrnament() {
    const total = TREE_WISHES.length;
    if (treeLitCount < total) {
      treeLitCount++;
    }
    treePulse = 1.25;
    treeWaveY = 1.3;
    treeVelY = 0.055;
    haptic(treeLitCount === total ? [24, 30, 42] : 16);
    updateTreeUI();

    if (treeCanvas) {
      const r = treeCanvas.getBoundingClientRect();
      burstSparks(r.left + r.width / 2, r.top + r.height * 0.42, treeLitCount === total ? 42 : 24);
      if (treeLitCount === total) {
        fireConfetti(r.left + r.width / 2, r.top + r.height * 0.3, 100);
        launchFireworks(5);
      }
    }
  }

  function drawStarShape(ctx, cx, cy, spikes, outerR, innerR) {
    let rot = (Math.PI / 2) * 3;
    const step = Math.PI / spikes;
    ctx.beginPath();
    ctx.moveTo(cx, cy - outerR);
    for (let i = 0; i < spikes; i++) {
      ctx.lineTo(cx + Math.cos(rot) * outerR, cy + Math.sin(rot) * outerR);
      rot += step;
      ctx.lineTo(cx + Math.cos(rot) * innerR, cy + Math.sin(rot) * innerR);
      rot += step;
    }
    ctx.closePath();
  }

  function startTreeLoop() {
    if (!treeCanvas || treeRafId) return;
    const ctx = treeCanvas.getContext('2d');
    if (!ctx) return;

    let w = 300;
    let h = 368;
    function resizeTree() {
      const rect = treeCanvas.getBoundingClientRect();
      w = Math.max(220, rect.width || 300);
      h = Math.max(280, rect.height || 368);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      treeCanvas.width = Math.floor(w * dpr);
      treeCanvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resizeTree();
    treeEnterTs = performance.now();

    function syncSnowmanLyrics(now) {
      if (!smLine1 || !smLine2) return;
      let curT = null;
      if (
        ytReady &&
        ytPlayer &&
        loadedVideoId === SNOWMAN_VIDEO_ID &&
        typeof ytPlayer.getCurrentTime === 'function' &&
        typeof ytPlayer.getPlayerState === 'function' &&
        ytPlayer.getPlayerState() === YT.PlayerState.PLAYING
      ) {
        curT = ytPlayer.getCurrentTime();
      } else if (userPaused || !ytReady) {
        curT = SNOWMAN_START_SEC + (now - treeEnterTs) / 1000;
      }
      if (curT === null) return;

      let active = SNOWMAN_LYRICS[0];
      for (let i = 0; i < SNOWMAN_LYRICS.length; i++) {
        if (curT >= SNOWMAN_LYRICS[i].t) active = SNOWMAN_LYRICS[i];
        else break;
      }
      if (smLine1.textContent !== active.l1) {
        smLine1.classList.remove('show');
        smLine2.classList.remove('show');
        smLine1.textContent = active.l1;
        smLine2.textContent = active.l2;
        requestAnimationFrame(() => {
          smLine1.classList.add('show');
          smLine2.classList.add('show');
        });
      }
    }

    function renderTree(now) {
      if (currentSlide !== 12) {
        treeRafId = null;
        return;
      }

      const t = now * 0.001;
      treeRotY += treeVelY;
      treeVelY += (0.009 - treeVelY) * 0.04;
      treePulse *= 0.94;
      if (treeWaveY > -1.8) treeWaveY -= 0.042;

      ctx.clearRect(0, 0, w, h);

      const cx = w * 0.5;
      const cy = h * 0.54;
      const scale = Math.min(w, h) * 0.34;
      const galaRatio = treeLitCount / TREE_WISHES.length;

      // Soft warm winter halo behind tree
      const halo = ctx.createRadialGradient(cx, cy - scale * 0.25, 10, cx, cy, scale * 1.6);
      halo.addColorStop(0, `rgba(236, 208, 149, ${(0.08 + galaRatio * 0.16 + treePulse * 0.14).toFixed(3)})`);
      halo.addColorStop(0.55, `rgba(24, 108, 86, ${(0.12 + galaRatio * 0.14).toFixed(3)})`);
      halo.addColorStop(1, 'rgba(4, 10, 12, 0)');
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, w, h);

      // Snow inside snowglobe
      for (let i = 0; i < treeSnow.length; i++) {
        const s = treeSnow[i];
        s.y += s.vy * (1 + galaRatio * 0.6);
        s.phase += 0.025;
        if (s.y > 1.02) { s.y = -0.02; s.x = Math.random(); }
        const sx = (s.x + Math.sin(s.phase) * 0.015) * w;
        const sy = s.y * h;
        ctx.beginPath();
        ctx.arc(sx, sy, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(248, 244, 236, ${(0.25 + galaRatio * 0.28).toFixed(3)})`;
        ctx.fill();
      }

      // Trunk base
      ctx.fillStyle = '#2d1c14';
      ctx.fillRect(cx - scale * 0.11, cy + scale * 1.15, scale * 0.22, scale * 0.32);

      const cosY = Math.cos(treeRotY);
      const sinY = Math.sin(treeRotY);

      const drawables = [];
      const project = (px, py, pz) => {
        const rx = px * cosY - pz * sinY;
        const rz = px * sinY + pz * cosY;
        const persp = 3.8 / (3.8 - rz);
        return { x: cx + rx * scale * persp, y: cy + py * scale * persp, z: rz, persp };
      };

      // Needles
      for (let i = 0; i < treeNeedles.length; i++) {
        const n = treeNeedles[i];
        const p = project(n.x, n.y, n.z);
        drawables.push({ type: 'needle', ...p, size: n.size, frost: n.frost, twinkle: n.twinkle });
      }

      // Garland lights
      for (let i = 0; i < treeGarland.length; i++) {
        const g = treeGarland[i];
        const p = project(g.x, g.y, g.z);
        drawables.push({ type: 'garland', ...p, ruby: g.ruby, phase: g.phase });
      }

      // 6 Ornaments
      for (let i = 0; i < treeOrnaments.length; i++) {
        const o = treeOrnaments[i];
        const p = project(o.x, o.y, o.z);
        drawables.push({ type: 'ornament', ...p, ruby: o.ruby, lit: i < treeLitCount });
      }

      drawables.sort((a, b) => a.z - b.z);

      for (let i = 0; i < drawables.length; i++) {
        const d = drawables[i];
        const depth = Math.max(0.28, Math.min(1.15, 0.72 + d.z * 0.35));

        if (d.type === 'needle') {
          const glow = 0.5 + 0.5 * Math.sin(t * 2.4 + d.twinkle);
          ctx.beginPath();
          ctx.arc(d.x, d.y, d.size * d.persp, 0, Math.PI * 2);
          if (d.frost) {
            ctx.fillStyle = `rgba(175, 224, 210, ${(0.24 + depth * 0.32 + glow * 0.14).toFixed(3)})`;
          } else {
            const gCol = Math.round(78 + depth * 92 + galaRatio * 24);
            ctx.fillStyle = `rgba(${Math.round(14 + depth * 22)}, ${gCol}, ${Math.round(52 + depth * 48)}, ${(0.35 + depth * 0.55).toFixed(3)})`;
          }
          ctx.fill();
        } else if (d.type === 'garland') {
          const pulse = 0.55 + 0.45 * Math.sin(t * 3.8 + d.phase);
          const waveBoost = Math.max(0, 1 - Math.abs((d.y - cy) / scale - treeWaveY) * 2.6);
          const alpha = (0.24 + galaRatio * 0.68 + treePulse * 0.25 + waveBoost * 0.65) * pulse * depth;
          const r = (1.7 + galaRatio * 1.4 + waveBoost * 2.2) * d.persp;
          ctx.beginPath();
          ctx.arc(d.x, d.y, r, 0, Math.PI * 2);
          ctx.fillStyle = d.ruby
            ? `rgba(245, 58, 92, ${Math.min(1, alpha).toFixed(3)})`
            : `rgba(255, 232, 174, ${Math.min(1, alpha).toFixed(3)})`;
          ctx.fill();
        } else if (d.type === 'ornament') {
          const rad = (d.lit ? 7.8 + treePulse * 2.4 : 4.8) * d.persp;
          if (d.lit) {
            const og = ctx.createRadialGradient(d.x, d.y, 1, d.x, d.y, rad * 2.3);
            og.addColorStop(0, d.ruby ? 'rgba(255, 72, 104, 0.72)' : 'rgba(255, 232, 168, 0.78)');
            og.addColorStop(1, 'rgba(0, 0, 0, 0)');
            ctx.fillStyle = og;
            ctx.beginPath();
            ctx.arc(d.x, d.y, rad * 2.3, 0, Math.PI * 2);
            ctx.fill();
          }

          ctx.beginPath();
          ctx.arc(d.x, d.y, rad, 0, Math.PI * 2);
          if (!d.lit) {
            ctx.fillStyle = 'rgba(132, 148, 151, 0.34)';
          } else {
            ctx.fillStyle = d.ruby ? '#df3050' : '#f2d38e';
          }
          ctx.fill();

          if (d.lit) {
            ctx.beginPath();
            ctx.arc(d.x - rad * 0.3, d.y - rad * 0.3, rad * 0.28, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
            ctx.fill();
          }
        }
      }

      // Radiant 8-point Summit Star
      const starY = cy - scale * 1.24;
      const starGlowR = (24 + galaRatio * 34 + treePulse * 22);
      const sg = ctx.createRadialGradient(cx, starY, 2, cx, starY, starGlowR);
      sg.addColorStop(0, `rgba(255, 246, 214, ${(0.75 + galaRatio * 0.25).toFixed(3)})`);
      sg.addColorStop(0.45, `rgba(236, 208, 149, ${(0.28 + galaRatio * 0.38).toFixed(3)})`);
      sg.addColorStop(1, 'rgba(236, 208, 149, 0)');
      ctx.fillStyle = sg;
      ctx.beginPath();
      ctx.arc(cx, starY, starGlowR, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      ctx.translate(cx, starY);
      ctx.rotate(t * (0.25 + galaRatio * 0.45));
      drawStarShape(ctx, 0, 0, 8, 11 + galaRatio * 6 + treePulse * 4, 4.5 + galaRatio * 2.2);
      ctx.fillStyle = '#fff5d6';
      ctx.fill();
      ctx.restore();

      treeRafId = requestAnimationFrame(renderTree);
    }

    treeRafId = requestAnimationFrame(renderTree);
  }

  function stopTreeLoop() {
    if (treeRafId) {
      cancelAnimationFrame(treeRafId);
      treeRafId = null;
    }
  }

  function initChristmasTree() {
    buildTreeGeometry();
    updateTreeUI();

    if (treeCanvas) {
      let dragging = false;
      let moved = false;
      let startX = 0;

      treeCanvas.addEventListener('pointerdown', (e) => {
        dragging = true;
        moved = false;
        startX = e.clientX;
        treeCanvas.setPointerCapture(e.pointerId);
      });

      treeCanvas.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        const dx = e.clientX - startX;
        if (Math.abs(dx) > 6) moved = true;
        treeRotY += dx * 0.012;
        treeVelY = dx * 0.0025;
        startX = e.clientX;
      });

      const endTreeDrag = () => {
        if (!dragging) return;
        dragging = false;
        if (!moved) lightNextOrnament();
      };

      treeCanvas.addEventListener('pointerup', endTreeDrag);
      treeCanvas.addEventListener('pointercancel', endTreeDrag);
    }

    if (treeLightBtn) treeLightBtn.addEventListener('click', lightNextOrnament);
    if (treeResetBtn) {
      treeResetBtn.addEventListener('click', () => {
        treeLitCount = 0;
        treePulse = 0;
        updateTreeUI();
      });
    }
  }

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
    haptic(letterTaps >= REQUIRED_TAPS ? [30, 40, 45] : 14);

    const r = waxSeal.getBoundingClientRect();
    burstSparks(r.left + r.width / 2, r.top + r.height / 2, 16 + letterTaps);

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
     13. SECRET EASTER EGG: CINEMATIC SUPERNOVA -> HIGH-RES 3D BINARY ROSE
     ======================================================================== */
  let roseAnimId = null;
  let roseActive = false;

  function build3DBinaryRosePoints() {
    const pts = [];

    // 1. High-Res Sculpted 3D Parametric Rose Bloom (Lush Layered Crimson Petals)
    const uSteps = 22;
    const vSteps = 44;
    for (let iv = 0; iv <= vSteps; iv++) {
      const v = iv / vSteps;
      const theta = v * Math.PI * 14; // 7 rich spiral wraps
      const petalMod = 1 - 0.5 * Math.pow(1.25 * Math.pow(1 - ((3.6 * v) % 1), 2) - 0.25, 2);
      const phi = (Math.PI / 2) * Math.exp(-theta / (8.5 * Math.PI));

      for (let iu = 1; iu <= uSteps; iu++) {
        const u = iu / uSteps;
        // Thin out only the very tight inner center so outer petals stay razor-crisp
        if (u < 0.35 && (iu + iv) % 2 === 0) continue;
        if (u < 0.72 && iu % 2 === 0 && iv % 2 === 1) continue;

        const yCurve = 1.95653 * u * u * Math.pow(1.27689 * u - 1, 2) * Math.sin(phi);
        const rPetal = petalMod * (u * Math.sin(phi) + yCurve * Math.cos(phi));

        const x = rPetal * Math.cos(theta) * 1.18;
        const z = rPetal * Math.sin(theta) * 1.18;
        const y = -petalMod * (u * Math.cos(phi) - yCurve * Math.sin(phi)) * 1.18 - 0.52;

        const isRim = u >= 0.88;
        const shade = Math.min(1, 0.28 + u * 0.72);
        pts.push({
          tx: x, ty: y, tz: z,
          kind: isRim ? 'rim' : 'petal',
          shade,
          bit: Math.random() > 0.5 ? '1' : '0',
          flipTimer: Math.floor(Math.random() * 80)
        });
      }
    }

    // 2. Five Sculpted Emerald Calyx Sepals cupping the flower base
    for (let s = 0; s < 5; s++) {
      const baseAngle = (s / 5) * Math.PI * 2 + 0.3;
      for (let k = 0; k < 12; k++) {
        const t = k / 11;
        const r = 0.07 + t * 0.54;
        const droop = Math.pow(t, 1.7) * 0.3;
        pts.push({
          tx: Math.cos(baseAngle) * r,
          ty: -0.02 + droop,
          tz: Math.sin(baseAngle) * r,
          kind: 'green',
          shade: 0.75 + t * 0.25,
          bit: Math.random() > 0.5 ? '1' : '0',
          flipTimer: Math.floor(Math.random() * 90)
        });
      }
    }

    // 3. Curved 3D Emerald Stem + Tiny Sculpted Thorns
    const stemSteps = 56;
    for (let i = 0; i <= stemSteps; i++) {
      const t = i / stemSteps;
      const sx = Math.sin(t * Math.PI * 1.15) * 0.17;
      const sy = 0.04 + t * 1.82;
      const sz = Math.cos(t * Math.PI * 0.85) * 0.1 - 0.1;

      const strands = i % 2 === 0 ? [-0.032, 0, 0.032] : [-0.016, 0.016];
      strands.forEach((ox) => {
        pts.push({
          tx: sx + ox, ty: sy, tz: sz,
          kind: 'green',
          shade: 0.58 + (1 - t) * 0.38,
          bit: Math.random() > 0.5 ? '1' : '0',
          flipTimer: Math.floor(Math.random() * 100)
        });
      });

      // Add subtle thorns along the stem
      if (i === 16 || i === 32 || i === 45) {
        const thornDir = i === 32 ? -1 : 1;
        for (let th = 1; th <= 3; th++) {
          pts.push({
            tx: sx + thornDir * (0.045 * th),
            ty: sy - 0.02 * th,
            tz: sz + 0.02,
            kind: 'greenBright',
            shade: 0.95,
            bit: '1',
            flipTimer: 999
          });
        }
      }
    }

    // 4. Two Detailed 3D Veined Emerald Leaves (Right & Left)
    const leafConfigs = [
      { attachY: 0.64, side: 1, yaw: 0.35, scale: 0.84 },
      { attachY: 1.1, side: -1, yaw: -0.45, scale: 0.76 }
    ];

    leafConfigs.forEach((cfg) => {
      const attachX = Math.sin(((cfg.attachY - 0.04) / 1.82) * Math.PI * 1.15) * 0.17;
      const attachZ = Math.cos(((cfg.attachY - 0.04) / 1.82) * Math.PI * 0.85) * 0.1 - 0.1;

      for (let lu = 1; lu <= 13; lu++) {
        const u = lu / 13;
        const halfWidth = Math.sin(u * Math.PI) * 0.38 * cfg.scale;
        const vCount = Math.max(1, Math.round(halfWidth * 20));

        for (let lv = -vCount; lv <= vCount; lv++) {
          const vn = vCount === 0 ? 0 : lv / vCount;
          const localX = u * cfg.scale * cfg.side;
          const localZ = vn * halfWidth;
          const localY = Math.sin(u * Math.PI) * -0.12 + Math.abs(vn) * 0.07 + u * 0.24;

          const rx = localX * Math.cos(cfg.yaw) - localZ * Math.sin(cfg.yaw);
          const rz = localX * Math.sin(cfg.yaw) + localZ * Math.cos(cfg.yaw);

          const isVein = lv === 0 || Math.abs(lv) === vCount;
          pts.push({
            tx: attachX + rx,
            ty: cfg.attachY + localY,
            tz: attachZ + rz,
            kind: isVein ? 'greenBright' : 'green',
            shade: isVein ? 1 : (0.52 + (1 - Math.abs(vn)) * 0.42),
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
    if (roseTopBar) roseTopBar.classList.remove('show');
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
    // 4 full seconds of multi-wave celebratory fireworks BEFORE the central Rose rocket launches!
    const ROCKET_LAUNCH_MS = 4000;
    const ESCORT_BURST_MS = 4900;
    const APEX_MS = 5300;
    const EXPLODE_MS = 5440; // Dramatic 140ms suspense hang at apex!
    const ROSE_START_MS = 5840;
    const ROSE_ASSEMBLE_DUR = 1850;

    // Pre-rose 4-second firework barrage schedule
    const preFireworks = [
      { at: 280, x: 0.24, y: 0.32, fired: false, palette: ['#ff2a55', '#ecd095', '#ffffff'] },
      { at: 720, x: 0.76, y: 0.28, fired: false, palette: ['#ecd095', '#ff5c7c', '#ffffff'] },
      { at: 1220, x: 0.50, y: 0.24, fired: false, palette: ['#ff1e4a', '#4ade80', '#ecd095'] },
      { at: 1700, x: 0.30, y: 0.42, fired: false, palette: ['#f8e9c6', '#ff2a55', '#ffffff'] },
      { at: 2150, x: 0.72, y: 0.40, fired: false, palette: ['#ff3b63', '#ecd095', '#4ade80'] },
      { at: 2680, x: 0.42, y: 0.26, fired: false, palette: ['#ff1e4a', '#ffffff', '#ecd095'] },
      { at: 3150, x: 0.62, y: 0.30, fired: false, palette: ['#ecd095', '#ff4d6d', '#ffffff'] },
      { at: 3560, x: 0.50, y: 0.22, fired: false, palette: ['#ff1a40', '#ecd095', '#4ade80', '#ffffff'] }
    ];

    const explodeX = W * 0.5;
    const explodeY = H * 0.34;

    const rocketTrail = [];
    const burstParticles = [];
    const shockwaves = [];
    const crackleQueue = [];
    let escortsBurst = false;
    let exploded = false;
    let uiShown = false;
    let shakeAmt = 0;

    // Subtle deep-space background binary dust
    const voidDust = Array.from({ length: 42 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      bit: Math.random() > 0.5 ? '1' : '0',
      vy: 0.12 + Math.random() * 0.25,
      alpha: 0.04 + Math.random() * 0.1,
      green: Math.random() > 0.65
    }));

    // Floating 3D orbital binary embers around the rose
    const orbitEmbers = Array.from({ length: 48 }, () => ({
      angle: Math.random() * Math.PI * 2,
      radius: 1.05 + Math.random() * 1.15,
      y: -1.15 + Math.random() * 2.8,
      speed: (Math.random() > 0.5 ? 1 : -1) * (0.004 + Math.random() * 0.008),
      bobPhase: Math.random() * Math.PI * 2,
      bit: Math.random() > 0.5 ? '1' : '0',
      isRed: Math.random() > 0.35
    }));

    // Build high-res 3D rose points with vortex spiral starting coordinates
    const rosePoints = build3DBinaryRosePoints();
    rosePoints.forEach((p) => {
      const a = Math.random() * Math.PI * 2;
      const dist = 40 + Math.random() * 220;
      p.sx = Math.cos(a) * dist;
      p.sy = Math.sin(a) * dist;
      p.swirl = (Math.random() > 0.5 ? 1 : -1) * (2.2 + Math.random() * 3.2);
      p.delay = Math.random() * 440;
      p.distFromCenter = Math.hypot(p.tx, p.ty + 0.4, p.tz);
    });

    let rotY = 0.25;
    let rotX = 0.22;
    let velY = 0.0095;
    let draggingRose = false;
    let dragDist = 0;
    let lastPX = 0;
    let lastPY = 0;
    let pulseWaveTime = -9999;

    const onDown = (e) => {
      draggingRose = true;
      dragDist = 0;
      lastPX = e.clientX;
      lastPY = e.clientY;
    };
    const onMove = (e) => {
      if (!draggingRose) return;
      const dx = e.clientX - lastPX;
      const dy = e.clientY - lastPY;
      dragDist += Math.hypot(dx, dy);
      lastPX = e.clientX;
      lastPY = e.clientY;
      rotY += dx * 0.011;
      rotX = Math.max(-0.9, Math.min(0.95, rotX + dy * 0.0085));
      velY = dx * 0.0016;
    };
    const onUp = () => {
      if (draggingRose && dragDist < 8 && exploded) {
        // Tap on the rose fires a glowing ripple pulse through all 1s & 0s!
        pulseWaveTime = performance.now();
        shockwaves.push({ x: W * 0.5, y: H * 0.41, r: 10, maxR: Math.min(W, H) * 0.42, alpha: 0.65, color: '255, 42, 78' });
        shockwaves.push({ x: W * 0.5, y: H * 0.41, r: 4, maxR: Math.min(W, H) * 0.3, alpha: 0.5, color: '74, 222, 128' });
      }
      draggingRose = false;
    };

    roseCanvas.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);

    function spawnMiniBurst(bx, by, count, palette) {
      shockwaves.push({ x: bx, y: by, r: 4, maxR: 95, alpha: 0.65, color: '223, 193, 154' });
      for (let i = 0; i < count; i++) {
        const a = Math.random() * Math.PI * 2;
        const sp = 1.6 + Math.random() * 4.4;
        burstParticles.push({
          x: bx, y: by, prevX: bx, prevY: by,
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp,
          color: palette[Math.floor(Math.random() * palette.length)],
          isBit: Math.random() > 0.6,
          bit: Math.random() > 0.5 ? '1' : '0',
          size: 1.4 + Math.random() * 1.6,
          life: 0,
          maxLife: 42 + Math.random() * 26
        });
      }
    }

    function triggerSupernovaExplosion(now) {
      exploded = true;
      shakeAmt = 14;

      // Triple concentric shockwave rings
      shockwaves.push({ x: explodeX, y: explodeY, r: 10, maxR: Math.min(W, H) * 0.62, alpha: 0.95, color: '255, 32, 72' });
      shockwaves.push({ x: explodeX, y: explodeY, r: 6, maxR: Math.min(W, H) * 0.46, alpha: 0.85, color: '223, 193, 154' });
      shockwaves.push({ x: explodeX, y: explodeY, r: 2, maxR: Math.min(W, H) * 0.34, alpha: 0.8, color: '52, 211, 153' });

      // 380 multi-ring chrysanthemum + willow + binary sparks
      const colors = ['#ff1a40', '#ff4d6d', '#ff85a1', '#ffffff', '#dfc19a', '#22c55e', '#4ade80'];
      for (let i = 0; i < 380; i++) {
        const layer = i < 140 ? 1.05 : (i < 260 ? 0.62 : 1.45);
        const angle = (i < 140 ? (i / 140) * Math.PI * 2 : Math.random() * Math.PI * 2) + (Math.random() - 0.5) * 0.14;
        const speed = (2.4 + Math.random() * 7.8) * layer;
        burstParticles.push({
          x: explodeX,
          y: explodeY,
          prevX: explodeX,
          prevY: explodeY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          color: colors[Math.floor(Math.random() * colors.length)],
          isBit: Math.random() > 0.58,
          bit: Math.random() > 0.5 ? '1' : '0',
          size: 1.5 + Math.random() * 2.2,
          life: 0,
          maxLife: 62 + Math.random() * 52
        });
      }

      // Queue 4 secondary perimeter crackle bursts 350–650ms later
      for (let c = 0; c < 4; c++) {
        const ca = (c / 4) * Math.PI * 2 + 0.45;
        const cr = Math.min(W, H) * (0.22 + Math.random() * 0.12);
        crackleQueue.push({
          at: now + 320 + c * 95,
          x: explodeX + Math.cos(ca) * cr,
          y: explodeY + Math.sin(ca) * cr * 0.72,
          fired: false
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

      // Apply decaying camera recoil shake
      ctx.save();
      if (shakeAmt > 0.2) {
        const sx = (Math.random() - 0.5) * shakeAmt;
        const sy = (Math.random() - 0.5) * shakeAmt;
        ctx.translate(sx, sy);
        shakeAmt *= 0.87;
      }

      ctx.fillStyle = elapsed < ROSE_START_MS ? 'rgba(0, 0, 0, 0.22)' : 'rgba(0, 0, 0, 0.88)';
      ctx.fillRect(-20, -20, W + 40, H + 40);

      // Subtle falling binary starfield in the pitch-black void
      ctx.font = '700 10px "Space Mono", monospace';
      for (let i = 0; i < voidDust.length; i++) {
        const d = voidDust[i];
        d.y += d.vy;
        if (d.y > H + 10) {
          d.y = -10;
          d.x = Math.random() * W;
        }
        ctx.fillStyle = d.green
          ? `rgba(34, 197, 94, ${d.alpha})`
          : `rgba(255, 42, 78, ${d.alpha})`;
        ctx.fillText(d.bit, d.x, d.y);
      }

      // Phase 1 (0–4s): Celebratory multi-wave fireworks across the black sky before the Rose rocket!
      for (let i = 0; i < preFireworks.length; i++) {
        const fw = preFireworks[i];
        if (!fw.fired && elapsed >= fw.at) {
          fw.fired = true;
          spawnMiniBurst(W * fw.x, H * fw.y, 76, fw.palette);
          shakeAmt = Math.max(shakeAmt, 4.5);
        }
      }

      // Phase 2: Main Spiraling Rocket + 2 Flanking Escort Rockets
      if (elapsed >= ROCKET_LAUNCH_MS && elapsed < EXPLODE_MS) {
        const climbT = Math.min(1, (elapsed - ROCKET_LAUNCH_MS) / (APEX_MS - ROCKET_LAUNCH_MS));
        const eased = 1 - Math.pow(1 - climbT, 2.3);
        const rx = W * 0.5 + Math.sin(climbT * Math.PI * 5) * (1 - climbT) * 14;
        const ry = H + 16 - (H + 16 - explodeY) * eased;

        // Flanking escort rockets
        if (elapsed < ESCORT_BURST_MS) {
          const et = (elapsed - ROCKET_LAUNCH_MS) / (ESCORT_BURST_MS - ROCKET_LAUNCH_MS);
          const ee = 1 - Math.pow(1 - et, 2);
          [-1, 1].forEach((side) => {
            const ex = W * 0.5 + side * (W * 0.19) * ee;
            const ey = H + 10 - (H * 0.52) * ee;
            rocketTrail.push({
              x: ex, y: ey, vx: (Math.random() - 0.5) * 0.8, vy: 1.8,
              life: 0, maxLife: 18, color: '#dfc19a'
            });
            ctx.beginPath();
            ctx.arc(ex, ey, 3, 0, Math.PI * 2);
            ctx.fillStyle = '#fff5ea';
            ctx.fill();
          });
        } else if (!escortsBurst) {
          escortsBurst = true;
          spawnMiniBurst(W * 0.31, H * 0.48, 36, ['#dfc19a', '#ff4d6d', '#ffffff']);
          spawnMiniBurst(W * 0.69, H * 0.48, 36, ['#dfc19a', '#4ade80', '#ffffff']);
        }

        // Double-helix ember trail behind main rocket
        if (elapsed < APEX_MS) {
          for (let k = 0; k < 5; k++) {
            const helix = Math.sin(elapsed * 0.03 + k) * 5;
            rocketTrail.push({
              x: rx + helix,
              y: ry + 4,
              vx: (Math.random() - 0.5) * 1.4,
              vy: 1.6 + Math.random() * 2.8,
              life: 0,
              maxLife: 26 + Math.random() * 18,
              color: k % 2 === 0 ? '#ff2448' : '#dfc19a'
            });
          }
        }

        // Rocket core glow (pulses right before detonation during suspense hang!)
        const hangPulse = elapsed >= APEX_MS ? 1.45 + Math.sin(elapsed * 0.08) * 0.35 : 1;
        const glowR = 26 * hangPulse;
        const glow = ctx.createRadialGradient(rx, ry, 1, rx, ry, glowR);
        glow.addColorStop(0, 'rgba(255, 255, 255, 1)');
        glow.addColorStop(0.3, 'rgba(255, 34, 72, 0.92)');
        glow.addColorStop(0.65, 'rgba(223, 193, 154, 0.35)');
        glow.addColorStop(1, 'rgba(255, 34, 72, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(rx, ry, glowR, 0, Math.PI * 2);
        ctx.fill();
      }

      // Rocket trails
      for (let i = rocketTrail.length - 1; i >= 0; i--) {
        const tr = rocketTrail[i];
        tr.x += tr.vx;
        tr.y += tr.vy;
        tr.life++;
        const a = Math.max(0, 1 - tr.life / tr.maxLife);
        ctx.fillStyle = tr.color;
        ctx.globalAlpha = a;
        ctx.beginPath();
        ctx.arc(tr.x, tr.y, 2 * a + 0.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
        if (tr.life >= tr.maxLife) rocketTrail.splice(i, 1);
      }

      // Phase 3: Supernova Detonation + Secondary Crackles
      if (elapsed >= EXPLODE_MS && !exploded) {
        triggerSupernovaExplosion(now);
      }

      for (let i = 0; i < crackleQueue.length; i++) {
        const cq = crackleQueue[i];
        if (!cq.fired && now >= cq.at) {
          cq.fired = true;
          spawnMiniBurst(cq.x, cq.y, 44, ['#ff2448', '#4ade80', '#ffffff', '#dfc19a']);
        }
      }

      // Supernova flash bloom
      if (exploded && elapsed < EXPLODE_MS + 640) {
        const ft = (elapsed - EXPLODE_MS) / 640;
        const flashAlpha = Math.pow(1 - ft, 1.5) * 0.78;
        const flashR = Math.min(W, H) * (0.14 + ft * 0.58);
        const fGrad = ctx.createRadialGradient(explodeX, explodeY, 4, explodeX, explodeY, flashR);
        fGrad.addColorStop(0, `rgba(255, 250, 252, ${flashAlpha.toFixed(3)})`);
        fGrad.addColorStop(0.32, `rgba(255, 28, 68, ${(flashAlpha * 0.72).toFixed(3)})`);
        fGrad.addColorStop(0.65, `rgba(34, 197, 94, ${(flashAlpha * 0.22).toFixed(3)})`);
        fGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = fGrad;
        ctx.beginPath();
        ctx.arc(explodeX, explodeY, flashR, 0, Math.PI * 2);
        ctx.fill();
      }

      // Concentric Shockwaves
      for (let i = shockwaves.length - 1; i >= 0; i--) {
        const sw = shockwaves[i];
        sw.r += (sw.maxR - sw.r) * 0.085;
        sw.alpha *= 0.925;
        ctx.beginPath();
        ctx.arc(sw.x, sw.y, sw.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${sw.color}, ${sw.alpha.toFixed(3)})`;
        ctx.lineWidth = 2;
        ctx.stroke();
        if (sw.alpha < 0.02) shockwaves.splice(i, 1);
      }

      // Burst sparks & binary embers
      for (let i = burstParticles.length - 1; i >= 0; i--) {
        const bp = burstParticles[i];
        bp.prevX = bp.x;
        bp.prevY = bp.y;
        bp.vx *= 0.964;
        bp.vy = bp.vy * 0.964 + 0.046;
        bp.x += bp.vx;
        bp.y += bp.vy;
        bp.life++;

        const alpha = Math.max(0, 1 - bp.life / bp.maxLife);
        ctx.globalAlpha = alpha;
        if (bp.isBit) {
          ctx.font = '700 12px "Space Mono", monospace';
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

      // Phase 4: Sculpted High-Res 3D Rotating Binary Rose (Red & Green 1s & 0s)
      if (elapsed >= ROSE_START_MS) {
        if (!draggingRose) {
          rotY += velY;
          velY += (0.009 - velY) * 0.04;
        }

        const roseCenterX = W * 0.5;
        const roseCenterY = H * 0.39;
        const scale = Math.min(W, H) * 0.215;
        const fov = 4.6;
        const formProgress = Math.min(1, (elapsed - ROSE_START_MS) / ROSE_ASSEMBLE_DUR);

        // Dual Crimson-Bloom + Emerald-Stem volumetric backdrop halo
        const redHalo = ctx.createRadialGradient(
          roseCenterX, roseCenterY - scale * 0.52, 8,
          roseCenterX, roseCenterY - scale * 0.45, scale * 1.35
        );
        redHalo.addColorStop(0, `rgba(255, 22, 62, ${(0.28 * formProgress).toFixed(3)})`);
        redHalo.addColorStop(0.55, `rgba(158, 18, 46, ${(0.1 * formProgress).toFixed(3)})`);
        redHalo.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = redHalo;
        ctx.fillRect(0, 0, W, H);

        const greenHalo = ctx.createRadialGradient(
          roseCenterX, roseCenterY + scale * 0.72, 6,
          roseCenterX, roseCenterY + scale * 0.72, scale * 1.05
        );
        greenHalo.addColorStop(0, `rgba(34, 197, 94, ${(0.18 * formProgress).toFixed(3)})`);
        greenHalo.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = greenHalo;
        ctx.fillRect(0, 0, W, H);

        const cosY = Math.cos(rotY);
        const sinY = Math.sin(rotY);
        const cosX = Math.cos(rotX);
        const sinX = Math.sin(rotX);
        const pulseElapsed = (now - pulseWaveTime) / 1000;

        const projected = [];

        // Project orbital 3D binary embers around the rose
        for (let i = 0; i < orbitEmbers.length; i++) {
          const oe = orbitEmbers[i];
          oe.angle += oe.speed;
          const ox = Math.cos(oe.angle) * oe.radius;
          const oz = Math.sin(oe.angle) * oe.radius;
          const oy = oe.y + Math.sin(now * 0.0018 + oe.bobPhase) * 0.08;

          const x1 = ox * cosY - oz * sinY;
          const z1 = ox * sinY + oz * cosY;
          const y2 = oy * cosX - z1 * sinX;
          const z2 = oy * sinX + z1 * cosX;
          const persp = fov / (fov + z2 + 1.8);

          projected.push({
            x: roseCenterX + x1 * scale * persp,
            y: roseCenterY + y2 * scale * persp,
            z: z2,
            persp,
            e: formProgress * 0.55,
            kind: oe.isRed ? 'orbitRed' : 'orbitGreen',
            shade: 0.75,
            bit: oe.bit,
            pulseBoost: 0
          });
        }

        // Project all 3D binary rose points with spiral vortex assembly & ripple pulse
        for (let i = 0; i < rosePoints.length; i++) {
          const p = rosePoints[i];
          const localT = Math.max(0, Math.min(1, (elapsed - ROSE_START_MS - p.delay) / (ROSE_ASSEMBLE_DUR - 300)));
          if (localT <= 0) continue;

          const e = 1 - Math.pow(1 - localT, 3);

          p.flipTimer--;
          if (p.flipTimer <= 0) {
            p.bit = p.bit === '1' ? '0' : '1';
            p.flipTimer = 45 + Math.floor(Math.random() * 130);
          }

          // Tap ripple wave expanding across the 3D rose
          let pulseBoost = 0;
          let radialPush = 1;
          if (pulseElapsed >= 0 && pulseElapsed < 1.35) {
            const waveR = pulseElapsed * 2.4;
            const delta = Math.abs(p.distFromCenter - waveR);
            if (delta < 0.36) {
              pulseBoost = (1 - delta / 0.36) * (1 - pulseElapsed / 1.35);
              radialPush = 1 + pulseBoost * 0.14;
            }
          }

          // Spiral vortex rotation as points fly in from the explosion
          const swirlAngle = (1 - e) * p.swirl;
          const vx = p.tx * radialPush;
          const vz = p.tz * radialPush;
          const sx3 = vx * Math.cos(swirlAngle) - vz * Math.sin(swirlAngle);
          const sz3 = vx * Math.sin(swirlAngle) + vz * Math.cos(swirlAngle);

          const x1 = sx3 * cosY - sz3 * sinY;
          const z1 = sx3 * sinY + sz3 * cosY;
          const y2 = p.ty * cosX - z1 * sinX;
          const z2 = p.ty * sinX + z1 * cosX;

          const persp = fov / (fov + z2 + 1.8);
          const targetSX = roseCenterX + x1 * scale * persp;
          const targetSY = roseCenterY + y2 * scale * persp;

          const startSX = explodeX + p.sx * (1 - e);
          const startSY = explodeY + p.sy * (1 - e);

          projected.push({
            x: startSX + (targetSX - startSX) * e,
            y: startSY + (targetSY - startSY) * e,
            z: z2,
            persp,
            e,
            kind: p.kind,
            shade: p.shade,
            bit: p.bit,
            pulseBoost
          });
        }

        projected.sort((a, b) => b.z - a.z);

        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        for (let i = 0; i < projected.length; i++) {
          const q = projected[i];
          const depthLight = Math.max(0.24, Math.min(1.18, 0.76 - q.z * 0.32));
          const intensity = Math.min(1, q.shade * depthLight + q.pulseBoost * 0.55);
          const fontSize = Math.max(8, Math.round((q.kind.startsWith('orbit') ? 9.5 : 11.4) * q.persp * (0.85 + q.e * 0.25 + q.pulseBoost * 0.22)));
          ctx.font = `700 ${fontSize}px "Space Mono", monospace`;

          if (q.kind === 'rim') {
            // Bright luminous ruby-pink outer petal highlight
            const r = 255;
            const g = Math.round(52 + intensity * 105 + q.pulseBoost * 80);
            const b = Math.round(88 + intensity * 85 + q.pulseBoost * 80);
            ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${(0.45 + intensity * 0.55) * q.e})`;
          } else if (q.kind === 'petal') {
            const r = Math.round(168 + intensity * 87);
            const g = Math.round(10 + intensity * 58 + q.pulseBoost * 75);
            const b = Math.round(34 + intensity * 62 + q.pulseBoost * 75);
            ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${(0.24 + intensity * 0.76) * q.e})`;
          } else if (q.kind === 'greenBright') {
            const r = Math.round(70 + intensity * 85);
            const g = Math.round(205 + intensity * 50);
            const b = Math.round(115 + intensity * 75);
            ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${(0.42 + intensity * 0.58) * q.e})`;
          } else if (q.kind === 'green') {
            const r = Math.round(14 + intensity * 54);
            const g = Math.round(122 + intensity * 124);
            const b = Math.round(48 + intensity * 64);
            ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${(0.28 + intensity * 0.72) * q.e})`;
          } else if (q.kind === 'orbitRed') {
            ctx.fillStyle = `rgba(255, 58, 92, ${(0.18 + depthLight * 0.42) * q.e})`;
          } else {
            ctx.fillStyle = `rgba(74, 222, 128, ${(0.16 + depthLight * 0.38) * q.e})`;
          }

          ctx.fillText(q.bit, q.x, q.y);
        }

        if (!uiShown && elapsed >= ROSE_START_MS + 1500) {
          uiShown = true;
          roseUi.classList.add('show');
          if (roseTopBar) roseTopBar.classList.add('show');
        }
      }

      ctx.restore();
      roseAnimId = requestAnimationFrame(renderFrame);
    }

    roseAnimId = requestAnimationFrame(renderFrame);
  }

  function closeBinaryRoseFinale() {
    roseActive = false;
    if (roseAnimId) cancelAnimationFrame(roseAnimId);
    roseUi.classList.remove('show');
    if (roseTopBar) roseTopBar.classList.remove('show');
    roseOverlay.classList.remove('visible');
    setTimeout(() => {
      if (!roseActive) roseOverlay.hidden = true;
    }, 650);
  }

  if (roseCloseBtn) roseCloseBtn.addEventListener('click', closeBinaryRoseFinale);
  if (roseReplayBtn) roseReplayBtn.addEventListener('click', startBinaryRoseFinale);

  /* ---------- INIT ---------- */
  initPointerAtmosphere();
  initCosmos();
  initFXCanvas();
  initIntroCurtain();
  buildProgressSegments();
  renderChaptersMenu();
  goToSlide(0, true);
  syncMusicUI();
  renderPatioStack();
  renderCafeStack();
  initConstellation();
  renderRitualDeck();
  renderCollectibleCards();
  renderPolaroidStack();
  initMemoryGame();
  initChristmasTree();
  updateLetterSeal();
})();
