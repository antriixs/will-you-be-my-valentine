// Grab buttons
const yesBtn = document.getElementById("yes");
const noBtn = document.getElementById("no");

// Romantic background music 🎶
// (royalty-free love music)
const music = new Audio(
  "https://cdn.pixabay.com/download/audio/2022/03/15/audio_6c1b8fdbb1.mp3"
);
music.loop = true;
music.volume = 0.6;

// YES button — success screen + confetti + music 💖
yesBtn.addEventListener("click", () => {
  music.play();

  document.body.innerHTML = `
    <div id="success">
      <h1>YAYYYY 💖</h1>
      <p>See you soon 😘</p>
      <p>💌 Valentine unlocked</p>
      <canvas id="confetti"></canvas>
    </div>
  `;

  const style = document.createElement("style");
  style.innerHTML = `
    body {
      margin: 0;
      height: 100vh;
      background: linear-gradient(135deg, #ff758c, #ff7eb3);
      display: flex;
      justify-content: center;
      align-items: center;
      font-family: Arial, sans-serif;
      overflow: hidden;
    }

    #success {
      text-align: center;
      color: white;
      animation: popIn 0.8s ease-out forwards;
      z-index: 2;
    }

    #success h1 {
      font-size: 3rem;
      margin-bottom: 10px;
    }

    #success p {
      font-size: 1.4rem;
      margin: 6px 0;
    }

    canvas {
      position: fixed;
      top: 0;
      left: 0;
      pointer-events: none;
      z-index: 1;
    }

    @keyframes popIn {
      0% { transform: scale(0.5); opacity: 0; }
      70% { transform: scale(1.1); opacity: 1; }
      100% { transform: scale(1); }
    }
  `;
  document.head.appendChild(style);

  startConfetti();
});

// 🎊 CONFETTI FUNCTION
function startConfetti() {
  const canvas = document.getElementById("confetti");
  const ctx = canvas.getContext("2d");

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const confettiPieces = Array.from({ length: 150 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height - canvas.height,
    r: Math.random() * 6 + 4,
    d: Math.random() * 150,
    color: `hsl(${Math.random() * 360}, 100%, 70%)`,
    tilt: Math.random() * 10 - 10,
    tiltAngle: 0
  }));

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    confettiPieces.forEach(p => {
      ctx.beginPath();
      ctx.lineWidth = p.r;
      ctx.strokeStyle = p.color;
      ctx.moveTo(p.x + p.tilt, p.y);
      ctx.lineTo(p.x, p.y + p.tilt + p.r);
      ctx.stroke();
    });

    update();
    requestAnimationFrame(draw);
  }

  function update() {
    confettiPieces.forEach(p => {
      p.y += Math.cos(p.d) + 3;
      p.tiltAngle += 0.1;
      p.tilt = Math.sin(p.tiltAngle) * 15;

      if (p.y > canvas.height) {
        p.y = -20;
        p.x = Math.random() * canvas.width;
      }
    });
  }

  draw();
}

// 😈 NO button logic
const texts = [
  "Are you sure? 🥺",
  "Think again 😏",
  "Don’t do me like this 💔",
  "Last chance 😭"
];

noBtn.addEventListener("mouseover", () => {
  noBtn.innerText = texts[Math.floor(Math.random() * texts.length)];

  const x = Math.random() * (window.innerWidth - 120);
  const y = Math.random() * (window.innerHeight - 60);

  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;
});
