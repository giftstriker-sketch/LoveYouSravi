const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const yesSound = document.getElementById("yesSound");

/* Viewport-safe movement */
function moveNoButton() {
  const padding = 20;
  const maxX = window.innerWidth - noBtn.offsetWidth - padding;
  const maxY = window.innerHeight - noBtn.offsetHeight - padding;

  const x = Math.random() * maxX;
  const y = Math.random() * maxY;

  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;
}

/* Touch + mouse */
["mouseenter", "touchstart"].forEach(evt =>
  noBtn.addEventListener(evt, moveNoButton)
);

/* Floating hearts */
function createHeart() {
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.textContent = "💖";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = Math.random() * 3 + 4 + "s";

  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 7000);
}
setInterval(createHeart, 600);

/* Confetti */
function confettiExplosion() {
  for (let i = 0; i < 80; i++) {
    const c = document.createElement("div");
    c.style.position = "fixed";
    c.style.width = "6px";
    c.style.height = "6px";
    c.style.backgroundColor = `hsl(${Math.random()*360},100%,50%)`;
    c.style.left = "50%";
    c.style.top = "50%";
    c.style.borderRadius = "50%";
    c.style.zIndex = 9999;

    document.body.appendChild(c);

    const angle = Math.random() * Math.PI * 2;
    const distance = Math.random() * 220;

    c.animate([
      { transform: "translate(-50%, -50%)" },
      {
        transform: `translate(${Math.cos(angle)*distance}px, ${Math.sin(angle)*distance}px)`,
        opacity: 0
      }
    ], { duration: 1000, easing: "ease-out" });

    setTimeout(() => c.remove(), 1000);
  }
}

/* YES click (mobile-safe audio) */
yesBtn.addEventListener("click", async () => {
  try { await yesSound.play(); } catch {}
  confettiExplosion();

  setTimeout(() => {
    location.href = "love.html";
  }, 900);
});
