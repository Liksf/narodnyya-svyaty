const PARK_LOCATIONS = [
  { id: 'kupalle',          name: 'Статуя Купалле',               x: 83.5, y: 73.6, desc: 'скульптура, обряд, вода' },
  { id: 'maslenitsa',       name: 'Статуя Масленіца',             x: 65.1, y: 29.3, desc: 'скульптура женщины в костюме' },
  { id: 'skatepark',        name: 'Скейт-парк',                   x: 70.0, y: 20.9, desc: 'скейт, самокат, велосипед, ролики, движ' },
  { id: 'bagach',           name: 'Статуя Багач',                 x: 35.6, y: 48.5, desc: 'рог изобилия' },
  { id: 'kolyadovshchiki',  name: 'Статуя Колядовщиков',          x: 13.9, y: 32.5, desc: 'ряженые' },
  { id: 'star',             name: 'Калядная зорка',               x: 15.5, y: 16.3, desc: 'вифлеемская звезда' },
  { id: 'sand-playground',  name: 'Площадка на песчаном покрытии',x: 37.3, y: 19.0, desc: 'детская площадка' },
  { id: 'foodcourt',        name: 'Фудкорт',                      x: 24.9, y: 72.5, desc: 'драники, колдуны, сбитень' },
  { id: 'gazebo',           name: 'Беседки',                      x: 9.6,  y: 90.4, desc: 'тихий отдых, спокойствие' },
  { id: 'rubber-playground',name: 'Площадка на резиновом покрытии',x: 82.3, y: 43.6, desc: 'детская площадка' },
  { id: 'stage',            name: 'Центральная сцена',            x: 49.5, y: 43.3, desc: 'концерты, праздники, движ' },
  { id: 'kupalle-relax',    name: 'Зона отдыха у Купалле',        x: 61.7, y: 93.9, desc: 'релакс, коконы, босоногая тропа, спокойствие' }
];

// Статуи парка: за скан QR-кода на статуі налічваюцца балы
const STATUE_POINTS = 10;
const STATUE_IDS = ['kupalle', 'maslenitsa', 'bagach', 'kolyadovshchiki', 'star'];

function statueName(id) {
  const place = PARK_LOCATIONS.find(item => item.id === id);
  return place ? place.name : id;
}

