(() => {
  'use strict';

  const field = document.querySelector('#playfield');
  const player = document.querySelector('#player');
  const trashArea = document.querySelector('#trashArea');
  const earth = document.querySelector('#earth');
  const $ = (selector) => document.querySelector(selector);
  const CAPACITY = 5;
  const START_TEMPERATURE = 20;
  const WIN_SCORE = 50;
  const trashKinds = [
    { emoji: '🥤', name: '컵' }, { emoji: '🧴', name: '플라스틱병' },
    { emoji: '🥫', name: '캔' }, { emoji: '📰', name: '종이' },
    { emoji: '🍌', name: '바나나 껍질' }, { emoji: '🛍️', name: '비닐봉지' },
  ];
  const game = { running: false, won: false, x: 50, bin: 0, score: 0, temperature: START_TEMPERATURE, keys: { left: false, right: false }, frame: 0, last: 0, toastTimer: 0 };

  function updateHud() {
    $('#score').textContent = game.score;
    $('#binCount').textContent = game.bin;
    $('#temperature').textContent = game.temperature.toFixed(1);
    const tempLevel = Math.max(0, Math.min(1, game.temperature - (START_TEMPERATURE - 1)));
    $('#tempMeter').style.width = `${tempLevel * 100}%`;
    $('#tempMeter').style.backgroundColor = blendColor('#4ab3ca', '#ef9c54', tempLevel);
    updateClimate();
    $('#binMeter').style.width = `${game.bin / CAPACITY * 100}%`;
    $('#emptyBtn').disabled = game.bin < CAPACITY || game.won;
    $('#hint').textContent = game.bin === CAPACITY ? '쓰레기통이 꽉 찼어요. 비워 주세요!' : '가까운 쓰레기를 클릭해 주우세요.';
  }

  function blendColor(cool, warm, amount) {
    const rgb = (hex) => hex.match(/[a-f\d]{2}/gi).map((part) => parseInt(part, 16));
    const a = rgb(cool); const b = rgb(warm);
    return `rgb(${a.map((value, index) => Math.round(value + (b[index] - value) * amount)).join(',')})`;
  }

  function updateClimate() {
    const progress = Math.max(0, Math.min(1, (START_TEMPERATURE - game.temperature) / 1));
    const sky = blendColor('#a9dff4', '#ffce9a', 1 - progress);
    const horizon = blendColor('#c5efdc', '#ffebc2', 1 - progress);
    const ground = blendColor('#b9dda5', '#cbaa70', 1 - progress);
    const backHill = blendColor('#70b98f', '#b6a36f', 1 - progress);
    const frontHill = blendColor('#4e9b71', '#94784c', 1 - progress);
    field.style.background = `linear-gradient(${sky} 0%, ${horizon} 66%, ${ground} 100%)`;
    field.style.setProperty('--back-hill-color', backHill);
    field.style.setProperty('--front-hill-color', frontHill);
    field.style.setProperty('--ground-color', blendColor('#72ad68', '#a68a58', 1 - progress));
    field.style.setProperty('--ground-line-color', blendColor('#6aa05f', '#997d4e', 1 - progress));
    earth.style.filter = `hue-rotate(${progress * 55}deg) saturate(${.85 + progress * .5}) drop-shadow(0 8px 10px #39674744)`;
    earth.style.transform = `translateX(-50%) scale(${1 + progress * .12})`;
    $('.sun').style.opacity = String(.58 + progress * .42);
  }

  function placePlayer() { player.style.left = `${game.x}%`; }

  function say(message) {
    const toast = $('#toast');
    toast.textContent = message;
    toast.classList.add('show');
    window.clearTimeout(game.toastTimer);
    game.toastTimer = window.setTimeout(() => toast.classList.remove('show'), 1500);
  }

  function randomTrash() {
    const kind = trashKinds[Math.floor(Math.random() * trashKinds.length)];
    const item = document.createElement('button');
    item.type = 'button';
    item.className = 'trash';
    item.textContent = kind.emoji;
    item.setAttribute('aria-label', `${kind.name} 줍기`);
    // Keep objects on the visible ground and leave a little space at each edge.
    const x = 7 + Math.random() * 86;
    const y = 68 + Math.random() * 20;
    item.style.left = `${x}%`;
    item.style.top = `${y}%`;
    item.dataset.x = String(x);
    item.dataset.y = String(y);
    item.addEventListener('click', () => pickUp(item, kind.name));
    trashArea.append(item);
  }

  function pickUp(item, name) {
    if (!game.running || game.bin >= CAPACITY || !item.isConnected) return;
    const rect = field.getBoundingClientRect();
    const px = game.x / 100 * rect.width;
    const tx = Number(item.dataset.x) / 100 * rect.width;
    const py = rect.height - 112;
    const ty = Number(item.dataset.y) / 100 * rect.height;
    const closeEnough = Math.hypot(tx - px, ty - py) < Math.max(115, rect.width * .18);
    if (!closeEnough) {
      say('조금 더 가까이 이동해 주세요!');
      return;
    }
    item.remove();
    game.bin++;
    say(`${name}를 주웠어요! (${game.bin}/${CAPACITY})`);
    updateHud();
    if (game.bin < CAPACITY) randomTrash();
  }

  function emptyBin() {
    if (!game.running || game.bin < CAPACITY) return;
    game.bin = 0;
    game.score += 10;
    game.temperature = START_TEMPERATURE - game.score / WIN_SCORE;
    say(`쓰레기통을 비웠어요! +10점 · 온도 ${game.temperature.toFixed(1)}°C`);
    updateHud();
    for (let i = trashArea.children.length; i < 12; i++) randomTrash();
    if (game.score >= WIN_SCORE) winGame();
  }

  function winGame() {
    game.running = false;
    game.won = true;
    game.keys.left = game.keys.right = false;
    cancelAnimationFrame(game.frame);
    $('#finalScore').textContent = game.score;
    $('#successScreen').classList.remove('hidden');
    updateHud();
  }

  function moveFrame(now) {
    if (!game.running) return;
    const dt = Math.min(.04, Math.max(0, (now - game.last) / 1000));
    game.last = now;
    const direction = Number(game.keys.right) - Number(game.keys.left);
    game.x = Math.max(5, Math.min(95, game.x + direction * 38 * dt));
    placePlayer();
    game.frame = requestAnimationFrame(moveFrame);
  }

  function startGame() {
    cancelAnimationFrame(game.frame);
    game.running = true;
    game.won = false;
    game.x = 50;
    game.bin = 0;
    game.score = 0;
    game.temperature = START_TEMPERATURE;
    game.keys.left = game.keys.right = false;
    trashArea.replaceChildren();
    for (let i = 0; i < 12; i++) randomTrash();
    placePlayer();
    $('#startScreen').classList.add('hidden');
    $('#successScreen').classList.add('hidden');
    updateHud();
    game.last = performance.now();
    game.frame = requestAnimationFrame(moveFrame);
  }

  function setDirection(direction, down) {
    if (game.running) game.keys[direction] = down;
  }
  window.addEventListener('keydown', (event) => {
    if (['ArrowLeft', 'ArrowRight'].includes(event.key)) event.preventDefault();
    if (event.key === 'ArrowLeft' || event.key.toLowerCase() === 'a') setDirection('left', true);
    if (event.key === 'ArrowRight' || event.key.toLowerCase() === 'd') setDirection('right', true);
  });
  window.addEventListener('keyup', (event) => {
    if (event.key === 'ArrowLeft' || event.key.toLowerCase() === 'a') game.keys.left = false;
    if (event.key === 'ArrowRight' || event.key.toLowerCase() === 'd') game.keys.right = false;
  });
  window.addEventListener('blur', () => { game.keys.left = game.keys.right = false; });

  function bindMoveButton(selector, direction) {
    const button = $(selector);
    const down = (event) => { event.preventDefault(); button.classList.add('pressed'); setDirection(direction, true); };
    const up = (event) => { event.preventDefault(); button.classList.remove('pressed'); game.keys[direction] = false; };
    button.addEventListener('pointerdown', down);
    button.addEventListener('pointerup', up);
    button.addEventListener('pointercancel', up);
    button.addEventListener('pointerleave', up);
  }
  bindMoveButton('#leftBtn', 'left');
  bindMoveButton('#rightBtn', 'right');
  $('#startBtn').addEventListener('click', startGame);
  $('#againBtn').addEventListener('click', startGame);
  $('#emptyBtn').addEventListener('click', emptyBin);
  updateHud();
})();
