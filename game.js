// Get canvas and context
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreDisplay = document.getElementById('score');
const livesDisplay = document.getElementById('lives');
const gameMessage = document.getElementById('gameMessage');

// Game configuration - Easy to customize!
const CONFIG = {
    playerSpeed: 5,
    jumpStrength: 12,
    gravity: 0.5,
    playerSize: 30,
    enemySpeed: 2,
    collectibleSize: 20,
    winScore: 10
};

// Player object
const player = {
    x: 50,
    y: 0,
    width: CONFIG.playerSize,
    height: CONFIG.playerSize,
    velocityX: 0,
    velocityY: 0,
    jumping: false,
    color: '#FF6B6B'
};

// Game state
let score = 0;
let lives = 3;
let gameOver = false;
let gameWon = false;

// Keyboard input tracking
const keys = {};

// Platforms array - Customize positions and sizes here!
const platforms = [
    { x: 0, y: 570, width: 800, height: 30 },      // Ground
    { x: 150, y: 450, width: 150, height: 20 },    // Platform 1
    { x: 400, y: 350, width: 150, height: 20 },    // Platform 2
    { x: 600, y: 450, width: 150, height: 20 },    // Platform 3
    { x: 250, y: 250, width: 120, height: 20 },    // Platform 4
    { x: 500, y: 150, width: 120, height: 20 }     // Platform 5 (high)
];

// Collectibles array - Customize number and positions!
const collectibles = [
    { x: 200, y: 400, collected: false },
    { x: 450, y: 300, collected: false },
    { x: 650, y: 400, collected: false },
    { x: 300, y: 200, collected: false },
    { x: 550, y: 100, collected: false },
    { x: 100, y: 530, collected: false },
    { x: 700, y: 530, collected: false },
    { x: 400, y: 530, collected: false },
    { x: 170, y: 200, collected: false },
    { x: 620, y: 100, collected: false }
];

// Enemies array - Customize number, positions, and movement range!
const enemies = [
    { x: 400, y: 320, width: 30, height: 30, speed: CONFIG.enemySpeed, minX: 400, maxX: 530 },
    { x: 150, y: 420, width: 30, height: 30, speed: CONFIG.enemySpeed, minX: 150, maxX: 280 },
    { x: 600, y: 420, width: 30, height: 30, speed: CONFIG.enemySpeed, minX: 600, maxX: 730 }
];

// Event listeners for keyboard input
document.addEventListener('keydown', (e) => {
    keys[e.key] = true;
    
    // Jump with Space or Up Arrow
    if ((e.key === ' ' || e.key === 'ArrowUp') && !player.jumping) {
        player.velocityY = -CONFIG.jumpStrength;
        player.jumping = true;
    }
});

document.addEventListener('keyup', (e) => {
    keys[e.key] = false;
});

// Update player position and handle movement
function updatePlayer() {
    // Horizontal movement - Left/Right arrows or A/D keys
    if (keys['ArrowLeft'] || keys['a'] || keys['A']) {
        player.velocityX = -CONFIG.playerSpeed;
    } else if (keys['ArrowRight'] || keys['d'] || keys['D']) {
        player.velocityX = CONFIG.playerSpeed;
    } else {
        player.velocityX = 0;
    }
    
    // Apply gravity
    player.velocityY += CONFIG.gravity;
    
    // Update position
    player.x += player.velocityX;
    player.y += player.velocityY;
    
    // Keep player within canvas bounds (left and right)
    if (player.x < 0) player.x = 0;
    if (player.x + player.width > canvas.width) player.x = canvas.width - player.width;
    
    // Check if player falls off the bottom
    if (player.y > canvas.height) {
        resetPlayer();
    }
}

// Check collision between player and platforms
function checkPlatformCollision() {
    player.jumping = true; // Assume player is in air unless on platform
    
    platforms.forEach(platform => {
        // Check if player is falling onto platform
        if (player.velocityY > 0 &&
            player.y + player.height >= platform.y &&
            player.y + player.height <= platform.y + platform.height &&
            player.x + player.width > platform.x &&
            player.x < platform.x + platform.width) {
            
            // Land on platform
            player.y = platform.y - player.height;
            player.velocityY = 0;
            player.jumping = false;
        }
    });
}

// Update enemy positions (move back and forth)
function updateEnemies() {
    enemies.forEach(enemy => {
        enemy.x += enemy.speed;
        
        // Reverse direction at boundaries
        if (enemy.x <= enemy.minX || enemy.x >= enemy.maxX) {
            enemy.speed *= -1;
        }
    });
}

