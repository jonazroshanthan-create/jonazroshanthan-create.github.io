// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe skill cards and project cards
document.querySelectorAll('.skill-card, .project-card, .game-info').forEach(el => {
    observer.observe(el);
});

// Add fade-in-up animation
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);

// Active navigation link
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');

    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.style.opacity = '0.7';
        } else {
            link.style.opacity = '1';
        }
    });
});

// Mini game: catch the star
const gameArena = document.querySelector('.game-arena');
const gameTarget = document.getElementById('game-target');
const gameStart = document.getElementById('game-start');
const gameReset = document.getElementById('game-reset');
const gameScore = document.getElementById('game-score');
const gameTime = document.getElementById('game-time');
const gameBest = document.getElementById('game-best');
const gameMessage = document.getElementById('game-message');

if (gameArena && gameTarget && gameStart && gameReset && gameScore && gameTime && gameBest && gameMessage) {
    const gameState = {
        score: 0,
        timeLeft: 20,
        running: false,
        timerId: null,
        bestScore: Number(localStorage.getItem('jonaz-mini-game-best') || 0)
    };

    gameBest.textContent = gameState.bestScore;

    const setMessage = text => {
        gameMessage.textContent = text;
    };

    const randomPosition = () => {
        const arenaRect = gameArena.getBoundingClientRect();
        const targetSize = 72;
        const padding = 24;
        const maxX = Math.max(padding, arenaRect.width - padding - targetSize);
        const maxY = Math.max(padding, arenaRect.height - padding - targetSize);
        const x = padding + Math.random() * (maxX - padding);
        const y = padding + Math.random() * (maxY - padding);

        gameTarget.style.left = `${x + targetSize / 2}px`;
        gameTarget.style.top = `${y + targetSize / 2}px`;
    };

    const showTarget = () => {
        randomPosition();
        gameTarget.classList.add('visible');
    };

    const stopGame = () => {
        gameState.running = false;
        clearInterval(gameState.timerId);
        gameState.timerId = null;
        gameTarget.classList.remove('visible');
        gameTarget.style.pointerEvents = 'none';

        if (gameState.score > gameState.bestScore) {
            gameState.bestScore = gameState.score;
            localStorage.setItem('jonaz-mini-game-best', String(gameState.bestScore));
            gameBest.textContent = gameState.bestScore;
            setMessage(`New best score: ${gameState.bestScore}!`);
        } else {
            setMessage(`Time's up! Final score: ${gameState.score}.`);
        }

        gameStart.textContent = 'Play Again';
    };

    const startGame = () => {
        gameState.score = 0;
        gameState.timeLeft = 20;
        gameState.running = true;
        gameScore.textContent = gameState.score;
        gameTime.textContent = gameState.timeLeft;
        gameStart.textContent = 'Playing...';
        setMessage('Catch the star before the timer ends!');
        showTarget();

        clearInterval(gameState.timerId);
        gameState.timerId = window.setInterval(() => {
            gameState.timeLeft -= 1;
            gameTime.textContent = gameState.timeLeft;

            if (gameState.timeLeft <= 0) {
                stopGame();
            }
        }, 1000);
    };

    gameTarget.addEventListener('click', () => {
        if (!gameState.running) {
            return;
        }

        gameState.score += 1;
        gameScore.textContent = gameState.score;
        setMessage('Nice! Keep going.');
        showTarget();
    });

    gameStart.addEventListener('click', startGame);
    gameReset.addEventListener('click', () => {
        clearInterval(gameState.timerId);
        gameState.running = false;
        gameState.score = 0;
        gameState.timeLeft = 20;
        gameScore.textContent = '0';
        gameTime.textContent = '20';
        gameTarget.classList.remove('visible');
        gameStart.textContent = 'Start Game';
        setMessage('Press Start to begin.');
    });

    window.addEventListener('resize', () => {
        if (gameState.running) {
            showTarget();
        }
    });

    setMessage('Press Start to begin.');
}

// Mobile menu toggle (if needed in future)
console.log('Portfolio website loaded successfully!');
