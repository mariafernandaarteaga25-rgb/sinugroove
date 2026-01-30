<script>
/* =========================
   CANVAS
========================= */
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

let w, h, t = 0;
function resize() {
  w = canvas.width = window.innerWidth;
  h = canvas.height = window.innerHeight;
}
window.addEventListener("resize", resize);
resize();

let waveAmp = 20;

function draw() {
  ctx.clearRect(0, 0, w, h);
  ctx.beginPath();
  ctx.moveTo(0, h / 2);

  for (let x = 0; x < w; x++) {
    const y = h / 2 + Math.sin(x * 0.01 + t) * waveAmp;
    ctx.lineTo(x, y);
  }

  ctx.strokeStyle = "rgba(212,175,55,0.35)";
  ctx.lineWidth = 3;
  ctx.stroke();

  t += 0.05;
  requestAnimationFrame(draw);
}
draw();

/* =========================
   AUDIO
========================= */
const audio = document.getElementById("porroAudio");

/* =========================
   BPM CONFIG
========================= */
const BPM = 104;
const beatInterval = (60 / BPM) * 1000;
let beatTimer = null;

/* =========================
   TEXTO
========================= */
const mensajes = [
  "El porro también muta.",
  "Tradición que respira presente.",
  "Desde el Sinú, el pulso vive.",
  "Caribe que no se queda quieto.",
  "Ritual sonoro en movimiento."
];

const frases = [
  "🥁 Pulso vivo",
  "🌊 Ritmo del río",
  "🎺 Memoria sonora",
  "🔥 Groove caribe",
  "✨ Ritual activo"
];

let i = 0;
const pulse = document.getElementById("pulse");

/* =========================
   BEAT VISUAL
========================= */
if (strong) {
  document.body.classList.add("shake");
  createParticles(28); // 💥 CHISPAS
  setTimeout(() => document.body.classList.remove("shake"), 250);
}


  pulse.style.transform = strong ? "scale(1.25)" : "scale(1.12)";
  pulse.style.boxShadow = strong
    ? "0 0 120px rgba(212,175,55,1)"
    : "0 0 80px rgba(212,175,55,0.85)";

  // Flash visual
  const flash = document.createElement("div");
  flash.className = "flash";
  document.body.appendChild(flash);
  setTimeout(() => flash.remove(), 350);

function createParticles(amount = 18) {
  const centerX = window.innerWidth / 2;
  const centerY = window.innerHeight / 2 - 80;

  for (let i = 0; i < amount; i++) {
    const particle = document.createElement("div");
    particle.className = "particle";

    const angle = Math.random() * Math.PI * 2;
    const distance = Math.random() * 180 + 60;

    const x = Math.cos(angle) * distance;
    const y = Math.sin(angle) * distance;

    particle.style.left = centerX + "px";
    particle.style.top = centerY + "px";
    particle.style.setProperty("--x", `${x}px`);
    particle.style.setProperty("--y", `${y}px`);

    document.body.appendChild(particle);
    setTimeout(() => particle.remove(), 800);
  }
}


  // Shake leve
  if (strong) {
  document.body.classList.add("shake");
  createParticles(28); // 💥 CHISPAS
  setTimeout(() => document.body.classList.remove("shake"), 250);
}


  setTimeout(() => {
    waveAmp = 20;
    pulse.style.transform = "scale(1)";
    pulse.style.boxShadow = "0 0 50px rgba(212,175,55,0.6)";
  }, 200);
}
let beatCount = 0;

beatTimer = setInterval(() => {
  beatCount++;

  // Cada 4 golpes = EXPLOSIÓN FUERTE
  if (beatCount % 4 === 0) {
    beatVisual(true);
  } else {
    beatVisual(false);
  }

}, beatInterval);
