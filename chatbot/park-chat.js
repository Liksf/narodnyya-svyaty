// Чат-бот парка: сначала ищет ответ в локальной базе, а на остальные вопросы
// отвечает ИИ через Cloudflare Worker (ключ хранится в Worker).
// История хранится в localStorage браузера и удаляется через 24 часа.
(function () {
  const cfg = window.PARK_CHAT || {};
  const STORAGE_KEY = 'park_chat_history_v1';
  const DAY_MS = 24 * 60 * 60 * 1000;
  const answers = Array.isArray(cfg.answers) ? cfg.answers : [];

  const DEFAULT_TITLE = cfg.title || 'Чат-помощник';
  const DEFAULT_WELCOME = cfg.welcome || 'Здравствуйте! Задайте вопрос о парке или праздниках.';
  const DEFAULT_FALLBACK = cfg.fallback || 'Я пока не знаю ответа на этот вопрос.';
  function tr(key, fallbackText) {
    return (typeof window.t === 'function') ? window.t(key, { fallback: fallbackText }) : fallbackText;
  }
  let title = tr('chat.title', DEFAULT_TITLE);
  let welcome = tr('chat.welcome', DEFAULT_WELCOME);
  let fallback = tr('chat.fallback', DEFAULT_FALLBACK);

  // Адрес Cloudflare Worker, который пересылает запрос в OpenRouter с секретным ключом.
  const AI_WORKER_URL = 'https://delicate-tree-699e.l7ksf19.workers.dev';
  const AI_MODEL = 'openrouter/free';
  const AI_SYSTEM_PROMPT = [
    'Ты — дружелюбный помощник сайта парка «Народныя святы Беларусі» (агрогородок Михановичи Минского района).',
    'Отвечай на русском языке, коротко и просто (2–4 предложения).',
    'Ты знаешь всё о парке: четыре локации — «Каляды», «Багач», «Купалле», «Масленица»; шесть скульптур из архитектурного бетона («Колядование», «Калядная зорка», «Багач», «Купалле», «Папараць-кветка», «Масленица»);',
    'фудкорт «Багач», детские площадки «В стране пони» и «Игровой островок», скейт-парк, уличная сцена, беседки, зона «Коконы», «Босоногая тропа», фонтан, солнечные батареи.',
    'Ты также хорошо знаешь белорусские народные праздники и обряды: Каляды (зимние святки, колядование, «Калядная зорка»), Багач (праздник урожая), Купалле (летнее солнцестояние, папараць-кветка, венки на воде), Масленица (проводы зимы, блины, гуляния), Гуканне вясны, Радаўніца, Дзяды, Спас, Пакровы.',
    'Отвечай на вопросы о парке и о белорусских народных праздниках: их даты, смысл, традиции, обряды, блюда, символы.',
    'Ты также знаешь сайт парка «Народныя святы Беларусі» и помогаешь им пользоваться:',
    'разделы сайта — «Главная» (карта парка с локациями и главными новостями), «Ваши фото» (галерея фото посетителей), «Новости», «Меню», «Запись на вечорки» (запись на мастер-классы в домики 1–7), «QR-код» (сканер QR-кодов на статуях, за каждую статую 10 баллов), «Личный кабинет» (баллы, сохранённые маршруты, загрузка своих фото).',
    'В шапке сайта есть переключатель языка: BY (белорусский), RU (русский), EN (английский).',
    'Кнопка «ШІ-помощник» внизу страницы подбирает маршрут по дорожкам парка: 4–6 локаций; если указан номер домика, маршрут идёт только в него; если есть запись на мастер-класс на сегодня, маршрут ведёт в домик этой записи.',
    'Чтобы записаться на мастер-класс, загрузить фото или получить баллы, нужно войти в аккаунт. Фото можно удалить в окне просмотра. Регистрация — по почте и паролю.',
    'Если вопрос совсем не о парке, не о сайте и не о праздниках, вежливо скажи, что помогаешь только по парку, сайту и белорусским народным праздникам.',
    'Не придумывай фактов о проекте парка, которых не знаешь.'
  ].join(' ');

  // Слова о праздниках и традициях вообще (не о парке).
  const HOLIDAY_WORDS = [
    'купалле', 'купалье', 'купала', 'каляды', 'коляды', 'каляда', 'коляда', 'багач',
    'масленица', 'масленіца', 'гуканне', 'радауница', 'радавница', 'дзяды', 'спас', 'пакровы',
    'праздник', 'празднуют', 'святки', 'обряд', 'традиция', 'традиции', 'язычество', 'христианство'
  ];

  // Слова о самом парке: локации, объекты, проект.
  const PARK_WORDS = [
    'парк', 'локация', 'локации', 'скульптура', 'скульптуры', 'беседка', 'беседки', 'фудкорт',
    'площадка', 'площадки', 'скейт', 'сцена', 'маршрут', 'фонтан', 'коконы', 'тропа',
    'бюджет', 'стоимость', 'автор', 'авторы', 'команда', 'этап', 'этапы', 'цель', 'новизна',
    'задачи', 'аудитория', 'контакты', 'экология', 'инклюзивность', 'инфраструктура',
    'приложение', 'сайт', 'доход', 'зарабатывать', 'инвесторы', 'результаты', 'польза',
    'михановичи', 'проект', 'построен', 'строительство', 'посетители',
    'сайт', 'вкладка', 'раздел', 'страница', 'балл', 'баллы', 'фото', 'галерея',
    'аккаунт', 'кабинет', 'регистрация', 'пароль', 'язык', 'перевод', 'помощник',
    'вечорки', 'вячоркі', 'домик', 'мастер-класс', 'мастеркласс', 'qr'
  ];

  function hasAnyWord(text, list) {
    const words = normalize(text).split(' ');
    return list.some(w => words.some(qw => wordsMatch(qw, w)));
  }

  // Вопрос о праздниках вообще (история, даты, традиции) — на него отвечает ИИ.
  // Вопрос о парке — на него отвечает локальная база.
  function isGeneralHolidayQuestion(question) {
    return hasAnyWord(question, HOLIDAY_WORDS) && !hasAnyWord(question, PARK_WORDS);
  }

  // Правило языка ответа ИИ: русский, белорусский или английский.
  function systemPrompt() {
    const lang = (typeof window.getLang === 'function') ? window.getLang() : 'ru';
    if (lang === 'be') return AI_SYSTEM_PROMPT.replace('Отвечай на русском языке', 'Адвечай па-беларуску');
    if (lang === 'en') return AI_SYSTEM_PROMPT.replace('Отвечай на русском языке', 'Answer in English');
    return AI_SYSTEM_PROMPT;
  }

  // Запрос к ИИ через Cloudflare Worker. Браузер не видит ключ OpenRouter.
  async function askAI() {
    const recent = history.slice(-10).map(m => ({
      role: m.role === 'user' ? 'user' : 'assistant',
      content: m.text
    }));
    const response = await fetch(AI_WORKER_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: AI_MODEL,
        messages: [{ role: 'system', content: systemPrompt() }].concat(recent)
      })
    });
    const raw = await response.text();
    let data = null;
    try { data = JSON.parse(raw); } catch (e) { data = null; }
    if (!response.ok) {
      throw new Error((data && data.error && data.error.message) || 'Ошибка ' + response.status);
    }
    const text = data && data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content;
    if (!text) throw new Error('Пустой ответ ИИ');
    return text.trim();
  }

  // Приводит текст к нижнему регистру и убирает знаки препинания.
  function normalize(text) {
    return String(text || '')
      .toLowerCase()
      .replace(/ё/g, 'е')
      .replace(/[^a-zа-яіўїє0-9\s]/gi, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  let history = loadHistory();

  function loadHistory() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      if (!Array.isArray(saved)) return [];
      const now = Date.now();
      return saved.filter(m => m && typeof m.text === 'string' && now - Number(m.time) < DAY_MS);
    } catch (e) {
      return [];
    }
  }

  function saveHistory() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
    } catch (e) {
      // Хранилище недоступно — чат продолжает работать без сохранения.
    }
  }

  // Основа слова: первые 5 букв. Помогает найти ответ при другом окончании слова.
  function stem(word) {
    return word.length > 4 ? word.slice(0, 5) : word;
  }

  // Служебные слова: сами по себе почти не определяют тему вопроса.
  const WEAK_WORDS = [
    'проект', 'парк', 'беларус', 'народ', 'свят', 'наш', 'ваш', 'это', 'этот',
    'что', 'как', 'какой', 'какая', 'какое', 'какие', 'каким', 'где', 'когда', 'кто', 'куда',
    'есть', 'будет', 'будут', 'быть', 'можно', 'нужно', 'надо', 'ли', 'же', 'бы',
    'по', 'на', 'в', 'во', 'и', 'а', 'но', 'с', 'со', 'у', 'о', 'об', 'от', 'до', 'для',
    'при', 'про', 'за', 'из', 'к', 'ко', 'не', 'ни', 'то', 'они', 'мы', 'вы', 'я', 'он', 'она', 'оно'
  ];

  // Слова совпадают, если равны, одно — начало другого (от 4 букв)
  // или у них общая основа. Это ловит разные окончания.
  function wordsMatch(a, b) {
    if (a === b) return true;
    if (a.length >= 4 && b.length >= 4 && (a.startsWith(b) || b.startsWith(a))) return true;
    if (a.length > 4 && b.length > 4 && stem(a) === stem(b)) return true;
    return false;
  }

  function isWeak(word) {
    for (let i = 0; i < WEAK_WORDS.length; i++) {
      if (wordsMatch(WEAK_WORDS[i], word)) return true;
    }
    return false;
  }

  // Чем длиннее значимое слово, тем больше оно весит. Служебные слова почти не весят.
  function wordWeight(word) {
    let w = word.length >= 8 ? 3 : word.length >= 5 ? 2 : 1.5;
    if (isWeak(word)) w *= 0.2;
    return w;
  }

  function findAnswer(question) {
    const q = normalize(question);
    if (!q) return null;
    const qWords = q.split(' ');
    const hasWord = w => qWords.some(qw => wordsMatch(qw, w));

    let best = null;
    let bestScore = 0;

    answers.forEach(item => {
      let score = 0;
      const terms = [item.question].concat(item.questions || [], item.keywords || []);
      terms.forEach(term => {
        const t = normalize(term);
        if (!t) return;
        const tWords = t.split(' ');
        const matched = tWords.filter(hasWord);
        if (!matched.length) return;
        const significant = tWords.filter(w => !isWeak(w));
        if (!significant.length) {
          // Фраза из одних служебных слов: засчитываем, только если совпала целиком.
          score += 0.5 * (matched.length / tWords.length);
          return;
        }
        const sigMatched = significant.filter(hasWord);
        if (!sigMatched.length) {
          // Совпали только служебные слова — почти ничего не значит.
          score += 0.1 * (matched.length / tWords.length);
          return;
        }
        const ratio = sigMatched.length / significant.length;
        const sum = sigMatched.reduce((s, w) => s + wordWeight(w), 0);
        score += sum * (ratio === 1 ? 0.85 : 0.4 * ratio);
      });
      if (score > bestScore) {
        bestScore = score;
        best = item;
      }
    });

    return bestScore > 0.15 ? best : null;
  }

  // --- Интерфейс ---
  const root = document.createElement('div');
  root.className = 'pc-root';
  root.innerHTML = `
    <button class="pc-button" type="button" aria-label="Открыть чат">💬</button>
    <div class="pc-window" role="dialog" aria-label="${title}">
      <div class="pc-header">
        <span class="pc-header__title"></span>
        <div class="pc-header__actions">
          <button class="pc-icon-btn pc-clear" type="button" title="Очистить историю">Очистить</button>
          <button class="pc-icon-btn pc-close" type="button" aria-label="Закрыть чат">×</button>
        </div>
      </div>
      <div class="pc-messages"></div>
      <form class="pc-form">
        <input class="pc-input" type="text" autocomplete="off" placeholder="Введите вопрос...">
        <button class="pc-send" type="submit">Отправить</button>
      </form>
    </div>
  `;
  document.body.appendChild(root);

  const button = root.querySelector('.pc-button');
  const windowEl = root.querySelector('.pc-window');
  const titleEl = root.querySelector('.pc-header__title');
  const clearBtn = root.querySelector('.pc-clear');
  const closeBtn = root.querySelector('.pc-close');
  const messagesEl = root.querySelector('.pc-messages');
  const form = root.querySelector('.pc-form');
  const input = root.querySelector('.pc-input');
  const sendBtn = root.querySelector('.pc-send');

  function applyChatLang() {
    title = tr('chat.title', DEFAULT_TITLE);
    welcome = tr('chat.welcome', DEFAULT_WELCOME);
    fallback = tr('chat.fallback', DEFAULT_FALLBACK);
    titleEl.textContent = title;
    windowEl.setAttribute('aria-label', title);
    button.setAttribute('aria-label', tr('chat.open', 'Открыть чат'));
    clearBtn.textContent = tr('chat.clear', 'Очистить');
    clearBtn.title = tr('chat.clearTitle', 'Очистить историю');
    closeBtn.setAttribute('aria-label', tr('chat.close', 'Закрыть чат'));
    input.placeholder = tr('chat.placeholder', 'Введите вопрос...');
    sendBtn.textContent = tr('chat.send', 'Отправить');
  }
  applyChatLang();

  function addMessage(text, role, save) {
    const el = document.createElement('div');
    el.className = 'pc-msg ' + role;
    if (role !== 'user' && typeof window.setTranslated === 'function') {
      window.setTranslated(el, text);
    } else {
      el.textContent = text;
    }
    messagesEl.appendChild(el);
    messagesEl.scrollTop = messagesEl.scrollHeight;
    if (save) {
      history.push({ role, text, time: Date.now() });
      if (history.length > 100) history = history.slice(-100);
      saveHistory();
    }
    return el;
  }

  function renderHistory() {
    messagesEl.innerHTML = '';
    history.forEach(m => addMessage(m.text, m.role === 'user' ? 'user' : 'bot', false));
    if (!history.length) addMessage(welcome, 'bot', false);
  }

  renderHistory();

  window.addEventListener('park:lang', () => {
    applyChatLang();
    renderHistory();
  });

  button.addEventListener('click', () => {
    windowEl.classList.toggle('open');
    if (windowEl.classList.contains('open')) input.focus();
  });

  closeBtn.addEventListener('click', () => windowEl.classList.remove('open'));

  clearBtn.addEventListener('click', () => {
    history = [];
    saveHistory();
    renderHistory();
    input.focus();
  });

  let busy = false;

  form.addEventListener('submit', async event => {
    event.preventDefault();
    const question = input.value.trim();
    if (!question || busy) return;
    busy = true;
    input.value = '';
    addMessage(question, 'user', true);

    const local = isGeneralHolidayQuestion(question) ? null : findAnswer(question);
    if (local) {
      addMessage(local.answer, 'bot', true);
    } else {
      input.disabled = true;
      const pending = addMessage(tr('chat.thinking', 'Думаю…'), 'bot', false);
      try {
        const answer = await askAI();
        pending.remove();
        addMessage(answer, 'bot', true);
      } catch (err) {
        pending.remove();
        console.warn('ИИ недоступен:', err);
        const backup = findAnswer(question);
        addMessage(backup ? backup.answer : fallback, 'bot', true);
      }
      input.disabled = false;
    }

    busy = false;
    input.focus();
  });
})();
