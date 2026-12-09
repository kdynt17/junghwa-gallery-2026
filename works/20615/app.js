(() => {
  "use strict";

  const canvas = document.querySelector("#game");
  const ctx = canvas.getContext("2d");
  const $ = (selector) => document.querySelector(selector);
  const image = new Image();
  image.src = "../assets/sprites/player/player_placeholder.svg";

  const stateNames = { idle: "대기", moving: "이동", attack: "공격", hurt: "피격", dead: "사망" };
  const player = { x: 566, y: 378, facing: { x: 1, y: 0 }, state: "idle", hp: 0, maxHp: 0, attack: 0, floor: 1, job: "검사", cooldown: 0, attackElapsed: 0, hurtElapsed: 0, deathElapsed: 0 };
  const target = { x: 640, y: 378, hp: 0, maxHp: 0, radius: 13, flash: 0, defeated: false };
  const keys = new Set();
  let statTiers = [];
  let attackIntervals = {};
  let tuning = {};
  let lastTime = 0;
  let elapsed = 0;
  let uiTimer = 0;
  let lastHint = "방향을 맞춰 기본 공격을 시험해 보세요.";

  const keyToAction = {
    a: "left", arrowleft: "left", d: "right", arrowright: "right",
    w: "up", arrowup: "up", s: "down", arrowdown: "down"
  };

  async function loadData() {
    const [statsResponse, intervalsResponse, configResponse] = await Promise.all([
      fetch("../data/player/player_stat_tiers.json"),
      fetch("../data/player/basic_attack_intervals.json"),
      fetch("../data/player/player_test_config.json")
    ]);
    if (![statsResponse, intervalsResponse, configResponse].every((response) => response.ok)) {
      throw new Error("플레이어 데이터 파일을 읽지 못했습니다. 프로젝트 폴더에서 로컬 웹 서버를 실행해 주세요.");
    }
    const [statsData, intervalData, configData] = await Promise.all([
      statsResponse.json(), intervalsResponse.json(), configResponse.json()
    ]);
    statTiers = statsData.tiers;
    attackIntervals = intervalData.intervals_seconds;
    tuning = configData.provisional_tuning;
    player.floor = Number(configData.test_floor) || 1;
    player.job = configData.test_job in attackIntervals ? configData.test_job : Object.keys(attackIntervals)[0];
    target.maxHp = Number(tuning.test_dummy_hp);
    target.hp = target.maxHp;
    applyFloor(player.floor, false);
    player.hp = player.maxHp;
    buildJobOptions();
    $("#job-select").value = player.job;
    $("#floor-input").value = String(player.floor);
    $("#loading-cover").classList.add("is-hidden");
    $("#load-status").textContent = "테스트 데이터 연결됨";
    resizeCanvas();
    requestAnimationFrame(frame);
  }

  function buildJobOptions() {
    const select = $("#job-select");
    select.replaceChildren();
    for (const job of Object.keys(attackIntervals)) {
      const option = document.createElement("option");
      option.value = job;
      option.textContent = job;
      select.append(option);
    }
  }

  function applyFloor(floorNumber, refill = true) {
    const floor = Math.max(1, Math.min(100, Math.trunc(Number(floorNumber) || 1)));
    const tier = statTiers.find((entry) => floor >= entry.min_floor && floor <= entry.max_floor);
    if (!tier) return;
    player.floor = floor;
    player.maxHp = tier.hp;
    player.attack = tier.attack;
    if (refill) player.hp = player.maxHp;
    updateUI();
  }

  function attack() {
    if (player.state === "dead" || player.state === "hurt" || player.state === "attack" || player.cooldown > 0.0001) return;
    player.state = "attack";
    player.attackElapsed = 0;
    player._hitResolved = false;
    player.cooldown = attackIntervals[player.job];
    lastHint = "공격 판정은 표적이 히트박스 안에 있을 때만 적용됩니다.";
    updateUI();
  }

  function resolveAttackHit() {
    if (target.defeated) return;
    const dx = target.x - player.x;
    const dy = target.y - player.y;
    const forward = dx * player.facing.x + dy * player.facing.y;
    const lateral = Math.abs(dx * player.facing.y - dy * player.facing.x);
    const reach = Number(tuning.basic_attack_reach_pixels);
    const halfWidth = Number(tuning.basic_attack_hitbox_width_pixels) / 2;
    if (forward < -target.radius || forward > reach + target.radius || lateral > halfWidth + target.radius) {
      lastHint = "빗나갔습니다 · 표적이 공격 방향과 범위 밖에 있습니다.";
      return;
    }
    target.hp = Math.max(0, target.hp - player.attack);
    target.flash = 0.18;
    if (target.hp === 0) {
      target.defeated = true;
      lastHint = "훈련 표적을 쓰러뜨렸습니다 · R 키로 다시 시작할 수 있습니다.";
    } else {
      lastHint = `명중 · ATK ${player.attack} 피해`;
    }
  }

  function takeTestDamage() {
    if (player.state === "dead") return;
    player.hp = Math.max(0, player.hp - Number(tuning.test_damage_amount));
    if (player.hp === 0) {
      player.state = "dead";
      player.deathElapsed = 0;
      $("#death-overlay").classList.remove("is-hidden");
      lastHint = "HP가 0이 되어 사망 상태입니다.";
    } else {
      player.state = "hurt";
      player.hurtElapsed = 0;
      lastHint = `피격 테스트 · HP -${tuning.test_damage_amount}`;
    }
    updateUI();
  }

  function restart() {
    player.x = 566;
    player.y = 378;
    player.facing = { x: 1, y: 0 };
    player.state = "idle";
    player.cooldown = 0;
    player.attackElapsed = 0;
    player.hurtElapsed = 0;
    player.deathElapsed = 0;
    target.hp = target.maxHp;
    target.defeated = false;
    target.flash = 0;
    $("#death-overlay").classList.add("is-hidden");
    player.hp = player.maxHp;
    lastHint = "방향을 맞춰 기본 공격을 시험해 보세요.";
    updateUI();
  }

  function frame(time) {
    const dt = Math.min(0.04, Math.max(0, (time - (lastTime || time)) / 1000));
    lastTime = time;
    elapsed += dt;
    update(dt);
    draw();
    uiTimer += dt;
    if (uiTimer >= 0.08) {
      updateUI();
      uiTimer = 0;
    }
    requestAnimationFrame(frame);
  }

  function update(dt) {
    player.cooldown = Math.max(0, player.cooldown - dt);
    target.flash = Math.max(0, target.flash - dt);
    if (player.state === "dead") {
      player.deathElapsed += dt;
      return;
    }
    if (player.state === "hurt") {
      player.hurtElapsed += dt;
      if (player.hurtElapsed >= Number(tuning.hurt_animation_seconds)) player.state = "idle";
      return;
    }
    if (player.state === "attack") {
      player.attackElapsed += dt;
      const attackDuration = Number(tuning.attack_animation_seconds);
      if (!player._hitResolved && player.attackElapsed >= attackDuration * 0.4) {
        player._hitResolved = true;
        resolveAttackHit();
      }
      if (player.attackElapsed >= attackDuration) player.state = "idle";
      return;
    }

    const horizontal = (keys.has("right") ? 1 : 0) - (keys.has("left") ? 1 : 0);
    const vertical = (keys.has("down") ? 1 : 0) - (keys.has("up") ? 1 : 0);
    const length = Math.hypot(horizontal, vertical);
    if (length > 0) {
      const direction = { x: horizontal / length, y: vertical / length };
      player.facing = direction;
      const speed = Number(tuning.movement_speed_pixels_per_second);
      player.x = Math.max(60, Math.min(1220, player.x + direction.x * speed * dt));
      player.y = Math.max(100, Math.min(630, player.y + direction.y * speed * dt));
      player.state = "moving";
    } else {
      player.state = "idle";
    }
  }

  function resizeCanvas() {
    const bounds = canvas.getBoundingClientRect();
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(bounds.width * dpr);
    canvas.height = Math.round(bounds.height * dpr);
    ctx.setTransform(canvas.width / 1280, 0, 0, canvas.height / 720, 0, 0);
    ctx.imageSmoothingEnabled = false;
  }

  function draw() {
    ctx.clearRect(0, 0, 1280, 720);
    drawFloor();
    drawTarget();
    drawPlayer();
    drawAttackEffect();
    $("#coordinates").textContent = `X ${Math.round(player.x)} · Y ${Math.round(player.y)}`;
  }

  function drawFloor() {
    const gradient = ctx.createLinearGradient(0, 0, 1280, 720);
    gradient.addColorStop(0, "#28283b");
    gradient.addColorStop(1, "#191a27");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 1280, 720);
    for (let row = -1; row < 18; row++) {
      for (let col = -1; col < 24; col++) {
        const cx = col * 64 + (row % 2 ? 32 : 0) + 28;
        const cy = row * 38 + 42;
        ctx.beginPath();
        ctx.moveTo(cx, cy - 19);
        ctx.lineTo(cx + 34, cy);
        ctx.lineTo(cx, cy + 19);
        ctx.lineTo(cx - 34, cy);
        ctx.closePath();
        ctx.fillStyle = ((row + col) & 1) ? "#292a3c" : "#252638";
        ctx.fill();
        ctx.strokeStyle = "#38394c";
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }
    ctx.fillStyle = "#c3b1f4";
    ctx.globalAlpha = 0.08;
    ctx.beginPath();
    ctx.ellipse(610, 389, 220, 104, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.fillStyle = "#d7ccef";
    ctx.font = "12px monospace";
    ctx.fillText("TRAINING CHAMBER  ·  FLOOR 01", 32, 44);
    ctx.fillStyle = "#8c879e";
    ctx.font = "10px monospace";
    ctx.fillText("TEST TARGET", 608, 451);
  }

  function drawTarget() {
    const bob = Math.sin(elapsed * 2.2) * 2;
    const x = target.x;
    const y = target.y + bob;
    ctx.fillStyle = "#11111b88";
    ctx.beginPath();
    ctx.ellipse(x, y + 22, 28, 9, 0, 0, Math.PI * 2);
    ctx.fill();
    if (target.defeated) {
      ctx.globalAlpha = 0.3;
      ctx.fillStyle = "#9d94ba";
      ctx.fillRect(x - 16, y + 9, 32, 10);
      ctx.globalAlpha = 1;
      return;
    }
    const flash = target.flash > 0;
    ctx.fillStyle = flash ? "#f5d6e0" : "#6c6388";
    ctx.fillRect(x - 14, y - 15, 28, 32);
    ctx.fillStyle = flash ? "#fff2f5" : "#a99ae7";
    ctx.fillRect(x - 10, y - 24, 20, 10);
    ctx.fillStyle = "#e9dba9";
    ctx.fillRect(x - 4, y - 21, 3, 3);
    ctx.fillRect(x + 2, y - 21, 3, 3);
    ctx.fillStyle = "#40394e";
    ctx.fillRect(x - 19, y - 4, 6, 18);
    ctx.fillRect(x + 13, y - 4, 6, 18);
    ctx.fillStyle = "#d8cdfa";
    ctx.fillRect(x - 3, y - 11, 6, 3);
    ctx.fillStyle = "#110f19aa";
    ctx.fillRect(x - 22, y - 39, 44, 5);
    ctx.fillStyle = target.hp / target.maxHp > 0.4 ? "#a99ae7" : "#dc6578";
    ctx.fillRect(x - 21, y - 38, 42 * target.hp / target.maxHp, 3);
  }

  function drawPlayer() {
    const isMoving = player.state === "moving";
    const bob = player.state === "idle" ? Math.sin(elapsed * 3) * 1.5 : (isMoving ? Math.abs(Math.sin(elapsed * 16)) * 4 : 0);
    const attackProgress = player.state === "attack" ? Math.min(1, player.attackElapsed / Number(tuning.attack_animation_seconds)) : 0;
    const lunge = player.state === "attack" ? Math.sin(attackProgress * Math.PI) * 9 : 0;
    const px = player.x + player.facing.x * lunge;
    const py = player.y + player.facing.y * lunge - bob;
    const scale = player.state === "attack" ? 1 + Math.sin(attackProgress * Math.PI) * 0.1 : 1;
    const fade = player.state === "dead" ? Math.max(0, 1 - player.deathElapsed / Number(tuning.death_animation_seconds)) : 1;
    ctx.fillStyle = "#090912aa";
    ctx.beginPath();
    ctx.ellipse(player.x, player.y + 3, 24 * scale, 9 * scale, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.save();
    ctx.globalAlpha = fade;
    ctx.translate(px, py);
    ctx.scale(scale, scale);
    if (player.state === "hurt" && Math.floor(elapsed * 22) % 2 === 0) ctx.globalAlpha *= 0.45;
    if (image.complete && image.naturalWidth > 0) {
      ctx.drawImage(image, -30, -82, 60, 80);
      if (player.state === "hurt") {
        ctx.globalCompositeOperation = "source-atop";
        ctx.fillStyle = "#ed6170aa";
        ctx.fillRect(-30, -82, 60, 80);
      }
    } else {
      ctx.fillStyle = "#59457a";
      ctx.fillRect(-15, -40, 30, 35);
      ctx.fillStyle = "#e0b18a";
      ctx.fillRect(-11, -58, 22, 19);
    }
    ctx.restore();
  }

  function drawAttackEffect() {
    if (player.state !== "attack") return;
    const progress = Math.min(1, player.attackElapsed / Number(tuning.attack_animation_seconds));
    const opacity = Math.sin(progress * Math.PI);
    ctx.save();
    ctx.translate(player.x, player.y - 29);
    ctx.rotate(Math.atan2(player.facing.y, player.facing.x));
    ctx.globalAlpha = opacity * 0.9;
    ctx.strokeStyle = "#f2d68d";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(23, 0, 35, -0.85, 0.85);
    ctx.stroke();
    ctx.strokeStyle = "#fff2c3";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(23, 0, 42, -0.72, 0.72);
    ctx.stroke();
    ctx.restore();
  }

  function updateUI() {
    $("#hp-text").textContent = `${Math.ceil(player.hp).toLocaleString()} / ${player.maxHp.toLocaleString()}`;
    $("#hp-bar").style.width = `${player.maxHp ? (player.hp / player.maxHp) * 100 : 0}%`;
    $("#attack-text").textContent = player.attack.toLocaleString();
    $("#floor-text").textContent = `${player.floor}F`;
    $("#state-label").textContent = stateNames[player.state];
    $("#interval-text").textContent = `${Number(attackIntervals[player.job]).toFixed(2)}초`;
    $("#cooldown-fill").style.width = `${Math.max(0, Math.min(100, player.cooldown / attackIntervals[player.job] * 100))}%`;
    $("#target-hp-text").textContent = `${target.hp.toLocaleString()} / ${target.maxHp.toLocaleString()}`;
    $("#target-hp-bar").style.width = `${target.maxHp ? target.hp / target.maxHp * 100 : 0}%`;
    $("#target-hint").textContent = target.defeated ? "표적이 쓰러졌습니다 · R 키로 다시 시작" : lastHint;
    $("#attack-button").disabled = player.state === "dead" || player.state === "hurt" || player.state === "attack" || player.cooldown > 0.0001;
    $("#damage-button").disabled = player.state === "dead";
  }

  function onKeyDown(event) {
    const key = event.key.toLowerCase();
    if (event.target instanceof HTMLElement && ["INPUT", "SELECT", "BUTTON"].includes(event.target.tagName)) return;
    if (key in keyToAction || key === " " || key.startsWith("arrow")) event.preventDefault();
    if (key === "r") { restart(); return; }
    if (key === "h") { takeTestDamage(); return; }
    if (key === " ") { if (!event.repeat) attack(); return; }
    const action = keyToAction[key];
    if (action) keys.add(action);
  }

  function onKeyUp(event) {
    const action = keyToAction[event.key.toLowerCase()];
    if (action) keys.delete(action);
  }

  $("#attack-button").addEventListener("click", attack);
  $("#damage-button").addEventListener("click", takeTestDamage);
  $("#restart-button").addEventListener("click", restart);
  $("#death-restart").addEventListener("click", restart);
  $("#apply-floor").addEventListener("click", () => applyFloor($("#floor-input").value));
  $("#floor-input").addEventListener("keydown", (event) => { if (event.key === "Enter") applyFloor(event.currentTarget.value); });
  $("#job-select").addEventListener("change", (event) => {
    player.job = event.currentTarget.value;
    player.cooldown = 0;
    updateUI();
  });
  window.addEventListener("keydown", onKeyDown);
  window.addEventListener("keyup", onKeyUp);
  window.addEventListener("blur", () => keys.clear());
  window.addEventListener("resize", resizeCanvas);

  loadData().catch((error) => {
    $("#load-status").textContent = "데이터 연결 실패";
    $("#loading-cover").innerHTML = `<div class="load-error">데이터를 불러오지 못했습니다.</div><p>${error.message}</p><code>프로젝트 폴더에서 python -m http.server 8000 실행 후<br>http://localhost:8000/web/ 을 여세요.</code>`;
  });
})();