// Check collision between player and enemies
function checkEnemyCollision() {
    enemies.forEach(enemy => {
        if (player.x < enemy.x + enemy.width &&
            player.x + player.width > enemy.x &&
            player.y < enemy.y + enemy.height &&
            player.y + player.height > enemy.y) {
            
            // Player hit an enemy - lose a life and reset position
            lives--;
            livesDisplay.textContent = lives;
            
            if (lives <= 0) {
                gameOver = true;
                showMessage('Game Over! Refresh to try again.', 'lose');
            } else {
                resetPlayer();
            }
        }
    });
}

// Check if player collects collectibles
function checkCollectibles() {
    collectibles.forEach(collectible => {
        if (!collectible.collected) {
            const distance = Math.sqrt(
                Math.pow(player.x + player.width / 2 - collectible.x, 2) +
                Math.pow(player.y + player.height / 2 - collectible.y, 2)
            );
            
            // Collect if player is close enough
            if (distance < CONFIG.collectibleSize + player.width / 2) {
                collectible.collected = true;
                score++;
                scoreDisplay.textContent = score;
                
                // Check win condition
                if (score >= CONFIG.winScore) {
                    gameWon = true;
                    showMessage('You Win! 🎉', 'win');
                }
            }
        }
    });
}

// Reset player position (when hit by enemy or falls off)
function resetPlayer() {
    player.x = 50;
    player.y = 0;
    player.velocityX = 0;
    player.velocityY = 0;
    player.jumping = false;
}

// Display game message
function showMessage(text, type) {
    gameMessage.textContent = text;
    gameMessage.className = `game-message ${type}`;
}

// Draw player
function drawPlayer() {
    ctx.fillStyle = player.color;
    ctx.fillRect(player.x, player.y, player.width, player.height);
    
    // Draw simple face on player
    ctx.fillStyle = 'white';
    ctx.fillRect(player.x + 8, player.y + 8, 5, 5);   // Left eye
    ctx.fillRect(player.x + 17, player.y + 8, 5, 5);  // Right eye
    ctx.fillStyle = 'black';
    ctx.fillRect(player.x + 10, player.y + 20, 10, 2); // Smile
}

// Draw platforms
function drawPlatforms() {
    ctx.fillStyle = '#8B4513';
    platforms.forEach(platform => {
        ctx.fillRect(platform.x, platform.y, platform.width, platform.height);
        
        // Add texture lines
        ctx.strokeStyle = '#654321';
        ctx.lineWidth = 2;
        for (let i = 0; i < platform.width; i += 20) {
            ctx.beginPath();
            ctx.moveTo(platform.x + i, platform.y);
            ctx.lineTo(platform.x + i, platform.y + platform.height);
            ctx.stroke();
        }
    });
}

// Draw collectibles (stars)
function drawCollectibles() {
    collectibles.forEach(collectible => {
        if (!collectible.collected) {
            // Draw a star
            ctx.fillStyle = '#FFD700';
            ctx.beginPath();
            for (let i = 0; i < 5; i++) {
                const angle = (i * 4 * Math.PI) / 5 - Math.PI / 2;
                const x = collectible.x + Math.cos(angle) * CONFIG.collectibleSize;
                const y = collectible.y + Math.sin(angle) * CONFIG.collectibleSize;
                if (i === 0) {
                    ctx.moveTo(x, y);
                } else {
                    ctx.lineTo(x, y);
                }
            }
            ctx.closePath();
            ctx.fill();
            
            // Add outline
            ctx.strokeStyle = '#FFA500';
            ctx.lineWidth = 2;
            ctx.stroke();
        }
    });
}

// Draw enemies
function drawEnemies() {
    enemies.forEach(enemy => {
        ctx.fillStyle = '#8B008B';
        ctx.fillRect(enemy.x, enemy.y, enemy.width, enemy.height);
        
        // Draw spikes on top
        ctx.fillStyle = '#4B0049';
        ctx.beginPath();
        ctx.moveTo(enemy.x, enemy.y);
        ctx.lineTo(enemy.x + 10, enemy.y - 8);
        ctx.lineTo(enemy.x + 20, enemy.y);
        ctx.lineTo(enemy.x + 30, enemy.y - 8);
        ctx.lineTo(enemy.x + 30, enemy.y);
        ctx.fill();
        
        // Draw evil eyes
        ctx.fillStyle = 'red';
        ctx.fillRect(enemy.x + 7, enemy.y + 10, 5, 5);
        ctx.fillRect(enemy.x + 18, enemy.y + 10, 5, 5);
    });
}

// Main game loop
function gameLoop() {
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    if (!gameOver && !gameWon) {
        // Update game state
        updatePlayer();
        checkPlatformCollision();
        updateEnemies();
        checkEnemyCollision();
        checkCollectibles();
    }
    
    // Draw everything
    drawPlatforms();
    drawCollectibles();
    drawEnemies();
    drawPlayer();
    
    // Continue game loop
    requestAnimationFrame(gameLoop);
}

// Start the game
gameLoop();
