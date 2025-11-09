const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreDisplay = document.getElementById('score');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let radius = 120;
let angle = 0;
let loop = 1; // 1 = outer, 0 = inner
let speed = 0.03;
let obstacles = [];
let score = 0;
let alive = true;

function spawnObstacle() {
  obstacles.push({
    angle: Math.random() * Math.PI * 2,
    loop: Math.random() < 0.5 ? 0 : 1
  });
}

function update() {
  if (!alive) return;
  angle += speed;
  score += 0.05;
  if (Math.random() < 0.02) spawnObstacle();
  draw();
  detectCollision();
  scoreDisplay.textContent = `Score: ${Math.floor(score)}`;
  requestAnimationFrame(update);
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const cx = canvas.width / 2;
  const cy = canvas.height / 2;

  // Draw orbits
  ctx.strokeStyle = '#444';
  ctx.lineWidth = 2;
  [100, 140].forEach(r => {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
  });

  // Player
  const r = loop ? 140 : 100;
  const x = cx + Math.cos(angle) * r;
  const y = cy + Math.sin(angle) * r;
  ctx.fillStyle = '#00ffaa';
  ctx.beginPath();
  ctx.arc(x, y, 10, 0, Math.PI * 2);
  ctx.fill();

  // Obstacles
  ctx.fillStyle = '#ff004c';
  obstacles.forEach(o => {
    const ox = cx + Math.cos(o.angle) * (o.loop ? 140 : 100);
    const oy = cy + Math.sin(o.angle) * (o.loop ? 140 : 100);
    ctx.beginPath();
    ctx.arc(ox, oy, 12, 0, Math.PI * 2);
    ctx.fill();
    o.angle += speed * 1.1; // rotate obstacles
  });
}

function detectCollision() {
  const cx = canvas.width / 2;
  const cy = canvas.height / 2;
  const r = loop ? 140 : 100;
  const px = cx + Math.cos(angle) * r;
  const py = cy + Math.sin(angle) * r;

  for (let o of obstacles) {
    const ox = cx + Math.cos(o.angle) * (o.loop ? 140 : 100);
    const oy = cy + Math.sin(o.angle) * (o.loop ? 140 : 100);
    const dist = Math.hypot(px - ox, py - oy);
    if (dist < 18) {
      alive = false;
      scoreDisplay.textContent = `Game Over — Final Score: ${Math.floor(score)}`;
    }
  }
}

function toggleLoop() {
  if (!alive) location.reload();
  loop = 1 - loop;
}

window.addEventListener('keydown', e => {
  if (e.code === 'Space') toggleLoop();
});
window.addEventListener('mousedown', toggleLoop);
window.addEventListener('touchstart', toggleLoop);

update();