function parseStatueLink(text) {
  if (!text) return null;
  let value = String(text).trim();
  try { value = decodeURIComponent(value); } catch (e) { }
  const match = value.match(/[?&#]statue=([a-z0-9-]+)/i) || value.match(/^narodnyya:statue:([a-z0-9-]+)/i);
  if (!match) return null;
  const id = match[1].toLowerCase();
  return STATUE_IDS.includes(id) ? id : null;
}

const PARK_PATHS = {
  nodes: {
    p1:  { x: 51.9,  y: 98.6 }, p2:  { x: 46.6,  y: 91.6 }, p3:  { x: 41.0,  y: 91.1 },
    p4:  { x: 34.4,  y: 88.1 }, p5:  { x: 30.3,  y: 93.6 }, p6:  { x: 18.6,  y: 90.4 },
    p7:  { x: 11.5,  y: 90.4 }, p8:  { x: 14.2,  y: 84.6 }, p9:  { x: 21.5,  y: 75.1 },
    p10: { x: 19.2,  y: 67.0 }, p11: { x: 23.3,  y: 63.8 }, p12: { x: 35.6,  y: 48.7 },
    p13: { x: 38.7,  y: 41.5 }, p14: { x: 46.1,  y: 30.9 }, p15: { x: 57.1,  y: 31.1 },
    p16: { x: 60.0,  y: 36.6 }, p17: { x: 64.9,  y: 29.3 }, p18: { x: 68.2,  y: 22.8 },
    p19: { x: 70.8,  y: 19.7 }, p20: { x: 81.8,  y: 33.2 }, p21: { x: 81.6,  y: 39.2 },
    p22: { x: 80.7,  y: 45.1 }, p23: { x: 71.0,  y: 39.4 }, p24: { x: 67.6,  y: 39.8 },
    p25: { x: 69.8,  y: 45.7 }, p26: { x: 71.5,  y: 53.2 }, p27: { x: 77.3,  y: 65.8 },
    p28: { x: 82.5,  y: 72.5 }, p29: { x: 78.4,  y: 78.8 }, p30: { x: 83.1,  y: 83.5 },
    p31: { x: 81.5,  y: 87.0 }, p32: { x: 79.1,  y: 89.5 }, p33: { x: 73.3,  y: 90.9 },
    p34: { x: 67.4,  y: 87.8 }, p35: { x: 62.2,  y: 89.0 }, p36: { x: 59.5,  y: 93.4 },
    p37: { x: 36.1,  y: 38.7 }, p38: { x: 32.0,  y: 38.7 }, p39: { x: 31.6,  y: 35.2 },
    p40: { x: 38.5,  y: 23.7 }, p41: { x: 33.8,  y: 20.8 }, p42: { x: 28.9,  y: 39.7 },
    p43: { x: 24.8,  y: 40.1 }, p44: { x: 17.0,  y: 42.7 }, p45: { x: 13.8,  y: 33.9 },
    p46: { x: 15.8,  y: 22.5 }, p47: { x: 16.7,  y: 16.5 }, p48: { x: 57.4,  y: 18.4 },
    p49: { x: 53.5,  y: 12.2 }, p50: { x: 51.8,  y: 5.7  }, p51: { x: 49.8,  y: 2.0  },
    p52: { x: 46.4,  y: 1.7  }, p53: { x: 45.2,  y: 7.1  }, p54: { x: 42.2,  y: 15.6 },
    p55: { x: 58.6,  y: 86.5 }, p56: { x: 58.1,  y: 81.8 }, p57: { x: 49.3,  y: 73.7 },
    p58: { x: 45.9,  y: 60.6 }, p59: { x: 43.1,  y: 51.4 }, p60: { x: 43.2,  y: 46.8 },
    p61: { x: 63.3,  y: 42.0 }, p62: { x: 64.8,  y: 51.4 }, p63: { x: 67.3,  y: 63.8 },
    p64: { x: 69.9,  y: 71.1 }, p65: { x: 67.0,  y: 75.8 }, p66: { x: 74.5,  y: 72.5 },
    p67: { x: 86.5,  y: 58.8 }, p68: { x: 89.5,  y: 55.0 }, p69: { x: 94.8,  y: 48.0 },
    p70: { x: 96.1,  y: 42.9 }, p71: { x: 90.2,  y: 39.5 }, p72: { x: 86.5,  y: 36.5 },
    p73: { x: 15.0,  y: 60.3 }, p74: { x: 12.5,  y: 54.9 }, p75: { x: 6.1,   y: 51.7 },
    p76: { x: 12.5,  y: 46.8 }, p77: { x: 4.9,   y: 45.1 }, p78: { x: 5.2,   y: 37.4 },
    p79: { x: 3.8,   y: 31.4 }, p80: { x: 3.5,   y: 19.6 }, p81: { x: 3.7,   y: 13.5 },
    p82: { x: 35.7,  y: 94.6 }, p83: { x: 37.7,  y: 90.2 },
    p84: { x: 24.5,  y: 65.5 }, p85: { x: 31.0,  y: 67.5 }, p86: { x: 38.0,  y: 68.5 },
    p87: { x: 45.0,  y: 69.5 }, p88: { x: 51.5,  y: 69.5 }, p89: { x: 60.0,  y: 71.0 },
    p90: { x: 68.0,  y: 72.4 }
  },
  edges: [
    ['p1','p2'], ['p2','p3'], ['p3','p4'], ['p4','p5'], ['p5','p6'], ['p6','p7'], ['p7','p8'], ['p8','p9'], ['p9','p10'], ['p10','p11'],
    ['p11','p12'], ['p12','p13'], ['p13','p14'], ['p14','p15'], ['p15','p16'], ['p16','p17'], ['p17','p18'], ['p18','p19'], ['p19','p20'], ['p20','p21'],
    ['p21','p22'], ['p22','p23'], ['p23','p24'], ['p24','p25'], ['p25','p26'], ['p26','p27'], ['p27','p28'], ['p28','p29'], ['p29','p30'], ['p30','p31'],
    ['p31','p32'], ['p32','p33'], ['p33','p34'], ['p34','p35'], ['p35','p36'], ['p12','p37'], ['p37','p38'], ['p38','p39'], ['p39','p40'], ['p40','p41'],
    ['p38','p42'], ['p42','p43'], ['p43','p44'], ['p44','p45'], ['p45','p46'], ['p46','p47'], ['p15','p48'], ['p48','p49'], ['p49','p50'], ['p50','p51'],
    ['p51','p52'], ['p52','p53'], ['p53','p54'], ['p14','p54'], ['p35','p55'], ['p55','p56'], ['p56','p57'], ['p57','p58'], ['p58','p59'], ['p59','p60'],
    ['p60','p61'], ['p61','p62'], ['p62','p63'], ['p63','p64'], ['p64','p65'], ['p64','p66'], ['p66','p28'], ['p28','p67'], ['p67','p68'], ['p68','p69'],
    ['p69','p70'], ['p70','p71'], ['p71','p72'], ['p72','p20'], ['p11','p73'], ['p73','p74'], ['p74','p75'], ['p75','p76'], ['p76','p44'], ['p75','p77'],
    ['p77','p78'], ['p78','p79'], ['p79','p80'], ['p80','p81'], ['p81','p82'], ['p82','p83'], ['p83','p1'],
    ['p12','p60'], ['p11','p84'], ['p84','p85'], ['p85','p86'], ['p86','p87'], ['p87','p88'], ['p88','p89'], ['p89','p90'], ['p90','p66'], ['p12','p86']
  ]
};

const LOCATION_TO_NODE = {
  kupalle: 'p28', maslenitsa: 'p17', skatepark: 'p18', bagach: 'p12',
  kolyadovshchiki: 'p45', star: 'p47', 'sand-playground': 'p2',
  foodcourt: 'p6', gazebo: 'p7', 'rubber-playground': 'p22',
  stage: 'p60', 'kupalle-relax': 'p36'
};

function findPathOnGraph(startId, endId) {
  const nodes = PARK_PATHS.nodes;
  const edges = PARK_PATHS.edges;
  const adj = {};
  Object.keys(nodes).forEach(k => adj[k] = []);
  edges.forEach(([a, b]) => {
    const da = Math.hypot(nodes[a].x - nodes[b].x, nodes[a].y - nodes[b].y);
    adj[a].push({ to: b, w: da });
    adj[b].push({ to: a, w: da });
  });

  const dist = {}, prev = {};
  Object.keys(nodes).forEach(k => { dist[k] = Infinity; prev[k] = null; });
  dist[startId] = 0;
  const visited = new Set();

  while (visited.size < Object.keys(nodes).length) {
    let u = null, best = Infinity;
    for (const k in dist) {
      if (!visited.has(k) && dist[k] < best) { best = dist[k]; u = k; }
    }
    if (u === null || dist[u] === Infinity) break;
    visited.add(u);
    if (u === endId) break;
    adj[u].forEach(({ to, w }) => {
      const nd = dist[u] + w;
      if (nd < dist[to]) { dist[to] = nd; prev[to] = u; }
    });
  }

  if (dist[endId] === Infinity) return null;
  const path = [];
  let cur = endId;
  while (cur) { path.unshift(cur); cur = prev[cur]; }
  return path;
}

// Длина пути между двумя точками по дорожкам парка, а не по прямой
function pathDistanceBetweenNodes(nodeA, nodeB) {
  if (!nodeA || !nodeB) return Infinity;
  if (nodeA === nodeB) return 0;
  const path = findPathOnGraph(nodeA, nodeB);
  if (!path) return Infinity;
  let len = 0;
  for (let i = 0; i < path.length - 1; i++) {
    const a = PARK_PATHS.nodes[path[i]];
    const b = PARK_PATHS.nodes[path[i + 1]];
    len += Math.hypot(a.x - b.x, a.y - b.y);
  }
  return len;
}

function optimizeRouteOrder(routeIds) {
  if (routeIds.length < 3) return routeIds.slice();
  const getNode = (id) => LOCATION_TO_NODE[id];
  const cache = {};
  const dist = (a, b) => {
    const key = a + '>' + b;
    if (!(key in cache)) cache[key] = pathDistanceBetweenNodes(a, b);
    return cache[key];
  };

  let best = null; let bestLen = Infinity;
  const used = new Array(routeIds.length).fill(false);
  const current = [];

  // Считаем длину по дорожкам и не возвращаемся в начало: идём от точки к точке
  function backtrack() {
    if (current.length === routeIds.length) {
      let len = 0;
      for (let i = 0; i < current.length - 1; i++) len += dist(getNode(current[i]), getNode(current[i + 1]));
      if (len < bestLen) { bestLen = len; best = current.slice(); }
      return;
    }
    for (let i = 0; i < routeIds.length; i++) {
      if (used[i]) continue;
      used[i] = true; current.push(routeIds[i]);
      backtrack();
      current.pop(); used[i] = false;
    }
  }
  backtrack();
  return best || routeIds.slice();
}

async function getRouteFromAI(answers) {
  const locationList = PARK_LOCATIONS.map(l => `- ${l.id}: ${l.name} (${l.desc})`).join('\n');
  const allowedIds = PARK_LOCATIONS.map(l => l.id);

  const prompt = `Ты — помощник по парку.
Пользователь ответил: ${answers}

Вот доступные локации:
${locationList}

Выбери 4-6 локаций в логичном порядке.
Ответь ТОЛЬКО JSON-массивом id. Пример: ["bagach","kupalle"].`;

  // Ключ не храним в коде: на публичной странице его увидели бы все
  const apiKey = window.OPENROUTER_KEY || localStorage.getItem('openrouter_key') || '';

  try {
    if (!apiKey) throw new Error('Ключ ИИ не задан');
    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': 'Bearer ' + apiKey,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'google/gemini-2.0-flash-lite-001:free',
        messages: [{ role: 'user', content: prompt }]
      })
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error?.message || 'Ошибка ' + response.status);
    }

    const data = await response.json();
    const text = data.choices[0].message.content.trim();
    const jsonMatch = text.match(/\[.*\]/s);
    
    if (!jsonMatch) throw new Error('ИИ вернул не JSON');
    
    let routeIds = JSON.parse(jsonMatch[0]);
    routeIds = [...new Set(routeIds.filter(id => allowedIds.includes(id)))].slice(0, 6);
    
    if (routeIds.length < 2) throw new Error('Недостаточно локаций');
    return routeIds;

  } catch (err) {
    console.warn('ИИ недоступен, используется локальный выбор:', err);
    const text = answers.toLowerCase();
    if (text.includes('скейт') || text.includes('движ') || text.includes('ролик') || text.includes('вело')) {
      return ['maslenitsa', 'skatepark', 'stage'];
    } else if (text.includes('дет') || text.includes('ребен') || text.includes('площадк')) {
      return ['sand-playground', 'kolyadovshchiki', 'star'];
    } else if (text.includes('спокой') || text.includes('тих') || text.includes('уедин')) {
      return ['gazebo', 'kupalle-relax', 'bagach'];
    } else {
      return ['kupalle', 'bagach', 'maslenitsa', 'kolyadovshchiki'];
    }
  }
}

