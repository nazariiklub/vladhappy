const card = document.querySelector(".card");
const button = document.getElementById("openBtn");
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];

button.addEventListener("click", () => {
  card.classList.toggle("open");
  createFireworks();
});

function createFireworks() {
  for (let i = 0; i < 200; i++) {
    particles.push({
      x: canvas.width / 2,
      y: canvas.height / 2,
      vx: (Math.random() - 0.5) * 10,
      vy: (Math.random() - 0.5) * 10,
      alpha: 1
    });
  }
  animate();
}

function animate() {
  ctx.fillStyle = "rgba(0,0,0,0.1)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  particles.forEach(p => {
    p.x += p.vx;
    p.y += p.vy;
    p.alpha -= 0.01;

    ctx.fillStyle = `rgba(255,255,255,${p.alpha})`;
    ctx.fillRect(p.x, p.y, 3, 3);
  });

  particles = particles.filter(p => p.alpha > 0);

  if (particles.length > 0) {
    requestAnimationFrame(animate);
  }
}

// ===== MORE INTENSE Floating Photos (+30%) =====

const PHOTO_COUNT = 20; // було 15 → +33% ≈ +30%

for (let i = 1; i <= 15; i++) {
  createFloatingPhoto(`img/${i}.jpg`);
}

// ще 5 випадкових дублів для густоти
for (let i = 0; i < 5; i++) {
  const rand = Math.floor(Math.random() * 15) + 1;
  createFloatingPhoto(`img/${rand}.jpg`);
}

function createFloatingPhoto(src) {
  const img = document.createElement("img");
  img.src = src;
  img.classList.add("floating-photo");

  const size = Math.random() * 120 + 70;
  img.style.width = size + "px";

  document.body.appendChild(img);
  animatePhoto(img);
}

function animatePhoto(img) {
  let x = Math.random() * window.innerWidth;
  let y = window.innerHeight + Math.random() * 300;

  let speedY = Math.random() * 2.6 + 1.8; // трохи швидше
  let speedX = (Math.random() - 0.5) * 3.5;
  let rotation = Math.random() * 360;
  let rotateSpeed = (Math.random() - 0.5) * 2.5;

  function frame() {
    y -= speedY;
    x += speedX;
    rotation += rotateSpeed;

    img.style.transform = `translate(${x}px, ${y}px) rotate(${rotation}deg)`;

    if (y < -250) { // трохи раніше перезапуск
      y = window.innerHeight + 150;
      x = Math.random() * window.innerWidth;
      speedY = Math.random() * 2.6 + 1.8;
      speedX = (Math.random() - 0.5) * 3.5;
    }

    requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);
}

// ===== Background Music =====

const music = document.getElementById("bgMusic");

document.addEventListener("click", function startMusic() {
  music.volume = 0.6; // можна змінити гучність 0.0 - 1.0
  music.play().catch(() => {});
  document.removeEventListener("click", startMusic);
});