# 2D Platformer Game

A simple browser-based 2D platformer game built with vanilla JavaScript, HTML, and CSS. No build tools required!

## 🎮 How to Play

### Controls
- **Move Left**: Left Arrow or `A` key
- **Move Right**: Right Arrow or `D` key
- **Jump**: Up Arrow or `Space` key

### Objective
- Collect all 10 stars (⭐) to win the game
- Avoid the purple enemies with spikes
- Don't fall off the platforms!

### Game Features
- **Player**: Red square character with a face
- **Platforms**: Brown platforms at different heights
- **Collectibles**: 10 golden stars to collect
- **Enemies**: 3 purple enemies that move back and forth
- **Lives**: Start with 3 lives
- **Win Condition**: Collect 10 stars
- **Lose Condition**: Lose all 3 lives

## 🚀 How to Run

### Method 1: Using VS Code Live Server (Recommended)
1. Open this folder in VS Code
2. Right-click on `index.html`
3. Select "Open with Live Server"
4. The game will open in your browser

### Method 2: Direct Browser Open
1. Navigate to the project folder
2. Double-click `index.html`
3. The game will open in your default browser

## 📁 Project Structure

```
platformer-game/
├── index.html      # Main HTML file with canvas element
├── style.css       # Styling and layout
├── game.js         # Game logic and mechanics
└── README.md       # This file
```

## 🎨 Customization Guide

All customization can be done in `game.js`. Here are the main areas you can modify:

### 1. Player Settings
Located in the `CONFIG` object (lines 10-18):
```javascript
const CONFIG = {
    playerSpeed: 5,        // Change horizontal movement speed
    jumpStrength: 12,      // Change jump height (higher = jump higher)
    gravity: 0.5,          // Change gravity (higher = fall faster)
    playerSize: 30,        // Change player size
    enemySpeed: 2,         // Change how fast enemies move
    collectibleSize: 20,   // Change star size
    winScore: 10          // Change number of stars needed to win
};
```

### 2. Platform Positions
Located in the `platforms` array (lines 37-45):
```javascript
const platforms = [
    { x: 0, y: 570, width: 800, height: 30 },    // Ground platform
    { x: 150, y: 450, width: 150, height: 20 },  // Add more platforms...
    // Add your own: { x: X_POSITION, y: Y_POSITION, width: WIDTH, height: HEIGHT }
];
```

**Tips:**
- Canvas size is 800x600
- Lower `y` values = higher platforms
- Ground is at y: 570

### 3. Collectibles (Stars)
Located in the `collectibles` array (lines 48-59):
```javascript
const collectibles = [
    { x: 200, y: 400, collected: false },
    // Add more: { x: X_POSITION, y: Y_POSITION, collected: false }
];
```

**Tips:**
- Add or remove stars to change difficulty
- Remember to update `winScore` in CONFIG if you change the number

### 4. Enemies
Located in the `enemies` array (lines 62-66):
```javascript
const enemies = [
    { 
        x: 400,           // Starting X position
        y: 320,           // Y position
        width: 30,        // Enemy width
        height: 30,       // Enemy height
        speed: 2,         // Movement speed
        minX: 400,        // Left boundary
        maxX: 530         // Right boundary
    },
    // Add more enemies with same structure
];
```

### 5. Starting Lives
Located in the game state (line 36):
```javascript
let lives = 3;  // Change starting number of lives
```

### 6. Player Color
Located in the player object (line 27):
```javascript
color: '#FF6B6B'  // Change to any hex color code
```

### 7. Canvas Size
In `index.html` (line 13):
```html
<canvas id="gameCanvas" width="800" height="600"></canvas>
```

## 🎯 Quick Customization Examples

### Make the game easier:
- Increase `lives` to 5
- Decrease `enemySpeed` to 1
- Decrease `winScore` to 5
- Add more platforms

### Make the game harder:
- Decrease `lives` to 1
- Increase `enemySpeed` to 3
- Increase `winScore` to 15
- Add more enemies
- Remove some platforms

### Change physics:
- Lower gravity (0.3) = floaty jumps
- Higher gravity (0.8) = faster falling
- Higher jump strength (15) = higher jumps
- Lower jump strength (8) = lower jumps

## 🐛 Troubleshooting

**Game doesn't load:**
- Make sure all three files (index.html, style.css, game.js) are in the same folder
- Check browser console for errors (F12)

**Controls not working:**
- Click on the game canvas to focus it
- Try refreshing the page

**Game runs too fast/slow:**
- The game uses `requestAnimationFrame` which runs at your monitor's refresh rate
- Adjust speeds in the CONFIG object

## 📝 Technical Details

- **Framework**: Vanilla JavaScript (no libraries)
- **Canvas**: HTML5 Canvas API
- **Physics**: Simple gravity and collision detection
- **Rendering**: 60 FPS (monitor refresh rate)
- **Input**: Keyboard event listeners

## 🎓 Learning Resources

This game demonstrates:
- HTML5 Canvas drawing
- Game loop with `requestAnimationFrame`
- Keyboard input handling
- Collision detection (AABB - Axis-Aligned Bounding Box)
- Basic game physics (gravity, velocity)
- Game state management

## 📄 License

Free to use and modify for learning purposes!

---

**Enjoy your game! Feel free to customize and make it your own! 🎮**
