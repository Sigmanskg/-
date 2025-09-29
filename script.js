/* script.js — единый, защищённый и проверённый файл
   Подключать в конце body (defer или после DOM). */
(function () {
  'use strict';

  /* =========================
     I18N: лёгкая локализация RU / PL
     ========================= */
  (function initI18n() {
    try {
      var LANG_KEY = 'site_lang';
      var switchEl = document.getElementById('langSwitch');

      var DICT = {
        ru: {
          'site.title': 'Прими себя',
          'hero.title': 'Ты — это уже достаточно',
          'hero.subtitle': 'Иногда, чтобы справиться, достаточно просто быть.',
          'controls.start': 'Начать с малого',
          'controls.stories': 'Короткие истории',
          'controls.theme': 'Сменить тему',
          'notes.placeholder': 'Ты можешь написать заметку себе, и она останется только у тебя.',
          'notes.save': 'Сохранить',
          'notes.clear': 'Очистить',
          'facts.plusTitle': 'Плюсы',
          'facts.minusTitle': 'Барьеры',
          'breath.start': 'Старт',
          'breath.stop': 'Стоп',
          'streak.mark': 'Отметить сегодня',
          'streak.reset': 'Сбросить',
          'stories.title': 'Короткие истории',
          'story.one.title': 'Прямо сюда',
          'story.one.text': 'Ты уже достаточно — посмотри себе прямо в глаза и скажи это.',
          'story.two.title': 'Мягкая честность',
          'story.two.text': 'Ты не обязан быть идеальным — настоящая форма не идеальна. Будь собой.',
          'exercises.title': 'Маленькие упражнения',
          'exercise.breath': 'Вдохни на 4 счета, выдохни на 5 — повтори 5 кругов.',
          'exercise.five': 'Найди 5 вещей, которые ты можешь потрогать.',
          'exercise.kind': 'Скажи добрые вещи себе — вслух или про себя.',
          'notes.title': 'Анонимная заметка',
          'footer': 'Сделано с любовью. Береги себя.',
          'ex.pageTitle': 'Начать с малого — Прими себя',
          'ex.title': 'Начать с малого',
          'ex.subtitle': 'Один спокойный шаг — уже прогресс. Без спешки, без сравнений.',
          'todo.title': 'Чек‑лист на сегодня',
          'todo.breath': 'Дыхание 3×3 — 5 кругов',
          'todo.five': 'Найди 5 вещей, которых можно коснуться',
          'todo.kind': 'Скажи себе 3 добрых слова',
          'todo.note': 'Чек‑лист сохраняется на устройстве.',
          'breath.title': 'Таймер дыхания',
          'breath.ready': 'Готов?',
          'streak.title': 'Маленькие победы',
          'streak.label': 'Серия дней:',
          'facts.pluses': [
            'Больше устойчивости: меньше качает от чужих мнений.',
            'Энергия уходит в действие, а не в самокритику.',
            'Отношения становятся честнее и спокойнее.',
            'Легче видеть маленькие победы и ценить прогресс.',
            'Снижается тревога: можно быть собой без масок.',
            'Растёт автономность: решения опираются на ценности.',
            'Мягкая дисциплина вместо жёсткой гонки.',
            'Легче устанавливать границы и говорить “нет”.',
            'Улучшается фокус: меньше внутреннего шума.',
            'Появляется устойчивый ритм: пауза — тоже вклад.',
            'Повышается эмпатия к себе и другим.',
            'Меньше выгорания при реалистичных целях.'
          ],
          'facts.minuses': [
            'Сложно начать: привычка оценивать себя сильнее, чем принимать.',
            'Страх “стать слабым”, если перестать себя гнать.',
            'Перфекционизм мешает заметить прогресс маленькими шагами.',
            'Сравнение с другими возвращается по привычке.',
            'Токсичная мотивация кажется быстрее, но выжигает ресурсы.',
            'Трудно доверять себе после критичного опыта.',
            'Иногда среда поддерживает только “идеальных”.',
            'Кажется, что принятие = застой. На деле — база для движения.',
            'Стыд мешает говорить с близкими честно.',
            'Сложно сменить внутренний тон: он звучит как “надо”.',
            'Страх осуждения при открытости.',
            'Нужен поддерживающий круг, иначе сложно удержать изменение.'
          ]
        },
        pl: {
          'site.title': 'Zaakceptuj siebie',
          'hero.title': 'Już jesteś wystarczający',
          'hero.subtitle': 'Czasem wystarczy po prostu być, by poradzić sobie.',
          'controls.start': 'Zacznij od małego',
          'controls.stories': 'Krótkie historie',
          'controls.theme': 'Zmień motyw',
          'notes.placeholder': 'Możesz zapisać notatkę tylko dla siebie.',
          'notes.save': 'Zapisz',
          'notes.clear': 'Wyczyść',
          'facts.plusTitle': 'Zalety',
          'facts.minusTitle': 'Trudności',
          'breath.start': 'Start',
          'breath.stop': 'Stop',
          'streak.mark': 'Oznacz dziś',
          'streak.reset': 'Reset',
          'stories.title': 'Krótkie historie',
          'story.one.title': 'Prosto tutaj',
          'story.one.text': 'Jesteś wystarczający — spójrz sobie w oczy i powiedz to.',
          'story.two.title': 'Łagodna uczciwość',
          'story.two.text': 'Nie musisz być idealny — prawdziwa forma nie jest idealna. Bądź sobą.',
          'exercises.title': 'Małe ćwiczenia',
          'exercise.breath': 'Wdech na 4, wydech na 5 — powtórz 5 razy.',
          'exercise.five': 'Znajdź 5 rzeczy, które możesz dotknąć.',
          'exercise.kind': 'Powiedz sobie 3 miłe rzeczy na głos lub w myślach.',
          'notes.title': 'Notatka anonimowa',
          'footer': 'Zrobione z miłością. Dbaj o siebie.',
          'ex.pageTitle': 'Zacznij od małego — Zaakceptuj siebie',
          'ex.title': 'Zacznij od małego',
          'ex.subtitle': 'Jeden spokojny krok to już postęp. Bez pośpiechu, bez porównań.',
          'todo.title': 'Lista na dziś',
          'todo.breath': 'Oddech 3×3 — 5 cykli',
          'todo.five': 'Znajdź 5 rzeczy do dotknięcia',
          'todo.kind': 'Powiedz sobie 3 miłe słowa',
          'todo.note': 'Lista zapisuje się na urządzeniu.',
          'breath.title': 'Timer oddechowy',
          'breath.ready': 'Gotowy?',
          'streak.title': 'Małe zwycięstwa',
          'streak.label': 'Seria dni:',
          'facts.pluses': [
            'Większa odporność: mniej wahań z powodu opinii innych.',
            'Energia kierowana na działanie, nie samoocenę.',
            'Relacje stają się szczersze i spokojniejsze.',
            'Łatwiej dostrzec małe zwycięstwa i docenić postęp.',
            'Mniejszy niepokój: możesz być sobą bez masek.',
            'Rośnie autonomia: decyzje oparte na wartościach.',
            'Łagodna dyscyplina zamiast ostrej rywalizacji.',
            'Łatwiej stawiać granice i mówić „nie”.',
            'Poprawa koncentracji: mniej wewnętrznego szumu.',
            'Pojawia się stabilny rytm: przerwa też jest wkładem.',
            'Większa empatia wobec siebie i innych.',
            'Mniejsze wypalenie przy realistycznych celach.'
          ],
          'facts.minuses': [
            'Trudno zacząć: nawyk oceniania siebie jest silniejszy.',
            'Strach „bycia słabym”, gdy przestajesz siebie poganiać.',
            'Perfekcjonizm utrudnia dostrzeganie małych postępów.',
            'Porównywanie się z innymi wraca z przyzwyczajenia.',
            'Toksyczna motywacja wydaje się szybsza, ale wypala.',
            'Trudno zaufać sobie po krytycznych doświadczeniach.',
            'Czasem otoczenie wspiera tylko „idealnych”.',
            'Wydaje się, że akceptacja = stagnacja. To fundament do ruchu.',
            'Wstyd utrudnia szczere rozmowy z bliskimi.',
            'Trudno zmienić wewnętrzny ton: brzmi jak „musisz”.',
            'Strach przed oceną przy otwarciu się.',
            'Potrzeba wspierającego kręgu, inaczej ciężko utrzymać zmianę.'
          ]
        }
      };

      var browserLang = (navigator.language || navigator.userLanguage || '').toLowerCase();
      var defaultLang = browserLang.indexOf('pl') === 0 ? 'pl' : 'ru';
      var lang = localStorage.getItem(LANG_KEY) || defaultLang;
      if (!DICT[lang]) lang = 'ru';

      function t(key) {
        if (!key) return '';
        if (DICT[lang] && DICT[lang][key] !== undefined) return DICT[lang][key];
        if (DICT.ru && DICT.ru[key] !== undefined) return DICT.ru[key];
        return '';
      }

      function translateNode(el) {
        try {
          if (!el) return;
          var key = el.getAttribute && el.getAttribute('data-i18n');
          if (!key) return;
          var val = t(key);
          if (val === undefined || val === null) return;
          if (Array.isArray(val) || typeof val === 'object') return;
          el.textContent = val;
        } catch (e) { /* ignore node error */ }
      }

      function translatePage() {
        try {
          var nodes = document.querySelectorAll('[data-i18n]');
          for (var i = 0; i < nodes.length; i++) translateNode(nodes[i]);

          var ph = t('notes.placeholder');
          var noteInput = document.getElementById('noteInput');
          if (noteInput && typeof ph === 'string') noteInput.placeholder = ph;

          var map = [
            ['startBreath', 'breath.start'],
            ['stopBreath', 'breath.stop'],
            ['markToday', 'streak.mark'],
            ['resetStreak', 'streak.reset'],
            ['clearNotes', 'notes.clear']
          ];
          for (var j = 0; j < map.length; j++) {
            var id = map[j][0], key = map[j][1];
            var el = document.getElementById(id);
            var txt = t(key);
            if (el && typeof txt === 'string') el.textContent = txt;
          }

          if (window.__i18nFactsUpdate && typeof window.__i18nFactsUpdate === 'function') {
            var pluses = t('facts.pluses');
            var minuses = t('facts.minuses');
            window.__i18nFactsUpdate(Array.isArray(pluses) ? pluses : null, Array.isArray(minuses) ? minuses : null);
          }
        } catch (e) {
          console.error('translatePage error', e);
        }
      }

      if (switchEl) {
        try {
          switchEl.value = lang;
          switchEl.addEventListener('change', function () {
            var v = switchEl.value || 'ru';
            if (DICT[v]) {
              lang = v;
              try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
              translatePage();
            }
          });
        } catch (e) { /* ignore switch hookup */ }
      }

      window.__i18n = {
        getLang: function () { return lang; },
        setLang: function (L) { if (DICT[L]) { lang = L; try { localStorage.setItem(LANG_KEY, L); } catch (e) {} translatePage(); } },
        dict: DICT,
        t: t
      };

      translatePage();
    } catch (err) {
      console.error('initI18n error', err);
    }
  })();

  /* =========================
     Theme toggle
     ========================= */
  (function initTheme() {
    try {
      var themeToggle = document.getElementById('themeToggle');
      var savedTheme = null;
      try { savedTheme = localStorage.getItem('theme'); } catch (e) { savedTheme = null; }
      if (savedTheme) document.documentElement.setAttribute('data-theme', savedTheme);

      window.applyThemeColors = window.applyThemeColors || function () { /* noop until canvas inits */ };

      if (themeToggle) {
        themeToggle.addEventListener('click', function () {
          var current = document.documentElement.getAttribute('data-theme') || 'light';
          var next = current === 'dark' ? 'light' : 'dark';
          document.documentElement.setAttribute('data-theme', next);
          try { localStorage.setItem('theme', next); } catch (e) {}
          try { window.applyThemeColors(); } catch (e) {}
        });
      }
    } catch (e) {
      console.error('theme init error', e);
    }
  })();

  /* =========================
     Canvas particles background
     ========================= */
  (function initCanvas() {
    try {
      var canvas = document.getElementById('bgCanvas');
      if (!canvas) return;
      var ctx = canvas.getContext && canvas.getContext('2d', { alpha: true });
      if (!ctx) return;

      var cfg = {
        count: 60,
        speed: 0.6,
        rMin: 1,
        rMax: 2.5,
        linkDist: 120,
        bgDark: ['#0f2027', '#203a43', '#2c5364'],
        bgLight: ['#ffffff', '#f5f7fb', '#e9eef6'],
        dotDark: 'rgba(255,255,255,0.85)',
        dotLight: 'rgba(20,30,40,0.85)',
        alphaDark: 0.12,
        alphaLight: 0.10
      };

      var particles = [];
      var gradient = cfg.bgDark;
      var dotColor = cfg.dotDark;
      var lineAlpha = cfg.alphaDark;
      var rafId = null;

      function resize() {
        var dpr = Math.min(window.devicePixelRatio || 1, 2);
        var w = window.innerWidth;
        var h = window.innerHeight;
        canvas.style.width = w + 'px';
        canvas.style.height = h + 'px';
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }

      function initParticles() {
        var w = canvas.width || window.innerWidth;
        var h = canvas.height || window.innerHeight;
        particles = [];
        for (var i = 0; i < cfg.count; i++) {
          particles.push({
            x: Math.random() * w,
            y: Math.random() * h,
            dx: (Math.random() - 0.5) * cfg.speed,
            dy: (Math.random() - 0.5) * cfg.speed,
            r: Math.random() * (cfg.rMax - cfg.rMin) + cfg.rMin
          });
        }
      }

      function paintBackground() {
        var g = ctx.createLinearGradient(0, 0, 0, canvas.height || window.innerHeight);
        g.addColorStop(0, gradient[0]);
        g.addColorStop(0.5, gradient[1]);
        g.addColorStop(1, gradient[2]);
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, canvas.width || window.innerWidth, canvas.height || window.innerHeight);
      }

      function drawFrame() {
        try {
          paintBackground();

          for (var i = 0; i < particles.length; i++) {
            for (var j = i + 1; j < particles.length; j++) {
              var a = particles[i], b = particles[j];
              var dx = a.x - b.x, dy = a.y - b.y;
              var dist = Math.hypot ? Math.hypot(dx, dy) : Math.sqrt(dx * dx + dy * dy);
              if (dist < cfg.linkDist) {
                var alpha = lineAlpha * (1 - dist / cfg.linkDist);
                ctx.strokeStyle = 'rgba(255,255,255,' + alpha + ')';
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.moveTo(a.x, a.y);
                ctx.lineTo(b.x, b.y);
                ctx.stroke();
              }
            }
          }

          ctx.fillStyle = dotColor;
          for (var k = 0; k < particles.length; k++) {
            var p = particles[k];
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fill();
            p.x += p.dx;
            p.y += p.dy;
            if (p.x < 0 || p.x > (canvas.width || window.innerWidth)) p.dx *= -1;
            if (p.y < 0 || p.y > (canvas.height || window.innerHeight)) p.dy *= -1;
          }
        } catch (err) {
          console.error('canvas draw error', err);
        }
        rafId = requestAnimationFrame(drawFrame);
      }

      function applyThemeColorsLocal() {
        var theme = document.documentElement.getAttribute('data-theme') || 'light';
        if (theme === 'dark') {
          gradient = cfg.bgDark;
          dotColor = cfg.dotDark;
          lineAlpha = cfg.alphaDark;
        } else {
          gradient = cfg.bgLight;
          dotColor = cfg.dotLight;
          lineAlpha = cfg.alphaLight;
        }
      }

      window.applyThemeColors = applyThemeColorsLocal;

      resize();
      initParticles();
      applyThemeColorsLocal();
      drawFrame();

      window.addEventListener('resize', function () {
        try { resize(); initParticles(); } catch (e) { /* ignore */ }
      });

      window.__cleanupParticles = function () { if (rafId) cancelAnimationFrame(rafId); rafId = null; };
    } catch (e) {
      console.error('canvas init error', e);
    }
  })();

  /* =========================
     Circular page transition
     ========================= */
  (function setupCircleReveal() {
    try {
      var body = document.body;
      if (!body) return;

      body.classList.add('page-enter-circle');
      requestAnimationFrame(function () {
        body.classList.add('page-enter-active-circle');
        body.classList.remove('page-enter-circle');
      });

      var layer = document.createElement('div');
      layer.className = 'transition-circle';
      document.body.appendChild(layer);

      function isInternal(href) {
        try { return new URL(href, location.href).origin === location.origin; } catch (e) { return false; }
      }
      function maxRadius(cx, cy) {
        var w = window.innerWidth, h = window.innerHeight;
        var dx = Math.max(cx, w - cx), dy = Math.max(cy, h - cy);
        return Math.sqrt(dx * dx + dy * dy) + 20;
      }

      document.addEventListener('click', function (e) {
        try {
          var a = e.target && e.target.closest ? e.target.closest('a') : null;
          if (!a) return;
          var href = a.getAttribute && a.getAttribute('href');
          if (!href || href.indexOf('#') === 0 || !isInternal(href)) return;
          if (a.target && a.target !== '_self') return;
          if (href.indexOf('mailto:') === 0 || href.indexOf('tel:') === 0) return;

          e.preventDefault();
          var cx = (e.clientX || window.innerWidth / 2);
          var cy = (e.clientY || window.innerHeight / 2);
          try {
            layer.style.setProperty('--cx', cx + 'px');
            layer.style.setProperty('--cy', cy + 'px');
          } catch (err) { /* ignore */ }

          body.classList.add('body-leave-circle');

          var r = maxRadius(cx, cy);
          requestAnimationFrame(function () {
            try { layer.style.clipPath = 'circle(' + r + 'px at ' + cx + 'px ' + cy + 'px)'; } catch (err) {}
          });

          setTimeout(function () { location.href = href; }, 320);
        } catch (err) {
          console.error('transition click handler error', err);
        }
      }, false);

      setTimeout(function () {
        try { layer.style.clipPath = 'circle(0px at var(--cx, 50%) var(--cy, 50%))'; } catch (e) {}
      }, 700);
    } catch (e) {
      console.error('transition init error', e);
    }
  })();

  /* =========================
     Facts module (pluses / minuses)
     ========================= */
  (function setupFacts() {
    try {
      var elMinus = document.getElementById('factMinus');
      var elPlus = document.getElementById('factPlus');
      if (!elMinus || !elPlus) return;

      var FALLBACK_MINUSES = [
        'Сложно начать: привычка оценивать себя сильнее, чем принимать.',
        'Страх “стать слабым”, если перестать себя гнать.',
        'Перфекционизм мешает заметить прогресс маленькими шагами.',
        'Сравнение с другими возвращается по привычке.',
        'Токсичная мотивация кажется быстрее, но выжигает ресурсы.',
        'Трудно доверять себе после критичного опыта.',
        'Иногда среда поддерживает только “идеальных”.',
        'Кажется, что принятие = застой. На деле — база для движения.',
        'Стыд мешает говорить с близкими честно.',
        'Сложно сменить внутренний тон: он звучит как “надо”.',
        'Страх осуждения при открытости.',
        'Нужен поддерживающий круг, иначе сложно удержать изменение.'
      ];
      var FALLBACK_PLUSES = [
        'Больше устойчивости: меньше качает от чужих мнений.',
        'Энергия уходит в действие, а не в самокритику.',
        'Отношения становятся честнее и спокойнее.',
        'Легче видеть маленькие победы и ценить прогресс.',
        'Снижается тревога: можно быть собой без масок.',
        'Растёт автономность: решения опираются на ценности.',
        'Мягкая дисциплина вместо жёсткой гонки.',
        'Легче устанавливать границы и говорить “нет”.',
        'Улучшается фокус: меньше внутреннего шума.',
        'Появляется устойчивый ритм: пауза — тоже вклад.',
        'Повышается эмпатия к себе и другим.',
        'Меньше выгорания при реалистичных целях.'
      ];

      function getTranslatedFacts() {
        try {
          if (window.__i18n && typeof window.__i18n.getLang === 'function' && window.__i18n.dict) {
            var lang = window.__i18n.getLang();
            var dict = window.__i18n.dict[lang] || window.__i18n.dict.ru || {};
            var pluses = Array.isArray(dict['facts.pluses']) ? dict['facts.pluses'] : null;
            var minuses = Array.isArray(dict['facts.minuses']) ? dict['facts.minuses'] : null;
            return { pluses: pluses, minuses: minuses };
          }
        } catch (e) {}
        return { pluses: null, minuses: null };
      }

      var translated = getTranslatedFacts();
      var PLUSES = translated.pluses && translated.pluses.length ? translated.pluses.slice() : FALLBACK_PLUSES.slice();
      var MINUSES = translated.minuses && translated.minuses.length ? translated.minuses.slice() : FALLBACK_MINUSES.slice();

      function shuffleOrder(arr) {
        var order = arr.map(function (_, i) { return i; });
        for (var i = order.length - 1; i > 0; i--) {
          var j = Math.floor(Math.random() * (i + 1));
          var tmp = order[i]; order[i] = order[j]; order[j] = tmp;
        }
        var idx = 0;
        return function () {
          var value = arr[order[idx]];
          idx = (idx + 1) % order.length;
          if (idx === 0) {
            for (var p = order.length - 1; p > 0; p--) {
              var q = Math.floor(Math.random() * (p + 1));
              var tmp2 = order[p]; order[p] = order[q]; order[q] = tmp2;
            }
          }
          return value;
        };
      }

      var nextMinus = shuffleOrder(MINUSES);
      var nextPlus = shuffleOrder(PLUSES);

      var plusTitle = (window.__i18n && window.__i18n.dict && window.__i18n.getLang) ?
        ((window.__i18n.dict[window.__i18n.getLang()] || {})['facts.plusTitle'] || 'Плюсы') : 'Плюсы';
      var minusTitle = (window.__i18n && window.__i18n.dict && window.__i18n.getLang) ?
        ((window.__i18n.dict[window.__i18n.getLang()] || {})['facts.minusTitle'] || 'Барьеры') : 'Барьеры';

      function render(el, title, text) {
        try {
          el.classList.add('swap');
          setTimeout(function () {
            try {
              el.innerHTML = '<div class="fact-title">' + title + '</div>' + '<div class="fact-text">' + text + '</div>';
            } catch (e) {}
            el.classList.remove('swap');
          }, 120);
        } catch (e) {}
      }

      render(elMinus, minusTitle, nextMinus());
      render(elPlus, plusTitle, nextPlus());

      var paused = false;
      var timer = null;

      function tick() {
        if (paused) return;
        render(elMinus, minusTitle, nextMinus());
        render(elPlus, plusTitle, nextPlus());
      }

      function startLoop() { stopLoop(); timer = setInterval(tick, 5000); }
      function stopLoop() { if (timer) { clearInterval(timer); timer = null; } }

      elMinus.addEventListener('mouseenter', function () { paused = true; });
      elMinus.addEventListener('mouseleave', function () { paused = false; });
      elPlus.addEventListener('mouseenter', function () { paused = true; });
      elPlus.addEventListener('mouseleave', function () { paused = false; });

      startLoop();

      window.__i18nFactsUpdate = function (newPluses, newMinuses) {
        try {
          if (Array.isArray(newPluses) && newPluses.length) {
            PLUSES.length = 0; Array.prototype.push.apply(PLUSES, newPluses);
            nextPlus = shuffleOrder(PLUSES);
          }
          if (Array.isArray(newMinuses) && newMinuses.length) {
            MINUSES.length = 0; Array.prototype.push.apply(MINUSES, newMinuses);
            nextMinus = shuffleOrder(MINUSES);
          }
        } catch (e) {}
      };
    } catch (err) {
      console.error('facts init error', err);
    }
  })();

  /* =========================
     Utilities
     ========================= */
  (function utils() {
    try {
      var switchEl = document.getElementById('langSwitch');
      if (switchEl && window.__i18n && typeof window.__i18n.getLang === 'function') {
        try { switchEl.value = window.__i18n.getLang(); } catch (e) {}
      }
    } catch (e) {}
  })();

})(); 
