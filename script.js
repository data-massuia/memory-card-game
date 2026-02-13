// ============================================
// SECTION 1: Setup and State
// ============================================

// The 8 emojis — each will appear twice to make 16 cards (8 pairs)
const EMOJIS = ['🐉', '🔮', '⚔️', '🛡️', '🏰', '👑', '💎', '🧙'];

// Grab HTML elements
const gameBoard = document.getElementById('game-board');
const movesDisplay = document.getElementById('moves');
const timerDisplay = document.getElementById('timer');
const starsDisplay = document.getElementById('stars');
const restartBtn = document.getElementById('restart-btn');
const winModal = document.getElementById('win-modal');
const winStats = document.getElementById('win-stats');
const playAgainBtn = document.getElementById('play-again-btn');

// Game state — everything the game needs to remember
let cards = [];           // Array of all card data
let flippedCards = [];    // The 1 or 2 cards currently face-up
let matchedPairs = 0;     // How many pairs found so far
let moves = 0;            // Total move count (each pair of flips = 1 move)
let seconds = 0;          // Elapsed time
let timerInterval = null; // Reference to the timer (so we can stop it)
let gameStarted = false;  // Has the first card been clicked?

// ============================================
// SECTION 2: Shuffle Function
// ============================================

// Fisher-Yates shuffle — the gold standard for randomizing arrays
// It walks backward through the array, swapping each element with
// a random element that comes before it (or itself)
function shuffle(array) {
    const shuffled = [...array]; // [...array] creates a COPY so we don't modify the original
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]; // Swap trick
    }
    return shuffled;
}

// ============================================
// SECTION 3: Create the Board (DOM Manipulation)
// ============================================

function createBoard() {
    // Clear any existing cards
    gameBoard.innerHTML = '';

    // Double the emojis (to make pairs) then shuffle them
    const cardEmojis = shuffle([...EMOJIS, ...EMOJIS]);

    // Build each card using JavaScript — NO HTML written by hand
    cardEmojis.forEach((emoji, index) => {
        // Create the outer card container
        const card = document.createElement('div');
        card.classList.add('card');
        card.dataset.index = index;
        card.dataset.emoji = emoji;

        // Create the inner rotating container
        const cardInner = document.createElement('div');
        cardInner.classList.add('card-inner');

        // Create the front face (the emoji)
        const cardFront = document.createElement('div');
        cardFront.classList.add('card-front');
        cardFront.textContent = emoji;

        // Create the back face (the "?" side)
        const cardBack = document.createElement('div');
        cardBack.classList.add('card-back');

        // Assemble: put front and back inside inner, inner inside card
        cardInner.appendChild(cardFront);
        cardInner.appendChild(cardBack);
        card.appendChild(cardInner);

        // Add click listener to each card
        card.addEventListener('click', () => flipCard(card));

        // Add card to the board
        gameBoard.appendChild(card);
    });
}

// ============================================
// SECTION 4: Game Logic
// ============================================

function flipCard(card) {
    // Ignore clicks if two cards are already face-up (waiting to check match)
    if (flippedCards.length === 2) return;

    // Ignore if clicking the same card that's already flipped
    if (card.classList.contains('flipped')) return;

    // Start timer on first click
    if (!gameStarted) {
        gameStarted = true;
        startTimer();
    }

    // Flip this card
    card.classList.add('flipped');
    flippedCards.push(card);

    // If two cards are now flipped, check for a match
    if (flippedCards.length === 2) {
        moves++;
        movesDisplay.textContent = moves;
        updateStars();
        checkForMatch();
    }
}

function checkForMatch() {
    const [card1, card2] = flippedCards; // Destructuring — pulls out both cards

    if (card1.dataset.emoji === card2.dataset.emoji) {
        // Match found!
        card1.classList.add('matched');
        card2.classList.add('matched');
        flippedCards = [];
        matchedPairs++;

        // Check for win (all 8 pairs found)
        if (matchedPairs === EMOJIS.length) {
            setTimeout(showWin, 500); // Small delay so last flip animation finishes
        }
    } else {
        // No match — flip both back after a brief pause
        setTimeout(() => {
            card1.classList.remove('flipped');
            card2.classList.remove('flipped');
            flippedCards = [];
        }, 800);
    }
}

// ============================================
// SECTION 5: Timer
// ============================================

function startTimer() {
    seconds = 0;
    timerInterval = setInterval(() => {
        seconds++;
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        timerDisplay.textContent = `${mins}:${secs.toString().padStart(2, '0')}`;
    }, 1000);
}

// ============================================
// SECTION 6: Star Rating
// ============================================

function updateStars() {
    // Fewer moves = more stars
    if (moves <= 10) {
        starsDisplay.textContent = '⭐⭐⭐';
    } else if (moves <= 16) {
        starsDisplay.textContent = '⭐⭐';
    } else {
        starsDisplay.textContent = '⭐';
    }
}

// ============================================
// SECTION 7: Win Screen
// ============================================

function showWin() {
    clearInterval(timerInterval);
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    const timeStr = `${mins}:${secs.toString().padStart(2, '0')}`;

    winStats.innerHTML = `
        <strong>Time:</strong> ${timeStr}<br>
        <strong>Moves:</strong> ${moves}<br>
        <strong>Rating:</strong> ${starsDisplay.textContent}
    `;
    winModal.classList.remove('hidden');
}

// ============================================
// SECTION 8: Restart
// ============================================

function resetGame() {
    // Reset all state
    flippedCards = [];
    matchedPairs = 0;
    moves = 0;
    seconds = 0;
    gameStarted = false;
    clearInterval(timerInterval);

    // Reset displays
    movesDisplay.textContent = '0';
    timerDisplay.textContent = '0:00';
    starsDisplay.textContent = '⭐⭐⭐';
    winModal.classList.add('hidden');

    // Build a fresh board
    createBoard();
}

// Button listeners
restartBtn.addEventListener('click', resetGame);
playAgainBtn.addEventListener('click', resetGame);

// Start the game!
createBoard();
