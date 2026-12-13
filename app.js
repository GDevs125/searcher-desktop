// ==========================================
// PART 1/8: SELECTORS, DEFAULT SITES, INDEXEDDB & TABS
// ==========================================
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

function buildDefaultSites() {
  const welcomeHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Welcome to the .sp Network — Searcher</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      background: #040711;
      color: #f8fafc;
      min-height: 100vh;
      overflow-x: hidden;
      line-height: 1.6;
    }
    canvas#bgMesh {
      position: fixed;
      inset: 0;
      width: 100vw;
      height: 100vh;
      z-index: 0;
      pointer-events: none;
    }
    .wrap {
      position: relative;
      z-index: 1;
      max-width: 960px;
      margin: 0 auto;
      padding: 40px 24px 64px;
      display: flex;
      flex-direction: column;
      gap: 32px;
    }
    .nav-pill {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      background: rgba(56, 189, 248, 0.12);
      border: 1px solid rgba(56, 189, 248, 0.35);
      color: #7dd3fc;
      padding: 6px 14px;
      border-radius: 999px;
      font-size: 12px;
      font-weight: 700;
      letter-spacing: 0.04em;
      text-transform: uppercase;
      width: fit-content;
    }
    .dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #22c55e;
      box-shadow: 0 0 10px #22c55e;
    }
    .hero { display: flex; flex-direction: column; gap: 16px; padding-top: 12px; }
    h1 {
      font-size: clamp(34px, 5vw, 56px);
      font-weight: 800;
      line-height: 1.08;
      letter-spacing: -0.03em;
      background: linear-gradient(135deg, #ffffff 25%, #38bdf8 65%, #c084fc 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }
    .lead { font-size: 17px; color: #94a3b8; max-width: 660px; }
    .cta-row { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 8px; }
    button {
      font-family: inherit;
      font-size: 14px;
      font-weight: 700;
      padding: 12px 20px;
      border-radius: 12px;
      border: 1px solid rgba(148, 163, 184, 0.25);
      background: rgba(15, 23, 42, 0.75);
      color: #f8fafc;
      cursor: pointer;
      backdrop-filter: blur(12px);
      transition: all 0.2s ease;
    }
    button:hover {
      border-color: #38bdf8;
      transform: translateY(-2px);
      box-shadow: 0 10px 25px rgba(56, 189, 248, 0.25);
    }
    button.primary {
      background: linear-gradient(135deg, #0284c7, #6366f1);
      border-color: #38bdf8;
      color: #fff;
      box-shadow: 0 8px 24px rgba(56, 189, 248, 0.35);
    }
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 18px; }
    .glass-card {
      background: linear-gradient(180deg, rgba(30, 41, 59, 0.55), rgba(15, 23, 42, 0.75));
      border: 1px solid rgba(148, 163, 184, 0.18);
      border-radius: 18px;
      padding: 22px;
      backdrop-filter: blur(16px);
      display: flex;
      flex-direction: column;
      gap: 10px;
      transition: border-color 0.2s ease, transform 0.2s ease;
    }
    .glass-card:hover { border-color: rgba(56, 189, 248, 0.5); transform: translateY(-3px); }
    .icon-box {
      width: 40px; height: 40px; border-radius: 10px; display: grid; place-items: center;
      font-size: 20px; background: rgba(56, 189, 248, 0.14); border: 1px solid rgba(56, 189, 248, 0.3);
    }
    .glass-card h3 { font-size: 17px; font-weight: 700; color: #f8fafc; }
    .glass-card p { font-size: 14px; color: #94a3b8; }
    .bench-bar {
      display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap;
      gap: 12px; background: rgba(15, 23, 42, 0.85); border: 1px solid rgba(56, 189, 248, 0.3);
      border-radius: 16px; padding: 18px 22px;
    }
    .stat-pill {
      font-family: monospace; font-size: 13px; color: #38bdf8;
      background: rgba(56, 189, 248, 0.1); padding: 4px 10px; border-radius: 8px;
    }
  </style>
</head>
<body>
  <canvas id="bgMesh"></canvas>
  <div class="wrap">
    <div class="hero">
      <div class="nav-pill"><span class="dot"></span> .sp Decentralized Runtime v1.0 • Live</div>
      <h1>The Next-Gen Web,<br />Running Right on Your Device.</h1>
      <p class="lead">
        Welcome to <strong>sp://welcome.sp</strong> — built by <strong>S.P Devs &amp; Co-Owner S.K.S Devs</strong>.
        Experience instant local websites, sandboxed storage, and Aether protection with zero servers or latency.
      </p>
      <div class="cta-row">
        <button class="primary" id="pulseBtn">⚡ Trigger Network Pulse (<span id="clickCount">0</span>)</button>
        <button id="storageTestBtn">💾 Benchmark Sandbox Storage</button>
      </div>
    </div>
    <div class="bench-bar">
      <div>
        <strong style="display:block;font-size:15px">Sandboxed Polyfill Engine Status</strong>
        <span id="benchStatus" style="font-size:13px;color:#94a3b8">localStorage, IndexedDB &amp; StorageManager active in isolated memory.</span>
      </div>
      <span id="latencyBadge" class="stat-pill">0.02 ms • Local Edge</span>
    </div>
    <div class="grid">
      <div class="glass-card"><div class="icon-box">🛡️</div><h3>Aether Safety Shield</h3><p>Every .sp site is scanned in real time for age suitability and protected against harmful threats across all modes.</p></div>
      <div class="glass-card"><div class="icon-box">⚡</div><h3>Zero-Latency .sp Sites</h3><p>Pages render straight from local IndexedDB storage with full HTML5, CSS3, Canvas, and Web Audio support.</p></div>
      <div class="glass-card"><div class="icon-box">🚀</div><h3>One-Click Studio Deploy</h3><p>Bundle entire multi-page folders or single files into a custom .sp domain with your own unique Owner ID.</p></div>
    </div>
  </div>
  <script>
    let clicks = Number(localStorage.getItem("sp_welcome_pulses") || 0);
    const countEl = document.getElementById("clickCount");
    countEl.textContent = clicks;
    let waveBoost = 0;
    document.getElementById("pulseBtn").onclick = () => {
      clicks++; localStorage.setItem("sp_welcome_pulses", clicks); countEl.textContent = clicks; waveBoost = 28;
    };
    document.getElementById("storageTestBtn").onclick = async () => {
      const t0 = performance.now();
      localStorage.setItem("sp_bench_key", "OK_" + Date.now());
      const est = navigator.storage?.estimate ? await navigator.storage.estimate() : { quota: 10737418240 };
      const ms = (performance.now() - t0).toFixed(2);
      const gb = Math.round((est.quota || 0) / (1024 ** 3));
      document.getElementById("benchStatus").textContent = "Verified! Sandboxed storage & " + gb + " GB quota ready.";
      document.getElementById("latencyBadge").textContent = ms + " ms • Verified";
      waveBoost = 22;
    };
    const c = document.getElementById("bgMesh"), ctx = c.getContext("2d");
    let W = c.width = window.innerWidth, H = c.height = window.innerHeight;
    window.onresize = () => { W = c.width = window.innerWidth; H = c.height = window.innerHeight; };
    const pts = Array.from({ length: 34 }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - 0.5) * 0.7, vy: (Math.random() - 0.5) * 0.7 }));
    function draw() {
      ctx.fillStyle = "rgba(4, 7, 17, 0.25)"; ctx.fillRect(0, 0, W, H);
      if (waveBoost > 0) waveBoost *= 0.93;
      pts.forEach((p, i) => {
        p.x += p.vx * (1 + waveBoost * 0.12); p.y += p.vy * (1 + waveBoost * 0.12);
        if (p.x < 0 || p.x > W) p.vx *= -1; if (p.y < 0 || p.y > H) p.vy *= -1;
        for (let j = i + 1; j < pts.length; j++) {
          const d = Math.hypot(p.x - pts[j].x, p.y - pts[j].y);
          if (d < 150) {
            ctx.strokeStyle = "rgba(56, 189, 248," + ((1 - d / 150) * (0.18 + waveBoost * 0.01)) + ")";
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(pts[j].x, pts[j].y); ctx.stroke();
          }
        }
        ctx.fillStyle = i % 2 === 0 ? "#38bdf8" : "#c084fc";
        ctx.beginPath(); ctx.arc(p.x, p.y, 2.2, 0, Math.PI * 2); ctx.fill();
      });
      requestAnimationFrame(draw);
    }
    draw();
  </` + `script>
</body>
</html>`;
  const arcadePart1 = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Neon Cybercade — sp://arcade.sp</title>
  <style>
    * { box-sizing: border-box; user-select: none; }
    body {
      margin: 0; min-height: 100vh;
      background: radial-gradient(circle at top, #131b36, #060913);
      color: #f8fafc; font-family: system-ui, -apple-system, sans-serif;
      display: flex; flex-direction: column; align-items: center; padding: 14px; gap: 10px;
    }
    .topbar {
      width: 100%; max-width: 640px; display: flex; justify-content: space-between; align-items: center;
      flex-wrap: wrap; gap: 8px; background: rgba(15, 23, 42, 0.85); border: 1px solid #334155;
      border-radius: 12px; padding: 10px 14px;
    }
    .tabs { display: flex; gap: 6px; flex-wrap: wrap; }
    button {
      background: #1e293b; color: #e2e8f0; border: 1px solid #475569; border-radius: 8px;
      padding: 6px 12px; font-weight: 600; cursor: pointer; transition: all 0.15s ease;
    }
    button:hover { border-color: #38bdf8; color: #fff; }
    button.active { background: linear-gradient(135deg, #0284c7, #7c3aed); border-color: #38bdf8; color: #fff; box-shadow: 0 0 14px rgba(56, 189, 248, 0.45); }
    .hud { width: 100%; max-width: 640px; display: flex; justify-content: space-between; font-size: 13px; font-weight: 700; padding: 0 4px; }
    .hud span { color: #38bdf8; }
    canvas { width: 100%; max-width: 640px; height: 360px; background: #050811; border: 2px solid #38bdf8; border-radius: 14px; box-shadow: 0 0 28px rgba(56, 189, 248, 0.25); cursor: crosshair; }
    .controls-hint { font-size: 12px; color: #94a3b8; text-align: center; }
  </style>
</head>
<body>
  <div class="topbar">
    <strong>🕹️ NEON CYBERCADE</strong>
    <div class="tabs" id="gameTabs">
      <button data-game="shooter" class="active">🚀 Starfighter</button>
      <button data-game="breaker">🧱 Cyber Breaker</button>
      <button data-game="snake">🐍 Hyper Snake</button>
      <button id="muteBtn" title="Toggle Synth Audio">🔊 SFX</button>
    </div>
  </div>
  <div class="hud">
    <div>SCORE: <span id="scoreVal">0</span></div>
    <div>COMBO: <span id="comboVal">1x</span></div>
    <div>BEST: <span id="bestVal">0</span></div>
  </div>
  <canvas id="c" width="640" height="360"></canvas>
  <div id="hintText" class="controls-hint">Move Mouse / Arrow Keys to steer • Auto-fire laser • Collect cyan orbs for Rapid Fire!</div>
  <script>
    const canvas = document.getElementById("c"), ctx = canvas.getContext("2d"), W = canvas.width, H = canvas.height;
    let mode = "shooter", score = 0, combo = 1, muted = false, shake = 0, tick = 0, gameOver = false, pointer = { x: W / 2, y: H - 45 };
    const keys = {}, particles = [];
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    function beep(freq = 440, dur = 0.07, type = "sawtooth", vol = 0.06) {
      if (muted) return;
      try {
        if (audioCtx.state === "suspended") audioCtx.resume();
        const o = audioCtx.createOscillator(), g = audioCtx.createGain();
        o.type = type; o.frequency.value = freq;
        g.gain.setValueAtTime(vol, audioCtx.currentTime);
        g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
        o.connect(g); g.connect(audioCtx.destination); o.start(); o.stop(audioCtx.currentTime + dur);
      } catch {}
    }
    function spawnExplosion(x, y, color, count = 20) {
      for (let i = 0; i < count; i++) {
        const a = Math.random() * Math.PI * 2, s = 1 + Math.random() * 4.5;
        particles.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 1, color });
      }
    }
    function getBest() { return Number(localStorage.getItem("sp_arcade_best_" + mode) || 0); }
    function updateHud() {
      document.getElementById("scoreVal").textContent = score;
      document.getElementById("comboVal").textContent = combo + "x";
      const best = Math.max(score, getBest());
      localStorage.setItem("sp_arcade_best_" + mode, best);
      document.getElementById("bestVal").textContent = best;
    }
    let ship = { x: W / 2, y: H - 42, rapid: 0, shield: true }, lasers = [], enemies = [], powerups = [];
    const stars = Array.from({ length: 55 }, () => ({ x: Math.random() * W, y: Math.random() * H, s: 1 + Math.random() * 2.5 }));
    let paddle = { x: W / 2 - 48, w: 96 }, ball = { x: W / 2, y: H - 55, vx: 3.6, vy: -3.6, r: 7 }, bricks = [];
    function resetBricks() {
      bricks = [];
      const colors = ["#f43f5e", "#f97316", "#eab308", "#22c55e", "#38bdf8"];
      for (let r = 0; r < 5; r++) for (let c = 0; c < 9; c++) bricks.push({ x: 26 + c * 66, y: 36 + r * 24, w: 58, h: 16, color: colors[r], alive: true });
    }
    let snake = [], dir = { x: 1, y: 0 }, nextDir = { x: 1, y: 0 }, food = { x: 15, y: 8 };
    function resetSnake() {
      snake = [{ x: 8, y: 9 }, { x: 7, y: 9 }, { x: 6, y: 9 }];
      dir = { x: 1, y: 0 }; nextDir = { x: 1, y: 0 };
      food = { x: Math.floor(Math.random() * 30) + 1, y: Math.floor(Math.random() * 16) + 1 };
    }
    function switchMode(next) {
      mode = next; score = 0; combo = 1; gameOver = false; particles.length = 0;
      document.querySelectorAll("#gameTabs button[data-game]").forEach(b => b.classList.toggle("active", b.dataset.game === mode));
      if (mode === "shooter") {
        ship = { x: W / 2, y: H - 42, rapid: 0, shield: true }; lasers = []; enemies = []; powerups = [];
        document.getElementById("hintText").textContent = "Move Mouse / Arrow Keys to steer • Auto-fire laser • Cyan orbs = Triple Rapid Fire!";
      } else if (mode === "breaker") {
        paddle = { x: W / 2 - 48, w: 96 }; ball = { x: W / 2, y: H - 55, vx: 3.6, vy: -3.6, r: 7 }; resetBricks();
        document.getElementById("hintText").textContent = "Move Mouse / Left-Right Arrows to bounce the energy orb • Clear all neon bricks!";
      } else {
        resetSnake();
        document.getElementById("hintText").textContent = "Use Arrow Keys or WASD to steer Hyper Snake • Eat glowing plasma cores!";
      }
      updateHud();
    }
    document.getElementById("gameTabs").onclick = e => {
      if (e.target.dataset.game) switchMode(e.target.dataset.game);
      if (e.target.id === "muteBtn") { muted = !muted; e.target.textContent = muted ? "🔇 Muted" : "🔊 SFX"; }
    };
    canvas.onmousemove = e => { const r = canvas.getBoundingClientRect(); pointer.x = ((e.clientX - r.left) / r.width) * W; pointer.y = ((e.clientY - r.top) / r.height) * H; };
    canvas.onclick = () => { if (gameOver) switchMode(mode); };
    window.onkeydown = e => {
      keys[e.key.toLowerCase()] = true;
      if (gameOver && e.code === "Space") switchMode(mode);
      if (mode === "snake") {
        if ((e.key === "ArrowUp" || e.key === "w") && dir.y === 0) nextDir = { x: 0, y: -1 };
        if ((e.key === "ArrowDown" || e.key === "s") && dir.y === 0) nextDir = { x: 0, y: 1 };
        if ((e.key === "ArrowLeft" || e.key === "a") && dir.x === 0) nextDir = { x: -1, y: 0 };
        if ((e.key === "ArrowRight" || e.key === "d") && dir.x === 0) nextDir = { x: 1, y: 0 };
      }
    };
    window.onkeyup = e => { keys[e.key.toLowerCase()] = false; };`;
  const arcadePart2 = `
    function loop() {
      tick++; ctx.save();
      if (shake > 0) { ctx.translate((Math.random() - 0.5) * shake, (Math.random() - 0.5) * shake); shake *= 0.85; }
      ctx.fillStyle = "rgba(5, 8, 17, 0.35)"; ctx.fillRect(0, 0, W, H);
      stars.forEach(st => { st.y += st.s; if (st.y > H) { st.y = 0; st.x = Math.random() * W; } ctx.fillStyle = "rgba(148, 163, 184, 0.45)"; ctx.fillRect(st.x, st.y, 2, 2); });
      if (!gameOver) {
        if (mode === "shooter") {
          if (keys["arrowleft"] || keys["a"]) pointer.x -= 6;
          if (keys["arrowright"] || keys["d"]) pointer.x += 6;
          ship.x += (Math.max(20, Math.min(W - 20, pointer.x)) - ship.x) * 0.25;
          if (ship.rapid > 0) ship.rapid--;
          const fireRate = ship.rapid > 0 ? 7 : 13;
          if (tick % fireRate === 0) {
            lasers.push({ x: ship.x, y: ship.y - 16, vx: 0, vy: -8 });
            if (ship.rapid > 0) { lasers.push({ x: ship.x - 10, y: ship.y - 10, vx: -1.4, vy: -7.8 }); lasers.push({ x: ship.x + 10, y: ship.y - 10, vx: 1.4, vy: -7.8 }); }
            beep(ship.rapid > 0 ? 780 : 560, 0.04, "square", 0.03);
          }
          if (tick % Math.max(22, 48 - Math.floor(score / 150)) === 0) {
            const isBoss = Math.random() < 0.22;
            enemies.push({ x: 30 + Math.random() * (W - 60), y: -20, vy: isBoss ? 1.8 : 2.6 + Math.random() * 1.6, hp: isBoss ? 3 : 1, r: isBoss ? 20 : 13, color: isBoss ? "#c084fc" : "#f43f5e" });
          }
          lasers.forEach(l => { l.x += l.vx; l.y += l.vy; }); lasers = lasers.filter(l => l.y > -20);
          enemies.forEach(en => {
            en.y += en.vy;
            lasers.forEach(l => {
              if (Math.hypot(l.x - en.x, l.y - en.y) < en.r + 5) {
                l.y = -999; en.hp--; spawnExplosion(l.x, l.y, "#38bdf8", 5);
                if (en.hp <= 0) {
                  en.dead = true; score += 10 * combo; combo = Math.min(12, combo + 1); shake = 6;
                  beep(220, 0.12, "sawtooth", 0.07); spawnExplosion(en.x, en.y, en.color, 22);
                  if (Math.random() < 0.18) powerups.push({ x: en.x, y: en.y, vy: 2.2 }); updateHud();
                }
              }
            });
            if (!en.dead && Math.hypot(en.x - ship.x, en.y - ship.y) < en.r + 14) {
              en.dead = true; shake = 14; spawnExplosion(ship.x, ship.y, "#f43f5e", 30);
              if (ship.shield) { ship.shield = false; combo = 1; beep(160, 0.2, "sawtooth", 0.09); }
              else { gameOver = true; beep(110, 0.4, "sawtooth", 0.1); }
              updateHud();
            }
          });
          enemies = enemies.filter(en => !en.dead && en.y < H + 30);
          powerups.forEach(p => { p.y += p.vy; if (Math.hypot(p.x - ship.x, p.y - ship.y) < 24) { p.taken = true; ship.rapid = 320; ship.shield = true; beep(920, 0.15, "sine", 0.08); spawnExplosion(ship.x, ship.y, "#22d3ee", 16); } });
          powerups = powerups.filter(p => !p.taken && p.y < H + 20);
          ctx.fillStyle = "#38bdf8"; lasers.forEach(l => ctx.fillRect(l.x - 2, l.y, 4, 14));
          enemies.forEach(en => { ctx.strokeStyle = en.color; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(en.x, en.y, en.r, 0, Math.PI * 2); ctx.stroke(); });
          powerups.forEach(p => { ctx.fillStyle = "#22d3ee"; ctx.beginPath(); ctx.arc(p.x, p.y, 8, 0, Math.PI * 2); ctx.fill(); });
          if (ship.shield) { ctx.strokeStyle = "rgba(56, 189, 248, 0.5)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(ship.x, ship.y, 22, 0, Math.PI * 2); ctx.stroke(); }
          ctx.fillStyle = "#f8fafc"; ctx.beginPath(); ctx.moveTo(ship.x, ship.y - 16); ctx.lineTo(ship.x - 14, ship.y + 14); ctx.lineTo(ship.x + 14, ship.y + 14); ctx.closePath(); ctx.fill();
        } else if (mode === "breaker") {
          if (keys["arrowleft"] || keys["a"]) pointer.x -= 7;
          if (keys["arrowright"] || keys["d"]) pointer.x += 7;
          paddle.x = Math.max(0, Math.min(W - paddle.w, pointer.x - paddle.w / 2));
          ball.x += ball.vx; ball.y += ball.vy;
          if (ball.x < ball.r || ball.x > W - ball.r) { ball.vx *= -1; beep(440, 0.04, "sine", 0.04); }
          if (ball.y < ball.r) { ball.vy *= -1; beep(440, 0.04, "sine", 0.04); }
          if (ball.y > H - 26 && ball.y < H - 12 && ball.x > paddle.x && ball.x < paddle.x + paddle.w) {
            ball.vy = -Math.abs(ball.vy) * 1.02; ball.vx = ((ball.x - (paddle.x + paddle.w / 2)) / (paddle.w / 2)) * 5.2; combo = 1; beep(620, 0.06, "triangle", 0.06); updateHud();
          }
          if (ball.y > H + 15) { gameOver = true; beep(120, 0.35, "sawtooth", 0.09); }
          bricks.forEach(b => {
            if (!b.alive) return;
            if (ball.x > b.x && ball.x < b.x + b.w && ball.y + ball.r > b.y && ball.y - ball.r < b.y + b.h) {
              b.alive = false; ball.vy *= -1; score += 15 * combo; combo = Math.min(10, combo + 1); shake = 5;
              beep(520 + combo * 40, 0.07, "square", 0.05); spawnExplosion(b.x + b.w / 2, b.y + b.h / 2, b.color, 16); updateHud();
            }
          });
          if (bricks.every(b => !b.alive)) resetBricks();
          bricks.forEach(b => { if (b.alive) { ctx.fillStyle = b.color; ctx.fillRect(b.x, b.y, b.w, b.h); } });
          ctx.fillStyle = "#38bdf8"; ctx.fillRect(paddle.x, H - 22, paddle.w, 10);
          ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(ball.x, ball.y, ball.r, 0, Math.PI * 2); ctx.fill();
        } else if (mode === "snake") {
          if (tick % 6 === 0) {
            dir = nextDir; const head = { x: snake[0].x + dir.x, y: snake[0].y + dir.y };
            if (head.x < 0 || head.x >= 32 || head.y < 0 || head.y >= 18 || snake.some(s => s.x === head.x && s.y === head.y)) {
              gameOver = true; shake = 12; beep(110, 0.35, "sawtooth", 0.09);
            } else {
              snake.unshift(head);
              if (head.x === food.x && head.y === food.y) {
                score += 20 * combo; combo = Math.min(8, combo + 1); beep(740, 0.08, "sine", 0.07);
                spawnExplosion(food.x * 20 + 10, food.y * 20 + 10, "#22c55e", 18);
                food = { x: Math.floor(Math.random() * 32), y: Math.floor(Math.random() * 18) }; updateHud();
              } else snake.pop();
            }
          }
          ctx.fillStyle = "#f43f5e"; ctx.beginPath(); ctx.arc(food.x * 20 + 10, food.y * 20 + 10, 7, 0, Math.PI * 2); ctx.fill();
          snake.forEach((s, i) => { ctx.fillStyle = i === 0 ? "#38bdf8" : "#22c55e"; ctx.fillRect(s.x * 20 + 2, s.y * 20 + 2, 16, 16); });
        }
      }
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i]; p.x += p.vx; p.y += p.vy; p.life -= 0.03;
        if (p.life <= 0) { particles.splice(i, 1); continue; }
        ctx.globalAlpha = p.life; ctx.fillStyle = p.color; ctx.fillRect(p.x, p.y, 3, 3); ctx.globalAlpha = 1;
      }
      if (gameOver) {
        ctx.fillStyle = "rgba(5, 8, 17, 0.78)"; ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = "#f43f5e"; ctx.font = "bold 28px sans-serif"; ctx.textAlign = "center";
        ctx.fillText("SYSTEM OVERLOAD — GAME OVER", W / 2, H / 2 - 14);
        ctx.fillStyle = "#f8fafc"; ctx.font = "15px sans-serif";
        ctx.fillText("Final Score: " + score + "  •  Click or Press SPACE to Play Again", W / 2, H / 2 + 18);
        ctx.textAlign = "left";
      }
      ctx.restore(); requestAnimationFrame(loop);
    }
    switchMode("shooter"); loop();
  </` + `script>
</body>
</html>`;

  return {
    "welcome.sp": { domain: "welcome.sp", title: "Welcome to .sp Network", desc: "Next-gen local .sp portal & sandbox showcase.", owner: "SP-000001", rating: "All", html: welcomeHtml },
    "arcade.sp": { domain: "arcade.sp", title: "Neon Cybercade (3-in-1)", desc: "Starfighter, Cyber Breaker & Hyper Snake with SFX & High Scores.", owner: "SP-000002", rating: "All", html: arcadePart1 + arcadePart2 }
  };
}
const MAX_SITE_BYTES = 10 * 1024 * 1024 * 1024;
let SITE_CACHE = null;
let managedDomain = null;
let activePageKey = "index.html";

function openSpDatabase() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open("SearcherSpDB", 1);
    req.onupgradeneeded = e => {
      const db = e.target.result;
      if (!db.objectStoreNames.contains("sites")) db.createObjectStore("sites", { keyPath: "domain" });
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function initSiteStorage() {
  if (navigator.storage?.persist) { try { await navigator.storage.persist(); } catch {} }
  const db = await openSpDatabase();
  const tx = db.transaction("sites", "readonly");
  const all = await new Promise(res => {
    const r = tx.objectStore("sites").getAll();
    r.onsuccess = () => res(r.result || []);
    r.onerror = () => res([]);
  });

  if (all.length) {
    SITE_CACHE = Object.fromEntries(
      all.map(s => [
        s.domain,
        { ...s, rating: s.rating || "All" }
      ])
    );
  } else {
    const legacy = JSON.parse(localStorage.getItem("sp_registry") || "null");
    SITE_CACHE = legacy || buildDefaultSites();
    await saveSites(SITE_CACHE);
    localStorage.removeItem("sp_registry");
  }
  renderSites();
}

const getSites = () => SITE_CACHE || {};

async function saveSites(s) {
  for (const [dom, site] of Object.entries(s)) {
    if (new Blob([JSON.stringify(site)]).size > MAX_SITE_BYTES) {
      alert(`"${dom}" exceeds the 10 GB maximum size limit.`);
      return false;
    }
  }
  SITE_CACHE = s;
  renderSites();
  try {
    const db = await openSpDatabase();
    const tx = db.transaction("sites", "readwrite");
    const store = tx.objectStore("sites");
    store.clear();
    for (const site of Object.values(s)) store.put(site);
    await new Promise((resolve, reject) => { tx.oncomplete = resolve; tx.onerror = () => reject(tx.error); });
    return true;
  } catch {
    alert("Browser storage quota exceeded. Free up disk space or delete unused .sp sites.");
    return false;
  }
}

const savedTheme = localStorage.getItem("sp_theme") || "midnight";
document.documentElement.dataset.theme = savedTheme;
if ($("#themeSelect")) {
  $("#themeSelect").value = savedTheme;
  $("#themeSelect").onchange = e => {
    document.documentElement.dataset.theme = e.target.value;
    localStorage.setItem("sp_theme", e.target.value);
  };
}

let tabs = [{ id: 1, title: "Home", route: "home", url: "home", history: ["home"], histIndex: 0 }];
let activeTabId = 1;
let nextTabId = 2;

function renderTabs() {
  const bar = $("#tabbar");
  if (!bar) return;
  bar.innerHTML = "";
  tabs.forEach(t => {
    const el = document.createElement("div");
    el.className = "tab" + (t.id === activeTabId ? " active" : "");
    const sp = document.createElement("span");
    sp.textContent = t.title;
    el.appendChild(sp);
    if (tabs.length > 1) {
      const x = document.createElement("span");
      x.className = "x";
      x.textContent = "×";
      x.onclick = e => { e.stopPropagation(); closeTab(t.id); };
      el.appendChild(x);
    }
    el.onclick = () => switchTab(t.id);
    bar.appendChild(el);
  });
  const add = document.createElement("button");
  add.textContent = "+";
  add.onclick = () => {
    const id = nextTabId++;
    tabs.push({ id, title: "Home", route: "home", url: "home", history: ["home"], histIndex: 0 });
    switchTab(id);
  };
  bar.appendChild(add);
}

function closeTab(id) {
  const idx = tabs.findIndex(t => t.id === id);
  tabs.splice(idx, 1);
  if (activeTabId === id) activeTabId = tabs[Math.max(0, idx - 1)].id;
  switchTab(activeTabId);
}

function switchTab(id) {
  activeTabId = id;
  renderTabs();
  const activeTab = tabs.find(x => x.id === id);
  if (activeTab) navigate(activeTab.url, false, false);
}

// ==========================================
// PART 2/8: HTML ESCAPE & SANDBOX POLYFILL
// ==========================================
function esc(v) {
  return String(v ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function injectPolyfillAndLoad(html, targetFrame = $("#spFrame")) {
  if (!targetFrame) return;
  const raw = String(html || "").trim();

  if (!raw) {
    const emptyFrame = targetFrame.cloneNode(false);
    emptyFrame.srcdoc = `<!DOCTYPE html><html><body style="font-family:sans-serif;padding:2rem;background:#0f172a;color:#f8fafc"><h3>Empty .sp Page</h3><p>No HTML content was found in this file.</p></body></html>`;
    targetFrame.replaceWith(emptyFrame);
    return;
  }

  const polyScript = `<script>
(() => {
  const makeStore = () => {
    const m = {};
    return {
      getItem: k => (k in m ? m[k] : null),
      setItem: (k, v) => { m[k] = String(v); },
      removeItem: k => { delete m[k]; },
      clear: () => { for (const k in m) delete m[k]; },
      key: i => Object.keys(m)[i] || null,
      get length() { return Object.keys(m).length; }
    };
  };
  try { window.localStorage.getItem('t'); } catch {
    Object.defineProperty(window, 'localStorage', { value: makeStore(), configurable: true });
  }
  try { window.sessionStorage.getItem('t'); } catch {
    Object.defineProperty(window, 'sessionStorage', { value: makeStore(), configurable: true });
  }
  try { void window.caches; } catch {
    const mockCache = { match: async () => undefined, put: async () => {}, add: async () => {}, addAll: async () => {}, delete: async () => false, keys: async () => [] };
    Object.defineProperty(window, 'caches', {
      value: { open: async () => mockCache, match: async () => undefined, has: async () => false, delete: async () => false, keys: async () => [] },
      configurable: true
    });
  }

  const mockStorageManager = {
    estimate: async () => ({ quota: 10737418240, usage: 0, usageDetails: {} }),
    persist: async () => true,
    persisted: async () => true,
    getDirectory: async () => ({})
  };
  try {
    if (!navigator.storage) {
      Object.defineProperty(navigator, 'storage', { value: mockStorageManager, configurable: true });
    } else {
      navigator.storage.estimate = mockStorageManager.estimate;
      navigator.storage.persist = mockStorageManager.persist;
      navigator.storage.persisted = mockStorageManager.persisted;
    }
  } catch {
    Object.defineProperty(navigator, 'storage', { value: mockStorageManager, configurable: true });
  }

  const memDBs = {};
  const createMemIDB = () => ({
    open: (name, version = 1) => {
      const req = { result: null, error: null, onupgradeneeded: null, onsuccess: null, onerror: null };
      setTimeout(() => {
        if (!memDBs[name]) memDBs[name] = { name, version, stores: {} };
        const rawDb = memDBs[name];
        const makeObjStore = sName => {
          if (!rawDb.stores[sName]) rawDb.stores[sName] = new Map();
          const map = rawDb.stores[sName];
          const asyncReq = val => {
            const r = { result: val, error: null, onsuccess: null, onerror: null };
            setTimeout(() => r.onsuccess && r.onsuccess({ target: r }), 0);
            return r;
          };
          return {
            name: sName,
            createIndex: () => ({}),
            index: () => ({ getAll: () => asyncReq([...map.values()]), get: k => asyncReq(map.get(k)) }),
            put: (val, key) => { const k = key ?? val?.id ?? val?.key ?? Math.random(); map.set(k, val); return asyncReq(k); },
            add: (val, key) => { const k = key ?? val?.id ?? val?.key ?? Math.random(); map.set(k, val); return asyncReq(k); },
            get: k => asyncReq(map.get(k)),
            getAll: () => asyncReq([...map.values()]),
            delete: k => { map.delete(k); return asyncReq(undefined); },
            clear: () => { map.clear(); return asyncReq(undefined); },
            count: () => asyncReq(map.size)
          };
        };
        const dbApi = {
          name,
          version,
          objectStoreNames: {
            contains: n => Boolean(rawDb.stores[n]),
            item: i => Object.keys(rawDb.stores)[i] || null,
            get length() { return Object.keys(rawDb.stores).length; }
          },
          createObjectStore: n => makeObjStore(n),
          deleteObjectStore: n => { delete rawDb.stores[n]; },
          transaction: names => {
            const list = Array.isArray(names) ? names : [names];
            const tx = { oncomplete: null, onerror: null, onabort: null, objectStore: n => makeObjStore(n || list[0]) };
            setTimeout(() => tx.oncomplete && tx.oncomplete({ target: tx }), 5);
            return tx;
          },
          close: () => {}
        };
        req.result = dbApi;
        if (req.onupgradeneeded) req.onupgradeneeded({ target: req, oldVersion: 0, newVersion: version });
        if (req.onsuccess) req.onsuccess({ target: req });
      }, 0);
      return req;
    },
    deleteDatabase: name => {
      delete memDBs[name];
      const r = { onsuccess: null };
      setTimeout(() => r.onsuccess && r.onsuccess({ target: r }), 0);
      return r;
    }
  });

  Object.defineProperty(window, 'indexedDB', { value: createMemIDB(), configurable: true });

  window.addEventListener('error', ev => {
    document.body?.insertAdjacentHTML('beforeend',
      '<div style="position:fixed;bottom:8px;left:8px;right:8px;background:#450a0a;color:#fecaca;padding:8px 12px;border-radius:8px;font-family:monospace;font-size:12px;z-index:99999">Script Notice: ' + ev.message + '</div>'
    );
  });
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]');
    if (!a) return;
    const href = a.getAttribute('href');
    if (href && !href.startsWith('http') && !href.startsWith('#') && !href.startsWith('mailto:')) {
      e.preventDefault();
      window.parent.postMessage({ type: 'sp-nav', page: href.replace(/^\\.\\//, '') }, '*');
    }
  });
})();
<\/script>`;

  let finalHtml = raw;
  if (/<head[^>]*>/i.test(finalHtml)) finalHtml = finalHtml.replace(/<head[^>]*>/i, match => `${match}\n${polyScript}`);
  else if (/<html[^>]*>/i.test(finalHtml)) finalHtml = finalHtml.replace(/<html[^>]*>/i, match => `${match}\n<head>${polyScript}</head>`);
  else finalHtml = `<!DOCTYPE html><html><head><meta charset="UTF-8">${polyScript}</head><body>${finalHtml}</body></html>`;

  const freshFrame = targetFrame.cloneNode(false);
  freshFrame.srcdoc = finalHtml;
  targetFrame.replaceWith(freshFrame);
}



// ==========================================
// PART 3A/8: BOOKMARKS BAR, BROWSING HISTORY & ROUTER
// ==========================================
const getBookmarks = () => JSON.parse(localStorage.getItem("sp_bookmarks") || "[]");
const saveBookmarks = list => {
  localStorage.setItem("sp_bookmarks", JSON.stringify(list));
  renderBookmarksBar();
  updateNavChromeUI();
};

const getBrowserHistory = () => JSON.parse(localStorage.getItem("sp_browser_history") || "[]");
const saveBrowserHistory = list => localStorage.setItem("sp_browser_history", JSON.stringify(list.slice(0, 100)));

function renderBookmarksBar() {
  const bar = $("#bookmarksBar");
  if (!bar) return;
  const list = getBookmarks();
  if (!list.length) {
    bar.innerHTML = `<span class="status-text">⭐ Click ☆ in the address bar to save favourite sites here.</span>`;
    return;
  }
  bar.innerHTML = list.map(b =>
    `<span class="badge" style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;padding:3px 9px" data-go="${esc(b.url)}">
      ⭐ ${esc(b.title)}
      <span data-del-bm="${esc(b.url)}" style="opacity:0.7;font-weight:bold;padding-left:2px" title="Remove">×</span>
    </span>`
  ).join("");
}

if ($("#bookmarksBar")) {
  $("#bookmarksBar").onclick = e => {
    const delUrl = e.target.dataset.delBm;
    if (delUrl) {
      e.stopPropagation();
      saveBookmarks(getBookmarks().filter(b => b.url !== delUrl));
      return;
    }
    const goEl = e.target.closest("[data-go]");
    if (goEl) navigate(goEl.dataset.go);
  };
}

function updateNavChromeUI() {
  const t = tabs.find(x => x.id === activeTabId);
  if (!t) return;
  if ($("#backBtn")) $("#backBtn").disabled = !(t.histIndex > 0);
  if ($("#forwardBtn")) $("#forwardBtn").disabled = !(t.history && t.histIndex < t.history.length - 1);

  const star = $("#starBtn");
  if (star) {
    const isStarred = getBookmarks().some(b => b.url === t.url);
    star.textContent = isStarred ? "★" : "☆";
    star.style.color = isStarred ? "#ffb703" : "";
    star.title = isStarred ? "Remove from Favourites" : "Add to Favourites";
  }
}

function recordVisit(url, title, pushTabHistory = true) {
  const t = tabs.find(x => x.id === activeTabId);
  if (t && pushTabHistory) {
    if (!t.history) { t.history = ["home"]; t.histIndex = 0; }
    if (t.history[t.histIndex] !== url) {
      t.history = t.history.slice(0, t.histIndex + 1);
      t.history.push(url);
      t.histIndex = t.history.length - 1;
    }
  }

  if (url && url !== "home") {
    const hist = getBrowserHistory();
    const time = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    const filtered = hist.filter(h => !(h.url === url && h.time === time));
    filtered.unshift({ url, title: title || url, time, date: new Date().toLocaleDateString() });
    saveBrowserHistory(filtered);
  }
  updateNavChromeUI();
}

window.addEventListener("message", e => {
  if (e.data?.type === "sp-nav") {
    const currentUrl = $("#omniInput").value.trim();
    if (!currentUrl.startsWith("sp://")) return;
    const dom = currentUrl.replace(/^sp:\/\//, "").split("/").at(0).toLowerCase();
    const site = getSites()[dom];
    if (!site || !canShowSite(site)) return;
    const targetPage = e.data.page || "index.html";
    const pageHtml = site.pages?.[targetPage] || site.pages?.[targetPage + ".html"] || site.html;
    const nextUrl = `sp://${dom}/${targetPage}`;
    $("#omniInput").value = nextUrl;
    const t = tabs.find(x => x.id === activeTabId);
    if (t) { t.url = nextUrl; renderTabs(); }
    recordVisit(nextUrl, site.title, true);
    injectPolyfillAndLoad(pageHtml);
  }
});

function navigate(target, updateTab = true, pushTabHistory = true) {
  const t = tabs.find(x => x.id === activeTabId);
  $$(".view").forEach(v => v.classList.remove("active"));
  $$("#navPills .pill").forEach(p => p.classList.remove("active"));

  if (target.startsWith("sp://")) {
    const parts = target.replace(/^sp:\/\//, "").split("/");
    const dom = parts.at(0).toLowerCase();
    const subPage = parts.slice(1).join("/");
    const site = getSites()[dom];
    const cleanSpUrl = subPage ? `sp://${dom}/${subPage}` : `sp://${dom}`;

    $("#view-sp").classList.add("active");
    $("#omniInput").value = cleanSpUrl;

    if (updateTab && t) {
      t.route = "sp";
      t.url = cleanSpUrl;
      t.title = site ? site.title : dom;
      renderTabs();
    }

    recordVisit(cleanSpUrl, site ? site.title : dom, pushTabHistory);

    if (site && !canShowSite(site)) {
      const isHarmful = HARMFUL_RATINGS.has(String(site.rating || ""));
      const reason = isHarmful
        ? "Aether Safety Shield blocked this website because it was flagged as harmful. Harmful sites are blocked across All, Kids, Teens, and Adults modes."
        : `sp://${esc(dom)} is rated ${esc(site.rating || "Adults")} and is restricted in ${esc(getUserState().filterMode)} mode.`;
      injectPolyfillAndLoad(
        `<body style="font-family:sans-serif;padding:2rem;background:#111;color:#eee"><h2>🛡️ Blocked by Aether</h2><p>${reason}</p></body>`
      );
      return;
    }

    if (site) {
      const pageHtml = subPage
        ? (site.pages?.[subPage] || site.pages?.[subPage + ".html"] || site.html)
        : site.html;
      injectPolyfillAndLoad(pageHtml);
    } else {
      injectPolyfillAndLoad(`<body style="font-family:sans-serif;padding:2rem;background:#111;color:#eee"><h2>404 — sp://${esc(dom)} not found</h2></body>`);
    }
    return;
  }

  const routes = ["home", "search", "aether", "deploy", "news", "customize"];
  if (routes.includes(target)) {
    $("#view-" + target).classList.add("active");
    $("#navPills .pill[data-route='" + target + "']")?.classList.add("active");
    $("#omniInput").value = target === "home" ? "" : target;
    const names = { home: "Home", search: "Search", aether: "Aether", deploy: "Deploy & Studio", news: "BBC News", customize: "Customize" };
    if (updateTab && t) {
      t.route = target;
      t.url = target;
      t.title = names[target];
      renderTabs();
    }
    recordVisit(target, names[target], pushTabHistory);
    if (target === "news" && !$("#newsGrid").children.length) loadNews("world");
    if (target === "search") runSearch($("#searchQuery").value);
    if (target === "customize" && typeof renderAccountsStudio === "function") renderAccountsStudio();
  } else {
    $("#view-search").classList.add("active");
    $("#navPills .pill[data-route='search']").classList.add("active");
    $("#omniInput").value = target;
    $("#searchQuery").value = target;
    if (updateTab && t) {
      t.route = "search";
      t.url = target;
      t.title = "Search: " + target;
      renderTabs();
    }
    recordVisit(target, "Search: " + target, pushTabHistory);
    runSearch(target);
  }
}
// ==========================================
// PART 3B/8: NAV CONTROLS, HISTORY MODAL, SITE LISTS & AETHER SEARCH
// ==========================================
$("#navPills").onclick = e => { if (e.target.dataset.route) navigate(e.target.dataset.route); };
$("#omniForm").onsubmit = e => { e.preventDefault(); navigate($("#omniInput").value.trim() || "home"); };
document.body.addEventListener("click", e => {
  if (e.target.closest("#bookmarksBar")) return;
  if (e.target.dataset.go) navigate(e.target.dataset.go);
  if (e.target.dataset.route && !e.target.closest("#navPills")) navigate(e.target.dataset.route);
});

if ($("#starBtn")) {
  $("#starBtn").onclick = () => {
    const t = tabs.find(x => x.id === activeTabId);
    if (!t) return;
    const list = getBookmarks();
    const exists = list.findIndex(b => b.url === t.url);
    if (exists >= 0) {
      list.splice(exists, 1);
    } else {
      const customName = prompt("Favourite bookmark name:", t.title || t.url);
      if (customName === null) return;
      list.push({ url: t.url, title: customName.trim() || t.title || t.url });
    }
    saveBookmarks(list);
  };
}

if ($("#backBtn")) {
  $("#backBtn").onclick = () => {
    const t = tabs.find(x => x.id === activeTabId);
    if (!t || t.histIndex <= 0) return;
    t.histIndex--;
    navigate(t.history[t.histIndex], true, false);
  };
}

if ($("#forwardBtn")) {
  $("#forwardBtn").onclick = () => {
    const t = tabs.find(x => x.id === activeTabId);
    if (!t || !t.history || t.histIndex >= t.history.length - 1) return;
    t.histIndex++;
    navigate(t.history[t.histIndex], true, false);
  };
}

if ($("#refreshBtn")) {
  $("#refreshBtn").onclick = () => {
    const t = tabs.find(x => x.id === activeTabId);
    if (!t) return;
    const btn = $("#refreshBtn");
    btn.style.transform = "rotate(360deg)";
    btn.style.transition = "transform 0.35s ease";
    setTimeout(() => { btn.style.transform = ""; btn.style.transition = ""; }, 360);

    if (t.route === "news") return loadNews(latestNewsCat || "world");
    if (t.route === "search") return runSearch($("#searchQuery")?.value || t.url || "");
    if (t.route === "home") return renderSites();
    navigate(t.url || "home", false, false);
  };
}

function renderBrowserHistoryModal() {
  const listEl = $("#browserHistoryList");
  if (!listEl) return;
  const hist = getBrowserHistory();
  listEl.innerHTML = hist.length
    ? hist.map((h, idx) =>
        `<div class="admin-item">
          <div style="overflow:hidden;text-overflow:ellipsis">
            <strong>${esc(h.title)}</strong>
            <div class="status-text">${esc(h.url)} • ${esc(h.date)} ${esc(h.time)}</div>
          </div>
          <div class="row">
            <button type="button" class="primary" data-hist-go="${esc(h.url)}" style="font-size:12px;padding:4px 10px">Open</button>
            <button type="button" data-hist-del="${idx}" style="font-size:12px;padding:4px 8px">×</button>
          </div>
        </div>`
      ).join("")
    : `<p class="status-text">No browsing history yet.</p>`;
}

if ($("#historyBtn")) {
  $("#historyBtn").onclick = () => {
    renderBrowserHistoryModal();
    $("#historyModal").classList.remove("hidden");
  };
}
if ($("#closeHistoryBtn")) $("#closeHistoryBtn").onclick = () => $("#historyModal").classList.add("hidden");
if ($("#clearHistoryBtn")) {
  $("#clearHistoryBtn").onclick = () => {
    if (!confirm("Clear all browsing history?")) return;
    saveBrowserHistory([]);
    renderBrowserHistoryModal();
  };
}
if ($("#browserHistoryList")) {
  $("#browserHistoryList").onclick = e => {
    if (e.target.dataset.histGo) {
      $("#historyModal").classList.add("hidden");
      navigate(e.target.dataset.histGo);
    } else if (e.target.dataset.histDel !== undefined) {
      const hist = getBrowserHistory();
      hist.splice(Number(e.target.dataset.histDel), 1);
      saveBrowserHistory(hist);
      renderBrowserHistoryModal();
    }
  };
}

renderBookmarksBar();
updateNavChromeUI();

let adminUnlocked = false;
let bannedOwners = [];

function renderSites() {
  const allSites = Object.values(getSites());
  const visible = allSites.filter(s => canShowSite(s));
  const allSuitable = allSites.filter(s => (s.rating || "All") === "All");

  $("#homeSites").innerHTML = visible.length
    ? visible.map(s =>
        `<div class="card"><span class="badge">sp://${esc(s.domain)}</span><span class="badge">${esc(s.rating || "All")}</span><strong>${esc(s.title)}</strong><p class="status-text">${esc(s.desc)}</p><button class="primary" data-go="sp://${esc(s.domain)}">Visit Site</button></div>`
      ).join("")
    : `<p class="status-text">No .sp sites allowed in ${esc(getUserState().filterMode)} mode.</p>`;

  if ($("#allAgesSites")) {
    $("#allAgesSites").innerHTML = allSuitable.length
      ? allSuitable.map(s =>
          `<div class="card"><span class="badge">sp://${esc(s.domain)}</span><span class="badge">🌍 All</span><strong>${esc(s.title)}</strong><p class="status-text">${esc(s.desc)}</p><button class="primary" data-go="sp://${esc(s.domain)}">Visit Site</button></div>`
        ).join("")
      : `<p class="status-text">No sites rated "All" yet.</p>`;
  }

  if (adminUnlocked) {
    const ratings = ["All", "Kids", "Teens", "Adults", "Harmful"];
    const siteRows = allSites.map(s => {
      const cur = s.rating || "All";
      const opts = ratings.map(r => `<option value="${r}" ${r === cur ? "selected" : ""}>${r}</option>`).join("");
      return `<div class="admin-item">
        <span><strong>sp://${esc(s.domain)}</strong> (${esc(s.owner)})</span>
        <div class="row">
          <select data-rate-domain="${esc(s.domain)}" style="padding:4px 8px;font-size:12px">${opts}</select>
          <button class="del-btn" data-ban-owner="${esc(s.owner)}">Ban Owner</button>
          <button class="del-btn" data-del="${esc(s.domain)}">Delete</button>
        </div>
      </div>`;
    }).join("");

    const banRows = bannedOwners.length
      ? `<h4 style="margin-top:8px">Banned Owners</h4>` + bannedOwners.map(id =>
          `<div class="admin-item"><span>${esc(id)}</span><button type="button" data-unban-owner="${esc(id)}">Unban</button></div>`
        ).join("")
      : "";

    $("#adminSiteList").innerHTML = siteRows + banRows;
  }
}

let activeSearchToken = 0;

async function runSearch(q = "") {
  const term = q.trim();
  const low = term.toLowerCase();
  const sites = Object.values(getSites()).filter(s =>
    canShowSite(s) &&
    (!low || s.domain.includes(low) || s.title.toLowerCase().includes(low) || s.desc.toLowerCase().includes(low))
  );

  $("#searchResults").innerHTML = sites.length
    ? sites.map(s =>
        `<div class="card"><span class="badge">sp://${esc(s.domain)}</span><span class="badge">${esc(s.rating || "All")}</span><strong>${esc(s.title)}</strong><p class="status-text">${esc(s.desc)}</p><button class="primary" data-go="sp://${esc(s.domain)}">Launch</button></div>`
      ).join("")
    : `<p class="status-text">No .sp domains matched "${esc(term)}".</p>`;

  const overview = $("#aetherOverviewCard");
  if (!overview) return;
  if (!term) { overview.classList.add("hidden"); return; }

  const token = ++activeSearchToken;
  overview.classList.remove("hidden");
  overview.innerHTML = `<span class="badge">✨ Aether Overview</span><p class="shimmer" style="margin:6px 0 0">Searching & generating overview for "${esc(term)}"...</p>`;

  try {
    const prompt = `Provide a clear, helpful search engine overview (a short summary and 3-4 concise bullet points) for the search query: "${term}".`;
    const reply = await generateReply(prompt);
    if (token !== activeSearchToken) return;
    overview.innerHTML = `<span class="badge">✨ Aether Overview</span><div id="overviewBody" style="margin-top:8px"></div>`;
    renderFormattedText($("#overviewBody"), reply);
  } catch {
    if (token === activeSearchToken) overview.innerHTML = `<span class="badge">✨ Aether Overview</span><p class="status-text">Could not load AI overview right now.</p>`;
  }
}
$("#searchBtn").onclick = () => runSearch($("#searchQuery").value);
// ==========================================
// PART 4/8: FILE & FOLDER BUNDLERS
// ==========================================
let bundledSitePayload = null;

function fileToDataURL(file) {
  return new Promise(resolve => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.readAsDataURL(file);
  });
}

async function wrapSingleFileToHtml(file) {
  const text = await file.text();
  const low = file.name.toLowerCase();
  if (low.endsWith(".js")) return `<!DOCTYPE html><html><body style="margin:0;background:#090d16;color:#fff;font-family:sans-serif"><script>${text}<\/script></body></html>`;
  if (low.endsWith(".css")) return `<!DOCTYPE html><html><head><style>${text}</style></head><body style="font-family:sans-serif;padding:2rem"><h1>Styled .sp Page</h1><p>Loaded ${esc(file.name)}</p></body></html>`;
  if (low.endsWith(".svg")) return `<!DOCTYPE html><html><body style="margin:0;display:grid;place-items:center;min-height:100vh;background:#090d16">${text}</body></html>`;
  return text;
}

async function bundleFolderFiles(files) {
  const idx = files.find(f => f.name.toLowerCase() === "index.html") || files.find(f => f.name.toLowerCase().endsWith(".html"));
  if (!idx) return null;

  const rootPrefix = (idx.webkitRelativePath || "").split("/").at(0) || "";
  const vfs = {};

  for (const f of files) {
    const rel = f.webkitRelativePath ? f.webkitRelativePath.replace(/^[^/]+\//, "") : f.name;
    const low = rel.toLowerCase();
    if (/\.(html|css|js|json|svg|txt)$/.test(low)) vfs[rel] = (await f.text()).replace(/^\uFEFF/, "");
    else vfs[rel] = await fileToDataURL(f);
  }

  function lookupVfs(rawRef) {
    const clean = (rawRef || "").split("?")[0].split("#")[0].replace(/^(\.\/|\/)+/, "");
    if (vfs[clean]) return vfs[clean];
    const matchKey = Object.keys(vfs).find(k => k.toLowerCase() === clean.toLowerCase() || k.toLowerCase().endsWith("/" + clean.toLowerCase()));
    return matchKey ? vfs[matchKey] : null;
  }

  function inlineCssUrls(cssText) {
    return cssText.replace(/url\(['"]?([^'")]+)['"]?\)/gi, (full, ref) => {
      if (ref.startsWith("data:") || ref.startsWith("http")) return full;
      const asset = lookupVfs(ref);
      return asset ? `url("${asset}")` : full;
    });
  }

  function compileHtmlPage(pageName) {
    const rawHtml = vfs[pageName] || vfs["index.html"] || "";
    const doc = new DOMParser().parseFromString(rawHtml, "text/html");

    doc.querySelectorAll("link[rel='stylesheet']").forEach(el => {
      const cssContent = lookupVfs(el.getAttribute("href"));
      if (cssContent) {
        const st = doc.createElement("style");
        st.textContent = inlineCssUrls(cssContent);
        el.replaceWith(st);
      }
    });

    doc.querySelectorAll("style").forEach(st => { st.textContent = inlineCssUrls(st.textContent); });

    doc.querySelectorAll("script[src]").forEach(el => {
      const jsContent = lookupVfs(el.getAttribute("src"));
      if (jsContent) {
        const sc = doc.createElement("script");
        if (el.type) sc.type = el.type;
        sc.textContent = jsContent.replace(/<\/script>/gi, "<\\/script>");
        el.replaceWith(sc);
      }
    });

    doc.querySelectorAll("[src]").forEach(el => {
      const dataUrl = lookupVfs(el.getAttribute("src"));
      if (dataUrl && dataUrl.startsWith("data:")) el.setAttribute("src", dataUrl);
    });

    const vfsBoot = doc.createElement("script");
    vfsBoot.textContent = `window.__SP_VFS__ = ${JSON.stringify(vfs).replace(/<\/script>/gi, "<\\/script>")};
    const _origFetch = window.fetch;
    window.fetch = async (input, init) => {
      const url = typeof input === 'string' ? input : input?.url || '';
      const clean = url.split('?')[0].replace(/^(\\.\\/|\\/)+/, '');
      if (window.__SP_VFS__ && clean in window.__SP_VFS__) return new Response(window.__SP_VFS__[clean], { status: 200 });
      return _origFetch(input, init);
    };`;
    doc.head.prepend(vfsBoot);

    return "<!DOCTYPE html>\n" + doc.documentElement.outerHTML;
  }

  const compiledPages = {};
  Object.keys(vfs).forEach(path => { if (path.toLowerCase().endsWith(".html")) compiledPages[path] = compileHtmlPage(path); });
  return { rootPrefix, html: compiledPages["index.html"] || Object.values(compiledPages).at(0), pages: compiledPages, fileCount: files.length };
}
// ==========================================
// PART 5A/8: WORKER RPC, CONTENT SCANNER & PUBLISHING
// ==========================================
const WORKER_DIRECT = ("https" + "://") + ["orange-rice-8330", "edu-hubv2", "workers", "dev"].join(".") + "/";
const SECURITY_WORKER = ("https" + "://") + ["cool-wood-1a16", "edu-hubv2", "workers", "dev"].join(".") + "/";

async function spWorkerCall(payload) {
  try {
    const res = await fetch(SECURITY_WORKER, {
      method: "POST",
      body: JSON.stringify(payload)
    });
    return { ok: res.ok, status: res.status, data: await res.json() };
  } catch {
    return { ok: false, status: 0, data: {} };
  }
}

// Generates a fresh, unique SP-XXXXXXX code per website and checks existing sites to prevent collisions
function generateUniqueOwnerId() {
  const existingIds = new Set(
    Object.values(getSites()).map(s => String(s.owner || "").toUpperCase())
  );
  let id = "";
  do {
    id = "SP-" + crypto.getRandomValues(new Uint32Array(1))[0].toString(36).toUpperCase().padStart(7, "0");
  } while (existingIds.has(id));
  return id;
}

function extractSiteReadableSummary(site) {
  const doc = new DOMParser().parseFromString(site.html || "", "text/html");
  doc.querySelectorAll("script, style, noscript").forEach(el => el.remove());
  const headings = [...doc.querySelectorAll("h1, h2, h3")].map(h => h.textContent.trim()).filter(Boolean).slice(0, 10).join(" | ");
  const bodyText = (doc.body?.innerText || doc.body?.textContent || "").replace(/\s+/g, " ").trim().slice(0, 1400);
  const links = [...doc.querySelectorAll("a[href]")].map(a => a.getAttribute("href")).filter(Boolean).slice(0, 10).join(", ");
  return `Domain: sp://${site.domain || "unknown.sp"}\nTitle: ${site.title}\nDescription: ${site.desc}\nHeadings: ${headings || "None"}\nLinks: ${links || "None"}\nVisible Content:\n${bodyText || "(No visible text)"}`;
}

async function classifySiteWithAether(site) {
  const summary = extractSiteReadableSummary(site);

  if (/\b(malware|phishing|ransomware|keylogger|steal password|exploit|gore|porn|nsfw|gambling|self-harm)\b/i.test(summary)) {
    return { rating: "Harmful", reason: "Detected unsafe or harmful content keywords." };
  }

  const prompt = `Classify this .sp website into ONE category: All, Kids, Teens, Adults, or Harmful.
- All: Safe, educational, creative, or general-interest content suitable for everyone.
- Kids: Specifically for young children (under 13).
- Teens: Suitable for teenagers (13-17), such as gaming, teen forums, or high school topics.
- Adults: Mature themes or complex adult topics not meant for children.
- Harmful: Scams, malware, phishing, hate, violence, or dangerous material.

${summary}

Reply in this exact format:
RATING: <All|Kids|Teens|Adults|Harmful>
REASON: <one short neutral sentence>`;

  // 1. Fast AI scan via background worker if already loaded (3.5s cap so deploys never stall)
  let replyText = (typeof neuralReady !== "undefined" && neuralReady)
    ? (await runModelScopeWorker(prompt.slice(0, 1200), 3500))?.trim() || ""
    : "";

  // 2. Quick Cloud backup only if background worker wasn't ready yet (2.5s cap)
  if (!replyText) {
    const aiRes = await Promise.race([
      queryAetherEndpoints({ prompt, user: "SystemModerator", tone: "Neutral" }),
      new Promise(r => setTimeout(() => r(null), 2500))
    ]);
    replyText = aiRes?.reply?.trim() || "";
  }

  const match = replyText.match(/RATING:\s*(All|Kids|Teens|Adults|Harmful)/i);
  const reasonMatch = replyText.match(/REASON:\s*(.+)/i);

  if (match) {
    const r = match[1].charAt(0).toUpperCase() + match[1].slice(1).toLowerCase();
    return { rating: r, reason: reasonMatch ? reasonMatch[1].trim() : "Classified from website content." };
  }

  // 3. Instant deterministic content classification when AI is still loading
  const low = summary.toLowerCase();
  if (/\b(k-12|kids|children|primary school|year [1-6]|kindergarten|learn|math|science|everyone|all ages)\b/.test(low)) {
    return { rating: "All", reason: "Educational or general-audience content suitable for all ages." };
  }
  if (/\b(teen|high school|gaming|arcade|chat|forum)\b/.test(low)) {
    return { rating: "Teens", reason: "Interactive or teen-oriented content." };
  }
  return { rating: "All", reason: "Standard safe web page with no restricted content detected." };
}

if ($("#importFileBtn")) $("#importFileBtn").onclick = () => $("#pubSingleFile").click();
if ($("#importFolderBtn")) $("#importFolderBtn").onclick = () => $("#pubFolder").click();

$("#pubSingleFile").onchange = async e => {
  const file = e.target.files?.item(0);
  if (!file) return;
  bundledSitePayload = null;
  const base = file.name.replace(/\.[^.]+$/, "").toLowerCase().replace(/[^a-z0-9-]/g, "");
  $("#pubDomain").value = base ? base + ".sp" : "";
  $("#pubTitle").value = base ? base.charAt(0).toUpperCase() + base.slice(1) : "";
  const html = await wrapSingleFileToHtml(file);
  bundledSitePayload = { html, pages: { "index.html": html } };
  $("#pubHtml").value = html;
  if ($("#folderStatus")) $("#folderStatus").textContent = `Loaded file: ${file.name}`;
  $("#pubSingleFile").value = "";
};

$("#pubFolder").onchange = async e => {
  const files = [...(e.target.files || [])];
  if (!files.length) return;
  bundledSitePayload = null;
  const result = await bundleFolderFiles(files);
  if (!result) {
    alert("The selected folder must contain an index.html file.");
    $("#pubFolder").value = "";
    if ($("#folderStatus")) $("#folderStatus").textContent = "Missing index.html";
    return;
  }
  const cleanDomain = result.rootPrefix.toLowerCase().replace(/[^a-z0-9-]/g, "");
  $("#pubDomain").value = cleanDomain ? cleanDomain + ".sp" : "";
  $("#pubTitle").value = cleanDomain ? cleanDomain.charAt(0).toUpperCase() + cleanDomain.slice(1) : "";
  bundledSitePayload = { html: result.html, pages: result.pages };
  $("#pubHtml").value = result.html;
  if ($("#folderStatus")) $("#folderStatus").textContent = `Bundled ${result.fileCount} file(s) (${Object.keys(result.pages).length} HTML page(s))`;
  $("#pubFolder").value = "";
};

if ($("#pubHtml")) {
  $("#pubHtml").oninput = () => {
    bundledSitePayload = null;
    if ($("#folderStatus")) $("#folderStatus").textContent = "Custom HTML edited";
  };
}

$("#publishBtn").onclick = async () => {
  let dom = $("#pubDomain").value.trim().toLowerCase().replace(/[^a-z0-9.-]/g, "");
  if (!dom || !/[a-z0-9]/.test(dom)) return alert("Enter a valid domain name.");
  if (!dom.endsWith(".sp")) dom += ".sp";

  const title = $("#pubTitle").value.trim() || dom;
  const desc = $("#pubDesc").value.trim() || "Local .sp site";
  const html = $("#pubHtml").value.trim();
  if (!html) return alert("Import a file/folder or paste HTML first.");

  const sites = getSites();
  const owner = sites[dom]?.owner || generateUniqueOwnerId();

  const gate = await spWorkerCall({ action: "publish", owner });
  if (gate.status === 403) return alert("Deploy blocked: this owner ID is banned.");

  $("#pubOut").textContent = "Aether is scanning your website...";
  const scan = await classifySiteWithAether({ domain: dom, title, desc, html });
  const rating = scan.rating;
  if (rating === "Harmful") {
    $("#pubOut").textContent = "";
    return alert(`🛡️ Aether Safety Shield blocked publishing: ${scan.reason}`);
  }

  const sitePages = bundledSitePayload?.pages
    ? JSON.parse(JSON.stringify(bundledSitePayload.pages))
    : { "index.html": html };
  sitePages["index.html"] = html;

  sites[dom] = { domain: dom, title, desc, owner, rating, html, pages: sitePages };
  await saveSites(sites);

  bundledSitePayload = null;
  $("#pubDomain").value = "";
  $("#pubTitle").value = "";
  $("#pubDesc").value = "";
  $("#pubHtml").value = "";
  $("#pubFolder").value = "";
  $("#pubSingleFile").value = "";
  if ($("#folderStatus")) $("#folderStatus").textContent = "No file/folder selected";
  $("#pubOut").textContent = `Published sp://${dom} (${rating}) • ${scan.reason} • Unique Owner ID: ${owner}`;
};

// ==========================================
// PART 5B-1/8: WEBSITE ID STUDIO & FILE MANAGER
// ==========================================
let appealHistory = [];
let studioChatHistory = [];

function updateStudioAppealUI() {
  const site = getSites()[managedDomain];
  if (!site) return;
  if ($("#studioCurrentRating")) $("#studioCurrentRating").textContent = `Rating: ${site.rating || "All"}`;
  const box = $("#appealChatBox");
  if (box && !box.children.length) {
    const intro = document.createElement("div");
    intro.className = "msg ai";
    intro.textContent = `Hello. I am Aether. Your site sp://${site.domain} is currently rated "${site.rating || "All"}". Tell me which age group you believe fits best and why—I will inspect your site's actual content neutrally and decide.`;
    box.appendChild(intro);
  }
}

function initStudioMiniChat() {
  const box = $("#studioMiniChat");
  if (!box || box.children.length) return;
  const intro = document.createElement("div");
  intro.className = "msg ai";
  intro.textContent = `Hi! I can see your active file (${activePageKey}). Ask me to write HTML/CSS/JS, fix a bug, or add a feature—and click "Apply Code to Editor" on any code I generate.`;
  box.appendChild(intro);
}

$("#unlockSiteBtn").onclick = () => {
  const code = $("#siteIdInput").value.trim().toUpperCase();
  if (!code) return alert("Enter your Website ID Code.");
  const ownedSites = Object.values(getSites()).filter(s => s.owner.toUpperCase() === code);
  if (!ownedSites.length) return alert("No .sp website found matching that ID code.");

  managedDomain = ownedSites[0].domain;
  appealHistory = [];
  studioChatHistory = [];
  if ($("#appealChatBox")) $("#appealChatBox").innerHTML = "";
  if ($("#studioMiniChat")) $("#studioMiniChat").innerHTML = "";

  const site = getSites()[managedDomain];
  if (!site.pages) site.pages = { "index.html": site.html };
  activePageKey = Object.keys(site.pages)[0] || "index.html";
  $("#siteManagerBox").classList.remove("hidden");
  renderSiteManager();
};

function renderSiteManager() {
  const site = getSites()[managedDomain];
  if (!site) return;
  const ownedSites = Object.values(getSites()).filter(s => s.owner.toUpperCase() === site.owner.toUpperCase());

  if (ownedSites.length > 1) {
    const opts = ownedSites.map(s => `<option value="${esc(s.domain)}" ${s.domain === managedDomain ? "selected" : ""}>sp://${esc(s.domain)}</option>`).join("");
    $("#managedHeader").innerHTML = `Switch Site: <select id="studioSiteSwitch" style="padding:4px 8px;font-size:13px">${opts}</select> (${esc(site.owner)})`;
    $("#studioSiteSwitch").onchange = e => {
      managedDomain = e.target.value;
      appealHistory = [];
      studioChatHistory = [];
      if ($("#appealChatBox")) $("#appealChatBox").innerHTML = "";
      if ($("#studioMiniChat")) $("#studioMiniChat").innerHTML = "";
      const nextSite = getSites()[managedDomain];
      if (!nextSite.pages) nextSite.pages = { "index.html": nextSite.html };
      activePageKey = Object.keys(nextSite.pages)[0] || "index.html";
      renderSiteManager();
    };
  } else {
    $("#managedHeader").textContent = `sp://${site.domain} (${site.owner})`;
  }

  $("#managedFileList").innerHTML = Object.keys(site.pages).map(k => `
    <div class="admin-item">
      <button type="button" data-open-page="${esc(k)}" class="${k === activePageKey ? "primary" : ""}">${esc(k)}</button>
      ${k !== "index.html" ? `<button type="button" class="del-btn" data-del-page="${esc(k)}">Delete</button>` : `<span class="badge">Root</span>`}
    </div>
  `).join("");
  const currentCode = site.pages[activePageKey] || "";
  $("#siteCodeEditor").value = currentCode;
  injectPolyfillAndLoad(currentCode, $("#siteLiveFrame"));
  updateStudioAppealUI();
  initStudioMiniChat();
}

$("#managedFileList").onclick = e => {
  const sites = getSites();
  const site = sites[managedDomain];
  if (!site) return;
  if (e.target.dataset.openPage) { activePageKey = e.target.dataset.openPage; renderSiteManager(); }
  else if (e.target.dataset.delPage) {
    if (!confirm(`Delete ${e.target.dataset.delPage} from sp://${managedDomain}?`)) return;
    delete site.pages[e.target.dataset.delPage];
    if (activePageKey === e.target.dataset.delPage) activePageKey = "index.html";
    saveSites(sites);
    renderSiteManager();
  }
};

$("#saveSiteCodeBtn").onclick = async () => {
  const sites = getSites();
  const site = sites[managedDomain];
  if (!site) return;
  const updated = $("#siteCodeEditor").value;
  site.pages[activePageKey] = updated;
  if (activePageKey === "index.html") site.html = updated;
  const scan = await classifySiteWithAether(site);
  site.rating = scan.rating;
  await saveSites(sites);
  injectPolyfillAndLoad(updated, $("#siteLiveFrame"));
  updateStudioAppealUI();
};

$("#addNewPageBtn").onclick = () => {
  const sites = getSites();
  const site = sites[managedDomain];
  if (!site) return;
  const name = prompt("Enter new HTML file name (e.g. about.html):");
  if (!name) return;
  const clean = name.trim().toLowerCase().endsWith(".html") ? name.trim().toLowerCase() : name.trim().toLowerCase() + ".html";
  site.pages[clean] = `<!DOCTYPE html><html><body style="font-family:sans-serif;background:#0f172a;color:#f8fafc;padding:2rem"><h1>${esc(clean)}</h1><p>Page on sp://${esc(site.domain)}</p><a href="index.html" style="color:#38bdf8">← Back to Home</a></body></html>`;
  activePageKey = clean;
  saveSites(sites);
  renderSiteManager();
};

$("#studioUploadFileBtn").onclick = () => $("#studioAddFile").click();
$("#studioAddFile").onchange = async e => {
  const file = e.target.files?.item(0), sites = getSites(), site = sites[managedDomain];
  if (!file || !site) return;
  const html = await wrapSingleFileToHtml(file);
  const pageName = file.name.toLowerCase().endsWith(".html") ? file.name.toLowerCase() : file.name.replace(/\.[^.]+$/, "").toLowerCase() + ".html";
  site.pages[pageName] = html;
  if (pageName === "index.html") site.html = html;
  activePageKey = pageName;
  saveSites(sites);
  renderSiteManager();
  $("#studioAddFile").value = "";
};

$("#studioUploadFolderBtn").onclick = () => $("#studioAddFolder").click();
$("#studioAddFolder").onchange = async e => {
  const files = [...(e.target.files || [])], sites = getSites(), site = sites[managedDomain];
  if (!files.length || !site) return;
  const result = await bundleFolderFiles(files);
  if (!result) return alert("Selected folder must contain an index.html file.");
  site.html = result.html;
  site.pages = result.pages;
  activePageKey = "index.html";
  saveSites(sites);
  renderSiteManager();
  $("#studioAddFolder").value = "";
};

$("#deleteWholeSiteBtn").onclick = () => {
  if (!managedDomain || !confirm(`Permanently delete sp://${managedDomain}?`)) return;
  const sites = getSites();
  delete sites[managedDomain];
  saveSites(sites);
  managedDomain = null;
  $("#siteIdInput").value = "";
  $("#siteManagerBox").classList.add("hidden");
};


// ==========================================
// PART 5B-2/8: SCROLLABLE APPEAL CHAT & STUDIO CODE CHAT PAD (MODELSCOPE PRIMARY)
// ==========================================
if ($("#clearAppealBtn")) {
  $("#clearAppealBtn").onclick = () => {
    appealHistory = [];
    if (("#appealChatBox")) {
      $("#appealChatBox").innerHTML = "";
    }
    updateStudioAppealUI();
  };
}

if ($("#appealForm")) {
  $("#appealForm").onsubmit = async e => {
    e.preventDefault();
    const msg =$("#appealInput").value.trim();
    const sites = getSites();
    const site = sites[managedDomain];
    if (!msg || !site) return;
    $("#appealInput").value = "";

    const box = $("#appealChatBox");
    const uDiv = document.createElement("div");
    uDiv.className = "msg user";
    uDiv.textContent = msg;
    box.appendChild(uDiv);

    const aDiv = document.createElement("div");
    aDiv.className = "msg ai";
    aDiv.innerHTML = `<span class="shimmer">Inspecting website content neutrally...</span>`;
    box.appendChild(aDiv);
    box.scrollTop = box.scrollHeight;

    appealHistory.push(`Owner: ${msg}`);
    const siteContent = extractSiteReadableSummary(site).slice(0, 900);

    const judgePrompt = `You are Aether, an impartial neutral moderator reviewing a website age-rating appeal.
Rules:
1. Stay neutral and objective. Verify the owner's claim against the ACTUAL website content below.
2. NEVER allow Harmful content (scams, malware, phishing, gore, NSFW) into All, Kids, or Teens.
3. If the requested rating (All, Kids, Teens, or Adults) matches the actual website content, end your reply with [DECISION: <Rating>].
4. Otherwise decline neutrally, explain why based on the content, and end with [DECISION: KEEP].

Current Rating: ${site.rating || "All"}
${siteContent}

Appeal Chat:
${appealHistory.slice(-4).join("\n")}

Reply neutrally with your [DECISION: ...] tag:`;

    // 1. Primary: Run on ModelScope Web Worker (Zero HTTP 429)
    let reply = (await runModelScopeWorker(judgePrompt.slice(0, 1750)))?.trim() || "";

    // 2. Backup: Cloud endpoint only if ModelScope Worker hasn't finished syncing
    if (!reply) {
      const res = await queryAetherEndpoints({ prompt: judgePrompt, user: site.owner, tone: "Neutral" });
      reply = res?.reply?.trim() || "";
    }

    // 3. Deterministic neutral fallback if both are still loading
    if (!reply) {
      const scan = await classifySiteWithAether(site);
      const reqMatch = msg.match(/\b(all|kids|teens|adults)\b/i);
      const requested = reqMatch ? reqMatch[1].charAt(0).toUpperCase() + reqMatch[1].slice(1).toLowerCase() : null;
      if (scan.rating === "Harmful") {
        reply = `After inspecting sp://${site.domain}, I detected unsafe content (${scan.reason}). For network safety, this rating cannot be changed. [DECISION: KEEP]`;
      } else if (requested && (requested === scan.rating || requested === "Adults" || (requested === "Teens" && scan.rating !== "Adults"))) {
        reply = `I have reviewed the content of sp://${site.domain} (${scan.reason}) and confirmed it aligns with "${requested}". I have updated your site's rating. [DECISION: ${requested}]`;
      } else {
        reply = `Based on the visible content of sp://${site.domain} (${scan.reason}), the current rating of "${site.rating || "All"}" remains the most accurate fit. [DECISION: KEEP]`;
      }
    }

    const cats = ["All", "Kids", "Teens", "Adults", "Harmful", "KEEP"].join("|");
    const decisionMatch = reply.match(new RegExp("\\[DECISION:\\s*(" + cats + ")\\]", "i"));
    const cleanReply = reply.replace(/\[DECISION:[^\]]+\]/gi, "").trim();

    if (decisionMatch && decisionMatch[1].toUpperCase() !== "KEEP") {
      const newRating = decisionMatch[1].charAt(0).toUpperCase() + decisionMatch[1].slice(1).toLowerCase();
      site.rating = newRating;
      await saveSites(sites);
      if (("#studioCurrentRating")) {
        $("#studioCurrentRating").textContent = `Rating: ${newRating}`;
      }
    }

    appealHistory.push(`Aether: ${cleanReply}`);
    aDiv.textContent = cleanReply;
    box.scrollTop = box.scrollHeight;
  };
}

if ($("#studioClearChatBtn")) {
  $("#studioClearChatBtn").onclick = () => {
    studioChatHistory = [];
    if (("#studioMiniChat")) {
      $("#studioMiniChat").innerHTML = "";
    }
    initStudioMiniChat();
  };
}

if ($("#studioMiniForm")) {
  $("#studioMiniForm").onsubmit = async e => {
    e.preventDefault();
    const q = $("#studioMiniInput").value.trim();
    const site = getSites()[managedDomain];
    if (!q || !site) return;
    $("#studioMiniInput").value = "";

    const box = $("#studioMiniChat");
    const uDiv = document.createElement("div");
    uDiv.className = "msg user";
    uDiv.textContent = q;
    box.appendChild(uDiv);

    const aDiv = document.createElement("div");
    aDiv.className = "msg ai";
    aDiv.innerHTML = `<span class="shimmer">Coding with ModelScope Core...</span>`;
    box.appendChild(aDiv);
    box.scrollTop = box.scrollHeight;

    studioChatHistory.push(`User: ${q}`);
    const currentCode = $("#siteCodeEditor")?.value || "".slice(0, 1100);
    const ticks = "```";

    const studioPrompt = `Edit .sp file "${activePageKey}" on sp://${site.domain}.
Current Code:
${ticks}html
${currentCode}
${ticks}
Request: ${q}
Wrap complete updated HTML inside ${ticks}html ... ${ticks}.`;

    // 1. Primary: Run on ModelScope Web Worker (Zero HTTP 429)
    let reply = (await runModelScopeWorker(studioPrompt.slice(0, 1750)))?.trim() || "";

    // 2. Backup: Cloud endpoint only if ModelScope Worker hasn't finished syncing
    if (!reply) {
      const res = await queryAetherEndpoints({
        prompt: studioPrompt,
        user: getUserState().name,
        tone: "Helpful",
        memory: getMemoryContext()
      });
      reply = res?.reply?.trim() || "";
    }

    if (!reply) {
      reply = "ModelScope Core is still downloading in the background worker. Wait a few seconds and try again!";
    }

    studioChatHistory.push(`Aether: ${reply.slice(0, 400)}`);

    aDiv.innerHTML = "";
    renderFormattedText(aDiv, reply);

    const codeMatch = reply.match(new RegExp(ticks + "(?:html|css|js|javascript)?\\s*\\n([\\s\\S]*?)" + ticks, "i"));
    if (codeMatch && codeMatch[1]) {
      const extracted = codeMatch[1].trim();
      const applyBtn = document.createElement("button");
      applyBtn.type = "button";
      applyBtn.className = "primary";
      applyBtn.style.cssText = "margin-top:8px;font-size:12px;padding:5px 10px";
      applyBtn.textContent = "⚡ Apply Code to Editor";
      applyBtn.onclick = () => {
        $("#siteCodeEditor").value = extracted;
        injectPolyfillAndLoad(extracted, $("#siteLiveFrame"));
        applyBtn.textContent = "✅ Applied! (Click Save to publish)";
      };
      aDiv.appendChild(applyBtn);
    }

    box.scrollTop = box.scrollHeight;
  };
}

// ==========================================
// PART 6A/8: ADMIN PORTAL, EDU-HUB BRIDGE, BAN/UNBAN & BBC NEWS
// ==========================================
let sessionAdminSecret = "";

window.addEventListener("message", async e => {
  if (e.data?.type !== "sp-admin-check") return;
  if (e.source !== $("#spFrame")?.contentWindow) return;
  const res = await spWorkerCall({ action: "admin_check", adminSecret: String(e.data.code || "").trim() });
  $("#spFrame")?.contentWindow?.postMessage({ type: "sp-admin-result", ok: Boolean(res.ok && res.data?.ok) }, "*");
});

$("#adminLock").onsubmit = async e => {
  e.preventDefault();
  const entered = $("#adminPass").value.trim();
  const res = await spWorkerCall({ action: "admin_check", adminSecret: entered });
  if (res.ok && res.data?.ok) {
    adminUnlocked = true;
    sessionAdminSecret = entered;
    bannedOwners = res.data.banned || [];
    $("#adminLock").classList.add("hidden");
    $("#adminPanel").classList.remove("hidden");
    renderSites();
  } else {
    alert("Invalid passcode.");
  }
};

$("#adminSiteList").onclick = async e => {
  const sites = getSites();
  if (e.target.dataset.del) {
    delete sites[e.target.dataset.del];
    await saveSites(sites);
  }
  if (e.target.dataset.banOwner) {
    const owner = e.target.dataset.banOwner;
    const res = await spWorkerCall({ action: "ban_owner", adminSecret: sessionAdminSecret, owner });
    if (!res.ok) return alert("Ban failed on Worker.");
    bannedOwners = res.data.banned || bannedOwners;
    for (const [dom, s] of Object.entries(sites)) { if (s.owner === owner) delete sites[dom]; }
    await saveSites(sites);
  }
  if (e.target.dataset.unbanOwner) {
    const owner = e.target.dataset.unbanOwner;
    const res = await spWorkerCall({ action: "unban_owner", adminSecret: sessionAdminSecret, owner });
    if (!res.ok) return alert("Unban failed on Worker.");
    bannedOwners = res.data.banned || bannedOwners;
    renderSites();
  }
};

$("#adminSiteList").onchange = async e => {
  const dom = e.target.dataset.rateDomain;
  if (!dom) return;
  const sites = getSites();
  if (sites[dom]) {
    sites[dom].rating = e.target.value;
    await saveSites(sites);
    $("#adminAiStatus").textContent = `✨ Updated sp://${dom} to ${e.target.value}.`;
  }
};

if ($("#rescanAllBtn")) {
  $("#rescanAllBtn").onclick = async () => {
    const sites = getSites();
    const entries = Object.values(sites);
    if (!entries.length) return;
    $("#rescanAllBtn").disabled = true;
    $("#rescanAllBtn").textContent = "Reading & Scanning...";
    for (const s of entries) {
      const scan = await classifySiteWithAether(s);
      s.rating = scan.rating;
    }
    await saveSites(sites);
    $("#rescanAllBtn").disabled = false;
    $("#rescanAllBtn").textContent = "✨ Aether Re-Scan All Sites";
    alert(`Aether read and updated ${entries.length} site(s).`);
  };
}

if ($("#adminAiForm")) {
  $("#adminAiForm").onsubmit = async e => {
    e.preventDefault();
    const command = $("#adminAiInput").value.trim();
    if (!command) return;
    $("#adminAiInput").value = "";
    $("#adminAiStatus").textContent = "Aether thinking...";

    const sites = getSites();
    const res = await spWorkerCall({
      action: "admin_command",
      adminSecret: sessionAdminSecret,
      command,
      domains: Object.keys(sites)
    });

    const VALID_CMDS = new Set(["set_rating", "delete_site", "ban_owner", "unban_owner"]);
    let { cmd, domain, rating, owner, reply } = res.ok && res.data ? res.data : {};

    if (!VALID_CMDS.has(cmd)) {
      const domMatch = command.match(/([a-z0-9-]+\.sp)/i);
      const rateMatch = command.match(/\b(all|kids|teens|adults|harmful)\b/i);
      const ownerMatch = command.match(/\b(SP-[A-Z0-9]+)\b/i);

      if (/\b(delete|remove)\b/i.test(command) && domMatch) {
        cmd = "delete_site";
        domain = domMatch[1].toLowerCase();
      } else if (/\bunban\b/i.test(command) && ownerMatch) {
        cmd = "unban_owner";
        owner = ownerMatch[1].toUpperCase();
      } else if (/\bban\b/i.test(command) && ownerMatch) {
        cmd = "ban_owner";
        owner = ownerMatch[1].toUpperCase();
      } else if (domMatch && rateMatch) {
        cmd = "set_rating";
        domain = domMatch[1].toLowerCase();
        rating = rateMatch[1].charAt(0).toUpperCase() + rateMatch[1].slice(1).toLowerCase();
      }
    }

    const dom = String(domain || "").toLowerCase();

    if (cmd === "set_rating" && sites[dom] && ["Kids", "Teens", "Adults", "All", "Harmful"].includes(rating)) {
      sites[dom].rating = rating;
      await saveSites(sites);
      reply = `Set sp://${dom} to ${rating}.`;
    } else if (cmd === "delete_site" && sites[dom]) {
      delete sites[dom];
      await saveSites(sites);
      reply = `Deleted sp://${dom}.`;
    } else if (cmd === "ban_owner" && owner) {
      const banRes = await spWorkerCall({ action: "ban_owner", adminSecret: sessionAdminSecret, owner });
      bannedOwners = banRes.ok ? (banRes.data.banned || bannedOwners) : [...new Set([...bannedOwners, owner])];
      for (const [d, s] of Object.entries(sites)) { if (s.owner === owner) delete sites[d]; }
      await saveSites(sites);
      reply = `Banned owner ${owner} and removed their sites.`;
    } else if (cmd === "unban_owner" && owner) {
      const unbanRes = await spWorkerCall({ action: "unban_owner", adminSecret: sessionAdminSecret, owner });
      bannedOwners = unbanRes.ok ? (unbanRes.data.banned || bannedOwners) : bannedOwners.filter(x => x !== owner);
      renderSites();
      reply = `Unbanned owner ${owner}.`;
    } else {
      reply = reply || `Try: "Set edu-hub.sp to All", "Delete edu-hub.sp", or use the dropdown next to each site.`;
    }

    $("#adminAiStatus").textContent = "✨ Aether: " + reply;
  };
}

let latestNews = [];
let latestNewsCat = "";

async function loadNews(cat) {
  latestNewsCat = cat;
  $$("#newsCats .pill").forEach(b => b.classList.toggle("active", b.dataset.cat === cat));
  $("#newsStatus").textContent = "Fetching BBC RSS feed...";
  $("#newsGrid").innerHTML = "";
  const proto = "https" + "://";
  const rss = proto + ["feeds", "bbci", "co", "uk"].join(".") + "/news/" + cat + "/rss.xml";
  const api1 = proto + ["api", "rss2json", "com"].join(".") + "/v1/api.json?rss_url=" + encodeURIComponent(rss);
  const api2 = proto + ["corsproxy", "io"].join(".") + "/?" + encodeURIComponent(rss);
  try {
    const d = await (await fetch(api1)).json();
    if (d.status !== "ok") throw new Error("fail");
    renderArticles(d.items.map(i => ({ title: i.title, desc: i.description.replace(/<[^>]+>/g, ""), link: i.link })));
    $("#newsStatus").textContent = "Loaded " + d.items.length + " stories.";
  } catch {
    try {
      const xml = new DOMParser().parseFromString(await (await fetch(api2)).text(), "text/xml");
      const items = [...xml.querySelectorAll("item")].slice(0, 12).map(it => ({
        title: it.querySelector("title")?.textContent || "",
        desc: it.querySelector("description")?.textContent || "",
        link: it.querySelector("link")?.textContent || "#"
      }));
      renderArticles(items);
      $("#newsStatus").textContent = "Loaded " + items.length + " stories via fallback.";
    } catch {
      $("#newsStatus").textContent = "Could not fetch BBC News.";
    }
  }
}

function renderArticles(list) {
  latestNews = list.slice(0, 12);
  $("#newsGrid").innerHTML = list.map(a =>
    `<div class="card"><strong>${esc(a.title)}</strong><p class="status-text">${esc(a.desc.slice(0, 140))}...</p><a href="${esc(a.link)}" target="_blank" rel="noopener" class="accent-text" style="font-size:13px">Read on BBC →</a></div>`
  ).join("");
}

$("#newsCats").onclick = e => { if (e.target.dataset.cat) loadNews(e.target.dataset.cat); };

// ==========================================
// PART 6B/8: SUMMARY DRAWER, CANVAS RUNNER & FILE EXPORTS
// ==========================================
$("#summaryToggle").onclick = () => $("#summaryDrawer").classList.toggle("open");
$("#closeDrawerBtn").onclick = () => $("#summaryDrawer").classList.remove("open");

function getActivePageText() {
  const active = $(".view.active");
  if (active.id === "view-sp") {
    try { return $("#spFrame").contentDocument?.body?.innerText || "Sandboxed .sp page active."; }
    catch { return "Active .sp site: " + $("#omniInput").value; }
  }
  return active.innerText.replace(/\s+/g, " ").trim().slice(0, 1800);
}

$("#summarizePageBtn").onclick = () => {
  const sents = getActivePageText().split(/[.!?]\s+/).filter(Boolean).slice(0, 3).join(". ");
  const div = document.createElement("div");
  div.className = "msg ai";
  div.textContent = "Page Summary:\n" + (sents || "No readable text on this view.");
  $("#drawerChat").appendChild(div);
  $("#drawerChat").scrollTop = 99999;
};

$("#drawerForm").onsubmit = async e => {
  e.preventDefault();
  const q = $("#drawerInput").value.trim();
  if (!q) return;
  $("#drawerInput").value = "";
  const u = document.createElement("div"); u.className = "msg user"; u.textContent = q; $("#drawerChat").appendChild(u);
  const a = document.createElement("div"); a.className = "msg ai"; a.textContent = await generateReply("Page context: " + getActivePageText().slice(0, 600) + "\nQuestion: " + q);
  $("#drawerChat").appendChild(a);
  $("#drawerChat").scrollTop = 99999;
};

const SCENES = {
  particles: { mode: "particles", gravity: 0.15, count: 45, color: "#58a6ff", bounce: 0.85 },
  pong: { mode: "pong", ballSpeed: 4, paddleColor: "#00f5d4", ballColor: "#ff007f" },
  orbit: { mode: "orbit", planets: 5, speed: 0.02, starColor: "#ffb703" }
};

let simTimer = null;
function runCanvasScene(cfg) {
  clearInterval(simTimer);
  const c = $("#simCanvas"), ctx = c.getContext("2d"), W = c.width, H = c.height;
  if (cfg.mode === "pong") {
    let bx = W / 2, by = H / 2, vx = cfg.ballSpeed || 4, vy = 3, py = H / 2 - 30;
    c.onmousemove = e => { py = e.offsetY - 30; };
    simTimer = setInterval(() => {
      ctx.fillStyle = "#090d16"; ctx.fillRect(0, 0, W, H);
      bx += vx; by += vy;
      if (by < 8 || by > H - 8) vy *= -1;
      if (bx < 24 && by > py && by < py + 60) vx = Math.abs(vx);
      if (bx > W - 24) vx = -Math.abs(vx);
      if (bx < 0) { bx = W / 2; by = H / 2; }
      ctx.fillStyle = cfg.paddleColor || "#58a6ff"; ctx.fillRect(12, py, 8, 60); ctx.fillRect(W - 20, by - 30, 8, 60);
      ctx.fillStyle = cfg.ballColor || "#bc8cff"; ctx.beginPath(); ctx.arc(bx, by, 7, 0, 7); ctx.fill();
    }, 16);
  } else if (cfg.mode === "orbit") {
    let a = 0; const n = cfg.planets || 5;
    simTimer = setInterval(() => {
      ctx.fillStyle = "rgba(9,13,22,0.25)"; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = cfg.starColor || "#ffb703"; ctx.beginPath(); ctx.arc(W / 2, H / 2, 14, 0, 7); ctx.fill();
      a += cfg.speed || 0.02;
      for (let i = 1; i <= n; i++) {
        const r = i * 22, ang = a * (n - i + 1) * 0.4;
        ctx.fillStyle = "#58a6ff"; ctx.beginPath(); ctx.arc(W / 2 + Math.cos(ang) * r, H / 2 + Math.sin(ang) * r, 4, 0, 7); ctx.fill();
      }
    }, 16);
  } else {
    const pts = Array.from({ length: cfg.count || 40 }, () => ({ x: Math.random() * W, y: Math.random() * H / 2, vx: (Math.random() - 0.5) * 4, vy: Math.random() * 2 }));
    simTimer = setInterval(() => {
      ctx.fillStyle = "#090d16"; ctx.fillRect(0, 0, W, H); ctx.fillStyle = cfg.color || "#58a6ff";
      pts.forEach(p => {
        p.vy += cfg.gravity ?? 0.15; p.x += p.vx; p.y += p.vy;
        if (p.y > H - 5) { p.y = H - 5; p.vy *= -(cfg.bounce ?? 0.85); }
        if (p.x < 5 || p.x > W - 5) p.vx *= -1;
        ctx.beginPath(); ctx.arc(p.x, p.y, 4, 0, 7); ctx.fill();
      });
    }, 16);
  }
}

function executeCanvasCode(rawCode) {
  const trimmed = rawCode.trim();
  let previewFrame = $("#liveCodePreview");
  if (trimmed.startsWith("{")) {
    if (previewFrame) previewFrame.classList.add("hidden");
    $("#simCanvas").classList.remove("hidden");
    runCanvasScene(JSON.parse(trimmed));
    return;
  }
  clearInterval(simTimer);
  $("#simCanvas").classList.add("hidden");
  if (!previewFrame) {
    previewFrame = document.createElement("iframe");
    previewFrame.id = "liveCodePreview";
    previewFrame.sandbox = "allow-scripts allow-forms";
    previewFrame.style.cssText = "width:100%;height:260px;border:1px solid var(--border);border-radius:8px;background:#fff";
    $("#simCanvas").after(previewFrame);
  }
  previewFrame.classList.remove("hidden");
  if (trimmed.startsWith("<")) { previewFrame.srcdoc = trimmed; return; }
  const doc = document.implementation.createHTMLDocument("Preview");
  doc.body.style.cssText = "margin:0;background:#090d16;color:#fff;font-family:sans-serif";
  const sc = doc.createElement("script"); sc.textContent = trimmed; doc.body.appendChild(sc);
  previewFrame.srcdoc = "<!DOCTYPE html>" + doc.documentElement.outerHTML;
}

$("#toggleCanvasBtn").onclick = () => { $("#builderBox").classList.toggle("open"); if (!$("#codeEditor").value) { $("#codeEditor").value = JSON.stringify(SCENES.particles, null, 2); executeCanvasCode($("#codeEditor").value); } };
$("#loadPresetBtn").onclick = () => { $("#codeEditor").value = JSON.stringify(SCENES[$("#presetScene").value], null, 2); executeCanvasCode($("#codeEditor").value); };
$("#runCodeBtn").onclick = () => { try { executeCanvasCode($("#codeEditor").value); } catch { alert("Could not run code. Check syntax."); } };

function renderDownloadLinks(content, baseName = "aether-export") {
  const row = $("#dlRow");
  row.innerHTML = "";
  [["html","text/html"],["css","text/css"],["js","application/javascript"],["py","text/x-python"],["json","application/json"],["csv","text/csv"],["xml","application/xml"],["svg","image/svg+xml"],["md","text/markdown"],["txt","text/plain"]].forEach(([ext, mime]) => {
    const a = document.createElement("a"); a.textContent = "." + ext; a.className = "badge dl-link";
    a.onclick = () => { const u = URL.createObjectURL(new Blob([content], { type: mime + ";charset=utf-8" })), tmp = document.createElement("a"); tmp.href = u; tmp.download = baseName + "." + ext; tmp.click(); setTimeout(() => URL.revokeObjectURL(u), 1000); };
    row.appendChild(a);
  });
  const pngBtn = document.createElement("a"); pngBtn.textContent = ".png (Canvas)"; pngBtn.className = "badge dl-link";
  pngBtn.onclick = () => $("#simCanvas").toBlob(blob => { if (!blob) return; const u = URL.createObjectURL(blob), tmp = document.createElement("a"); tmp.href = u; tmp.download = baseName + ".png"; tmp.click(); setTimeout(() => URL.revokeObjectURL(u), 1000); }, "image/png");
  row.appendChild(pngBtn);
}
renderDownloadLinks(JSON.stringify(SCENES.particles, null, 2));
// ==========================================
// PART 7A/8: PROFILE, AGE GROUP FILTER, SAFETY SHIELD & SMART MEMORY
// ==========================================
const HARMFUL_RATINGS = new Set(["Harmful", "Blocked", "Unsafe"]);

const ALLOWED_RATINGS = {
  All: new Set(["All"]),
  Kids: new Set(["Kids", "All"]),
  Teens: new Set(["Kids", "Teens", "All"]),
  Adults: new Set(["Kids", "Teens", "Adults", "All"])
};

let stopFlag = false;
let activeAbort = null;
let previewTestMode = null;
let cloudCooldownUntil = 0;
const yieldToUI = () => new Promise(r => setTimeout(r, 0));
const normalizeFilterMode = mode => Object.hasOwn(ALLOWED_RATINGS, mode) ? mode : "All";

async function queryAetherEndpoints(payload) {
  if (Date.now() < cloudCooldownUntil) return null;
  try {
    activeAbort = new AbortController();
    const res = await fetch(WORKER_DIRECT, {
      method: payload ? "POST" : "GET",
      body: payload ? JSON.stringify(payload) : undefined,
      signal: activeAbort.signal
    });
    if (res.status === 429) {
      cloudCooldownUntil = Date.now() + 60000;
      return null;
    }
    if (res.ok) {
      const data = await res.json();
      if (data.reply && !/^Cloud Model Notice:/i.test(data.reply.trim())) return data;
      if (data.status && !payload) return data;
    }
  } catch (err) {
    if (err.name === "AbortError") return { reply: "Generation stopped." };
  } finally {
    activeAbort = null;
  }
  return null;
}

function getUserState() {
  const raw = JSON.parse(localStorage.getItem("aether_profile") || "null");
  return {
    name: raw?.name || "Guest",
    tone: raw?.tone || "Balanced",
    filterMode: normalizeFilterMode(raw?.filterMode),
    smartMemory: raw?.smartMemory ?? true,
    autoSpeak: raw?.autoSpeak ?? false,
    memories: Array.isArray(raw?.memories) ? raw.memories : []
  };
}

// Protects ALL age groups (All, Kids, Teens, AND Adults) from harmful websites
function canShowSite(site, mode = getUserState().filterMode) {
  const rating = String(site?.rating || "All");
  if (HARMFUL_RATINGS.has(rating)) return false;
  return ALLOWED_RATINGS[normalizeFilterMode(mode)].has(rating);
}

function saveUserState(state) {
  localStorage.setItem("aether_profile", JSON.stringify({ ...state, filterMode: normalizeFilterMode(state.filterMode) }));
  syncProfileUI();
}

function renderAgeGroupTest(modeToTest) {
  const box = $("#ageTestResults");
  if (!box) return;
  const activeTest = normalizeFilterMode(modeToTest || getUserState().filterMode);

  $$("#ageTestBtns button").forEach(btn => {
    btn.classList.toggle("primary", btn.dataset.testMode === activeTest);
  });

  const realSites = Object.values(getSites());
  const sampleSites = [
    { domain: "family-portal.sp", rating: "All", isSample: true },
    { domain: "kids-math.sp", rating: "Kids", isSample: true },
    { domain: "teen-forum.sp", rating: "Teens", isSample: true },
    { domain: "adult-finance.sp", rating: "Adults", isSample: true },
    { domain: "phishing-scam.sp", rating: "Harmful", isSample: true }
  ];

  const combined = [...realSites, ...sampleSites];
  box.innerHTML =
    `<div class="status-text" style="margin-bottom:4px">Simulating <strong>${esc(activeTest)}</strong> mode:</div>` +
    combined.map(s => {
      const rating = s.rating || "All";
      const isHarmful = HARMFUL_RATINGS.has(rating);
      const allowed = canShowSite(s, activeTest);
      const badge = isHarmful
        ? "🛡️ Blocked (Harmful — Protected in ALL modes)"
        : allowed
          ? `✅ Allowed (${esc(rating)})`
          : `🚫 Blocked (${esc(rating)} only)`;
      const tag = s.isSample ? ` <span class="status-text">[Sample]</span>` : "";
      return `<div>${badge}: <strong>sp://${esc(s.domain)}</strong>${tag}</div>`;
    }).join("");
}

function syncProfileUI() {
  const st = getUserState();
  if ($("#accountSettingsBtn")) $("#accountSettingsBtn").textContent = `👤 ${st.name} • ⚙️`;
  if ($("#accStatus")) $("#accStatus").textContent = `Signed in as ${st.name} (${st.memories.length} memories saved)`;
  if ($("#toneSelect")) $("#toneSelect").value = st.tone;
  if ($("#filterModeSelect")) $("#filterModeSelect").value = st.filterMode;
  $$('input[name="filterMode"]').forEach(r => { r.checked = r.value === st.filterMode; });
  if ($("#smartMemToggle")) $("#smartMemToggle").checked = st.smartMemory;
  if ($("#autoSpeakToggle")) $("#autoSpeakToggle").checked = st.autoSpeak;

  const list = $("#memoryList");
  if (list) {
    list.innerHTML = st.memories.length
      ? st.memories.map((m, idx) => `<div class="admin-item" style="font-size:12px"><span>• ${esc(m)}</span><button data-mem-del="${idx}" style="padding:2px 6px;font-size:11px">×</button></div>`).join("")
      : `<span class="status-text">No memories saved yet.</span>`;
  }

  renderAgeGroupTest(previewTestMode || st.filterMode);
}

const getMemoryContext = () => {
  const st = getUserState();
  return st.smartMemory && st.memories.length ? st.memories.map(m => "- " + m).join("\n") : "";
};

function captureSmartMemory(userPrompt) {
  const st = getUserState();
  if (!st.smartMemory) return;
  const match = userPrompt.match(/(?:remember that|remember|my name is|i prefer|i like)\s+(.+)/i);
  const fact = match?.at(1)?.replace(/[.!?]+$/, "").trim();
  if (fact && fact.length > 2 && fact.length < 140 && !st.memories.includes(fact)) {
    st.memories.push(fact);
    saveUserState(st);
  }
}

$("#accountSettingsBtn").onclick = () => {
  previewTestMode = null;
  syncProfileUI();
  $("#settingsModal").classList.remove("hidden");
};
$("#closeSettingsBtn").onclick = () => $("#settingsModal").classList.add("hidden");
$("#accountForm").onsubmit = e => { e.preventDefault(); const name = $("#accNameInput").value.trim(); if (!name) return; const st = getUserState(); st.name = name; $("#accNameInput").value = ""; saveUserState(st); };
$("#toneSelect").onchange = e => { const st = getUserState(); st.tone = e.target.value; saveUserState(st); };

async function applyFilterMode(nextMode) {
  const clean = normalizeFilterMode(nextMode);
  previewTestMode = clean;
  const st = getUserState();
  st.filterMode = clean;
  saveUserState(st);
  renderSites();
  runSearch($("#searchQuery")?.value || "");
}

if ($("#filterModeSelect")) $("#filterModeSelect").onchange = e => applyFilterMode(e.target.value);
if ($("#filterModeRadios")) $("#filterModeRadios").onchange = e => { if (e.target.name === "filterMode") applyFilterMode(e.target.value); };

if ($("#ageTestBtns")) {
  $("#ageTestBtns").onclick = e => {
    const mode = e.target.dataset.testMode;
    if (!mode) return;
    previewTestMode = mode;
    renderAgeGroupTest(previewTestMode);
  };
}

$("#smartMemToggle").onchange = e => { const st = getUserState(); st.smartMemory = e.target.checked; saveUserState(st); };
$("#autoSpeakToggle").onchange = e => { const st = getUserState(); st.autoSpeak = e.target.checked; if (typeof voiceMode !== "undefined") voiceMode = st.autoSpeak; saveUserState(st); };
$("#addMemForm").onsubmit = e => { e.preventDefault(); const val = $("#newMemInput").value.trim(); if (!val) return; const st = getUserState(); st.memories.push(val); $("#newMemInput").value = ""; saveUserState(st); };
$("#memoryList").onclick = e => { if (e.target.dataset.memDel !== undefined) { const st = getUserState(); st.memories.splice(Number(e.target.dataset.memDel), 1); saveUserState(st); } };
$("#clearMemBtn").onclick = () => { const st = getUserState(); st.memories = []; saveUserState(st); };
syncProfileUI();
// ==========================================
// MULTI-ACCOUNT PROFILES & FULL BROWSER CUSTOMISATION STUDIO
// ==========================================
const getSavedAccounts = () => {
  const map = JSON.parse(localStorage.getItem("searcher_accounts") || "{}");
  if (!map["Guest"]) {
    map["Guest"] = {
      name: "Guest",
      tone: "Balanced",
      filterMode: "All",
      theme: localStorage.getItem("sp_theme") || "midnight",
      accent: "#38bdf8",
      font: "system-ui, -apple-system, sans-serif",
      scale: 100,
      showBookmarks: true,
      compactTabs: false,
      smartMemory: true,
      autoSpeak: false,
      memories: []
    };
    localStorage.setItem("searcher_accounts", JSON.stringify(map));
  }
  return map;
};

const saveSavedAccounts = map => localStorage.setItem("searcher_accounts", JSON.stringify(map));

function applyBrowserCustomisation(acct) {
  if (!acct) return;
  const theme = acct.theme || "midnight";
  document.documentElement.dataset.theme = theme;
  localStorage.setItem("sp_theme", theme);
  if ($("#themeSelect")) $("#themeSelect").value = theme;
  if ($("#custThemeSelect")) $("#custThemeSelect").value = theme;

  if (acct.accent) {
    document.documentElement.style.setProperty("--accent", acct.accent);
    if ($("#customAccentPicker")) $("#customAccentPicker").value = acct.accent;
  }

  document.body.style.fontFamily = acct.font || "system-ui, -apple-system, sans-serif";
  if ($("#custFontSelect")) $("#custFontSelect").value = acct.font || "system-ui, -apple-system, sans-serif";

  const scale = Number(acct.scale || 100);
  document.documentElement.style.fontSize = scale + "%";
  if ($("#custFontScale")) $("#custFontScale").value = scale;
  if ($("#fontScaleLabel")) $("#fontScaleLabel").textContent = scale + "%";

  const showBm = acct.showBookmarks !== false;
  if ($("#bookmarksBar")) $("#bookmarksBar").style.display = showBm ? "flex" : "none";
  if ($("#toggleBookmarksBarCheck")) $("#toggleBookmarksBarCheck").checked = showBm;

  const compact = Boolean(acct.compactTabs);
  if ($("#tabbar")) $("#tabbar").style.padding = compact ? "2px 6px" : "";
  if ($("#toggleCompactTabsCheck")) $("#toggleCompactTabsCheck").checked = compact;
}

function switchActiveAccount(name) {
  const accounts = getSavedAccounts();
  const target = accounts[name] || accounts["Guest"];
  saveUserState({
    name: target.name,
    tone: target.tone || "Balanced",
    filterMode: normalizeFilterMode(target.filterMode),
    smartMemory: target.smartMemory ?? true,
    autoSpeak: target.autoSpeak ?? false,
    memories: Array.isArray(target.memories) ? target.memories : []
  });
  applyBrowserCustomisation(target);
  renderSites();
  renderAccountsStudio();
  if (typeof switchChatSession === "function") {
    const sessions = loadChatSessions();
    if (sessions.length) switchChatSession(sessions[0].id);
    else { draftChat = createDraftSession(); switchChatSession(draftChat.id); }
  }
}

function updateCurrentAccountPref(patch) {
  const st = getUserState();
  const accounts = getSavedAccounts();
  const cur = accounts[st.name] || { ...st };
  accounts[st.name] = { ...cur, ...st, ...patch };
  saveSavedAccounts(accounts);
  applyBrowserCustomisation(accounts[st.name]);
  renderAccountsStudio();
}

function renderAccountsStudio() {
  const grid = $("#savedAccountsGrid");
  if (!grid) return;
  const accounts = getSavedAccounts();
  const activeName = getUserState().name;
  if ($("#activeProfileBadge")) $("#activeProfileBadge").textContent = `Active: ${activeName}`;

  grid.innerHTML = Object.values(accounts).map(a => {
    const isCur = a.name === activeName;
    return `<div class="card" style="border-color:${isCur ? "var(--accent)" : "var(--border)"}">
      <div class="row between">
        <strong>👤 ${esc(a.name)}</strong>
        <span class="badge">${esc(a.filterMode || "All")}</span>
      </div>
      <p class="status-text">Theme: ${esc(a.theme || "midnight")} • Memories: ${(a.memories || []).length}</p>
      <div class="row">
        <button type="button" class="${isCur ? "primary" : ""}" data-switch-acct="${esc(a.name)}">${isCur ? "✓ Active" : "Switch"}</button>
        ${a.name !== "Guest" ? `<button type="button" class="del-btn" data-del-acct="${esc(a.name)}">Delete</button>` : ""}
      </div>
    </div>`;
  }).join("");
}

if ($("#savedAccountsGrid")) {
  $("#savedAccountsGrid").onclick = e => {
    if (e.target.dataset.switchAcct) switchActiveAccount(e.target.dataset.switchAcct);
    if (e.target.dataset.delAcct) {
      const targetName = e.target.dataset.delAcct;
      if (!confirm(`Delete profile "${targetName}"?`)) return;
      const accounts = getSavedAccounts();
      delete accounts[targetName];
      saveSavedAccounts(accounts);
      if (getUserState().name === targetName) switchActiveAccount("Guest");
      else renderAccountsStudio();
    }
  };
}

if ($("#createProfileForm")) {
  $("#createProfileForm").onsubmit = e => {
    e.preventDefault();
    const rawName = $("#newProfileName").value.trim();
    if (!rawName) return;
    const role = $("#newProfileRole")?.value || "All";
    const accounts = getSavedAccounts();
    accounts[rawName] = {
      name: rawName,
      tone: "Balanced",
      filterMode: role,
      theme: "midnight",
      accent: "#38bdf8",
      font: "system-ui, -apple-system, sans-serif",
      scale: 100,
      showBookmarks: true,
      compactTabs: false,
      smartMemory: true,
      autoSpeak: false,
      memories: []
    };
    saveSavedAccounts(accounts);
    $("#newProfileName").value = "";
    switchActiveAccount(rawName);
  };
}

if ($("#custThemeSelect")) $("#custThemeSelect").onchange = e => updateCurrentAccountPref({ theme: e.target.value });
if ($("#accentSwatches")) {
  $("#accentSwatches").onclick = e => { if (e.target.dataset.accent) updateCurrentAccountPref({ accent: e.target.dataset.accent }); };
}
if ($("#customAccentPicker")) $("#customAccentPicker").oninput = e => updateCurrentAccountPref({ accent: e.target.value });
if ($("#custFontSelect")) $("#custFontSelect").onchange = e => updateCurrentAccountPref({ font: e.target.value });
if ($("#custFontScale")) $("#custFontScale").oninput = e => updateCurrentAccountPref({ scale: Number(e.target.value) });
if ($("#toggleBookmarksBarCheck")) $("#toggleBookmarksBarCheck").onchange = e => updateCurrentAccountPref({ showBookmarks: e.target.checked });
if ($("#toggleCompactTabsCheck")) $("#toggleCompactTabsCheck").onchange = e => updateCurrentAccountPref({ compactTabs: e.target.checked });

if ($("#resetCustomBtn")) {
  $("#resetCustomBtn").onclick = () => {
    updateCurrentAccountPref({
      theme: "midnight",
      accent: "#38bdf8",
      font: "system-ui, -apple-system, sans-serif",
      scale: 100,
      showBookmarks: true,
      compactTabs: false
    });
  };
}

// Boot active account customisations
const bootAccounts = getSavedAccounts();
applyBrowserCustomisation(bootAccounts[getUserState().name] || bootAccounts["Guest"]);
renderAccountsStudio();

// ==========================================
// PART 7B/8: MARKDOWN & IN-CHAT FILE CARDS
// ==========================================
const formatInlineMarkdown = raw =>
  esc(raw)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/(^|[^*])\*([^*]+?)\*(?!\*)/g, "$1<em>$2</em>")
    .replace(/`([^`]+?)`/g, "<code style='background:var(--bg2);padding:1px 5px;border-radius:4px;font-family:monospace;font-size:12px'>$1</code>");

function renderFormattedText(parent, text) {
  const lines = text.split("\n");
  for (let i = 0; i < lines.length; ) {
    const line = lines.at(i);
    if (line.includes("|") && i + 1 < lines.length && /^\s*\|?[\s:-]+\|[\s|:-]*$/.test(lines.at(i + 1))) {
      const parseRow = r => r.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map(c => c.trim());
      const table = document.createElement("table");
      table.style.cssText = "width:100%;border-collapse:collapse;margin:8px 0;font-size:13px;background:var(--bg2);border-radius:8px;overflow:hidden";
      table.innerHTML = `<thead><tr>${parseRow(line).map(h => `<th style="text-align:left;padding:6px 10px;border-bottom:1px solid var(--border);background:var(--bg3);font-weight:600">${formatInlineMarkdown(h)}</th>`).join("")}</tr></thead>`;
      const tbody = document.createElement("tbody");
      for (i += 2; i < lines.length && lines.at(i).includes("|") && lines.at(i).trim() !== ""; i++) {
        const tr = document.createElement("tr");
        tr.innerHTML = parseRow(lines.at(i)).map(c => `<td style="padding:6px 10px;border-bottom:1px solid var(--border)">${formatInlineMarkdown(c)}</td>`).join("");
        tbody.appendChild(tr);
      }
      table.appendChild(tbody);
      parent.appendChild(table);
      continue;
    }
    const hm = line.match(/^(#{1,3})\s+(.+)/);
    const bm = line.match(/^\s*[-*]\s+(.+)/);
    const el = document.createElement("div");
    if (hm) { el.style.cssText = "font-weight:700;margin:6px 0 2px;font-size:" + (hm.at(1).length === 1 ? "16px" : "14px"); el.innerHTML = formatInlineMarkdown(hm.at(2)); }
    else if (bm) { el.style.cssText = "padding-left:12px;margin:2px 0"; el.innerHTML = "• " + formatInlineMarkdown(bm.at(1)); }
    else if (line.trim() === "") el.style.height = "6px";
    else el.innerHTML = formatInlineMarkdown(line);
    parent.appendChild(el);
    i++;
  }
}

const LANG_EXT_MAP = { py: "py", python: "py", js: "js", javascript: "js", mjs: "js", ts: "ts", typescript: "ts", jsx: "jsx", tsx: "tsx", html: "html", htm: "html", css: "css", scss: "scss", json: "json", yaml: "yaml", yml: "yaml", toml: "toml", sql: "sql", sh: "sh", bash: "sh", zsh: "sh", ps1: "ps1", powershell: "ps1", c: "c", h: "h", cpp: "cpp", cc: "cpp", cxx: "cpp", cs: "cs", csharp: "cs", java: "java", kt: "kt", kotlin: "kt", go: "go", golang: "go", rs: "rs", rust: "rs", rb: "rb", ruby: "rb", php: "php", swift: "swift", dart: "dart", lua: "lua", r: "r", zig: "zig", svg: "svg", xml: "xml", csv: "csv", md: "md" };

function guessExtension(code, hint = "") {
  const tag = hint.trim().toLowerCase().replace(/[^a-z0-9+#-]/g, "");
  if (tag === "c++") return "cpp";
  if (tag === "c#") return "cs";
  if (LANG_EXT_MAP[tag]) return LANG_EXT_MAP[tag];
  const c = code.trim();
  if (/^<!doctype|^<html/i.test(c)) return "html";
  if (/^<svg/i.test(c)) return "svg";
  if (/^\{[^]*\}$/.test(c)) return "json";
  if (/\bfn\s+main\s*\(/.test(c)) return "rs";
  if (/^package\s+main\b/m.test(c)) return "go";
  if (/#include\s*<iostream>/.test(c)) return "cpp";
  if (/#include\s*<stdio\.h>/.test(c)) return "c";
  if (/^(import |from \S+ import |def )/m.test(c)) return "py";
  return "txt";
}

function buildInChatFileCard(parent, fileName, code) {
  const row = document.createElement("div");
  row.style.cssText = "display:flex;align-items:center;gap:6px;margin-top:8px;flex-wrap:wrap";
  const dlBtn = document.createElement("button"); dlBtn.type = "button"; dlBtn.textContent = "⬇ Download " + fileName; dlBtn.className = "primary"; dlBtn.style.cssText = "font-size:12px;padding:6px 12px";
  dlBtn.onclick = () => { const url = URL.createObjectURL(new Blob([code], { type: "text/plain;charset=utf-8" })), a = document.createElement("a"); a.href = url; a.download = fileName; a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000); };
  const copyBtn = document.createElement("button"); copyBtn.type = "button"; copyBtn.textContent = "Copy"; copyBtn.style.cssText = "font-size:12px;padding:6px 10px";
  copyBtn.onclick = () => { navigator.clipboard.writeText(code); copyBtn.textContent = "Copied!"; setTimeout(() => (copyBtn.textContent = "Copy"), 1500); };
  row.append(dlBtn, copyBtn); parent.appendChild(row);
  renderDownloadLinks(code, fileName.replace(/\.[^.]+$/, ""));
}

const looksLikeRawCode = t => t.trim().split("\n").length >= 3 && /^(<!doctype|<html|<svg|function\s+\w+|const\s+\w+\s*=|let\s+\w+\s*=|class\s+\w+|def\s+\w+|import\s+\w+|from\s+\S+\s+import|#include\s*<|package\s+\w+|fn\s+\w+|SELECT\s+|CREATE\s+TABLE)/im.test(t);

function renderRichMessage(container, rawText, hintPrompt = "") {
  container.innerHTML = "";
  const fileRegex = new RegExp("<file\\s+name=[\"']([^\"']+)[\"']\\s*>([^]*?)(?:</file>|$)", "gi");
  let lastIndex = 0, match, foundFiles = 0;
  while ((match = fileRegex.exec(rawText)) !== null) {
    foundFiles++;
    const before = rawText.slice(lastIndex, match.index).trim();
    if (before) renderFormattedText(container, before);
    buildInChatFileCard(container, match[1].trim(), match[2].trim());
    lastIndex = fileRegex.lastIndex;
  }
  const remaining = rawText.slice(lastIndex).trim();
  if (!remaining) return;
  if (foundFiles > 0) return renderFormattedText(container, remaining);

  const fenceRegex = new RegExp("```([a-z0-9+#-]*)[ \\t]*\\n([^]*?)(?:```|$)", "gi");
  let pos = 0, fm, fileNum = 0;
  while ((fm = fenceRegex.exec(remaining)) !== null) {
    const before = remaining.slice(pos, fm.index).trim();
    if (before) renderFormattedText(container, before);
    fileNum++;
    const codeBody = (fm[2] || "").replace(/\r/g, "").trim();
    const ext = guessExtension(codeBody, fm[1] || hintPrompt);
    buildInChatFileCard(container, fileNum === 1 ? `aether-build.${ext}` : `aether-build-${fileNum}.${ext}`, codeBody);
    pos = fenceRegex.lastIndex;
  }
  if (fileNum > 0) { const tail = remaining.slice(pos).trim(); if (tail) renderFormattedText(container, tail); return; }
  if (looksLikeRawCode(remaining)) return buildInChatFileCard(container, `aether-build.${guessExtension(remaining, hintPrompt)}`, remaining);
  renderFormattedText(container, remaining);
}
// ==========================================
// PART 8A/8: NEURAL CORE WORKER, CONVERSATION & .SP NETWORK CONTROL
// ==========================================
let neuralReady = false;

const localWorkerCode = `
let pipe = null;
self.onmessage = async e => {
  const { type, prompt } = e.data;
  if (type === "init" || (type === "run" && !pipe)) {
    try {
      const proto = "https" + "://";
      const T = await import(proto + ["esm", "sh"].join(".") + "/@huggingface/transformers@3.4.0");
      T.env.allowLocalModels = false;
      T.env.allowRemoteModels = true;
      T.env.useBrowserCache = true;
      T.env.remoteHost = proto + ["www", "modelscope", "cn"].join(".") + "/";
      T.env.remotePathTemplate = "models/{model}/resolve/{revision}/";
      if (T.env.backends?.onnx?.wasm) {
        T.env.backends.onnx.wasm.proxy = false;
        T.env.backends.onnx.wasm.numThreads = 1;
      }
      pipe = await T.pipeline("text-generation", "onnx-community/Qwen2.5-0.5B-Instruct", {
        dtype: "q4",
        device: "wasm",
        progress_callback: p => { if (p && typeof p.progress === "number") self.postMessage({ type: "progress", progress: Math.round(p.progress) }); }
      });
      self.postMessage({ type: "ready" });
    } catch (err) {
      self.postMessage({ type: "error", error: String(err) });
      return;
    }
  }
  if (type === "run" && pipe) {
    let out = null;
    try {
      out = await pipe([{ role: "user", content: prompt }], { max_new_tokens: 220, do_sample: false, use_cache: false });
      const gen = out?.[0]?.generated_text;
      self.postMessage({ type: "done", reply: Array.isArray(gen) ? (gen.at(-1)?.content || "") : String(gen || "") });
    } catch (err) {
      self.postMessage({ type: "error", error: String(err) });
    } finally {
      if (out && typeof out.dispose === "function") out.dispose();
    }
  }
};
`;

const neuralWorker = new Worker(URL.createObjectURL(new Blob([localWorkerCode], { type: "application/javascript" })), { type: "module" });

function runModelScopeWorker(prompt, timeoutMs = 15000) {
  return new Promise(resolve => {
    let settled = false;
    const finish = val => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      neuralWorker.removeEventListener("message", onMsg);
      resolve(val);
    };
    const timer = setTimeout(() => finish(""), timeoutMs);
    const onMsg = ev => {
      if (ev.data.type === "progress" && $("#neuralStatus")) {
        $("#neuralStatus").textContent = `Syncing Aether Neural Core... ${ev.data.progress}%`;
      } else if (ev.data.type === "ready") {
        neuralReady = true;
      } else if (ev.data.type === "done") {
        neuralReady = true;
        finish(ev.data.reply);
      } else if (ev.data.type === "error") {
        finish("");
      }
    };
    neuralWorker.addEventListener("message", onMsg);
    neuralWorker.postMessage({ type: "run", prompt });
  });
}

$("#syncNeuralBtn").onclick = async () => {
  const st = $("#neuralStatus"), btn = $("#syncNeuralBtn");
  btn.disabled = true;
  st.textContent = "Syncing Aether Neural Core...";
  const onSync = ev => {
    if (ev.data.type === "progress") st.textContent = `Syncing Aether Neural Core... ${ev.data.progress}%`;
    if (ev.data.type === "ready") {
      neuralReady = true;
      st.textContent = "Aether Neural Core Active • S.P Devs & S.K.S Devs";
      btn.disabled = false;
      neuralWorker.removeEventListener("message", onSync);
    }
    if (ev.data.type === "error") {
      st.textContent = "Fallback Cloud / Local Canvas Ready";
      btn.disabled = false;
      neuralWorker.removeEventListener("message", onSync);
    }
  };
  neuralWorker.addEventListener("message", onSync);
  neuralWorker.postMessage({ type: "init" });
};

async function getNewsContext(prompt) {
  if (!/\b(news|headlines?|bbc|breaking|today|latest|happened|world|tech|business|science|australia)\b/i.test(prompt)) return "";
  const cat = /tech/i.test(prompt) ? "technology" : /business/i.test(prompt) ? "business" : /science/i.test(prompt) ? "science_and_environment" : "world";
  if (!latestNews.length || latestNewsCat !== cat) await Promise.race([loadNews(cat), new Promise(r => setTimeout(r, 3500))]);
  return latestNews.length ? `BBC News (${cat}):\n${latestNews.slice(0, 6).map(a => `- ${a.title}`).join("\n")}\n\n` : "";
}

async function generateReply(prompt) {
  const codeHint = /\b(code|script|program|function|class|write|build|make|create|give|show|html|css|json|sql|xml|yaml|svg|markdown)\b/i.test(prompt)
    ? '\n\nWhen writing code, markup, styles, or data in any language, wrap each file in <file name="filename.ext">...</file>.'
    : "";

  const newsHint = await getNewsContext(prompt);
  const profile = getUserState();

  const activeSess = loadChatSessions().find(s => s.id === activeChatId);
  const recentMsgs = activeSess?.messages?.slice(-4) || [];
  const convoHistory = recentMsgs.length
    ? "Recent Chat:\n" + recentMsgs.map(m => `${m.role === "user" ? profile.name : "Aether"}: ${m.text.slice(0, 300)}`).join("\n") + "\n\n"
    : "";

  const allSites = Object.values(getSites());
  const networkSnapshot = allSites.length
    ? "Registered .sp Sites & Owner IDs: " + allSites.map(s => `sp://${s.domain} [Owner ID: ${s.owner}, Rating: ${s.rating || "All"}]`).join(", ") + "\n\n"
    : "";

  const domMatch = prompt.match(/([a-z0-9-]+\.sp)/i);
  const mentionedDom = domMatch ? domMatch[1].toLowerCase() : null;
  const inspectedSiteText = mentionedDom && getSites()[mentionedDom]
    ? `Inspected Content of sp://${mentionedDom}:\n${extractSiteReadableSummary(getSites()[mentionedDom]).slice(0, 1200)}\n\n`
    : "";

  const adminCapability = adminUnlocked
    ? `Admin Active: To change a .sp site's rating (All, Kids, Teens, Adults, Harmful), include [SP_SET_RATING: domain.sp = Rating].\n\n`
    : "";

  const memText = getMemoryContext();
  const memBlock = memText ? `User Notes:\n${memText}\n\n` : "";
  const compactPrompt = `${memBlock}${newsHint}${networkSnapshot}${inspectedSiteText}${adminCapability}${convoHistory}${profile.name}: ${prompt}${codeHint}`.slice(0, 1800);

  // 1. Primary: Run inside user's browser via Aether Neural Core (Zero HTTP 429)
  let reply = (await runModelScopeWorker(compactPrompt, neuralReady ? 20000 : 8000))?.trim() || "";

  // 2. Backup: Fall back to Cloud Edge only if Neural Core is still loading
  if (!reply) {
    const data = await queryAetherEndpoints({
      prompt: compactPrompt,
      user: profile.name,
      tone: profile.tone,
      memory: memText
    });
    reply = data?.reply?.trim() || "";
  }

  // Execute any .sp rating change tag Aether decided on (when Admin is unlocked)
  if (reply && adminUnlocked) {
    const actionRegex = /\[SP_SET_RATING:\s*([a-z0-9.-]+\.sp)\s*=\s*(All|Kids|Teens|Adults|Harmful)\]/gi;
    let m;
    const sites = getSites();
    let changed = false;
    while ((m = actionRegex.exec(reply)) !== null) {
      const dom = m[1].toLowerCase();
      const newRating = m[2].charAt(0).toUpperCase() + m[2].slice(1).toLowerCase();
      if (sites[dom]) {
        sites[dom].rating = newRating;
        changed = true;
      }
    }
    if (changed) await saveSites(sites);
    reply = reply.replace(actionRegex, "").trim();
  }

  if (reply) return reply;

  return "**Syncing Aether Neural Core...**\n\nAether's background engine is still warming up so your browser stays smooth. Give it a few seconds and send your message again!";
}


// ==========================================
// PART 8B/8: CHAT HISTORY, ATTACHMENTS, VOICE & BOOT
// ==========================================
const WELCOME_MSG = "Hello! I am Aether, your daily assistant created by S.P Devs and Co-Owner S.K.S Devs (inspired by Microsoft Copilot & Google AI). Ask me anything, attach a file (except .env), use Voice Mode, or ask me to build runnable apps and files.";
const getHistoryKey = () => "aether_chats_" + (getUserState().name || "Guest").toLowerCase().replace(/[^a-z0-9]/g, "_");
const loadChatSessions = () => { const list = JSON.parse(localStorage.getItem(getHistoryKey()) || "[]"); return Array.isArray(list) ? list : []; };
const saveChatSessions = list => localStorage.setItem(getHistoryKey(), JSON.stringify(list));
const createDraftSession = () => ({ id: "chat_" + Date.now(), title: "New Chat", messages: [], isDraft: true });
let draftChat = createDraftSession();
let activeChatId = draftChat.id;

function renderChatHistorySidebar() {
  const listEl = $("#chatHistoryList");
  if (!listEl) return;
  const sessions = loadChatSessions();
  listEl.innerHTML = "";
  if (!sessions.length) {
    const empty = document.createElement("span");
    empty.className = "status-text";
    empty.textContent = "Send a message to save your first chat.";
    listEl.appendChild(empty);
    return;
  }
  sessions.forEach(sess => {
    const row = document.createElement("div"), isActive = sess.id === activeChatId;
    row.style.cssText = `display:flex;align-items:center;justify-content:space-between;gap:4px;padding:6px 8px;border-radius:8px;cursor:pointer;border:1px solid ${isActive ? "var(--accent)" : "var(--border)"};background:${isActive ? "var(--bg)" : "var(--bg3)"}`;
    const label = document.createElement("span"); label.textContent = sess.title; label.style.cssText = "font-size:12px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1"; label.onclick = () => switchChatSession(sess.id);
    const renameBtn = document.createElement("button"); renameBtn.type = "button"; renameBtn.textContent = "✏️"; renameBtn.title = "Rename chat"; renameBtn.style.cssText = "padding:2px 5px;font-size:11px;border:none;background:transparent";
    renameBtn.onclick = e => { e.stopPropagation(); const n = prompt("Rename chat:", sess.title); if (!n?.trim()) return; const all = loadChatSessions(), target = all.find(x => x.id === sess.id); if (target) target.title = n.trim(); saveChatSessions(all); renderChatHistorySidebar(); };
    const delBtn = document.createElement("button"); delBtn.type = "button"; delBtn.textContent = "🗑️"; delBtn.title = "Delete chat"; delBtn.style.cssText = "padding:2px 5px;font-size:11px;border:none;background:transparent";
    delBtn.onclick = e => { e.stopPropagation(); const all = loadChatSessions().filter(x => x.id !== sess.id); saveChatSessions(all); if (activeChatId === sess.id) { if (all.length) switchChatSession(all.at(0).id); else { draftChat = createDraftSession(); switchChatSession(draftChat.id); } } else renderChatHistorySidebar(); };
    row.append(label, renameBtn, delBtn); listEl.appendChild(row);
  });
}

function switchChatSession(id) {
  activeChatId = id;
  const sess = loadChatSessions().find(s => s.id === id) || draftChat, box = $("#aetherChat");
  box.innerHTML = "";
  const intro = document.createElement("div"); intro.className = "msg ai"; intro.textContent = WELCOME_MSG; box.appendChild(intro);
  sess.messages.forEach(m => {
    const bubble = document.createElement("div"); bubble.className = "msg " + m.role;
    if (m.role === "user") bubble.textContent = m.text; else renderRichMessage(bubble, m.text, m.hint || "");
    box.appendChild(bubble);
  });
  box.scrollTop = 99999;
  renderChatHistorySidebar();
}

function appendMessageToHistory(role, text, hint = "") {
  const all = loadChatSessions();
  let sess = all.find(s => s.id === activeChatId);
  if (!sess && draftChat?.id === activeChatId) {
    sess = { id: draftChat.id, title: text.replace(/^\[📎[^\]]+\]\s*/, "").slice(0, 28) || "Chat", messages: [] };
    all.unshift(sess);
    draftChat = null;
  }
  if (!sess) return;
  if (role === "user" && sess.messages.length === 0 && sess.title === "New Chat") sess.title = text.replace(/^\[📎[^\]]+\]\s*/, "").slice(0, 28) || "Chat";
  sess.messages.push({ role, text, hint });
  saveChatSessions(all);
  renderChatHistorySidebar();
}

if ($("#toggleHistoryBtn")) $("#toggleHistoryBtn").onclick = () => { const sb = $("#aetherSidebar"); sb.style.display = sb.style.display === "none" ? "flex" : "none"; };
if ($("#newChatBtn")) $("#newChatBtn").onclick = () => { draftChat = createDraftSession(); switchChatSession(draftChat.id); };

let attachedFileName = "";
let attachedFileContext = "";

$("#aetherAttachBtn").onclick = () => $("#aetherFileInput").click();
$("#aetherFileInput").onchange = async e => {
  const file = e.target.files?.item(0);
  if (!file) return;
  const name = file.name.toLowerCase();
  if (name === ".env" || name.startsWith(".env.") || name.endsWith(".env")) {
    alert("Security Block: .env files cannot be read by Aether.");
    $("#aetherFileInput").value = ""; attachedFileName = ""; attachedFileContext = ""; $("#attachedBadge").classList.add("hidden");
    return;
  }
  try {
    attachedFileName = file.name;
    attachedFileContext = (await file.text()).slice(0, 6000);
    $("#attachedBadge").textContent = `📎 Ready to send: ${file.name} (${Math.max(1, Math.round(file.size / 1024))} KB) ×`;
    $("#attachedBadge").classList.remove("hidden");
    $("#attachedBadge").style.cursor = "pointer";
    $("#attachedBadge").onclick = () => { attachedFileName = ""; attachedFileContext = ""; $("#aetherFileInput").value = ""; $("#attachedBadge").classList.add("hidden"); };
  } catch { alert("Could not read file."); }
};

let voiceMode = Boolean(getUserState().autoSpeak);
const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognizer = null;

if (SpeechRec) {
  recognizer = new SpeechRec(); recognizer.lang = "en-AU"; recognizer.interimResults = false;
  recognizer.onresult = ev => { $("#aetherInput").value = ev.results.item(0).item(0).transcript; $("#aetherForm").requestSubmit(); };
  recognizer.onend = () => { if (voiceMode) $("#aetherVoiceBtn").textContent = "🎙️ Voice On"; };
}

$("#aetherVoiceBtn").onclick = () => {
  voiceMode = !voiceMode; const st = getUserState(); st.autoSpeak = voiceMode; saveUserState(st);
  if (voiceMode) {
    $("#aetherVoiceBtn").classList.add("primary"); $("#aetherVoiceBtn").textContent = "🎙️ Listening...";
    if (recognizer) { try { recognizer.start(); } catch {} }
    else alert("Speech recognition is not supported in this browser, but Aether will still speak replies aloud.");
  } else {
    $("#aetherVoiceBtn").classList.remove("primary"); $("#aetherVoiceBtn").textContent = "🎙️ Voice";
    if (recognizer) try { recognizer.stop(); } catch {}
    window.speechSynthesis?.cancel();
  }
};

function speakReply(text) {
  if (!voiceMode || !window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const clean = text.replace(new RegExp("<file[^>]*>[^]*?(?:</file>|$)", "gi"), "File card generated.").replace(new RegExp("```[^]*?(?:```|$)", "g"), "Code file generated.").replace(/[*#|`]/g, "").slice(0, 500);
  const utter = new SpeechSynthesisUtterance(clean);
  utter.rate = 1.05;
  utter.onend = () => { if (voiceMode && recognizer) { try { $("#aetherVoiceBtn").textContent = "🎙️ Listening..."; recognizer.start(); } catch {} } };
  window.speechSynthesis.speak(utter);
}

const THINKING_STATES = ["🤔💭✨ Thinking...", "🍳🔥⚡ Cooking...", "⚡🧠💫 Neural Spark...", "🪐🌌🚀 Cosmic Orbit..."];

$("#aetherStopBtn").onclick = () => {
  stopFlag = true;
  if (activeAbort) activeAbort.abort();
  window.speechSynthesis?.cancel();
  $("#aetherSendBtn").classList.remove("hidden");
  $("#aetherStopBtn").classList.add("hidden");
};

function resetComposerUI() {
  $("#aetherSendBtn").classList.remove("hidden");
  $("#aetherStopBtn").classList.add("hidden");
  $("#aetherInput").disabled = false;
  $("#aetherInput").focus();
}

$("#aetherForm").onsubmit = async e => {
  e.preventDefault();
  const q = $("#aetherInput").value.trim();
  if (!q && !attachedFileContext) return;
  if (q) captureSmartMemory(q);
  $("#aetherInput").value = ""; stopFlag = false;
  $("#aetherSendBtn").classList.add("hidden"); $("#aetherStopBtn").classList.remove("hidden");
  const fileName = attachedFileName, fileBody = attachedFileContext;
  attachedFileName = ""; attachedFileContext = ""; $("#aetherFileInput").value = ""; $("#attachedBadge").classList.add("hidden");

  const fullPrompt = fileBody ? `Here is the uploaded file "${fileName}":\n\n${fileBody}\n\nUser instruction: ${q || "Analyze and summarize this file."}` : q;
  const userDisplay = fileName ? `[📎 ${fileName}]\n${q || "Analyze this file."}` : q;
  const u = document.createElement("div"); u.className = "msg user"; u.textContent = userDisplay; $("#aetherChat").appendChild(u);
  appendMessageToHistory("user", userDisplay);

  const ai = document.createElement("div"); ai.className = "msg ai";
  const badge = document.createElement("span"); badge.className = "shimmer"; badge.textContent = THINKING_STATES.at(Math.floor(Math.random() * THINKING_STATES.length));
  ai.appendChild(badge); $("#aetherChat").appendChild(ai); $("#aetherChat").scrollTop = 99999;

  await yieldToUI();
  let finalReply = "";
  try { finalReply = await generateReply(fullPrompt); } catch { finalReply = "Generation interrupted."; }
  if (finalReply.trim()) {
    renderRichMessage(ai, finalReply, q.toLowerCase());
    appendMessageToHistory("ai", finalReply, q.toLowerCase());
    $("#aetherChat").scrollTop = 99999;
  }
  resetComposerUI();
  if (!stopFlag && finalReply) speakReply(finalReply);
};
// ==========================================
// FULL-SCREEN ANIMATED & INTERACTIVE TOUR (PART 1A)
// ==========================================
const SEARCHER_TOUR_VERSION = "1.0.0";
let tourAnimFrame = null;

const SEARCHER_SLIDES = [
  {
    badge: "🌐 Welcome to Searcher",
    title: "The Decentralized .sp Browser & AI Engine",
    subtitle: "Created by S.P Devs & Co-Owner S.K.S Devs",
    points: [
      "Browse fast, sandboxed .sp websites stored directly on your device.",
      "Built-in Aether AI assistant, live news feeds, and tabbed browsing in one sleek app.",
      "Move your mouse or click inside the live .sp network on the right!"
    ],
    animType: "network",
    widgetHtml: `<span class="status-text">Interactive: Move your mouse or click inside the live .sp network!</span>`,
    tryLabel: "",
    tryAction: null
  },
  {
    badge: "✨ Meet Aether AI",
    title: "Your Built-In Neural Assistant (Zero Rate Limits)",
    subtitle: "Powered by S.P Devs & S.K.S Devs Neural Core",
    points: [
      "Runs smoothly in a non-freezing background engine right inside Searcher.",
      "Remembers your notes with Smart Memory, supports Voice Mode, and reads files.",
      "Click the button below to trigger Aether's neural spark live."
    ],
    animType: "neural",
    widgetHtml: `<button type="button" id="tourPulseBtn" class="primary">⚡ Trigger Neural Spark</button>`,
    tryLabel: "✨ Open Aether AI",
    tryAction: () => navigate("aether")
  },
  {
    badge: "🚀 Deploy & Studio",
    title: "Build & Publish Your Own .sp Website in Seconds",
    subtitle: "No expensive hosting or complicated servers required",
    points: [
      "Import a single HTML/JS/CSS file or bundle an entire multi-page folder.",
      "Unlock your site anytime with your private Owner ID Code to edit code live.",
      "Chat with the Aether Studio Code Pad to write and apply features in one click."
    ],
    animType: "deploy",
    widgetHtml: `<button type="button" id="tourDeployDemoBtn">🚀 Simulate Instant .sp Deploy</button>`,
    tryLabel: "🚀 Go to Deploy & Studio",
    tryAction: () => navigate("deploy")
  },
  {
    badge: "🛡️ Aether Safety Shield",
    title: "Automatic Age Filtering & Universal Harm Protection",
    subtitle: "Safe browsing for All, Kids, Teens, and Adults",
    points: [
      "Aether reads every website's actual content to assign fair age ratings.",
      "Harmful content (scams, malware, phishing) is blocked across ALL modes.",
      "Click below to watch Aether block a simulated threat packet live!"
    ],
    animType: "shield",
    widgetHtml: `<button type="button" id="tourThreatTestBtn" class="del-btn">🧪 Send Simulated Threat Packet</button>`,
    tryLabel: "⚙️ Open Age Filter Settings",
    tryAction: () => { previewTestMode = null; syncProfileUI(); $("#settingsModal").classList.remove("hidden"); }
  },
  {
    badge: "🕹️ Code Canvas & Sandbox",
    title: "Run Games, Physics Sims & Web Apps Offline",
    subtitle: "Sandboxed runtime with built-in localStorage & IndexedDB",
    points: [
      "Play HTML5 arcade games like sp://arcade.sp right inside your browser tabs.",
      "Open the Universal Code Canvas to test gravity particles, Pong, or orbital sims.",
      "Click below to spawn extra orbiting planets in the live physics simulation!"
    ],
    animType: "orbit",
    widgetHtml: `<button type="button" id="tourAddPlanetBtn" class="primary">+ Spawn Orbiting Planet</button>`,
    tryLabel: "🕹️ Play sp://arcade.sp",
    tryAction: () => navigate("sp://arcade.sp")
  },
  {
    badge: "⭐ Full Browser Experience",
    title: "Tabs, Favourites Bar, History & Custom Themes",
    subtitle: "Ready for everyday browsing and future S.P hardware",
    points: [
      "Star (☆) any favourite .sp site or search to pin it to your Bookmarks Bar.",
      "Navigate effortlessly with Back, Forward, Refresh, and Browsing History.",
      "Try switching Searcher's live theme right now before you finish!"
    ],
    animType: "themes",
    widgetHtml: `
      <button type="button" data-tour-theme="midnight">Midnight</button>
      <button type="button" data-tour-theme="cyber">Cyber Neon</button>
      <button type="button" data-tour-theme="emerald">Emerald</button>
      <button type="button" data-tour-theme="solar">Solar</button>
    `,
    tryLabel: "",
    tryAction: null
  }
];

let currentTourSlide = 0;
// ==========================================
// FULL-SCREEN ANIMATED & INTERACTIVE TOUR (PART 1B)
// ==========================================
function startTourCanvasAnimation(type) {
  cancelAnimationFrame(tourAnimFrame);
  const canvas = $("#tourAnimCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const W = canvas.width, H = canvas.height;
  let tick = 0, sparkBoost = 0, deployProgress = 0, threatAlert = 0, planetCount = 4;
  let pointer = { x: W / 2, y: H / 2 };

  const bursts = [];
  const spawnBurst = (x, y, color, count = 18) => {
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + Math.random() * 0.3;
      const spd = 1.5 + Math.random() * 3.5;
      bursts.push({ x, y, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd, life: 1, color });
    }
  };

  canvas.onmousemove = e => {
    const r = canvas.getBoundingClientRect();
    pointer.x = ((e.clientX - r.left) / r.width) * W;
    pointer.y = ((e.clientY - r.top) / r.height) * H;
  };
  canvas.onclick = () => {
    sparkBoost = 32;
    deployProgress = 0.05;
    spawnBurst(pointer.x, pointer.y, "#38bdf8", 22);
  };

  if ($("#tourPulseBtn")) $("#tourPulseBtn").onclick = () => { sparkBoost = 42; spawnBurst(W / 2, H / 2, "#38bdf8", 28); };
  if ($("#tourDeployDemoBtn")) $("#tourDeployDemoBtn").onclick = () => { deployProgress = 0.02; spawnBurst(W / 2, H / 2, "#22c55e", 24); };
  if ($("#tourThreatTestBtn")) $("#tourThreatTestBtn").onclick = () => { threatAlert = 75; spawnBurst(W / 2 - 65, H / 2, "#f43f5e", 26); };
  if ($("#tourAddPlanetBtn")) $("#tourAddPlanetBtn").onclick = () => { planetCount = Math.min(9, planetCount + 1); spawnBurst(W / 2, H / 2, "#ffb703", 16); };

  $$("[data-tour-theme]").forEach(btn => {
    btn.onclick = () => {
      const th = btn.dataset.tourTheme;
      document.documentElement.dataset.theme = th;
      localStorage.setItem("sp_theme", th);
      if ($("#themeSelect")) $("#themeSelect").value = th;
      spawnBurst(W / 2, H / 2, "#a855f7", 24);
    };
  });

  const nodes = Array.from({ length: 20 }, (_, i) => ({
    x: 40 + (i * 67) % (W - 80),
    y: 35 + (i * 49) % (H - 70),
    vx: (Math.random() - 0.5) * 1.3,
    vy: (Math.random() - 0.5) * 1.3,
    r: 2.5 + (i % 3) * 1.2
  }));

  const threats = Array.from({ length: 5 }, (_, i) => ({
    x: -20 - i * 85,
    y: H / 2 + (i - 2) * 24,
    vx: 2.4 + (i % 2) * 0.7
  }));

  function frame() {
    if (tourPaused) {
      tourAnimFrame = requestAnimationFrame(frame);
      return;
    }

    tick++;
    if ($("#tourTimelineFill")) {
      $("#tourTimelineFill").style.width = (((tick % 300) / 300) * 100) + "%";
    }

    ctx.fillStyle = "rgba(6, 10, 19, 0.24)";
    ctx.fillRect(0, 0, W, H);

    ctx.strokeStyle = "rgba(56, 189, 248, 0.05)";
    ctx.lineWidth = 1;
    const gridOffset = (tick * 0.4) % 28;
    for (let gx = gridOffset; gx < W; gx += 28) {
      ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, H); ctx.stroke();
    }

    if (type === "network" || type === "themes") {
      const themeGlow = type === "themes" ? "#c084fc" : "#38bdf8";
      const grad = ctx.createRadialGradient(pointer.x, pointer.y, 4, pointer.x, pointer.y, 120);
      grad.addColorStop(0, "rgba(56, 189, 248, 0.22)");
      grad.addColorStop(1, "rgba(56, 189, 248, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);

      nodes.forEach((n, idx) => {
        n.x += n.vx; n.y += n.vy;
        if (n.x < 18 || n.x > W - 18) n.vx *= -1;
        if (n.y < 18 || n.y > H - 18) n.vy *= -1;

        const dMouse = Math.hypot(n.x - pointer.x, n.y - pointer.y);
        if (dMouse < 105) {
          ctx.strokeStyle = `rgba(56, 189, 248, ${(1 - dMouse / 105) * 0.85})`;
          ctx.lineWidth = 1.5;
          ctx.beginPath(); ctx.moveTo(n.x, n.y); ctx.lineTo(pointer.x, pointer.y); ctx.stroke();
        }
        nodes.slice(idx + 1).forEach(m => {
          const d = Math.hypot(n.x - m.x, n.y - m.y);
          if (d < 95) {
            ctx.strokeStyle = `rgba(148, 163, 184, ${(1 - d / 95) * 0.28})`;
            ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(n.x, n.y); ctx.lineTo(m.x, m.y); ctx.stroke();
          }
        });

        ctx.shadowBlur = 10;
        ctx.shadowColor = idx % 2 === 0 ? themeGlow : "#22d3ee";
        ctx.fillStyle = idx % 2 === 0 ? themeGlow : "#22d3ee";
        ctx.beginPath(); ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2); ctx.fill();
        ctx.shadowBlur = 0;
      });
      ctx.fillStyle = "#f8fafc";
      ctx.font = "bold 13px sans-serif";
      ctx.fillText(type === "themes" ? "✨ Live Theme & .sp Constellation" : "🌐 sp:// Decentralized Mesh Live", 16, 24);
    } else if (type === "neural") {
      const cx = W / 2, cy = H / 2;
      const pulse = 32 + Math.sin(tick * 0.08) * 6 + sparkBoost;
      if (sparkBoost > 0) sparkBoost *= 0.92;

      for (let r = 0; r < 4; r++) {
        const rad = pulse + r * 20;
        const startAng = tick * 0.02 * (r % 2 === 0 ? 1 : -1) + r;
        ctx.strokeStyle = r % 2 === 0 ? "rgba(56, 189, 248, 0.55)" : "rgba(192, 132, 252, 0.5)";
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, startAng, startAng + Math.PI * 1.35);
        ctx.stroke();
      }

      for (let s = 0; s < 8; s++) {
        const a = tick * 0.04 + (s * Math.PI) / 4;
        const dist = 54 + Math.sin(tick * 0.06 + s) * 18 + sparkBoost * 0.5;
        const sx = cx + Math.cos(a) * dist, sy = cy + Math.sin(a) * dist;
        ctx.fillStyle = "#38bdf8";
        ctx.beginPath(); ctx.arc(sx, sy, 3.2, 0, Math.PI * 2); ctx.fill();
      }

      const coreGrad = ctx.createRadialGradient(cx, cy, 2, cx, cy, 28 + sparkBoost * 0.4);
      coreGrad.addColorStop(0, "#ffffff");
      coreGrad.addColorStop(0.4, "#38bdf8");
      coreGrad.addColorStop(1, "rgba(56, 189, 248, 0)");
      ctx.fillStyle = coreGrad;
      ctx.beginPath(); ctx.arc(cx, cy, 28 + sparkBoost * 0.4, 0, Math.PI * 2); ctx.fill();

      ctx.fillStyle = "#f8fafc";
      ctx.font = "bold 13px sans-serif";
      ctx.fillText("⚡ Aether Neural Core • S.P Devs & S.K.S Devs", 16, 24);
    } else if (type === "deploy") {
      if (deployProgress > 0 && deployProgress < 1) deployProgress = Math.min(1, deployProgress + 0.025);
      const pct = deployProgress > 0 ? Math.round(deployProgress * 100) : Math.round(((Math.sin(tick * 0.035) + 1) / 2) * 100);

      for (let p = 0; p < 7; p++) {
        const py = H - ((tick * 2.2 + p * 38) % (H - 60));
        const px = W / 2 + Math.sin(tick * 0.05 + p) * 55;
        ctx.fillStyle = "rgba(34, 197, 94, 0.75)";
        ctx.fillRect(px - 2, py, 4, 12);
      }

      ctx.strokeStyle = "#334155";
      ctx.lineWidth = 2;
      ctx.strokeRect(64, H / 2 - 14, W - 128, 28);
      const barGrad = ctx.createLinearGradient(64, 0, W - 64, 0);
      barGrad.addColorStop(0, "#22c55e");
      barGrad.addColorStop(1, "#38bdf8");
      ctx.fillStyle = barGrad;
      ctx.fillRect(66, H / 2 - 12, ((W - 132) * pct) / 100, 24);

      ctx.fillStyle = "#f8fafc";
      ctx.font = "bold 14px sans-serif";
      ctx.fillText(`🚀 Deploying sp://your-site.sp ... ${pct}%`, 64, H / 2 - 26);
    } else if (type === "shield") {
      const cx = W / 2 + 25, cy = H / 2;
      const blocked = threatAlert > 0;
      if (threatAlert > 0) threatAlert--;

      threats.forEach(t => {
        t.x += blocked ? t.vx * 1.8 : t.vx;
        if (t.x >= cx - 64) {
          spawnBurst(cx - 64, t.y, "#f43f5e", 10);
          t.x = -30 - Math.random() * 80;
          t.y = cy + (Math.random() - 0.5) * 90;
        }
        ctx.fillStyle = "#f43f5e";
        ctx.beginPath(); ctx.arc(t.x, t.y, 4.5, 0, Math.PI * 2); ctx.fill();
      });

      ctx.shadowBlur = 16;
      ctx.shadowColor = blocked ? "#f43f5e" : "#22c55e";
      ctx.strokeStyle = blocked ? "#f43f5e" : "#22c55e";
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.arc(cx, cy, 62 + Math.sin(tick * 0.1) * 3, Math.PI * 0.65, Math.PI * 1.35);
      ctx.stroke();
      ctx.shadowBlur = 0;

      ctx.fillStyle = blocked ? "#fda4af" : "#86efac";
      ctx.font = "bold 13px sans-serif";
      ctx.fillText(blocked ? "🛡️ THREAT DEFLECTED BY AETHER!" : "🛡️ Aether Safety Shield: Active", 16, 24);
    } else if (type === "orbit") {
      const cx = W / 2, cy = H / 2;
      const sunGrad = ctx.createRadialGradient(cx, cy, 3, cx, cy, 24);
      sunGrad.addColorStop(0, "#fffbeb");
      sunGrad.addColorStop(0.5, "#ffb703");
      sunGrad.addColorStop(1, "rgba(255, 183, 3, 0)");
      ctx.fillStyle = sunGrad;
      ctx.beginPath(); ctx.arc(cx, cy, 24, 0, Math.PI * 2); ctx.fill();

      for (let i = 1; i <= planetCount; i++) {
        const rad = 26 + i * 14;
        const ang = tick * 0.025 * (1 + (planetCount - i) * 0.16);
        ctx.strokeStyle = "rgba(148, 163, 184, 0.16)";
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.arc(cx, cy, rad, 0, Math.PI * 2); ctx.stroke();

        const px = cx + Math.cos(ang) * rad, py = cy + Math.sin(ang) * rad;
        ctx.fillStyle = i % 3 === 0 ? "#38bdf8" : i % 3 === 1 ? "#c084fc" : "#34d399";
        ctx.beginPath(); ctx.arc(px, py, 4.8, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = "#f8fafc";
      ctx.font = "bold 13px sans-serif";
      ctx.fillText(`🕹️ Sandboxed Orbital Physics (${planetCount} Planets)`, 16, 24);
    }

    for (let i = bursts.length - 1; i >= 0; i--) {
      const b = bursts[i];
      b.x += b.vx; b.y += b.vy; b.life -= 0.035;
      if (b.life <= 0) { bursts.splice(i, 1); continue; }
      ctx.globalAlpha = b.life;
      ctx.fillStyle = b.color;
      ctx.beginPath(); ctx.arc(b.x, b.y, 3, 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = 1;
    }

    tourAnimFrame = requestAnimationFrame(frame);
  }
  frame();
}

// ==========================================
// FULL-SCREEN ANIMATED & INTERACTIVE TOUR (PART 2)
// ==========================================
let tourPaused = false;
let lastSlideIdx = 0;

if ($("#tourPlayPauseBtn")) {
  $("#tourPlayPauseBtn").onclick = () => {
    tourPaused = !tourPaused;
    $("#tourPlayPauseBtn").textContent = tourPaused ? "▶ Play" : "⏸ Pause";
    const vid = $("#tourVideoPlayer");
    if (vid && !vid.classList.contains("hidden")) {
      if (tourPaused) vid.pause();
      else vid.play();
    }
  };
}

function renderTourSlide(idx) {
  const nextIdx = Math.max(0, Math.min(SEARCHER_SLIDES.length - 1, idx));
  const goingBack = nextIdx < lastSlideIdx;
  lastSlideIdx = nextIdx;
  currentTourSlide = nextIdx;
  tourPaused = false;
  if ($("#tourPlayPauseBtn")) $("#tourPlayPauseBtn").textContent = "⏸ Pause";

  const slide = SEARCHER_SLIDES[currentTourSlide];

  if ($("#tourSlideCounter")) {
    $("#tourSlideCounter").textContent = `Slide ${currentTourSlide + 1} of ${SEARCHER_SLIDES.length}`;
  }

  // Trigger smooth directional slide transition
  const bodyEl = $("#tourSlideBody");
  const stageEl = $("#tourStageCard");
  [bodyEl, stageEl].forEach(el => {
    if (!el) return;
    el.classList.remove("tour-slide-enter", "tour-slide-enter-back");
    void el.offsetWidth;
    el.classList.add(goingBack ? "tour-slide-enter-back" : "tour-slide-enter");
  });

  if (bodyEl) {
    const itemsHtml = slide.points.map(pt => `<li>${esc(pt)}</li>`).join("");
    bodyEl.innerHTML =
      `<div><span class="badge">${esc(slide.badge)}</span></div>` +
      `<h1 style="margin:0;font-size:28px;line-height:1.25">${esc(slide.title)}</h1>` +
      `<p class="status-text" style="margin:0;font-size:14px">${esc(slide.subtitle)}</p>` +
      `<ul style="margin:6px 0 0;padding-left:20px;display:flex;flex-direction:column;gap:10px;font-size:15px;line-height:1.5">${itemsHtml}</ul>`;
  }

  if ($("#tourInteractiveWidget")) {
    $("#tourInteractiveWidget").innerHTML = slide.widgetHtml || "";
  }

  if ($("#tourDots")) {
    $("#tourDots").innerHTML = SEARCHER_SLIDES.map((_, i) =>
      `<button type="button" data-tour-dot="${i}" style="width:${i === currentTourSlide ? "24px" : "10px"};height:10px;padding:0;border-radius:99px;border:none;background:${i === currentTourSlide ? "var(--accent)" : "var(--border)"};cursor:pointer;transition:all 0.25s ease" title="Slide ${i + 1}"></button>`
    ).join("");
  }

  if ($("#tourPrevBtn")) $("#tourPrevBtn").disabled = currentTourSlide === 0;
  if ($("#tourNextBtn")) {
    $("#tourNextBtn").textContent = currentTourSlide === SEARCHER_SLIDES.length - 1 ? "Finish Tour ✓" : "Next →";
  }

  const tryBtn = $("#tourTryBtn");
  if (tryBtn) {
    if (slide.tryLabel && slide.tryAction) {
      tryBtn.textContent = slide.tryLabel;
      tryBtn.classList.remove("hidden");
      tryBtn.onclick = () => {
        closeTourModal();
        slide.tryAction();
      };
    } else {
      tryBtn.classList.add("hidden");
    }
  }

  // Switch between real <video> file (if videoUrl is set) or live animated canvas
  const vid = $("#tourVideoPlayer");
  const canvas = $("#tourAnimCanvas");
  if (slide.videoUrl && vid && canvas) {
    cancelAnimationFrame(tourAnimFrame);
    canvas.classList.add("hidden");
    vid.classList.remove("hidden");
    vid.src = slide.videoUrl;
    vid.play().catch(() => {});
  } else {
    if (vid) { vid.pause(); vid.classList.add("hidden"); }
    if (canvas) canvas.classList.remove("hidden");
    startTourCanvasAnimation(slide.animType);
  }
}

function openTourModal(isUpdate = false) {
  if ($("#tourBadgeTag")) {
    $("#tourBadgeTag").textContent = isUpdate
      ? `🚀 What's New in Searcher v${SEARCHER_TOUR_VERSION}`
      : `✨ Welcome to Searcher v${SEARCHER_TOUR_VERSION}`;
  }
  renderTourSlide(0);
  $("#tourModal")?.classList.remove("hidden");
}

function closeTourModal() {
  cancelAnimationFrame(tourAnimFrame);
  $("#tourVideoPlayer")?.pause();
  $("#tourModal")?.classList.add("hidden");
  localStorage.setItem("searcher_tour_version", SEARCHER_TOUR_VERSION);
}

if ($("#closeTourBtn")) $("#closeTourBtn").onclick = () => closeTourModal();
if ($("#tourPrevBtn")) $("#tourPrevBtn").onclick = () => renderTourSlide(currentTourSlide - 1);
if ($("#tourNextBtn")) {
  $("#tourNextBtn").onclick = () => {
    if (currentTourSlide < SEARCHER_SLIDES.length - 1) renderTourSlide(currentTourSlide + 1);
    else closeTourModal();
  };
}
if ($("#tourDots")) {
  $("#tourDots").onclick = e => {
    if (e.target.dataset.tourDot !== undefined) renderTourSlide(Number(e.target.dataset.tourDot));
  };
}

document.addEventListener("keydown", e => {
  const modal = $("#tourModal");
  if (!modal || modal.classList.contains("hidden")) return;
  if (e.key === "ArrowRight") {
    if (currentTourSlide < SEARCHER_SLIDES.length - 1) renderTourSlide(currentTourSlide + 1);
    else closeTourModal();
  } else if (e.key === "ArrowLeft") {
    renderTourSlide(currentTourSlide - 1);
  } else if (e.key === "Escape") {
    closeTourModal();
  }
});

const seenTourVer = localStorage.getItem("searcher_tour_version");
if (seenTourVer !== SEARCHER_TOUR_VERSION) {
  setTimeout(() => openTourModal(Boolean(seenTourVer)), 350);
}

renderTabs();
initSiteStorage();
switchChatSession(activeChatId);
