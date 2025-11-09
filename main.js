const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
canvas.width = innerWidth;
canvas.height = innerHeight;

let centerX = canvas.width / 2;
let centerY = canvas.height / 2;
let angle = 0;
let speed = 0.03;
let score = 0;
let gameOver = false;

let playerRadius = 120;
let innerRadius = 100;
let outerRadius = 140;
let onOuterTrack = false;

let obstacles = [];
let spawnTimer = 0;
const SPAWN_INTERVAL = 100; // frames
const OBSTACLE_WIDTH = 20;

function spawnObstacle() {
  const radius = Math.random() < 0.5 ? innerRadius : outerRadius;
  const startAngle = Math.random() * Math.PI * 2;
  obstacles.push({ radius, angle: startAngle });
}

function drawRing(radius, color) {
  ctx.beginPath();
  ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  ctx.stroke();
}

function drawPlayer() {
  const x = centerX + Math.cos(angle) * playerRadius;
  const y = centerY + Math.sin(angle) * playerRadius;
  ctx.beginPath();
  ctx.arc(x, y, 8, 0, Math.PI * 2);
  ctx.fillStyle = '#00ffcc';
  ctx.fill();
}

function drawObstacles() {
  for (let obs of obstacles) {
    const ox = centerX + Math.cos(obs.angle) * obs.radius;
    const oy = centerY + Math.sin(obs.angle) * obs.radius;
    ctx.beginPath();
    ctx.arc(ox, oy, 8, 0, Math.PI * 2);
    ctx.fillStyle = '#ff3b3b';
    ctx.fill();
  }
}

function updateObstacles() {
  for (let obs of obstacles) {
    obs.angle += speed;
  }

  obstacles = obstacles.filter(obs => {
    const dx = Math.cos(angle) * playerRadius - Math.cos(obs.angle) * obs.radius;
    const dy = Math.sin(angle) * playerRadius - Math.sin(obs.angle) * obs.radius;
    const dist = Math.hypot(dx, dy);
    if (dist < 15) {
      gameOver = true;
    }
    return true;
  });
}

window.addEventListener('keydown', e => {
  if (e.key.toLowerCase() === ' ' && !gameOver) {
    onOuterTrack = !onOuterTrack;
    playerRadius = onOuterTrack ? outerRadius : innerRadius;
  }
  if (e.key.toLowerCase() === 'r' && gameOver) {
    resetGame();
  }
});

function resetGame() {
  angle = 0;
  speed = 0.03;
  score = 0;
  obstacles = [];
  spawnTimer = 0;
  onOuterTrack = false;
  playerRadius = innerRadius;
  gameOver = false;
}

function update() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  if (!gameOver) {
    angle += speed;
    score++;

    spawnTimer++;
    if (spawnTimer >= SPAWN_INTERVAL) {
      spawnObstacle();
      spawnTimer = 0;
    }

    updateObstacles();

    drawRing(innerRadius, '#333');
    drawRing(outerRadius, '#333');
    drawObstacles();
    drawPlayer();

    ctx.fillStyle = 'white';
    ctx.font = '20px monospace';
    ctx.fillText(`Score: ${score}`, 20, 30);

    // Gradually increase speed
    speed += 0.00002;
  } else {
    ctx.fillStyle = 'white';
    ctx.font = '36px monospace';
    ctx.fillText('GAME OVER', centerX - 100, centerY - 10);
    ctx.font = '20px monospace';
    ctx.fillText(`Final Score: ${score}`, centerX - 60, centerY + 30);
    ctx.fillText('Press [R] to restart', centerX - 90, centerY + 70);
  }

  requestAnimationFrame(update);
}

update();
