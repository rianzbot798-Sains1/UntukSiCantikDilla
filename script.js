const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const firstPage = document.getElementById("firstPage");
const secondPage = document.getElementById("secondPage");

const piano = document.getElementById("piano");
const guitar = document.getElementById("guitar");
const musicSelect = document.getElementById("musicSelect");
const toggleMusic = document.getElementById("toggleMusic");

// set volume
piano.volume = 0.3;
guitar.volume = 0.3;

let currentMusic = piano;

// coba play otomatis
currentMusic.play().catch(() => {
  console.log("Autoplay dicegah browser, klik tombol Play untuk memulai musik.");
});

// ganti musik
musicSelect.addEventListener("change", () => {
  currentMusic.pause();
  if (musicSelect.value === "piano") {
    currentMusic = piano;
  } else {
    currentMusic = guitar;
  }
  currentMusic.currentTime = 0;
  currentMusic.play();
});

// play/pause
toggleMusic.addEventListener("click", () => {
  if (currentMusic.paused) {
    currentMusic.play();
  } else {
    currentMusic.pause();
  }
});

// bikin tombol "tidak" kabur
noBtn.addEventListener("mouseover", () => {
  noBtn.style.position = "absolute"; // baru berubah absolute pas kabur
  const x = Math.random() * (window.innerWidth - 100);
  const y = Math.random() * (window.innerHeight - 50);
  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;
});

// kalau klik "iya"
yesBtn.addEventListener("click", () => {
  firstPage.style.display = "none";
  secondPage.style.display = "block";
  spawnHearts();
});

// animasi hati
function spawnHearts() {
  setInterval(() => {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerHTML = "❤";
    heart.style.left = Math.random() * window.innerWidth + "px";
    heart.style.fontSize = Math.random() * 20 + 15 + "px";
    document.body.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, 3000);
  }, 500);
}

// buat bintang
function createStars() {
  const starsContainer = document.querySelector(".stars");
  for (let i = 0; i < 100; i++) {
    const star = document.createElement("div");
    star.classList.add("star");
    const size = Math.random() * 3 + 1 + "px";
    star.style.width = size;
    star.style.height = size;
    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.animationDuration = (Math.random() * 3 + 2) + "s";
    starsContainer.appendChild(star);
  }
}

createStars();