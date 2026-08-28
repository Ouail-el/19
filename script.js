(() => {
  // Optional: set this to your Formspree endpoint to receive submitted wishes.
  // Example: window.WISH_ENDPOINT = 'https://formspree.io/f/xxxxxxxx';
  window.WISH_ENDPOINT = 'https://formspree.io/f/xkjnnery';

  'use strict';

  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* =========================
     PERSONALIZE THESE
     ========================= */

  const THINGS = [
    'your laugh',
    'your chaos',
    'your kindness',
    'your random stories',
    'your little reactions',
    'your confidence',
    'your sense of humor',
    'your stubborn side',
    'your energy',
    'your weirdness',
    'your good days',
    'your bad jokes',
    'your soft heart',
    'your random ideas',
    'your smile',
    'your ambition',
    'your presence',
    'simply... you ♡'
  ];

  const NOTE_TEXT = [
    'You make ordinary moments much more memorable.',
    'You have a talent for making people laugh when they least expect it.',
    'Never lose that little bit of chaos that makes you, you.',
    'I hope eighteen brings you more good days than bad ones.',
    'You deserve people who make you feel appreciated, always.',
    'Keep becoming whoever you want to become. There is no rush.',
    'Some people are easy to remember. You are one of them.',
    'May your next chapter be full of ridiculous stories worth telling.',
    'And yes, you are officially allowed to be dramatic about being 18. ♡'
  ];

  const QUIZ = [
    {
      q: 'What happens when Hind says “I have an idea”?',
      a: ['Something normal', 'Probably chaos', 'Everyone goes home', 'The universe pauses'],
      correct: 1
    },
    {
      q: 'What is Hind most likely to do?',
      a: ['Be completely predictable', 'Plan everything perfectly', 'Do something nobody expected', 'Go to sleep early'],
      correct: 2
    },
    {
      q: 'Hind at 18 is basically...',
      a: ['A responsible adult', 'A work in progress', 'A main character', 'All of the above, somehow'],
      correct: 3
    },
    {
      q: 'What should Hind do this year?',
      a: ['Overthink less', 'Laugh more', 'Make memories', 'All of them'],
      correct: 3
    },
    {
      q: 'Final question. Is Hind allowed to have an amazing 18th year?',
      a: ['No', 'Absolutely not', 'Obviously yes', 'The committee will decide'],
      correct: 2
    }
  ];

  const qs = s => document.querySelector(s);
  const qsa = s => [...document.querySelectorAll(s)];

  // Some mobile browsers are stricter about local files (file://).
  // Storage is optional, so the site must still work if it is unavailable.
  function save(key, value) {
    try { localStorage.setItem(key, value); } catch (_) {}
  }

  function removeSaved(key) {
    try { localStorage.removeItem(key); } catch (_) {}
  }

  /* =========================
     PARTICLES
     ========================= */

  function initParticles() {
    const field = qs('#particles');
    if (!field || reduceMotion) return;

    for (let i = 0; i < 22; i++) {
      const s = document.createElement('span');
      s.className = 'spark';
      s.style.left = Math.random() * 100 + '%';
      s.style.setProperty('--drift', ((Math.random() - .5) * 160) + 'px');
      s.style.animationDuration = (9 + Math.random() * 12) + 's';
      s.style.animationDelay = (-Math.random() * 15) + 's';
      s.style.opacity = .12 + Math.random() * .25;
      field.appendChild(s);
    }
  }

  /* =========================
     SCROLL REVEAL + PROGRESS
     ========================= */

  function initScroll() {
    const sections = qsa('[data-section]');
    const bar = qs('#progressBar');

    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('visible');
      });
    }, { threshold: .12 });

    sections.forEach(section => {
      section.classList.add('reveal');
      io.observe(section);
    });

    addEventListener('scroll', () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      if (bar) bar.style.width = (max ? scrollY / max * 100 : 0) + '%';
    }, { passive: true });
  }

  /* =========================
     GENERATED ORIGINAL SOUND
     ========================= */

  let audioCtx = null;

  function ensureAudio() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;

    audioCtx ||= new AC();

    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    return audioCtx;
  }

  function chime(notes = [523.25, 659.25, 783.99]) {
    if (reduceMotion) return;

    try {
      const ctx = ensureAudio();
      if (!ctx) return;

      const now = ctx.currentTime;

      notes.forEach((f, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.value = f;

        const t = now + i * .1;

        gain.gain.setValueAtTime(.0001, t);
        gain.gain.exponentialRampToValueAtTime(.08, t + .025);
        gain.gain.exponentialRampToValueAtTime(.0001, t + .7);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(t);
        osc.stop(t + .75);
      });
    } catch (_) {}
  }

  /* =========================
     HERO / START
     ========================= */

  function initStart() {
    qs('#startBtn')?.addEventListener('click', () => {
      save('hind18-seen', '1');
      ensureAudio();
      chime([523.25, 659.25]);

      qs('#sideA')?.scrollIntoView({
        behavior: reduceMotion ? 'auto' : 'smooth'
      });
    });
  }

  /* =========================
     SIDE A NOTES
     ========================= */

  function initTracks() {
    qsa('.track').forEach(track => {
      track.addEventListener('toggle', () => {
        if (!track.open) return;

        qsa('.track').forEach(other => {
          if (other !== track) other.open = false;
        });

        chime([392, 523.25, 659.25]);

        save('hind18-last-track', track.dataset.track || '');
      });
    });
  }

  /* =========================
     HIND.EXE
     ========================= */

  function initWarning() {
    const btn = qs('#warningBtn');
    const status = qs('#warningStatus');
    const terminal = qs('#terminalLine');

    if (terminal && !reduceMotion) {
      const text = 'AGE UPDATE DETECTED.';
      terminal.textContent = '';
      let i = 0;

      const type = () => {
        terminal.textContent = text.slice(0, i++);
        if (i <= text.length) setTimeout(type, 45);
      };

      setTimeout(type, 250);
    }

    btn?.addEventListener('click', () => {
      btn.textContent = 'ACCESS GRANTED ✓';
      status.textContent = 'status: birthday mode activated.';
      chime([523.25, 659.25]);

      setTimeout(() => {
        qs('#things')?.scrollIntoView({
          behavior: reduceMotion ? 'auto' : 'smooth'
        });
      }, 650);
    });
  }

  /* =========================
     18 CARDS
     ========================= */

  function initThings() {
    const grid = qs('#thingsGrid');
    if (!grid) return;

    THINGS.forEach((thing, i) => {
      const b = document.createElement('button');

      b.className = 'thing-card';
      b.type = 'button';

      b.innerHTML = `
        <span>${String(i + 1).padStart(2, '0')}</span>
        <b>${thing}</b>
      `;

      b.addEventListener('click', () => openNote(i));
      grid.appendChild(b);
    });
  }

  function openNote(i) {
    const modal = qs('#noteModal');
    if (!modal) return;

    qs('#noteNumber').textContent = String(i + 1).padStart(2, '0');
    qs('#noteTitle').textContent = i === 17 ? 'Simply you.' : 'For you.';
    qs('#noteText').textContent = NOTE_TEXT[i % NOTE_TEXT.length];

    modal.hidden = false;
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');

    chime([659.25, 783.99]);
  }

  function closeNote() {
    const modal = qs('#noteModal');

    if (modal) {
      modal.hidden = true;
      modal.setAttribute('aria-hidden', 'true');
    }

    document.body.classList.remove('modal-open');
  }

  /* =========================
     PHOTO + EVIDENCE
     ========================= */

  function initPhoto() {
    const modal = qs('#photoModal');

    qs('#photoViewerBtn')?.addEventListener('click', () => {
      if (!modal) return;

      modal.hidden = false;
      document.body.classList.add('modal-open');
    });

    qs('#photoClose')?.addEventListener('click', () => {
      if (modal) modal.hidden = true;
      document.body.classList.remove('modal-open');
    });

    qs('#hindPhoto')?.addEventListener('error', e => {
      e.currentTarget.alt = 'Put hind-funny.png in assets/images/';
    });

    qs('#modalPhoto')?.addEventListener('error', e => {
      e.currentTarget.alt = 'Put hind-funny.jpg in assets/images/';
    });

    qs('#memeBtn')?.addEventListener('click', () => {
      const result = qs('#memeResult');

      const messages = [
        '🚨 TOO LATE. THE BUTTON HAS BEEN PRESSED.',
        'Hind has been promoted to CEO of questionable decisions.',
        'Breaking news: local woman turns 18. Scientists remain confused.',
        'The committee has reviewed the photo. The verdict is: iconic.',
        'ERROR 18: maturity.exe could not be found.',
        'Congratulations. You have unlocked: adult responsibilities™.'
      ];

      if (!result) return;

      result.textContent =
        messages[Math.floor(Math.random() * messages.length)];

      result.animate(
        [
          { transform: 'scale(.8)', opacity: 0 },
          { transform: 'scale(1)', opacity: 1 }
        ],
        {
          duration: 350,
          easing: 'ease-out'
        }
      );

      burst(18);
    });
  }

  /* =========================
     QUIZ
     ========================= */

  let quizIndex = 0;
  let score = 0;

  function initQuiz() {
    renderQuestion();

    qs('#quizAgain')?.addEventListener('click', () => {
      quizIndex = 0;
      score = 0;

      qs('#quizResult').hidden = true;
      qs('#quizCard').hidden = false;

      renderQuestion();
    });
  }

  function renderQuestion() {
    const item = QUIZ[quizIndex];
    if (!item) return;

    qs('#quizCount').textContent =
      `QUESTION ${quizIndex + 1} / ${QUIZ.length}`;

    qs('#quizQuestion').textContent = item.q;

    const box = qs('#quizOptions');
    box.innerHTML = '';

    item.a.forEach((answer, i) => {
      const b = document.createElement('button');

      b.className = 'quiz-option';
      b.type = 'button';
      b.textContent =
        `${String.fromCharCode(65 + i)}. ${answer}`;

      b.addEventListener('click', () => answerQuestion(i));
      box.appendChild(b);
    });
  }

  function answerQuestion(choice) {
    if (choice === QUIZ[quizIndex].correct) {
      score++;
    }

    quizIndex++;

    if (quizIndex < QUIZ.length) {
      renderQuestion();
    } else {
      showQuizResult();
    }
  }

  function showQuizResult() {
    qs('#quizCard').hidden = true;

    const result = qs('#quizResult');
    result.hidden = false;

    let title;
    let msg;

    if (score === 5) {
      title = '5 / 5 — suspicious.';
      msg =
        'You either know Hind extremely well, or you have access to classified information.';
    } else if (score >= 3) {
      title = `${score} / 5 — respectable.`;
      msg =
        'The committee has decided to let you continue knowing Hind.';
    } else {
      title = `${score} / 5 — we need to talk.`;
      msg =
        'Clearly, more research is required. Luckily, there is plenty of time.';
    }

    qs('#quizScore').textContent = title;
    qs('#quizMessage').textContent = msg;
  }

  /* =========================
     LILY GARDEN
     ========================= */

  function initGarden() {
    const lilies = qsa('.garden-lily');
    if (!lilies.length) return;

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;

        const lily = entry.target;
        const index = lilies.indexOf(lily);

        setTimeout(() => {
          lily.classList.add('bloom');
        }, reduceMotion ? 0 : index * 500);

        observer.unobserve(lily);
      });
    }, {
      threshold: .25
    });

    lilies.forEach(lily => observer.observe(lily));
  }

  /* =========================
     CONFETTI / LILY PETALS
     ========================= */

  function burst(count = 65) {
    const colors = [
      '#d9a0ae',
      '#b78a4a',
      '#fff3e7',
      '#6d2d3c',
      '#e7c6b8'
    ];

    for (let i = 0; i < count; i++) {
      const p = document.createElement('i');

      p.className = 'confetti';

      p.style.left = '50%';
      p.style.top = '55%';

      p.style.background =
        colors[Math.floor(Math.random() * colors.length)];

      p.style.setProperty(
        '--x',
        ((Math.random() - .5) * innerWidth * .95) + 'px'
      );

      p.style.setProperty(
        '--y',
        ((Math.random() - .7) * innerHeight * .85) + 'px'
      );

      p.style.setProperty(
        '--r',
        ((Math.random() - .5) * 900) + 'deg'
      );

      p.style.animationDelay =
        Math.random() * .25 + 's';

      document.body.appendChild(p);

      setTimeout(() => p.remove(), 3400);
    }
  }

  /* =========================
     CANDLE / FINAL REVEAL
     ========================= */

  function initWish() {
    const btn = qs('#candleBtn');
    const reveal = qs('#finalReveal');

    if (!btn) return;

    btn.addEventListener('click', () => {
      if (btn.classList.contains('blown')) return;

      ensureAudio();

      btn.classList.add('blown');
      qs('#candleHint').textContent = 'wish made ♡';

      burst(90);
      chime([392, 523.25, 659.25, 783.99]);

      setTimeout(() => {
        reveal.hidden = false;

        reveal.scrollIntoView({
          behavior: reduceMotion ? 'auto' : 'smooth',
          block: 'center'
        });
      }, 650);
    });

    qs('#replayBtn')?.addEventListener('click', () => {
      removeSaved('hind18-seen');

      scrollTo({
        top: 0,
        behavior: reduceMotion ? 'auto' : 'smooth'
      });
    });
  }

  /* =========================
     WISH MESSAGE
     ========================= */

  function initWishMessage() {
    const input = qs('#wishInput');
    const keepBtn = qs('#keepWishBtn');
    const sendBtn = qs('#sendWishBtn');
    const status = qs('#wishStatus');

    if (!input || !keepBtn || !sendBtn || !status) return;

    keepBtn.addEventListener('click', () => {
      const wish = input.value.trim();

      if (!wish) {
        status.textContent = 'Write a little wish first ♡';
        input.focus();
        return;
      }

      status.textContent = 'Your wish is staying right here with you. ♡';
      input.value = '';
      input.blur();
    });

    sendBtn.addEventListener('click', async () => {
      const wish = input.value.trim();

      if (!wish) {
        status.textContent = 'Write a little wish first ✦';
        input.focus();
        return;
      }

      // Replace this URL with your own Formspree endpoint.
      // Example: https://formspree.io/f/xxxxxxxx
      const endpoint = window.WISH_ENDPOINT || '';

      if (!endpoint) {
        status.textContent = 'The send button is ready — add your private form endpoint in script.js first. ♡';
        return;
      }

      sendBtn.disabled = true;
      sendBtn.textContent = 'sending...';
      status.textContent = '';

      try {
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            message: wish,
            from: 'Hind — birthday wish'
          })
        });

        if (!response.ok) throw new Error('send failed');

        input.value = '';
        status.textContent = 'Wish received. ✦ Now we wait and see if it comes true.';
      } catch (error) {
        status.textContent = 'Something went wrong sending it. Your wish is still here — try again. ♡';
      } finally {
        sendBtn.disabled = false;
        sendBtn.textContent = 'Send it to me ✦';
      }
    });
  }

  /* =========================
     SOUND TOGGLE
     ========================= */

  function initSound() {
    const btn = qs('#soundBtn');
    let enabled = false;

    if (!btn) return;

    btn.addEventListener('click', () => {
      enabled = !enabled;
      btn.textContent = enabled ? '♫' : '♪';

      if (enabled) {
        ensureAudio();
        chime([392, 523.25, 659.25]);
      }
    });

    document.addEventListener('click', e => {
      if (
        enabled &&
        e.target.closest('button') &&
        !e.target.closest('#soundBtn')
      ) {
        chime([659.25, 783.99]);
      }
    }, { passive: true });
  }

  /* =========================
     KEYBOARD EASTER EGG: HIND
     ========================= */

  function initEasterEgg() {
    let typed = '';

    addEventListener('keydown', e => {
      if (e.key.length !== 1) return;

      typed =
        (typed + e.key.toLowerCase()).slice(-4);

      if (typed === 'hind') {
        burst(35);

        document.body.animate(
          [
            { transform: 'translateX(0)' },
            { transform: 'translateX(-5px)' },
            { transform: 'translateX(5px)' },
            { transform: 'translateX(0)' }
          ],
          { duration: 350 }
        );

        typed = '';
      }
    });
  }

  /* =========================
     MODALS
     ========================= */

  function initModals() {
    const noteModal = qs('#noteModal');
    const photoModal = qs('#photoModal');

    qs('#noteClose')?.addEventListener('click', closeNote);

    noteModal?.addEventListener('click', e => {
      if (e.target === noteModal) closeNote();
    });

    qs('#photoClose')?.addEventListener('click', () => {
      if (photoModal) photoModal.hidden = true;
      document.body.classList.remove('modal-open');
    });

    photoModal?.addEventListener('click', e => {
      if (e.target === photoModal) {
        photoModal.hidden = true;
        document.body.classList.remove('modal-open');
      }
    });

    addEventListener('keydown', e => {
      if (e.key !== 'Escape') return;
      closeNote();
      if (photoModal) photoModal.hidden = true;
      document.body.classList.remove('modal-open');
    });
  }

  /* =========================
     INITIALIZE EVERYTHING
     ========================= */

  document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    initScroll();
    initStart();
    initTracks();
    initWarning();
    initThings();
    initPhoto();
    initQuiz();
    initGarden();
    initSound();
    initWish();
    initWishMessage();
    initEasterEgg();
    initModals();
  });

})();
