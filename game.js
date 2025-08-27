const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Game settings
const paddleWidth = 12;
const paddleHeight = 100;
const ballRadius = 10;
const playerX = 20;
const aiX = canvas.width - paddleWidth - 20;

// State
let playerY = (canvas.height - paddleHeight) / 2;
let aiY = (canvas.height - paddleHeight) / 2;
let ballX = canvas.width / 2;
let ballY = canvas.height / 2;
let ballSpeedX = Math.random() > 0.5 ? 5 : -5;
let ballSpeedY = (Math.random() - 0.5) * 8;
let playerScore = 0;
let aiScore = 0;

// Scoreboard elements
const playerScoreElem = document.getElementById('player-score');
const aiScoreElem = document.getElementById('ai-score');

// Mouse control for player paddle
canvas.addEventListener('mousemove', (e) => {
  const rect = canvas.getBoundingClientRect();
  const mouseY = e.clientY - rect.top;
  playerY = mouseY - paddleHeight / 2;
  if (playerY < 0) playerY = 0;
  if (playerY > canvas.height - paddleHeight) playerY = canvas.height - paddleHeight;
});

function drawPaddle(x, y) {
  ctx.fillStyle = '#fff';
  ctx.fillRect(x, y, paddleWidth, paddleHeight);
}

function drawBall(x, y) {
  ctx.beginPath();
  ctx.arc(x, y, ballRadius, 0, Math.PI * 2);
  ctx.fillStyle = '#fff';
  ctx.fill();
  ctx.closePath();
}

function resetBall(direction) {
  ballX = canvas.width / 2;
  ballY = canvas.height / 2;
  ballSpeedX = direction * 5;
  ballSpeedY = (Math.random() - 0.5) * 8;
}

function updateScoreboard() {
  playerScoreElem.textContent = playerScore;
  aiScoreElem.textContent = aiScore;
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Draw paddles
  drawPaddle(playerX, playerY);
  drawPaddle(aiX, aiY);

  // Draw ball
  drawBall(ballX, ballY);
}

function update() {
  // Move ball
  ballX += ballSpeedX;
  ballY += ballSpeedY;

  // Wall collision
  if (ballY - ballRadius < 0) {
    ballY = ballRadius;
    ballSpeedY *= -1;
  }
  if (ballY + ballRadius > canvas.height) {
    ballY = canvas.height - ballRadius;
    ballSpeedY *= -1;
  }

  // Left paddle collision (player)
  if (
    ballX - ballRadius < playerX + paddleWidth &&
    ballY > playerY &&
    ballY < playerY + paddleHeight
  ) {
    ballX = playerX + paddleWidth + ballRadius;
    ballSpeedX *= -1;
    // Add a bit of "spin" based on where it hit the paddle
    let deltaY = ballY - (playerY + paddleHeight / 2);
    ballSpeedY = deltaY * 0.2;
  }

  // Right paddle collision (AI)
  if (
    ballX + ballRadius > aiX &&
    ballY > aiY &&
    ballY < aiY + paddleHeight
  ) {
    ballX = aiX - ballRadius;
    ballSpeedX *= -1;
    let deltaY = ballY - (aiY + paddleHeight / 2);
    ballSpeedY = deltaY * 0.2;
  }

  // Score check
  if (ballX - ballRadius < 0) {
    aiScore++;
    updateScoreboard();
    resetBall(1);
  }
  if (ballX + ballRadius > canvas.width) {
    playerScore++;
    updateScoreboard();
    resetBall(-1);
  }

  // Move AI paddle
  const aiCenter = aiY + paddleHeight / 2;
  if (aiCenter < ballY - 16) {
    aiY += 5;
  } else if (aiCenter > ballY + 16) {
    aiY -= 5;
  }
  // Clamp AI paddle
  if (aiY < 0) aiY = 0;
  if (aiY > canvas.height - paddleHeight) aiY = canvas.height - paddleHeight;
}

function gameLoop() {
  update();
  draw();
  requestAnimationFrame(gameLoop);
}

// Start
updateScoreboard();
gameLoop();