function drawSmoothRoute(routeIds, canvasId) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const mapImg = document.querySelector('.plan');
  if (!mapImg) return;

  canvas.width = mapImg.clientWidth;
  canvas.height = mapImg.clientHeight;
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  if (canvas.width === 0 || canvas.height === 0) return;

  const segments = [];
  for (let i = 0; i < routeIds.length - 1; i++) {
    const a = LOCATION_TO_NODE[routeIds[i]];
    const b = LOCATION_TO_NODE[routeIds[i + 1]];
    if (!a || !b) continue;
    const path = findPathOnGraph(a, b);
    if (path) segments.push(path);
  }

  if (!segments.length) return;
  const pts = [];
  segments.forEach((seg, idx) => {
    seg.forEach((nodeId, i) => {
      if (idx > 0 && i === 0) return;
      const n = PARK_PATHS.nodes[nodeId];
      pts.push({ x: (n.x / 100) * canvas.width, y: (n.y / 100) * canvas.height });
    });
  });

  if (pts.length < 2) return;
  ctx.beginPath();
  ctx.moveTo(pts[0].x, pts[0].y);

  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] || p2;

    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;

    ctx.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, p2.x, p2.y);
  }

  ctx.strokeStyle = 'red';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.setLineDash([12, 8]);
  ctx.stroke();
  ctx.setLineDash([]);

  routeIds.forEach((id, i) => {
    if (i === routeIds.length - 1 && routeIds[0] === id) return;
    const nodeId = LOCATION_TO_NODE[id];
    if (!nodeId) return;
    const n = PARK_PATHS.nodes[nodeId];
    const x = (n.x / 100) * canvas.width;
    const y = (n.y / 100) * canvas.height;

    ctx.beginPath();
    ctx.arc(x, y, 10, 0, Math.PI * 2);
    ctx.fillStyle = 'red';
    ctx.fill();
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 12px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(i + 1, x, y);
  });
}

document.addEventListener('DOMContentLoaded', function () {
  const popups = document.querySelectorAll('.popup');
  function closeAll() { popups.forEach(p => p.classList.remove('is-open')); }

  window.openNewsPopup = function (title, content, imageUrl) {
    const popup = document.getElementById('news-popup');
    if (!popup) return;
    closeAll();

    const titleEl = popup.querySelector('#news-popup-title');
    const textEl = popup.querySelector('#news-popup-text');
    const img = popup.querySelector('#news-popup-img');

    if (titleEl) titleEl.textContent = title || '';
    if (textEl) textEl.textContent = content || '';

    if (imageUrl) {
      img.src = imageUrl;
      img.alt = title || '';
      img.style.display = 'block';
    } else {
      img.removeAttribute('src');
      img.alt = '';
      img.style.display = 'none';
    }

    popup.classList.add('is-open');
    popup.setAttribute('aria-hidden', 'false');
  };

  document.querySelectorAll('.pin').forEach(function (pin) {
    pin.addEventListener('click', function (event) {
      event.stopPropagation();
      const popup = document.getElementById('popup-' + pin.dataset.id);
      if (!popup) return;
      const isOpen = popup.classList.contains('is-open');
      closeAll();
      if (!isOpen) popup.classList.add('is-open');
    });
  });

  document.querySelectorAll('.popup__close').forEach(function (btn) {
    btn.addEventListener('click', function (event) { event.stopPropagation(); closeAll(); });
  });

  popups.forEach(function (popup) {
    popup.addEventListener('click', function (event) { if (event.target === popup) closeAll(); else event.stopPropagation(); });
  });

  document.addEventListener('click', closeAll);
  document.addEventListener('keydown', function (event) { if (event.key === 'Escape') closeAll(); });
});

document.addEventListener('DOMContentLoaded', function () {
  const helperBtn = document.querySelector('.helper');
  const modal = document.getElementById('ai-modal');
  const form = document.getElementById('ai-form');
  const input = document.getElementById('ai-input');
  if (!helperBtn || !modal) return;

  function closeModal() { modal.classList.remove('is-open'); modal.setAttribute('aria-hidden', 'true'); }

  helperBtn.addEventListener('click', function (event) { event.preventDefault(); modal.classList.add('is-open'); modal.setAttribute('aria-hidden', 'false'); setTimeout(() => input && input.focus(), 50); });
  modal.querySelectorAll('[data-close]').forEach(el => el.addEventListener('click', closeModal));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && modal.classList.contains('is-open')) closeModal(); });

  form.addEventListener('submit', async function (event) {
    event.preventDefault();
    const value = input.value.trim();
    if (!value) { input.focus(); return; }

    try {
      const routeIdsRaw = await getRouteFromAI(value);
      const routeIds = optimizeRouteOrder(routeIdsRaw);
      const routeName = 'Маршрут ' + new Date().toLocaleDateString('ru-RU');

      const toggle = document.getElementById('route-toggle');
      if (toggle) toggle.hidden = false;
      const canvas = document.getElementById('route-canvas');
      if (canvas) canvas.style.display = 'block';
      if (toggle) toggle.textContent = 'Скрыть маршрут';

      document.querySelector('.nav-link[data-target="home"]').click();

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          drawSmoothRoute(routeIds, 'route-canvas');
        });
      });

      if (window.saveRoute) {
        window.saveRoute({ name: routeName, points: routeIds, date: new Date().toLocaleString('ru-RU') });
      }
      closeModal();
      input.value = '';
    } catch (err) {
      alert('Не удалось построить маршрут: ' + err.message);
    }
  });
});

document.addEventListener('DOMContentLoaded', function () {
  const links = document.querySelectorAll('.nav-link');
  const sections = {
    home: document.getElementById('section-home'), news: document.getElementById('section-news'),
    menu: document.getElementById('section-menu'), 'Sign-upForEveningGatherings': document.getElementById('section-Sign-upForEveningGatherings'),
    account: document.getElementById('section-account'), qr: document.getElementById('section-qr')
  };

  function showSection(name) {
    Object.keys(sections).forEach(key => { if (sections[key]) sections[key].hidden = key !== name; });
    links.forEach(link => link.classList.toggle('is-active', link.dataset.target === name));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  links.forEach(link => link.addEventListener('click', e => { e.preventDefault(); showSection(link.dataset.target); }));
  showSection('home');
});

document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('[data-goto]').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation(); document.querySelectorAll('.popup').forEach(p => p.classList.remove('is-open'));
      const link = document.querySelector('.nav-link[data-target="' + btn.dataset.goto + '"]');
      if (link) link.click();
    });
  });
});

document.addEventListener('DOMContentLoaded', function () {
  const burger = document.getElementById('burger-btn');
  const navLinks = document.getElementById('nav-links');
  if (!burger || !navLinks) return;

  const backdrop = document.createElement('div');
  backdrop.className = 'nav-backdrop';
  document.body.appendChild(backdrop);

  function closeMenu() { navLinks.classList.remove('is-open'); backdrop.classList.remove('is-open'); burger.classList.remove('is-open'); }
  burger.addEventListener('click', e => { e.stopPropagation(); if (navLinks.classList.contains('is-open')) closeMenu(); else { navLinks.classList.add('is-open'); backdrop.classList.add('is-open'); burger.classList.add('is-open'); } });
  backdrop.addEventListener('click', closeMenu);
  navLinks.querySelectorAll('.nav-link').forEach(l => l.addEventListener('click', closeMenu));
  window.addEventListener('resize', () => { if (window.innerWidth > 768) closeMenu(); });
});

document.addEventListener('DOMContentLoaded', function () {
  const toggle = document.getElementById('route-toggle');
  const canvas = document.getElementById('route-canvas');
  if (!toggle || !canvas) return;
  toggle.addEventListener('click', () => {
    const hidden = canvas.style.display === 'none';
    canvas.style.display = hidden ? 'block' : 'none';
    toggle.textContent = hidden ? 'Скрыть маршрут' : 'Показать маршрут';
  });
});

document.addEventListener('DOMContentLoaded', function () {
  window.addEventListener('route:open', function (event) {
    const route = event.detail;
    if (!route.points || !route.points.length) return;

    document.querySelector('.nav-link[data-target="home"]').click();

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        drawSmoothRoute(route.points, 'route-canvas');
        const toggle = document.getElementById('route-toggle');
        const canvas = document.getElementById('route-canvas');
        if (toggle) { toggle.hidden = false; toggle.textContent = 'Скрыть маршрут'; }
        if (canvas) canvas.style.display = 'block';
      });
    });
  });
});

