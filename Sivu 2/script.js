// --- 1. Tumma / vaalea teema ---
const themeBtn = document.querySelector(".theme-toggle");

// Haetaan tallennettu teema (try/catch, koska tallennus ei toimi kaikkialla)
let savedTheme = "light";
try {
  savedTheme = localStorage.getItem("theme") || "light";
} catch (e) {}
setTheme(savedTheme);

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeBtn.textContent = theme === "dark" ? "☀️" : "🌙";
  try {
    localStorage.setItem("theme", theme);
  } catch (e) {}
}

themeBtn.addEventListener("click", () => {
  const current = document.documentElement.dataset.theme;
  setTheme(current === "dark" ? "light" : "dark");
});

// --- 2. Hampurilaisvalikko ---
const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

hamburger.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  hamburger.classList.toggle("open", isOpen);
  hamburger.setAttribute("aria-expanded", isOpen);
});

// --- 3. Sivunvaihtoefekti (fade out ennen siirtymistä) ---
document.querySelectorAll(".nav-links a, .logo, .btn[href]").forEach((link) => {
  link.addEventListener("click", (e) => {
    const url = link.getAttribute("href");
    e.preventDefault();
    document.body.classList.add("fade-out");
    setTimeout(() => (window.location.href = url), 300);
  });
});

// Kun palataan selaimen takaisin-napilla, poistetaan fade-out
window.addEventListener("pageshow", () => {
  document.body.classList.remove("fade-out");
});

// ===== Etusivu: kuvakaruselli =====
const slides = document.querySelectorAll(".slide");

if (slides.length > 0) {
  const dotsBox = document.querySelector(".dots");
  let current = 0;
  let timer;

  // Luodaan pallot jokaiselle kuvalle
  slides.forEach((_, i) => {
    const dot = document.createElement("button");
    dot.setAttribute("aria-label", "Kuva " + (i + 1));
    dot.addEventListener("click", () => showSlide(i));
    dotsBox.appendChild(dot);
  });
  const dots = dotsBox.querySelectorAll("button");

  function showSlide(index) {
    slides[current].classList.remove("active");
    dots[current].classList.remove("active");
    // % pitää indeksin alueella 0 ... kuvien määrä - 1
    current = (index + slides.length) % slides.length;
    slides[current].classList.add("active");
    dots[current].classList.add("active");
    startTimer(); // nollataan automaattinen vaihto
  }

  function startTimer() {
    clearInterval(timer);
    timer = setInterval(() => showSlide(current + 1), 5000);
  }

  document.querySelector(".slide-btn.prev").addEventListener("click", () => showSlide(current - 1));
  document.querySelector(".slide-btn.next").addEventListener("click", () => showSlide(current + 1));

  showSlide(0);
}

// ===== Galleria: lightbox =====
const galleryImages = document.querySelectorAll(".gallery img");

if (galleryImages.length > 0) {
  const lightbox = document.querySelector(".lightbox");
  const lbImg = lightbox.querySelector("img");
  const lbCaption = lightbox.querySelector("figcaption");
  let index = 0;

  function openImage(i) {
    index = (i + galleryImages.length) % galleryImages.length;
    lbImg.src = galleryImages[index].src;
    lbImg.alt = galleryImages[index].alt;
    lbCaption.textContent = `${galleryImages[index].alt} (${index + 1}/${galleryImages.length})`;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
  }

  function closeLightbox() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
  }

  galleryImages.forEach((img, i) => {
    img.addEventListener("click", () => openImage(i));
  });

  lightbox.querySelector(".lb-next").addEventListener("click", () => openImage(index + 1));
  lightbox.querySelector(".lb-prev").addEventListener("click", () => openImage(index - 1));
  lightbox.querySelector(".lb-close").addEventListener("click", closeLightbox);

  // Klikkaus kuvan ulkopuolelle sulkee
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  // Näppäimistö: nuolet ja Esc
  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("open")) return;
    if (e.key === "ArrowRight") openImage(index + 1);
    if (e.key === "ArrowLeft") openImage(index - 1);
    if (e.key === "Escape") closeLightbox();
  });
}