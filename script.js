const greetBtn = document.getElementById("greetBtn");
const nameInput = document.getElementById("nameInput");
const greetingText = document.getElementById("greetingText");
const animationContainer = document.getElementById("animationContainer");

let animationTimeout = null;

greetBtn.addEventListener("click", () => {
  const name = nameInput.value.trim();

  if (!name) {
    greetingText.textContent = "Please enter your name!";
    return;
  }

  greetingText.textContent = `Hello ${name}!`;

  triggerRandomAnimation();
});

function clearAnimation() {
  animationContainer.innerHTML = "";
  if (animationTimeout) {
    clearTimeout(animationTimeout);
  }
}

function triggerRandomAnimation() {
  clearAnimation();

  const animations = [
    confettiAnimation,
    glowBurstAnimation,
    partyPopperAnimation
  ];

  const randomIndex = Math.floor(Math.random() * animations.length);
  animations[randomIndex]();

  animationTimeout = setTimeout(() => {
    clearAnimation();
  }, 3000);
}

function confettiAnimation() {
  for (let i = 0; i < 100; i++) {
    const confetti = document.createElement("div");
    confetti.style.position = "absolute";
    confetti.style.width = "8px";
    confetti.style.height = "8px";
    confetti.style.backgroundColor = randomColor();
    confetti.style.left = Math.random() * 100 + "%";
    confetti.style.top = "-10px";
    confetti.style.animation = "fall 3s linear forwards";
    animationContainer.appendChild(confetti);
  }
}

function glowBurstAnimation() {
  const burst = document.createElement("div");
  burst.style.position = "absolute";
  burst.style.width = "200px";
  burst.style.height = "200px";
  burst.style.borderRadius = "50%";
  burst.style.background = "radial-gradient(circle, white, transparent)";
  burst.style.top = "50%";
  burst.style.left = "50%";
  burst.style.transform = "translate(-50%, -50%) scale(0)";
  burst.style.animation = "burst 2s ease-out forwards";
  animationContainer.appendChild(burst);
}

function partyPopperAnimation() {
  for (let i = 0; i < 50; i++) {
    const particle = document.createElement("div");
    particle.style.position = "absolute";
    particle.style.width = "6px";
    particle.style.height = "6px";
    particle.style.backgroundColor = randomColor();
    particle.style.top = "50%";
    particle.style.left = "50%";
    particle.style.animation = "explode 2s ease-out forwards";
    animationContainer.appendChild(particle);
  }
}

function randomColor() {
  return `hsl(${Math.random() * 360}, 100%, 50%)`;
}

const styleSheet = document.createElement("style");
styleSheet.textContent = `
@keyframes fall {
  to {
    transform: translateY(100vh);
  }
}

@keyframes burst {
  to {
    transform: translate(-50%, -50%) scale(2);
    opacity: 0;
  }
}

@keyframes explode {
  to {
    transform: translate(
      ${(Math.random() - 0.5) * 400}px,
      ${(Math.random() - 0.5) * 400}px
    );
    opacity: 0;
  }
}
`;
document.head.appendChild(styleSheet);