window.addEventListener('load', function () {
  const supabase = window.supabaseClient;
  if (!supabase) return console.error('Supabase не подключен');

  const emailInput = document.getElementById('auth-email');
  const passInput = document.getElementById('auth-password');
  const btnLogin = document.getElementById('btn-login');
  const btnRegister = document.getElementById('btn-register');
  const statusEl = document.getElementById('auth-status');
  const headerLogoutBtn = document.getElementById('header-logout-btn');

  const uploadBtn = document.getElementById('upload-photo-btn');
  const photoInput = document.getElementById('photo-input');
  const gallery = document.getElementById('photo-gallery');
  const viewer = document.getElementById('photo-viewer');
  const viewerImg = document.getElementById('photo-viewer-img');
  const deleteBtn = document.getElementById('photo-delete-btn');

  const routesListEl = document.getElementById('saved-routes-list');
  const routesEmptyEl = document.getElementById('saved-routes-empty');

  const pointsTotalEl = document.getElementById('points-total');
  const pointsListEl = document.getElementById('points-list');
  const pointsEmptyEl = document.getElementById('points-empty');
  
  const newsContainer = document.getElementById('section-news');
  const menuContainer = document.getElementById('section-menu');
  const eventsContainer = document.getElementById('section-Sign-upForEveningGatherings');
  const homeNewsContainer = document.querySelector('.news-block');

  function getBase64(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = error => reject(error);
    });
  }
     async function checkUserRole(session) {
    if (!session) return null;
    
    const { data, error } = await supabase
      .from('user_roles')
      .select('role')
      .eq('user_id', session.user.id)
      .maybeSingle();

    if (error) {
      console.error('Ошибка чтения роли:', error);
      return null;
    }

    if (!data) {
      const { data: newRole, error: insertError } = await supabase
        .from('user_roles')
        .insert({ user_id: session.user.id, role: 'user' })
        .select()
        .single();
      
      if (insertError) {
        console.error('Ошибка создания роли:', insertError);
        return null;
      }
      return newRole.role;
    }

    return data.role;
  }
  let newsCache = [];

  function renderHomeFeatured(items) {
    const homeBlock = document.querySelector('.news-block');
    if (!homeBlock) return;

    homeBlock.querySelectorAll('.dynamic-home-news').forEach(el => el.remove());

    const emptyEl = homeBlock.querySelector('.dynamic-home-empty');
    if (emptyEl) emptyEl.remove();

    // На Главной странице только главные новости. Остальные — во вкладке «Навіны».
    const featured = (items || []).filter(n => n && n.is_featured);

    if (!featured.length) {
      const empty = document.createElement('p');
      empty.className = 'section__empty-text dynamic-home-empty';
      empty.textContent = 'Галоўных навін пакуль няма.';
      homeBlock.appendChild(empty);
      return;
    }

    featured.forEach(n => {
      const card = document.createElement('article');
      card.className = 'news-card news-card--clickable dynamic-home-news';

      const title = document.createElement('h3');
      title.className = 'news-card__title';
      title.textContent = n.title || '';

      const text = document.createElement('p');
      text.className = 'news-card__text';
      text.textContent = n.content || '';

      card.appendChild(title);
      card.appendChild(text);
      card.addEventListener('click', (event) => {
        event.stopPropagation();
        if (window.openNewsPopup) window.openNewsPopup(n.title, n.content, n.image_url);
      });

      const heading = homeBlock.querySelector('.news-block__title');
      if (heading && heading.nextSibling) homeBlock.insertBefore(card, heading.nextSibling);
      else homeBlock.appendChild(card);
    });
  }

  async function loadNews() {
    if (!newsContainer) return;
    
    let addBtn = document.getElementById('btn-add-news');
    if (!addBtn) {
      addBtn = document.createElement('button');
      addBtn.id = 'btn-add-news';
      addBtn.className = 'btn-add moderator-only';
      addBtn.textContent = ' Добавить новость';
      newsContainer.insertBefore(addBtn, newsContainer.children[1]);
    }
    const featuredBtn = document.getElementById('btn-featured-news');

    const { data: { session } } = await supabase.auth.getSession();
    let isModerator = false;
    if (session) {
      const { data: roleData } = await supabase.from('user_roles').select('role').eq('user_id', session.user.id).maybeSingle();
      isModerator = (roleData && roleData.role === 'moderator') || window.currentUserRole === 'moderator';
    }
    addBtn.style.display = isModerator ? 'block' : 'none';
    if (featuredBtn) featuredBtn.style.display = isModerator ? 'block' : 'none';

    const { data, error: newsError } = await supabase.from('news').select('*').order('created_at', { ascending: false });
    if (newsError) console.error('Ошибка загрузки новостей:', newsError);
    newsCache = data || [];
    newsContainer.querySelectorAll('.dynamic-news').forEach(el => el.remove());

    renderHomeFeatured(newsCache);

    if (data && data.length > 0) {
      data.forEach(n => {
        const card = document.createElement('article');
        card.className = 'news-card news-card--clickable dynamic-news';

        const title = document.createElement('h3');
        title.className = 'news-card__title';
        title.textContent = n.title || '';
        card.appendChild(title);

        const text = document.createElement('p');
        text.className = 'news-card__text';
        text.textContent = n.content || '';
        card.appendChild(text);
        card.addEventListener('click', (event) => {
          event.stopPropagation();
          if (window.openNewsPopup) window.openNewsPopup(n.title, n.content, n.image_url);
        });

        if (isModerator) {
          const deleteBtn = document.createElement('button');
          deleteBtn.type = 'button';
          deleteBtn.className = 'card-delete';
          deleteBtn.textContent = 'Удалить';
          deleteBtn.addEventListener('click', async (event) => {
            event.stopPropagation();
            if (!confirm('Удалить новость «' + (n.title || '') + '»?')) return;

            const { error } = await supabase.from('news').delete().eq('id', n.id);
            if (error) {
              console.error('Ошибка удаления новости:', error);
              alert('Не удалось удалить новость: ' + error.message);
              return;
            }
            loadNews();
          });
          card.appendChild(deleteBtn);
        }

        newsContainer.appendChild(card);
      });
    }
  }

  let editingEventId = null;

  function seatsWord(n) {
    const mod10 = n % 10;
    const mod100 = n % 100;
    if (mod10 === 1 && mod100 !== 11) return 'место';
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return 'места';
    return 'мест';
  }

  function toLocalInputValue(value) {
    const date = new Date(value);
    if (isNaN(date.getTime())) return '';
    const pad = (n) => String(n).padStart(2, '0');
    return date.getFullYear() + '-' + pad(date.getMonth() + 1) + '-' + pad(date.getDate()) +
      'T' + pad(date.getHours()) + ':' + pad(date.getMinutes());
  }

  function openEventModal(ev) {
    editingEventId = ev ? ev.id : null;

    const heading = document.getElementById('modal-add-event-title');
    if (heading) heading.textContent = ev ? 'Редактировать мероприятие' : 'Добавить мероприятие';

    document.getElementById('event-title').value = ev ? (ev.title || '') : '';
    document.getElementById('event-desc').value = ev ? (ev.description || '') : '';
    document.getElementById('event-start').value = ev ? toLocalInputValue(ev.starts_at) : '';
    document.getElementById('event-end').value = ev ? toLocalInputValue(ev.ends_at) : '';
    document.getElementById('event-seats').value = ev ? String(ev.seats || '') : '';

    document.getElementById('modal-add-event').classList.add('is-open');
  }

  function formatEventDate(value) {
    if (!value) return '';
    const date = new Date(value);
    if (isNaN(date.getTime())) return '';
    return date.toLocaleString('ru-RU', {
      day: '2-digit', month: '2-digit', year: 'numeric',
      hour: '2-digit', minute: '2-digit'
    });
  }

  async function loadEvents() {
    if (!eventsContainer) return;

    const list = document.getElementById('events-list');
    const emptyEl = document.getElementById('events-empty');
    const addBtn = document.getElementById('btn-add-event');
    if (!list) return;

    const { data: { session } } = await supabase.auth.getSession();
    let isModerator = false;
    if (session) {
      const { data: roleData } = await supabase.from('user_roles').select('role').eq('user_id', session.user.id).maybeSingle();
      isModerator = (roleData && roleData.role === 'moderator') || window.currentUserRole === 'moderator';
    }
    if (addBtn) addBtn.style.display = isModerator ? 'block' : 'none';

    const { data: events, error: eventsError } = await supabase
      .from('events')
      .select('*')
      .order('starts_at', { ascending: true });
    if (eventsError) console.error('Ошибка загрузки мероприятий:', eventsError);

    const { data: signups, error: signupsError } = await supabase
      .from('event_signups')
      .select('id, event_id, user_id');
    if (signupsError) console.error('Ошибка загрузки записей:', signupsError);

    list.innerHTML = '';
    const rows = events || [];
    if (emptyEl) emptyEl.hidden = rows.length > 0;
    if (!rows.length) return;

    rows.forEach(ev => {
      const mySignups = (signups || []).filter(s => String(s.event_id) === String(ev.id));
      const seats = Number(ev.seats) || 0;
      const left = Math.max(seats - mySignups.length, 0);
      const mine = !!session && mySignups.some(s => s.user_id === session.user.id);

      const card = document.createElement('article');
      card.className = 'event-card';

      const title = document.createElement('h3');
      title.className = 'event-card__title';
      title.textContent = ev.title || '';
      card.appendChild(title);

      if (ev.description) {
        const text = document.createElement('p');
        text.className = 'event-card__text';
        text.textContent = ev.description;
        card.appendChild(text);
      }

      const time = document.createElement('p');
      time.className = 'event-card__time';
      const from = formatEventDate(ev.starts_at);
      const to = formatEventDate(ev.ends_at);
      time.textContent = to ? from + ' – ' + to : from;
      card.appendChild(time);

      const seatsEl = document.createElement('p');
      seatsEl.className = 'event-card__seats';
      seatsEl.textContent = 'Свободных мест: ' + left + ' из ' + seats;
      card.appendChild(seatsEl);

      if (mine) {
        const done = document.createElement('span');
        done.className = 'event-card__done';
        done.textContent = 'Вы записаны';
        card.appendChild(done);

        const cancelBtn = document.createElement('button');
        cancelBtn.type = 'button';
        cancelBtn.className = 'event-card__cancel';
        cancelBtn.textContent = 'Отменить запись';
        cancelBtn.addEventListener('click', async () => {
          if (!session) return;
          const { data: removed, error } = await supabase
            .from('event_signups')
            .delete()
            .eq('event_id', ev.id)
            .eq('user_id', session.user.id)
            .select();
          if (error) {
            console.error('Ошибка отмены записи:', error);
            alert('Не удалось отменить запись: ' + error.message);
            return;
          }
          if (!removed || !removed.length) {
            console.error('Отмена записи не сработала: база не удалила строку.');
            alert('Не удалось отменить запись: база не разрешает удаление.');
            return;
          }
          loadEvents();
        });
        card.appendChild(cancelBtn);
      } else if (left <= 0) {
        const full = document.createElement('span');
        full.className = 'event-card__full';
        full.textContent = 'Места кончились';
        card.appendChild(full);
      } else {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'event-card__btn';
        btn.textContent = 'Записаться';
        btn.addEventListener('click', async () => {
          if (!session) {
            alert('Войдите в аккаунт, чтобы записаться.');
            return;
          }
          btn.disabled = true;

          // Запись делает функция в базе: она проверяет места и не даёт занять лишние.
          const { data: result, error } = await supabase.rpc('signup_for_event', { p_event_id: ev.id });
          if (error) {
            console.error('Ошибка записи на мероприятие:', error);
            alert('Не удалось записаться: ' + error.message);
            btn.disabled = false;
            return;
          }

          if (result === 'full') {
            alert('Места кончились.');
          } else if (result === 'no_auth') {
            alert('Войдите в аккаунт, чтобы записаться.');
          } else if (result === 'no_event') {
            alert('Мероприятие не найдено. Обновите страницу.');
          } else if (result !== 'ok' && result !== 'already') {
            alert('Не удалось записаться: непонятный ответ базы.');
          }

          loadEvents();
        });
        card.appendChild(btn);
      }

      if (isModerator) {
        const editBtn = document.createElement('button');
        editBtn.type = 'button';
        editBtn.className = 'card-edit';
        editBtn.textContent = 'Редактировать';
        editBtn.addEventListener('click', () => openEventModal(ev));
        card.appendChild(editBtn);

        const deleteBtn = document.createElement('button');
        deleteBtn.type = 'button';
        deleteBtn.className = 'card-delete';
        deleteBtn.textContent = 'Удалить';
        deleteBtn.addEventListener('click', async () => {
          if (!confirm('Удалить мероприятие «' + (ev.title || '') + '»?')) return;

          const { data: removed, error } = await supabase.from('events').delete().eq('id', ev.id).select();
          if (error) {
            console.error('Ошибка удаления мероприятия:', error);
            alert('Не удалось удалить мероприятие: ' + error.message);
            return;
          }
          if (!removed || !removed.length) {
            console.error('Удаление мероприятия не сработало: база не удалила строку.');
            alert('Не удалось удалить мероприятие: база не разрешает удаление.');
            return;
          }
          loadEvents();
        });
        card.appendChild(deleteBtn);

        const people = document.createElement('div');
        people.className = 'event-card__people';
        people.textContent = 'Загрузка списка…';
        card.appendChild(people);

        supabase.rpc('event_participants', { p_event_id: ev.id }).then(({ data, error }) => {
          people.textContent = '';
          if (error) {
            console.error('Ошибка загрузки списка записавшихся:', error);
            people.textContent = 'Список записавшихся не загрузился.';
            return;
          }
          if (!data || !data.length) {
            people.textContent = 'Пока никто не записался.';
            return;
          }

          const label = document.createElement('p');
          label.className = 'event-card__people-title';
          label.textContent = 'Записались: ' + data.length;
          people.appendChild(label);

          data.forEach(person => {
            const line = document.createElement('p');
            line.className = 'event-card__people-item';
            line.textContent = person.email;
            people.appendChild(line);
          });
        });
      }

      list.appendChild(card);
    });
  }

  async function loadMenu() {
    if (!menuContainer) return;
    
    let addBtn = document.getElementById('btn-add-menu');
    if (!addBtn) {
      addBtn = document.createElement('button');
      addBtn.id = 'btn-add-menu';
      addBtn.className = 'btn-add moderator-only';
      addBtn.textContent = ' Добавить блюдо';
      menuContainer.insertBefore(addBtn, menuContainer.children[1]);
    }

    const { data: { session } } = await supabase.auth.getSession();
    let isModerator = false;
    if (session) {
      const { data: roleData } = await supabase.from('user_roles').select('role').eq('user_id', session.user.id).maybeSingle();
      isModerator = (roleData && roleData.role === 'moderator') || window.currentUserRole === 'moderator';
    }
    addBtn.style.display = isModerator ? 'block' : 'none';

    const { data } = await supabase.from('menu').select('*').order('created_at', { ascending: false });
    menuContainer.querySelectorAll('.dynamic-menu').forEach(el => el.remove());

    if (data && data.length > 0) {
      const list = document.createElement('div');
      list.className = 'menu-list dynamic-menu';
      data.forEach(m => {
        const card = document.createElement('article');
        card.className = 'menu-card';
        card.innerHTML = `
          <img src="${m.image_url || '#'}" alt="${m.title}" class="menu-img" style="object-fit: cover;">
          <div class="menu-card__body">
            <h3 class="menu-title">${m.title}</h3>
            <p class="menu-text">${m.description}</p>
          </div>
        `;

        if (isModerator) {
          const deleteBtn = document.createElement('button');
          deleteBtn.type = 'button';
          deleteBtn.className = 'card-delete';
          deleteBtn.textContent = 'Удалить';
          deleteBtn.addEventListener('click', async () => {
            if (!confirm('Удалить блюдо «' + (m.title || '') + '»?')) return;

            const { error } = await supabase.from('menu').delete().eq('id', m.id);
            if (error) {
              console.error('Ошибка удаления блюда:', error);
              alert('Не удалось удалить блюдо: ' + error.message);
              return;
            }
            loadMenu();
          });
          card.appendChild(deleteBtn);
        }

        list.appendChild(card);
      });
      menuContainer.appendChild(list);
    }
  }

  document.addEventListener('click', async (e) => {
    if (e.target && e.target.id === 'btn-add-news') {
      document.getElementById('modal-add-news').classList.add('is-open');
    }
    if (e.target && e.target.id === 'btn-add-menu') {
      document.getElementById('modal-add-menu').classList.add('is-open');
    }
    if (e.target && e.target.id === 'btn-add-event') {
      openEventModal(null);
    }
    if (e.target && e.target.id === 'save-event-btn') {
      const titleInput = document.getElementById('event-title');
      const descInput = document.getElementById('event-desc');
      const startInput = document.getElementById('event-start');
      const endInput = document.getElementById('event-end');
      const seatsInput = document.getElementById('event-seats');

      const title = (titleInput.value || '').trim();
      const seats = parseInt(seatsInput.value, 10);

      if (!title) {
        alert('Введите название мероприятия.');
        return;
      }
      if (!startInput.value) {
        alert('Укажите время начала.');
        return;
      }
      if (!endInput.value) {
        alert('Укажите время окончания.');
        return;
      }
      if (new Date(endInput.value) <= new Date(startInput.value)) {
        alert('Время окончания должно быть позже начала.');
        return;
      }
      if (!seats || seats < 1) {
        alert('Укажите количество мест: целое число от 1.');
        return;
      }

      const payload = {
        title: title,
        description: (descInput.value || '').trim(),
        starts_at: new Date(startInput.value).toISOString(),
        ends_at: new Date(endInput.value).toISOString(),
        seats: seats
      };

      if (editingEventId != null) {
        // Проверка мест и сохранение — в базе: иначе одновременная запись может
        // занять место после проверки, и мест станет меньше, чем людей.
        const { data: result, error } = await supabase.rpc('update_event', {
          p_id: editingEventId,
          p_title: payload.title,
          p_description: payload.description,
          p_starts_at: payload.starts_at,
          p_ends_at: payload.ends_at,
          p_seats: payload.seats
        });

        if (error) {
          console.error('Ошибка изменения мероприятия:', error);
          alert('Не удалось сохранить мероприятие: ' + error.message);
          return;
        }
        if (result === 'no_rights') {
          alert('Менять мероприятия может только модератор.');
          return;
        }
        if (result === 'no_auth') {
          alert('Войдите в аккаунт.');
          return;
        }
        if (result === 'no_event') {
          alert('Мероприятие не найдено. Обновите страницу.');
          return;
        }
        if (result === 'bad_seats') {
          alert('Количество мест должно быть не меньше 1.');
          return;
        }
        if (result === 'bad_time') {
          alert('Время окончания должно быть позже начала.');
          return;
        }
        if (typeof result === 'string' && result.indexOf('too_many:') === 0) {
          const taken = result.split(':')[1];
          alert('Нельзя поставить ' + seats + ' ' + seatsWord(seats) + ': уже записались ' + taken + ' человек. Сначала освободите места.');
          return;
        }
        if (result !== 'ok') {
          alert('Не удалось сохранить мероприятие: непонятный ответ базы.');
          return;
        }
      } else {
        const { error } = await supabase.from('events').insert(payload);
        if (error) {
          console.error('Ошибка создания мероприятия:', error);
          alert('Не удалось создать мероприятие: ' + error.message);
          return;
        }
      }

      titleInput.value = '';
      descInput.value = '';
      startInput.value = '';
      endInput.value = '';
      seatsInput.value = '';
      editingEventId = null;
      const heading = document.getElementById('modal-add-event-title');
      if (heading) heading.textContent = 'Добавить мероприятие';
      document.getElementById('modal-add-event').classList.remove('is-open');
      loadEvents();
    }
    if (e.target && e.target.id === 'btn-featured-news') {
      const list = document.getElementById('featured-news-list');
      const rows = newsCache || [];
      list.innerHTML = '';

      if (!rows.length) {
        const empty = document.createElement('p');
        empty.className = 'featured-news-empty';
        empty.textContent = 'Новостей пока нет.';
        list.appendChild(empty);
      }

      rows.forEach(n => {
        const label = document.createElement('label');
        label.className = 'featured-news-item';

        const box = document.createElement('input');
        box.type = 'checkbox';
        box.className = 'featured-news-check';
        box.value = n.id;
        box.checked = !!n.is_featured;

        const text = document.createElement('span');
        text.textContent = n.title || 'Без названия';

        label.appendChild(box);
        label.appendChild(text);
        list.appendChild(label);
      });

      document.getElementById('modal-featured-news').classList.add('is-open');
    }
    if (e.target && e.target.id === 'save-featured-btn') {
      const list = document.getElementById('featured-news-list');
      const chosenIds = [...list.querySelectorAll('.featured-news-check:checked')].map(box => box.value);

      const clear = await supabase.from('news').update({ is_featured: false }).eq('is_featured', true);
      if (clear.error) {
        console.error('Ошибка выбора главных новостей:', clear.error);
        alert('Не удалось сохранить главные новости: ' + clear.error.message);
        return;
      }

      if (chosenIds.length) {
        const set = await supabase.from('news').update({ is_featured: true }).in('id', chosenIds);
        if (set.error) {
          console.error('Ошибка выбора главных новостей:', set.error);
          alert('Не удалось сохранить главные новости: ' + set.error.message);
          return;
        }
      }

      document.getElementById('modal-featured-news').classList.remove('is-open');
      loadNews();
    }
    if (e.target && e.target.id === 'save-news-btn') {
      const titleInput = document.getElementById('news-title');
      const descInput = document.getElementById('news-desc');
      const fileInput = document.getElementById('news-image');
      const title = titleInput.value.trim();
      const desc = descInput.value.trim();
      const file = fileInput.files[0];

      if (!title) {
        alert('Введите заголовок новости.');
        titleInput.focus();
        return;
      }

      let imgUrl = '';
      if (file) imgUrl = await getBase64(file);

      const payload = { title, content: desc };
      if (imgUrl) payload.image_url = imgUrl;

      let { error } = await supabase.from('news').insert(payload);

      // Если в таблице news нет столбца image_url — сохраняем новость без картинки.
      if (error && /image_url/i.test(error.message) && payload.image_url) {
        delete payload.image_url;
        const retry = await supabase.from('news').insert(payload);
        error = retry.error;
        if (!error) {
          alert('Новость сохранена без картинки: в таблице news нет столбца image_url. Добавьте его в Supabase, чтобы картинки сохранялись.');
        }
      }

      if (error) {
        console.error('Ошибка сохранения новости:', error);
        alert('Не удалось сохранить новость: ' + error.message);
        return;
      }

      document.getElementById('modal-add-news').classList.remove('is-open');
      titleInput.value = '';
      descInput.value = '';
      fileInput.value = '';
      loadNews();
    }
    if (e.target && e.target.id === 'save-menu-btn') {
      const titleInput = document.getElementById('menu-title');
      const descInput = document.getElementById('menu-desc');
      const fileInput = document.getElementById('menu-image');
      const title = titleInput.value.trim();
      const desc = descInput.value.trim();
      const file = fileInput.files[0];

      if (!title) {
        alert('Введите название блюда.');
        titleInput.focus();
        return;
      }

      let imgUrl = '';
      if (file) imgUrl = await getBase64(file);

      const payload = { title, description: desc, image_url: imgUrl };
      let { error } = await supabase.from('menu').insert(payload);

      // Если в таблице menu нет столбца image_url — сохраняем блюдо без картинки.
      if (error && /image_url/i.test(error.message) && imgUrl) {
        delete payload.image_url;
        const retry = await supabase.from('menu').insert(payload);
        error = retry.error;
        if (!error) {
          alert('Блюдо сохранено без картинки: в таблице menu нет столбца image_url.');
        }
      }

      if (error) {
        console.error('Ошибка сохранения блюда:', error);
        alert('Не удалось сохранить блюдо: ' + error.message);
        return;
      }

      document.getElementById('modal-add-menu').classList.remove('is-open');
      titleInput.value = '';
      descInput.value = '';
      fileInput.value = '';
      loadMenu();
    }
  });

  btnRegister?.addEventListener('click', async () => {
    const { error } = await supabase.auth.signUp({ email: emailInput.value, password: passInput.value });
    if (error) statusEl.textContent = 'Ошибка: ' + error.message;
    else statusEl.textContent = 'Успешно! Теперь войдите.';
  });

  btnLogin?.addEventListener('click', async () => {
    const { error } = await supabase.auth.signInWithPassword({ email: emailInput.value, password: passInput.value });
    if (error) statusEl.textContent = 'Ошибка: ' + error.message;
    else { statusEl.textContent = ''; updateUI(); }
  });

  headerLogoutBtn?.addEventListener('click', async () => await supabase.auth.signOut());

  async function updateUI() {
    const { data: { session } } = await supabase.auth.getSession();
    
    const authForm = document.getElementById('auth-form');
    const userProfile = document.getElementById('user-profile');
    const userNickname = document.getElementById('user-nickname');
    const userEmail = document.getElementById('user-email');

    if (session) {
      if (authForm) authForm.style.display = 'none';
      if (userProfile) userProfile.style.display = 'block';
      if (headerLogoutBtn) headerLogoutBtn.style.display = 'block'; 
      if (userNickname) {
        const email = session.user.email;
        const nick = email.split('@')[0];
        userNickname.textContent = `Привет, ${nick}!`;
        if (userEmail) userEmail.textContent = email;
      }
      
      window.currentUserRole = await checkUserRole(session);
      
      loadPhotos();
      loadRoutes();
      loadPoints();
      
    } else {
      if (authForm) authForm.style.display = 'flex';
      if (userProfile) userProfile.style.display = 'none';
      if (headerLogoutBtn) headerLogoutBtn.style.display = 'none';
      
      if (gallery) gallery.innerHTML = '';
      if (routesListEl) routesListEl.innerHTML = '';
      if (pointsListEl) pointsListEl.innerHTML = '';
      if (pointsTotalEl) pointsTotalEl.textContent = '0';
      if (pointsEmptyEl) {
        pointsEmptyEl.hidden = false;
        pointsEmptyEl.textContent = 'Пакуль няма балаў. Сканіруйце QR-коды на статуях.';
      }
      window.currentUserRole = null;
    }
    
    loadNews();
    loadMenu();
    loadEvents();
  }
  function closeViewer() { 
    if (viewer) {
      viewer.classList.remove('is-open'); 
      viewer.setAttribute('aria-hidden', 'true'); 
    }
  }

  async function loadPhotos() {
    if (!gallery) return;
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) return;

    const { data, error } = await supabase.from('user_reviews').select('id, image_url').order('created_at', { ascending: false });
    if (error) return;

    gallery.innerHTML = '';
    data.forEach(photo => {
      const item = document.createElement('div');
      item.className = 'account-photo__item';
      const img = document.createElement('img');
      img.src = photo.image_url; 
      img.className = 'account-photo__img';
      item.appendChild(img);
      
      item.addEventListener('click', () => { 
        item.dataset.id = photo.id;
        viewerImg.src = photo.image_url; 
        viewer.classList.add('is-open'); 
        viewer.setAttribute('aria-hidden', 'false'); 
      });
      gallery.appendChild(item);
    });
  }

  uploadBtn?.addEventListener('click', () => photoInput.click());

  photoInput?.addEventListener('change', async () => {
    if (!photoInput.files || !photoInput.files.length) return;
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) { alert('Войдите в аккаунт, чтобы загрузить фото.'); return; }

    Array.from(photoInput.files).forEach(file => {
      if (!file.type.startsWith('image/')) return;
      const reader = new FileReader();
      reader.onload = async (e) => {
        const base64Image = e.target.result;
        const { error } = await supabase.from('user_reviews').insert({ user_id: session.user.id, image_url: base64Image });
        if (!error) loadPhotos();
      };
      reader.readAsDataURL(file);
    });
    photoInput.value = '';
  });

  deleteBtn?.addEventListener('click', async () => {
    const itemToDelete = gallery.querySelector('.account-photo__item[data-id]');
    if (!itemToDelete) return;
    const photoId = itemToDelete.dataset.id;
    if (!photoId) return;

    const { error } = await supabase.from('user_reviews').delete().eq('id', photoId);
    if (!error) { closeViewer(); loadPhotos(); }
  });

  viewer?.querySelectorAll('[data-close-photo]').forEach(el => el.addEventListener('click', closeViewer));

  async function loadRoutes() {
    if (!routesListEl) return;
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) return;

    const { data, error } = await supabase.from('user_routes').select('*').order('created_at', { ascending: false });
    if (error) return;

    routesListEl.querySelectorAll('.route-item').forEach(el => el.remove());
    if (!data.length) { if (routesEmptyEl) routesEmptyEl.hidden = false; return; }
    if (routesEmptyEl) routesEmptyEl.hidden = true;

    data.forEach(route => {
      const item = document.createElement('div'); item.className = 'route-item';
      const info = document.createElement('div'); info.className = 'route-item__info';
      const title = document.createElement('p'); title.className = 'route-item__title'; title.textContent = route.name || 'Маршрут';
      const date = document.createElement('p'); date.className = 'route-item__date'; date.textContent = new Date(route.created_at).toLocaleString('ru-RU');
      info.appendChild(title); info.appendChild(date);

      const actions = document.createElement('div'); actions.className = 'route-item__actions';
      const openBtn = document.createElement('button'); openBtn.className = 'route-item__btn'; openBtn.textContent = 'Открыть';
      openBtn.addEventListener('click', () => window.dispatchEvent(new CustomEvent('route:open', { detail: { points: route.points } })));

      const delBtn = document.createElement('button'); delBtn.className = 'route-item__btn route-item__btn--delete'; delBtn.textContent = 'Удалить';
      delBtn.addEventListener('click', async () => { 
        await supabase.from('user_routes').delete().eq('id', route.id);
        loadRoutes(); 
      });

      actions.appendChild(openBtn); actions.appendChild(delBtn);
      item.appendChild(info); item.appendChild(actions);
      routesListEl.appendChild(item);
    });
  }

  async function loadPoints() {
    if (!pointsTotalEl) return;
    const { data: { session } } = await supabase.auth.getSession();
    if (pointsListEl) pointsListEl.innerHTML = '';

    if (!session) {
      pointsTotalEl.textContent = '0';
      if (pointsEmptyEl) {
        pointsEmptyEl.hidden = false;
        pointsEmptyEl.textContent = 'Пакуль няма балаў. Сканіруйце QR-коды на статуях.';
      }
      return;
    }

    // Балы ляжаць у табліцы user_points: адна статуя — адзін запіс на карыстальніка.
    const { data, error } = await supabase
      .from('user_points')
      .select('statue_id, points')
      .order('created_at', { ascending: true });

    if (error) {
      console.error('Ошибка загрузки баллов:', error);
      pointsTotalEl.textContent = '0';
      if (pointsEmptyEl) {
        pointsEmptyEl.hidden = false;
        pointsEmptyEl.textContent = 'Балы не загрузіліся. Праверце табліцу user_points у базе.';
      }
      return;
    }

    const rows = data || [];
    const total = rows.reduce((sum, row) => sum + (Number(row.points) || 0), 0);
    pointsTotalEl.textContent = String(total);
    if (pointsEmptyEl) pointsEmptyEl.hidden = rows.length > 0;

    rows.forEach(row => {
      const line = document.createElement('p');
      line.className = 'account-points__item';
      line.textContent = statueName(row.statue_id) + ' — ' + row.points + ' балаў';
      if (pointsListEl) pointsListEl.appendChild(line);
    });
  }

  // Сканер QR-кода абнаўляе балы адразу пасля скана
  window.refreshPoints = loadPoints;

  window.saveRoute = async function (route) {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) return;
    await supabase.from('user_routes').insert({ user_id: session.user.id, name: route.name, points: route.points });
    loadRoutes();
  };

  supabase.auth.onAuthStateChange(() => updateUI());
  updateUI();
});

