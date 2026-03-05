// Tap for Surprise
document.getElementById("surpriseBtn").onclick = function () {
    document.getElementById("surpriseBox").style.display = "block";
};

// Reasons I Love You
const reasons = [
    "Because your smile makes my worst days better.",
    "Because your voice calms my heart.",
    "Because you care about me even when you're tired.",
    "Because you make me feel safe.",
    "Because loving you feels like home.",
    "Because you are my Boiler, my Baby, my Chellow.",
    "Because life feels brighter with you."
];

document.getElementById("reasonBtn").onclick = function () {
    let random = Math.floor(Math.random() * reasons.length);
    document.getElementById("reasonText").innerText = reasons[random];
};

// Floating Hearts Background
function createFloatingHeart() {
    let heart = document.createElement("div");
    heart.classList.add("floatingHeart");
    heart.innerHTML = "❤️";
    heart.style.left = Math.random() * 100 + "%";
    document.body.appendChild(heart);
    setTimeout(() => { heart.remove(); }, 6000);
}
setInterval(createFloatingHeart, 800);

// Heart Catching Game
let score = 0;
const gameArea = document.getElementById("gameArea");

function createHeart() {
    let heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerHTML = "❤️";
    heart.style.left = Math.random() * 90 + "%";

    heart.onclick = function () {
        score++;
        document.getElementById("score").innerText = score;
        heart.remove();

        if (score >= 20) {
            unlockEnding();
        }
    };

    gameArea.appendChild(heart);
    setTimeout(() => { heart.remove(); }, 5000);
}

setInterval(createHeart, 1000);

// Unlock Secret Ending + Auto Play Voice Message
function unlockEnding() {
    // Show secret love letter
    document.getElementById("secretEnding").style.display = "block";

    // Fireworks
    createFirework();

    // Stop song
    let song = document.getElementById("songPlayer");
    if (song) {
        song.pause();
        song.currentTime = 0;
    }

    // Play voice message
    let voice = document.getElementById("voicePlayer");
    if (voice) {
        voice.play();
    }
}

// Hug Button
document.getElementById("hugBtn").onclick = function () {
    for (let i = 0; i < 30; i++) {
        createFloatingHeart();
    }
    alert("Imagine this as the biggest hug from your Baby ❤️");
};

// Fireworks System
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
let particles = [];

function createFirework() {
    for (let i = 0; i < 80; i++) {
        particles.push({
            x: canvas.width / 2,
            y: canvas.height / 2,
            vx: (Math.random() - 0.5) * 6,
            vy: (Math.random() - 0.5) * 6,
            life: 100
        });
    }
}

// I Love You Button → Plays Fireworks + Song
document.getElementById("loveBtn").onclick = function () {
    createFirework();
    document.getElementById("loveMessage").innerText =
        "No matter where you are, my heart will always find you. Get well soon my love.";

    // Play song
    let song = document.getElementById("songPlayer");
    if (song) {
        song.play();
        song.loop = true; // Optional: loops while he plays the heart game
    }
};

// Firework Animation
function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((p, index) => {
        p.x += p.vx;
        p.y += p.vy;
        p.life--;
        ctx.fillStyle = "red";
        ctx.fillRect(p.x, p.y, 3, 3);

        if (p.life <= 0) {
            particles.splice(index, 1);
        }
    });
    requestAnimationFrame(animate);
}
animate();