
const openBtn = document.getElementById("openBtn");
const message = document.getElementById("message");
const hearts = document.getElementById("hearts");

openBtn.addEventListener("click", () => {
  message.classList.toggle("show");

  if (message.classList.contains("show")) {
    openBtn.textContent = "Tutup Ucapan 💗";
    createHearts(20);
  } else {
    openBtn.textContent = "Buka Ucapan 💌";
  }
});

function createHearts(amount) {
  for (let i = 0; i < amount; i++) {
    const heart = document.createElement("div");

    heart.className = "heart";
    heart.innerHTML = ["💗", "💕", "💖", "🌸"][Math.floor(Math.random() * 4)];

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = (3 + Math.random() * 4) + "s";
    heart.style.fontSize = (15 + Math.random() * 20) + "px";

    hearts.appendChild(heart);

    setTimeout(() => heart.remove(), 7000);
  }
}

// Hati dekorasi otomatis
setInterval(() => createHearts(1), 1200);