document.addEventListener('DOMContentLoaded', function () {
  const section = document.getElementById('section-qr');
  if (!section) return;

  const video = document.getElementById('qr-video');
  const stage = document.getElementById('qr-stage');
  const result = document.getElementById('qr-result');
  const openLink = document.getElementById('qr-open-link');
  const cameraBtn = document.getElementById('qr-camera-btn');
  const galleryBtn = document.getElementById('qr-gallery-btn');
  const stopBtn = document.getElementById('qr-stop-btn');
  const fileInput = document.getElementById('qr-file-input');
  const pointsEl = document.getElementById('qr-points');
  const videoBlocks = [
    { block: document.getElementById('qr-video-block'), player: document.getElementById('qr-video-player'), name: 'Масленица аним' },
    { block: document.getElementById('qr-video-block-2'), player: document.getElementById('qr-video-player-2'), name: 'Дажынкі аним' }
  ].filter((item) => item.block && item.player);

  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d', { willReadFrequently: true });

  let stream = null;
  let timer = null;

  let detector = null;
  if ('BarcodeDetector' in window) {
    try { detector = new BarcodeDetector({ formats: ['qr_code'] }); } catch (e) { detector = null; }
  }

  function prettyLink(text) {
    try { return decodeURIComponent(text); } catch (e) { return text; }
  }

  function showResult(text) {
    result.hidden = false;
    result.textContent = 'Вынік: ' + prettyLink(text);
    const isLink = /^https?:\/\//i.test(text);
    openLink.hidden = !isLink;
    if (isLink) openLink.href = text;
    if (pointsEl) { pointsEl.hidden = true; pointsEl.textContent = ''; }
    const statueId = parseStatueLink(text);
    if (statueId) giveStatuePoints(statueId);

    const link = prettyLink(text);
    videoBlocks.forEach(({ block, player, name }) => {
      const match = link.includes(name);
      block.hidden = !match;
      if (!match) {
        try { player.pause(); } catch (e) { }
        return;
      }
      if (!player.getAttribute('src') && player.dataset.src) player.src = player.dataset.src;
      try { player.currentTime = 0; player.play().catch(() => { }); } catch (e) { }
    });
  }

  async function giveStatuePoints(id) {
    if (!pointsEl) return;
    const sb = window.supabaseClient;
    if (!sb) return;

    const { data: { session } } = await sb.auth.getSession();
    if (!session) {
      pointsEl.hidden = false;
      pointsEl.textContent = 'Гэта статуя «' + statueName(id) + '». Балы налічваюцца ў асабістым кабінеце. Увайдзіце ў акаўнт.';
      return;
    }

    const { data, error } = await sb.rpc('claim_statue_points', {
      p_statue_id: id,
      p_points: STATUE_POINTS
    });

    if (error) {
      console.error('Ошибка начисления баллов:', error);
      pointsEl.hidden = false;
      pointsEl.textContent = 'Не ўдалося захаваць балы: ' + error.message;
      return;
    }

    pointsEl.hidden = false;
    if (data === 'ok') {
      pointsEl.textContent = 'Статуя «' + statueName(id) + '»: +' + STATUE_POINTS + ' балаў. Балы ў асабістым кабінеце.';
    } else if (data === 'already') {
      pointsEl.textContent = 'За статую «' + statueName(id) + '» балы ўжо налічаны.';
    } else if (data === 'no_auth') {
      pointsEl.textContent = 'Увайдзіце ў акаўнт, каб атрымаць балы.';
    } else {
      pointsEl.textContent = 'Не ўдалося захаваць балы: незразумелы адказ базы.';
    }

    if (typeof window.refreshPoints === 'function') window.refreshPoints();
  }

  function showError(text) {
    result.hidden = false;
    result.textContent = text;
    openLink.hidden = true;
    if (pointsEl) { pointsEl.hidden = true; pointsEl.textContent = ''; }
  }

  async function decodeCanvas(source) {
    if (detector) {
      try {
        const codes = await detector.detect(source);
        if (codes && codes.length && codes[0].rawValue) return codes[0].rawValue;
      } catch (e) { }
    }
    if (typeof window.jsQR === 'function') {
      const data = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const code = window.jsQR(data.data, canvas.width, canvas.height, { inversionAttempts: 'attemptBoth' });
      if (code && code.data) return code.data;
    }
    return null;
  }

  async function scanFrame() {
    if (!video.videoWidth) return;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const text = await decodeCanvas(canvas);
    if (text) {
      showResult(text);
      stopCamera();
    }
  }

  async function startCamera() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      showError('Камера недаступная ў гэтым браўзеры.');
      return;
    }
    try {
      stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' }, audio: false });
    } catch (err) {
      showError('Не ўдалося ўключыць камеру. Дазвольце доступ да камеры.');
      return;
    }
    video.srcObject = stream;
    stage.hidden = false;
    stopBtn.hidden = false;
    result.hidden = true;
    openLink.hidden = true;
    await video.play();
    timer = setInterval(scanFrame, 300);
  }

  function stopCamera() {
    if (timer) { clearInterval(timer); timer = null; }
    if (stream) { stream.getTracks().forEach(t => t.stop()); stream = null; }
    video.srcObject = null;
    stage.hidden = true;
    stopBtn.hidden = true;
  }

  async function scanImage(file) {
    return new Promise(resolve => {
      const img = new Image();
      img.onload = () => {
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
        ctx.drawImage(img, 0, 0);
        URL.revokeObjectURL(img.src);
        resolve(decodeCanvas(canvas));
      };
      img.onerror = () => resolve(null);
      img.src = URL.createObjectURL(file);
    });
  }

  cameraBtn.addEventListener('click', startCamera);
  stopBtn.addEventListener('click', stopCamera);

  galleryBtn.addEventListener('click', () => { fileInput.value = ''; fileInput.click(); });

  fileInput.addEventListener('change', async () => {
    const file = fileInput.files && fileInput.files[0];
    if (!file) return;
    stopCamera();
    const text = await scanImage(file);
    if (text) showResult(text);
    else showError('QR-код на гэтым фота не знойдзены.');
  });

  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => { if (stream) stopCamera(); });
  });

  window.addEventListener('pagehide', stopCamera);

  // Калі QR-код адкрыў гэтую старонку са спасылкай ?statue=..., балы налічваюцца адразу
  const statueFromUrl = parseStatueLink(location.href);
  if (statueFromUrl) {
    const qrLink = document.querySelector('.nav-link[data-target="qr"]');
    if (qrLink) qrLink.click();
    showResult(location.href);
    if (window.history && history.replaceState) {
      history.replaceState(null, '', location.pathname + location.hash);
    }
  }
});