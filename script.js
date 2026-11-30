
/* =========================================
   1. NAVEGACIÓN ENTRE PANTALLAS
========================================= */

const screens = document.querySelectorAll(".screen");

function showScreen(screenId) {
    screens.forEach(screen => {
        screen.classList.remove("active");
    });

    const target = document.getElementById(screenId);

    if (target) {
        target.classList.add("active");
        window.scrollTo({ top: 0, behavior: "smooth" });
    }
}

// Botones para avanzar entre pantallas
document.querySelectorAll("[data-next]").forEach(button => {
    button.addEventListener("click", () => {
        showScreen(button.dataset.next);
    });
});


/* =========================================
   2. MÚSICA DE FONDO
========================================= */

const musicButton = document.getElementById("music-button");
const backgroundMusic = document.getElementById("background-music");

backgroundMusic.volume = 0.15;

musicButton.addEventListener("click", async () => {
    if (backgroundMusic.paused) {
        try {
            await backgroundMusic.play();
            musicButton.textContent = "⏸️ Pausar música";
        } catch (error) {
            console.error("Error al reproducir:", error);
            musicButton.textContent = "No se pudo reproducir";
        }
    } else {
        backgroundMusic.pause();
        musicButton.textContent = "🎵 Reproducir música";
    }
});


/* =========================================
   3. PRIMER SOBRE
========================================= */

const openLetterButton = document.getElementById("open-letter");
const envelopeAnimation = document.getElementById("envelope-animation");
const letterPreview = document.getElementById("letter-preview");

openLetterButton.addEventListener("click", () => {
    envelopeAnimation.innerHTML = `
        <img src="assets/images/mi-foto.png" 
             alt="Nuestra foto" 
             class="letter-image">
    `;

    openLetterButton.classList.add("hidden");
    letterPreview.classList.remove("hidden");
});

/* =========================================
   4. CONTADOR DE TIEMPO JUNTOS
========================================= */

// Fecha de inicio: 21 de noviembre de 2026
const relationshipStart = new Date(2026, 10, 21, 0, 0, 0);

function updateCounter() {
    const now = new Date();

    // Evitar valores negativos antes de la fecha de inicio
    const difference = now - relationshipStart;

    if (difference < 0) {
        document.getElementById("days").textContent = "0";
        document.getElementById("hours").textContent = "0";
        document.getElementById("minutes").textContent = "0";
        document.getElementById("seconds").textContent = "0";
        return;
    }

    const totalSeconds = Math.floor(difference / 1000);

    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    document.getElementById("days").textContent = days;
    document.getElementById("hours").textContent = hours;
    document.getElementById("minutes").textContent = minutes;
    document.getElementById("seconds").textContent = seconds;
}

// Actualizar cada segundo
updateCounter();
setInterval(updateCounter, 1000);


/* =========================================
   5. MINIJUEGO: ATRAPAR CORAZONES
========================================= */

const gameArea = document.getElementById("game-area");
const startGameButton = document.getElementById("start-game");

const scoreDisplay = document.getElementById("score");
const timerDisplay = document.getElementById("timer");

const gameResult = document.getElementById("game-result");
const resultTitle = document.getElementById("result-title");
const resultMessage = document.getElementById("result-message");

const rewardButton = document.getElementById("reward-button");
const retryButton = document.getElementById("retry-game");

let score = 0;
let timeLeft = 30;
let gameRunning = false;

let gameTimer = null;
let heartSpawner = null;

const targetScore = 15;


// Crear un corazón
function createHeart() {
    if (!gameRunning) return;

    const heart = document.createElement("span");

    heart.classList.add("heart");
    heart.textContent = "💗";

    // Posición horizontal aleatoria
    const maxPosition = gameArea.clientWidth - 40;

    heart.style.left = Math.random() * Math.max(0, maxPosition) + "px";
    heart.style.top = "0px";

    gameArea.appendChild(heart);

    // Permitir atrapar el corazón
    heart.addEventListener("click", () => {
        if (!gameRunning) return;

        score++;
        scoreDisplay.textContent = score;

        heart.remove();

        // Comprobar si ganó
        if (score >= targetScore) {
            finishGame(true);
        }
    });

    // Eliminar después de caer
    setTimeout(() => {
        heart.remove();
    }, 3000);
}


// Iniciar el juego
function startGame() {
    if (gameRunning) return;

    score = 0;
    timeLeft = 30;
    gameRunning = true;

    scoreDisplay.textContent = score;
    timerDisplay.textContent = timeLeft;

    gameArea.innerHTML = "";

    gameResult.classList.add("hidden");
    startGameButton.classList.add("hidden");

    // Crear corazones periódicamente
    heartSpawner = setInterval(createHeart, 650);

    // Cuenta regresiva
    gameTimer = setInterval(() => {
        timeLeft--;
        timerDisplay.textContent = timeLeft;

        if (timeLeft <= 0) {
            finishGame(false);
        }
    }, 1000);
}


// Terminar el juego
function finishGame(won) {
    if (!gameRunning) return;

    gameRunning = false;

    clearInterval(gameTimer);
    clearInterval(heartSpawner);

    gameArea.innerHTML = "";

    gameResult.classList.remove("hidden");
    startGameButton.classList.add("hidden");

    if (won) {
        resultTitle.textContent = "¡Lo lograste! ♡";
        resultMessage.textContent =
            "¡Conseguiste todos los corazones! Hay algo especial esperándote.";

        rewardButton.classList.remove("hidden");

        startGameButton.classList.add("hidden");

    } else {
        resultTitle.textContent = "¡Casi lo conseguís!";

        resultMessage.textContent =
            "¡No te rindás! Podés intentarlo otra vez.";

        rewardButton.classList.add("hidden");
    }
}


// Botón para comenzar
startGameButton.addEventListener("click", startGame);


// Botón para volver a jugar
retryButton.addEventListener("click", () => {
    gameResult.classList.add("hidden");
    startGameButton.classList.remove("hidden");

    score = 0;
    timeLeft = 30;

    scoreDisplay.textContent = "0";
    timerDisplay.textContent = "30";
});


// Desbloquear la segunda carta
rewardButton.addEventListener("click", () => {
    showScreen("reward");
});


/* =========================================
   6. SEGUNDA CARTA SORPRESA
========================================= */

const openRewardButton = document.getElementById("open-reward");
const rewardEnvelope = document.getElementById("reward-envelope");
const rewardLetter = document.getElementById("reward-letter");

openRewardButton.addEventListener("click", () => {
    rewardEnvelope.textContent = "💝✨";

    rewardLetter.classList.remove("hidden");
    openRewardButton.classList.add("hidden");
});
